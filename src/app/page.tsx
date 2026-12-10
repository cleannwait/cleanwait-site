import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Onthul } from "@/components/Onthul";
import { site } from "@/data/config";
import { boekbarePakketten } from "@/data/pakketten";
import { whatsappUrl } from "@/lib/tekst";

const stappen = [
  {
    nr: "01",
    titel: "Afspraak",
    tekst: "Je kiest een beurt of vraagt een voorstel. De prijs hoor je voor we beginnen.",
  },
  {
    nr: "02",
    titel: "De beurt",
    tekst: "Jij wacht of werkt in de buurt. Wij maken de auto schoon.",
  },
  {
    nr: "03",
    titel: "Klaar",
    tekst: "Je rijdt weg met een schone auto. Geen verrassing achteraf.",
  },
];

export default function HomePage() {
  const appLink = whatsappUrl("Hoi Clean&Wait, ik heb een vraag.");
  return (
    <>
      <Hero />

      <section className="border-t border-brand/30">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <Onthul>
            <p className="kicker">Onze werkwijze</p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl">Drie stappen. Verder niets.</h2>
          </Onthul>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {stappen.map((stap, index) => (
              <Onthul key={stap.nr} wacht={index * 90} className="h-full">
                <article className="glas h-full p-5 sm:p-6">
                  <p className="font-display text-sm text-mute">Stap {stap.nr}</p>
                  <p className="neon-tekst mt-2 font-display text-3xl text-brand-text">{stap.nr}</p>
                  <h3 className="mt-3 font-display text-2xl">{stap.titel}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver">{stap.tekst}</p>
                </article>
              </Onthul>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-brand/30">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <Onthul>
            <div className="home-tools glas flex flex-col gap-5 p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="kicker">Tools</p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl">Welke beurt past?</h2>
                  <p className="mt-2 max-w-lg text-silver">Lak, interieur, een pakket of een vast ritme. Elke tool eindigt met een advies.</p>
                </div>
                <Link href="/tools" className="knop min-h-12 w-full sm:w-auto">
                  Naar de tools
                </Link>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                <li><Link href="/tools/polijsten" className="text-paper underline decoration-brand-text underline-offset-4">Polijstadvies</Link></li>
                <li><Link href="/tools/interieur" className="text-paper underline decoration-brand-text underline-offset-4">Stoelen en interieur</Link></li>
                <li><Link href="/keuzehulp" className="text-paper underline decoration-brand-text underline-offset-4">Keuzehulp</Link></li>
                <li><Link href="/tools/onderhoud" className="text-paper underline decoration-brand-text underline-offset-4">Hoe vaak onderhoud?</Link></li>
              </ul>
            </div>
          </Onthul>
        </div>
      </section>

      <section className="home-prijzen border-t border-brand/30">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl">Losse beurt</h2>
            <Link href="/pakketten" className="text-sm font-semibold text-brand-text">
              Alle pakketten
            </Link>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {boekbarePakketten().map((pakket) => (
              <li key={pakket.id} className="glas p-5">
                <p className="text-sm text-silver">{pakket.naam}</p>
                <p className="neon-tekst mt-1 font-display text-4xl text-brand-text">{pakket.prijs}</p>
                <p className="mt-2 text-sm text-mute">Richtprijs. Het precieze bedrag hoor je vooraf.</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-brand/30">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-sm text-silver">
            {site.stad}. Binnenkort een eigen wachtruimte. Die is er nog niet.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a className="knop-lijn min-h-12" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            {appLink && (
              <a
                className="knop min-h-12"
                href={appLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Appen via WhatsApp
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
