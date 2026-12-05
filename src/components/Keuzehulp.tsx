"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Wie = "particulier" | "zakelijk";
type Wat = "binnen" | "buiten" | "allebei";
type Vies = "licht" | "normaal" | "flink";
type Vaak = "eenmalig" | "regelmatig";
type AanbodId = "glans" | "compleet" | "contract" | "zakelijk";

type Antwoorden = {
  wie?: Wie;
  wat?: Wat;
  vies?: Vies;
  vaak?: Vaak;
};

const vragen: {
  sleutel: keyof Antwoorden;
  titel: string;
  opties: { id: string; label: string; tekst: string }[];
}[] = [
  {
    sleutel: "wie",
    titel: "Voor wie is het?",
    opties: [
      { id: "particulier", label: "Particulier", tekst: "Je eigen auto." },
      { id: "zakelijk", label: "Zakelijk", tekst: "Auto's of werkbusjes van het bedrijf." },
    ],
  },
  {
    sleutel: "wat",
    titel: "Wat wil je?",
    opties: [
      { id: "binnen", label: "Binnen", tekst: "Stoelen, matten, dashboard." },
      { id: "buiten", label: "Buiten, glans", tekst: "Lak polijsten, meer glans." },
      { id: "allebei", label: "Allebei", tekst: "Binnen én buiten." },
    ],
  },
  {
    sleutel: "vies",
    titel: "Hoe vies is het?",
    opties: [
      { id: "licht", label: "Licht", tekst: "Stof en een doffe plek." },
      { id: "normaal", label: "Normaal", tekst: "Gebruikssporen, hier en daar vlekken." },
      { id: "flink", label: "Flink", tekst: "Aanslag, veel vuil of doffe lak." },
    ],
  },
  {
    sleutel: "vaak",
    titel: "Hoe vaak?",
    opties: [
      { id: "eenmalig", label: "Eenmalig", tekst: "Eén beurt." },
      { id: "regelmatig", label: "Regelmatig", tekst: "Vaker terug, op een vast ritme." },
    ],
  },
];

const aanbod: {
  id: AanbodId;
  naam: string;
  prijs: string;
  duur: string;
  inbegrepen: string[];
  href: string;
  knop: string;
}[] = [
  {
    id: "glans",
    naam: "1-staps glans / polijsten",
    prijs: "€125–150",
    duur: "Ongeveer 3 uur",
    inbegrepen: ["Eén stap polijsten", "Lak krijgt glans terug", "Geen interieurbeurt"],
    href: "/boeken?pakket=glans",
    knop: "Boek nu",
  },
  {
    id: "compleet",
    naam: "Particulier compleet",
    prijs: "€140–195",
    duur: "Ongeveer 3 uur",
    inbegrepen: ["Binnen en buiten", "Naden, velgen, dashboard", "Prijs hangt af van formaat en staat"],
    href: "/boeken?pakket=particulier",
    knop: "Boek nu",
  },
  {
    id: "contract",
    naam: "Contract",
    prijs: "Op aanvraag",
    duur: "Vast ritme, tijd spreken we af",
    inbegrepen: ["Zelfde soort beurt als een los pakket", "Voordeliger dan steeds los", "Het bedrag hoor je vooraf"],
    href: "/contracten",
    knop: "Bekijk contracten",
  },
  {
    id: "zakelijk",
    naam: "Zakelijk",
    prijs: "Voorstel op maat",
    duur: "Ritme spreken we af",
    inbegrepen: ["Personenauto's en werkbusjes", "Eén aanspreekpunt", "Geen prijs op de site"],
    href: "/zakelijk",
    knop: "Vraag een voorstel",
  },
];

function kies(antwoorden: Antwoorden): AanbodId {
  if (antwoorden.wie === "zakelijk") return "zakelijk";
  if (antwoorden.vaak === "regelmatig") return "contract";
  if (antwoorden.wat === "buiten") return "glans";
  return "compleet";
}

