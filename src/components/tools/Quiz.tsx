"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type QuizOptie = {
  id: string;
  label: string;
  tekst: string;
  tonen?: (antwoorden: Record<string, string>) => boolean;
};

export type QuizVraag = {
  id: string;
  titel: string;
  uitleg?: string;
  opties: QuizOptie[];
  meerdere?: boolean;
  /** Dit antwoord wist de andere keuzes. De andere keuzes wissen dit antwoord. */
  exclusief?: string;
  tonen?: (antwoorden: Record<string, string>) => boolean;
};

function zichtbaar(vraag: QuizVraag, antwoorden: Record<string, string>) {
  return vraag.tonen ? vraag.tonen(antwoorden) : true;
}

function gekozen(waarde: string | undefined): string[] {
  if (!waarde) return [];
  return waarde.split(",").filter(Boolean);
}

function zonderVerborgen(vragen: QuizVraag[], antwoorden: Record<string, string>) {
  const kopie = { ...antwoorden };
  for (const vraag of vragen) {
    if (!zichtbaar(vraag, kopie)) {
      delete kopie[vraag.id];
      continue;
    }
    if (!kopie[vraag.id]) continue;
    const geldig = new Set(vraag.opties.filter((optie) => !optie.tonen || optie.tonen(kopie)).map((optie) => optie.id));
    const over = gekozen(kopie[vraag.id]).filter((id) => geldig.has(id));
    if (over.length === 0) delete kopie[vraag.id];
    else kopie[vraag.id] = over.join(",");
  }
  return kopie;
}

function indexNa(vragen: QuizVraag[], vanaf: number, antwoorden: Record<string, string>, richting: 1 | -1) {
  for (let index = vanaf; index >= 0 && index < vragen.length; index += richting) {
    if (zichtbaar(vragen[index], antwoorden)) return index;
  }
  return richting > 0 ? vragen.length : 0;
}

export function Quiz({
  vragen,
  uitslag,
}: {
  vragen: QuizVraag[];
  uitslag: (antwoorden: Record<string, string>, opnieuw: () => void) => ReactNode;
}) {
  const [stap, setStap] = useState(0);
  const [antwoorden, setAntwoorden] = useState<Record<string, string>>({});
  const [hint, setHint] = useState("");
  const kop = useRef<HTMLHeadingElement>(null);
  const klaar = stap >= vragen.length;
  const vraag = vragen[stap];
  const schoneAntwoorden = zonderVerborgen(vragen, antwoorden);
  const zichtbareIndexen = vragen
    .map((item, index) => (zichtbaar(item, schoneAntwoorden) ? index : -1))
    .filter((index) => index >= 0);
  const nummer = Math.max(1, zichtbareIndexen.indexOf(stap) + 1);
  const totaal = Math.max(1, zichtbareIndexen.length);
  const voortgang = klaar ? 100 : Math.round(((nummer - 1) / totaal) * 100);

  useEffect(() => {
    if (stap === 0) return;
    kop.current?.focus();
  }, [stap]);

  function opnieuw() {
    setStap(0);
    setAntwoorden({});
    setHint("");
  }

  function gaVerder(volgendeAntwoorden: Record<string, string>, vanaf: number) {
    const schoon = zonderVerborgen(vragen, volgendeAntwoorden);
    setAntwoorden(schoon);
    setHint("");
    setStap(indexNa(vragen, vanaf, schoon, 1));
  }

  function toggle(id: string) {
    if (!vraag?.meerdere) return;
    const huidig = new Set(gekozen(antwoorden[vraag.id]));
    if (vraag.exclusief && id === vraag.exclusief) {
      setAntwoorden((vorige) => ({ ...vorige, [vraag.id]: id }));
      setHint("");
      return;
    }
    if (vraag.exclusief) huidig.delete(vraag.exclusief);
    if (huidig.has(id)) huidig.delete(id);
    else huidig.add(id);
    const waarde = [...huidig].join(",");
    setAntwoorden((vorige) => {
      const kopie = { ...vorige };
      if (waarde) kopie[vraag.id] = waarde;
      else delete kopie[vraag.id];
      return kopie;
    });
    setHint("");
  }

  const opties = vraag?.opties.filter((optie) => !optie.tonen || optie.tonen(schoneAntwoorden)) ?? [];

  return (
    <div className="quiz-ruimte">
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm text-silver">
          <span>{klaar ? "Advies" : `Vraag ${nummer} van ${totaal}`}</span>
          <span>{voortgang}%</span>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-line/10"
          role="progressbar"
          aria-valuenow={voortgang}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Voortgang"
        >
          <div
            className="h-full rounded-full bg-brand shadow-[0_0_12px_#2EE6B8] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${voortgang}%` }}
          />
        </div>
      </div>

      {!klaar && vraag && (
        <div>
          <h2 ref={kop} tabIndex={-1} className="vraag-kop font-display text-3xl leading-tight outline-none sm:text-5xl">
            {vraag.titel}
          </h2>
          {vraag.uitleg && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-silver">{vraag.uitleg}</p>}
          <div className={`mt-6 grid gap-3 ${opties.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {opties.map((optie) => {
              const aan = gekozen(antwoorden[vraag.id]).includes(optie.id);
              return (
                <button
                  key={optie.id}
                  type="button"
                  onClick={() => {
                    if (vraag.meerdere) {
                      toggle(optie.id);
                      return;
                    }
                    gaVerder({ ...antwoorden, [vraag.id]: optie.id }, stap + 1);
                  }}
                  className={`glas min-h-28 px-5 py-5 text-left ${aan ? "border-brand shadow-[0_0_24px_rgba(46,230,184,0.45)]" : ""}`}
                  aria-pressed={aan}
                >
                  <span className="block font-display text-2xl">{optie.label}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-silver">{optie.tekst}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {vraag.meerdere && (
              <button
                type="button"
                className="knop min-h-12"
                onClick={() => {
                  if (!antwoorden[vraag.id]) {
                    setHint("Kies een antwoord. Meer dan één mag.");
                    return;
                  }
                  gaVerder(antwoorden, stap + 1);
                }}
              >
                Verder
              </button>
            )}
            {stap > 0 && (
              <button
                type="button"
                className="knop-lijn min-h-12"
                onClick={() => {
                  setHint("");
                  setStap(indexNa(vragen, stap - 1, schoneAntwoorden, -1));
                }}
              >
                Vorige vraag
              </button>
            )}
          </div>
          {hint && <p className="mt-3 text-sm text-brand-text">{hint}</p>}
        </div>
      )}

      {klaar && uitslag(schoneAntwoorden, opnieuw)}
    </div>
  );
}
