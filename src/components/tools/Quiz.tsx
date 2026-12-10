"use client";

import { useState, type ReactNode } from "react";

export type QuizOptie = { id: string; label: string; tekst: string };

export type QuizVraag = {
  id: string;
  titel: string;
  opties: QuizOptie[];
};

export function Quiz({
  vragen,
  uitslag,
}: {
  vragen: QuizVraag[];
  uitslag: (antwoorden: Record<string, string>, opnieuw: () => void) => ReactNode;
}) {
  const [stap, setStap] = useState(0);
  const [antwoorden, setAntwoorden] = useState<Record<string, string>>({});
  const klaar = stap >= vragen.length;
  const vraag = vragen[stap];
  const voortgang = klaar ? 100 : Math.round((stap / vragen.length) * 100);

  function opnieuw() {
    setStap(0);
    setAntwoorden({});
  }

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm text-silver">
          <span>{klaar ? "Klaar" : `Vraag ${stap + 1} van ${vragen.length}`}</span>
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
            className="h-full rounded-full bg-brand shadow-[0_0_12px_#e10613] transition-[width] duration-300"
            style={{ width: `${voortgang}%` }}
          />
        </div>
      </div>

      {!klaar && vraag && (
        <div>
          <h2 className="font-display text-3xl sm:text-5xl">{vraag.titel}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {vraag.opties.map((optie) => {
              const gekozen = antwoorden[vraag.id] === optie.id;
              return (
                <button
                  key={optie.id}
                  type="button"
                  onClick={() => {
                    setAntwoorden((huidig) => ({ ...huidig, [vraag.id]: optie.id }));
                    setStap((huidig) => huidig + 1);
                  }}
                  className={`glas min-h-28 px-5 py-5 text-left ${gekozen ? "border-brand shadow-[0_0_24px_rgba(225,6,19,0.45)]" : ""}`}
                  aria-pressed={gekozen}
                >
                  <span className="block font-display text-2xl">{optie.label}</span>
                  <span className="mt-1 block text-sm text-silver">{optie.tekst}</span>
                </button>
              );
            })}
          </div>
          {stap > 0 && (
            <button type="button" className="knop-lijn mt-6 min-h-12" onClick={() => setStap((huidig) => huidig - 1)}>
              Vorige vraag
            </button>
          )}
        </div>
      )}

      {klaar && uitslag(antwoorden, opnieuw)}
    </div>
  );
}
