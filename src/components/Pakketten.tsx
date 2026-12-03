import Link from "next/link";
import { pakketten } from "@/data/pakketten";
import { duurLabel } from "@/lib/duur";

export function Pakketten() {
  return (
    <section id="pakketten" className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="kicker">02 — Pakketten &amp; prijzen</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight sm:text-5xl">
              Kies wat de auto nodig heeft
            </h2>
          </div>
          <span className="hidden font-display text-sm text-white/30 sm:block">02</span>
        </div>
        <p className="mt-5 max-w-2xl text-silver">
          Prijzen met een streepje zijn richtprijzen. Formaat, vervuiling en staat bepalen het
          precieze bedrag. Dat spreken we af vóór we starten.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {pakketten.map((pakket) => (
            <article key={pakket.id} className="flex flex-col border border-white/10 bg-panel p-5 sm:p-7">
              <p className="kicker">{pakket.voor}</p>
              <h3 className="mt-2 font-display text-3xl leading-tight">{pakket.naam}</h3>
              <p className="mt-3 font-display text-4xl">{pakket.prijs}</p>
              <p className="mt-1 text-sm text-mute">
                {pakket.prijsSoort === "vast" ? "Vaste prijs" : "Richtprijs"} · {duurLabel(pakket.duurMinuten)}
              </p>
              <p className="mt-4 text-silver">{pakket.kort}</p>
              <ul className="mt-4 space-y-2 text-sm text-silver">
                {pakket.punten.map((punt) => (
                  <li key={punt} className="flex gap-2">
                    <span className="text-brand" aria-hidden="true">–</span>
                    <span>{punt}</span>
                  </li>
                ))}
              </ul>
              <Link href={`/boeken?pakket=${pakket.id}`} className="knop mt-6 min-h-12 w-full sm:mr-0 max-sm:w-[calc(100%-3.5rem)]">
                Boek nu
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