function reden(antwoorden: Antwoorden, id: AanbodId): string {
  if (id === "zakelijk") {
    return "Voor een bedrijf maken we een voorstel. Daar staat geen bedrag op deze site.";
  }
  if (id === "contract") {
    return "Je wilt vaker terug. Een contract is voordeliger dan steeds een losse beurt. Het bedrag spreken we vooraf af.";
  }
  if (id === "glans") {
    const extra = antwoorden.vies === "flink" ? " Bij een doffe lak zit de prijs eerder aan de bovenkant." : "";
    return `Je wilt glans op de lak, eenmalig. Dat is de polijstbeurt.${extra}`;
  }
  const extra = antwoorden.vies === "flink" ? " Bij flink vuil rekenen we dat vooraf mee." : "";
  return `Je wilt de auto van binnen, of binnen én buiten, in één beurt.${extra}`;
}

export function Keuzehulp() {
  const [stap, setStap] = useState(0);
  const [antwoorden, setAntwoorden] = useState<Antwoorden>({});
  const klaar = stap >= vragen.length;
  const adviesId = useMemo(() => (klaar ? kies(antwoorden) : null), [klaar, antwoorden]);
  const advies = aanbod.find((item) => item.id === adviesId);
  const vraag = vragen[stap];
  const voortgang = klaar ? 100 : Math.round((stap / vragen.length) * 100);

  function kiesOptie(id: string) {
    if (!vraag) return;
    setAntwoorden((huidig) => ({ ...huidig, [vraag.sleutel]: id }));
    setStap((huidig) => huidig + 1);
  }

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm text-silver">
          <span>{klaar ? "Klaar" : `Vraag ${stap + 1} van ${vragen.length}`}</span>
          <span>{voortgang}%</span>
        </div>
        <div className="mt-2 h-2 bg-white/10" role="progressbar" aria-valuenow={voortgang} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-brand shadow-[0_0_12px_#e10613] transition-[width] duration-300" style={{ width: `${voortgang}%` }} />
        </div>
      </div>

      {!klaar && vraag && (
        <div>
          <h2 className="font-display text-3xl sm:text-5xl">{vraag.titel}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {vraag.opties.map((optie) => {
              const gekozen = antwoorden[vraag.sleutel] === optie.id;
              return (
                <button
                  key={optie.id}
                  type="button"
                  onClick={() => kiesOptie(optie.id)}
                  className={`glas min-h-28 px-5 py-5 text-left ${gekozen ? "border-brand shadow-[0_0_24px_rgba(225,6,19,0.45)]" : ""}`}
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

      {klaar && advies && (
        <div>
          <p className="kicker">Ons advies</p>
          <h2 className="neon-tekst mt-2 font-display text-4xl text-brand sm:text-5xl">{advies.naam}</h2>
          <p className="mt-3 font-display text-3xl">{advies.prijs}</p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-silver">{reden(antwoorden, advies.id)}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href={advies.href} className="knop min-h-12">
              {advies.knop}
            </Link>
            <button
              type="button"
              className="knop-lijn min-h-12"
              onClick={() => {
                setStap(0);
                setAntwoorden({});
              }}
            >
              Opnieuw
            </button>
          </div>

          <h3 className="mt-12 font-display text-2xl sm:text-3xl">Naast elkaar</h3>
          <p className="mt-2 text-silver">Het advies licht op. De andere opties blijven zichtbaar.</p>
          <div className="mt-6 grid gap-4 lg:grid-cols-4">
            {aanbod.map((item) => {
              const aanbevolen = item.id === advies.id;
              return (
                <article
                  key={item.id}
                  className={`glas flex flex-col p-5 ${aanbevolen ? "border-brand shadow-[0_0_28px_rgba(225,6,19,0.45)]" : "opacity-80"}`}
                >
                  {aanbevolen ? <p className="kicker">Advies</p> : <p className="text-xs uppercase tracking-[0.2em] text-mute">Optie</p>}
                  <h4 className="mt-2 font-display text-2xl leading-tight">{item.naam}</h4>
                  <p className={`mt-3 font-display text-2xl ${aanbevolen ? "neon-tekst text-brand" : ""}`}>{item.prijs}</p>
                  <p className="mt-2 text-sm text-mute">{item.duur}</p>
                  <ul className="mt-4 space-y-2 text-sm text-silver">
                    {item.inbegrepen.map((punt) => (
                      <li key={punt}>{punt}</li>
                    ))}
                  </ul>
                  <Link href={item.href} className={`${aanbevolen ? "knop" : "knop-lijn"} mt-5 min-h-12`}>
                    {item.knop}
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
