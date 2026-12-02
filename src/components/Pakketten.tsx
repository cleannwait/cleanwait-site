import Link from "next/link";
import { pakketten } from "@/data/pakketten";
import { duurLabel } from "@/lib/duur";

export function Pakketten() {
  return (
    <section id="pakketten" className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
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
        <div className="mt-10">
          {pakketten.map((pakket) => (
            <article key={pakket.id} className="border-b border-white/10 py-8 transition hover:bg-white/[0.02]">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-2xl">
                  <p className="kicker">{pakket.voor}</p>
                  <h3 className="mt-2 font-display text-3xl">{pakket.naam}</h3>
                  <p className="mt-2 text-silver">{pakket.kort}</p>
                </div>
                <div className="sm:text-right">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-mute">
                    {pakket.prijsSoort === "vast" ? "Vaste prijs" : "Richtprijs"}
                  </p>
                  <p className="font-display text-4xl">{pakket.prijs}</p>
                  <p className="mt-1 text-sm text-mute">{duurLabel(pakket.duurMinuten)}</p>
                </div>
              </div>
              <ul className="mt-5 grid gap-2 text-sm text-silver sm:grid-cols-2">
                {pakket.punten.map((punt) => (
                  <li key={punt} className="flex gap-2">
                    <span className="text-brand" aria-hidden="true">–</span>
                    <span>{punt}</span>
                  </li>
                ))}
              </ul>
              <Link href={`/boeken?pakket=${pakket.id}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                Plan dit pakket <span className="text-brand">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
