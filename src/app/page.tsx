import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Onthul } from "@/components/Onthul";
import { site } from "@/data/config";
import { boekbarePakketten } from "@/data/pakketten";
import { toolKaarten } from "@/data/tools";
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
    tekst: "Wij maken het voertuig schoon, en polijsten of verzorgen het als dat nodig is.",
  },
  {
    nr: "03",
    titel: "Klaar",
    tekst: "Je rijdt weg met een schone auto. Geen verrassing achteraf.",
  },
];

export default function HomePage() {
  const appLink = whatsappUrl(`Hoi ${site.naam}, ik heb een vraag.`);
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
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="kicker">Tools</p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl">Welke beurt past?</h2>
                  <p className="mt-2 max-w-lg text-silver">
                    Weet je het niet, start de keuzehulp. Weet je het wel, kies lak, de binnenkant of een vast ritme.
                  </p>
                </div>
                <Link href="/keuzehulp" className="knop min-h-12 w-full sm:w-auto">
                  Start de keuzehulp
                </Link>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {toolKaarten
                  .filter((tool) => !tool.hoofd)
                  .map((tool) => (
                    <li key={tool.href}>
                      <Link href={tool.href} className="text-paper underline decoration-brand-text underline-offset-4">
                        {tool.titel}
                      </Link>
                    </li>
                  ))}
                <li>
                  <Link href="/tools" className="text-paper underline decoration-brand-text underline-offset-4">
                    Alle tools
                  </Link>
                </li>
              </ul>
            </div>
          </Onthul>
        </div>
      </section>

      <section className="home-prijzen border-t border-brand/30">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl">Richtprijzen</h2>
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
            {site.stad}. Auto&apos;s, busjes, motoren en scooters.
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
