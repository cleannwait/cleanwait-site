import Link from "next/link";
import { VoorNaSchuif } from "@/components/VoorNa";
import { motorruimte } from "@/data/fotos";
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
          Eerst de beurten. Daarna losse behandelingen, per onderdeel. Twee hebben een richtprijs: Particulier compleet en
          1-staps glans / polijsten. De rest is prijs op aanvraag. Het bedrag hoor je voor we beginnen.
        </p>
        <p className="mt-4 max-w-2xl text-silver">
          Twijfel je?{" "}
          <Link href="/keuzehulp" className="font-semibold text-paper underline decoration-brand-text underline-offset-4">
            Start de keuzehulp
          </Link>
          . Die staat bij Tools en wijst een beurt aan.
        </p>
        <div className="mt-12 space-y-14">
          {categorieen.map((categorie, index) => {
            const vorige = categorieen[index - 1];
            const toonLos = categorie.los && !vorige?.los;
            const Kop = categorie.los ? "h3" : "h2";
            const KaartKop = categorie.los ? "h4" : "h3";
            return (
            <div key={categorie.id}>
              {toonLos && (
                <div className="mb-10">
                  <h2 className="font-display text-3xl sm:text-4xl">Losse behandelingen</h2>
                  <p className="mt-2 max-w-2xl text-silver">
                    Eén gerichte behandeling. Los, of bovenop een beurt. Een beurt staat hierboven en komt hier niet nog een keer.
                  </p>
                </div>
              )}
              <Kop className="font-display text-3xl sm:text-4xl">{categorie.label}</Kop>
              <p className="mt-2 max-w-2xl text-silver">{categorie.tekst}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {pakkettenIn(categorie.id).map((pakket) => (
                  <article
                    key={pakket.id}
                    id={pakket.id}
                    className={`glas flex scroll-mt-48 flex-col p-5 sm:p-7 ${pakket.id === "motor" ? "md:col-span-2" : ""}`}
                  >
                    <KaartKop className="font-display text-3xl leading-tight">{pakket.naam}</KaartKop>
                    {pakket.id === "motor" && (
                      <div className="mt-5">
                        <VoorNaSchuif
                          set={motorruimte}
                          verhouding="2000 / 1124"
                          sizes="(max-width: 768px) calc(100vw - 2.5rem), 1100px"
                          vlakClassName="relative w-full touch-none select-none overflow-hidden bg-black outline-none ring-brand focus-visible:ring-2"
                          handvatClassName="absolute top-1/2 -ml-6 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-brand bg-black text-white shadow-[0_0_18px_rgba(46,230,184,0.75)]"
                        />
                        <p className="mt-2 text-sm text-mute">Sleep of veeg over de foto. Met het toetsenbord: pijltjes links en rechts.</p>
                      </div>
                    )}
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
                      <Link href={`/boeken?pakket=${pakket.id}`} className="knop mt-6 min-h-12">
                        Boek nu
                      </Link>
                    ) : (
                      <a
                        className="knop-lijn mt-6 min-h-12"
                        href={whatsappUrl(`Hoi Fresh Ride Lab, wat kost ${pakket.naam}?`) ?? mailtoUrl("Prijs aanvragen", `Hoi Fresh Ride Lab, wat kost ${pakket.naam}?`)}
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
