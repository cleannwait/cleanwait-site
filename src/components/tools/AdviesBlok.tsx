"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AanbodKaarten, OpnieuwKnop } from "@/components/tools/AanbodKaarten";
import type { Advies } from "@/lib/advies";

export function AdviesBlok({ advies, opnieuw }: { advies: Advies; opnieuw: () => void }) {
  const kop = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    kop.current?.focus();
  }, [advies.titel, advies.ondertitel]);

  return (
    <div className="advies-in">
      <p className="kicker">{advies.kicker}</p>
      <h2
        ref={kop}
        tabIndex={-1}
        className="vraag-kop mt-3 max-w-4xl text-balance font-display text-5xl leading-[0.95] tracking-tight text-brand-text outline-none neon-tekst sm:text-6xl"
      >
        {advies.titel}
      </h2>
      {advies.ondertitel && <p className="mt-4 max-w-2xl font-display text-2xl leading-tight sm:text-3xl">{advies.ondertitel}</p>}
      {advies.toonHoofdprijs && advies.prijs && (
        <p className="mt-5 font-display text-4xl text-paper">{advies.prijs}</p>
      )}
      {advies.prijsToelichting && <p className="mt-2 max-w-2xl text-sm text-mute">{advies.prijsToelichting}</p>}

      <dl className="mt-8 max-w-2xl space-y-6">
        <Uitleg term="Waarom" tekst={advies.waarom} />
        <Uitleg term="Wat er gebeurt" tekst={advies.gebeurt} />
        <Uitleg term="Wat het niet doet" tekst={advies.niet} />
      </dl>

      <div className="mt-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-text">Volgende stap</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {advies.stappen.map((stap) =>
            stap.href.startsWith("/") ? (
              <Link key={stap.href + stap.label} href={stap.href} className={`${stap.primair ? "knop" : "knop-lijn"} min-h-12`}>
                {stap.label}
              </Link>
            ) : (
              <a key={stap.href + stap.label} href={stap.href} className={`${stap.primair ? "knop" : "knop-lijn"} min-h-12`}>
                {stap.label}
              </a>
            ),
          )}
        </div>
      </div>

      {advies.extraIds.length > 0 && (
        <div className="mt-12">
          <h3 className="font-display text-2xl sm:text-3xl">Aanvulling</h3>
          <p className="mt-2 max-w-2xl text-silver">Dit komt erbij. Het vervangt de beurt hierboven niet.</p>
          <AanbodKaarten ids={advies.extraIds} toonPrijs={advies.toonPrijs} alsAanvulling />
        </div>
      )}

      <div className="mt-8">
        <OpnieuwKnop onClick={opnieuw} />
      </div>
    </div>
  );
}

function Uitleg({ term, tekst }: { term: string; tekst: string }) {
  if (!tekst) return null;
  return (
    <div>
      <dt className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-text">{term}</dt>
      <dd className="mt-2 text-lg leading-relaxed text-silver">{tekst}</dd>
    </div>
  );
}
