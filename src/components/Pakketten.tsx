import Link from "next/link";
import { categorieen, pakkettenIn, prijsSoortLabel, type Pakket } from "@/data/pakketten";
import { duurLabel } from "@/lib/duur";
import { mailtoUrl, whatsappUrl } from "@/lib/tekst";

function toelichting(pakket: Pakket): string {
  if (pakket.prijsSoort === "aanvraag") return "Het bedrag hoor je voor we beginnen.";
  if (pakket.duurMinuten > 0) return `${prijsSoortLabel(pakket)} · ${duurLabel(pakket.duurMinuten)}`;
  return prijsSoortLabel(pakket);
}

export function Pakketten() {
  return (
    <section id="pakketten" className="border-t border-line/10">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-24">
        <p className="kicker">Pakketten</p>
        <h1 className="mt-4 max-w-xl font-display text-4xl leading-tight sm:text-5xl">Kies wat de auto nodig heeft</h1>
        <p className="mt-5 max-w-2xl text-silver">
          Twee beurten hebben een prijs: 1-staps glans / polijsten en Particulier compleet. Dat zijn richtprijzen. De rest is
          prijs op aanvraag. Het bedrag hoor je voor we beginnen. Geen verrassing achteraf.
        </p>
        <div className="mt-12 space-y-14">
          {categorieen.map((categorie) => (
            <div key={categorie.id}>
              <h2 className="font-display text-3xl sm:text-4xl">{categorie.label}</h2>
              <p className="mt-2 max-w-2xl text-silver">{categorie.tekst}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {pakkettenIn(categorie.id).map((pakket) => (
                  <article key={pakket.id} id={pakket.id} className="glas flex scroll-mt-24 flex-col p-5 sm:p-7">
                    <p className="kicker">{pakket.voor}</p>
                    <h3 className="mt-2 font-display text-3xl leading-tight">{pakket.naam}</h3>
                    <p className={`mt-3 font-display text-4xl ${pakket.prijsSoort === "aanvraag" ? "text-paper" : "neon-tekst text-brand-text"}`}>
                      {pakket.prijs}
                    </p>
                    <p className="mt-1 text-sm text-mute">{toelichting(pakket)}</p>
                    <p className="mt-4 text-silver">{pakket.kort}</p>
                    <ul className="mt-4 space-y-2 text-sm text-silver">
                      {pakket.punten.map((punt) => (
                        <li key={punt} className="flex gap-2">
                          <span className="text-brand-text" aria-hidden="true">–</span>
                          <span>{punt}</span>
                        </li>
                      ))}
                    </ul>
                    {pakket.boekbaar ? (
                      <Link href={`/boeken?pakket=${pakket.id}`} className="knop mt-6 min-h-12 max-sm:w-[calc(100%-3.5rem)]">
                        Boek nu
                      </Link>
                    ) : (
                      <a
                        className="knop-lijn mt-6 min-h-12 max-sm:w-[calc(100%-3.5rem)]"
                        href={whatsappUrl(`Hoi Clean&Wait, wat kost ${pakket.naam}?`) ?? mailtoUrl("Prijs aanvragen", `Hoi Clean&Wait, wat kost ${pakket.naam}?`)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Vraag de prijs
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
