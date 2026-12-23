import Link from "next/link";
import { OfferteFormulier } from "@/components/OfferteFormulier";
import { Acties } from "@/components/Acties";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Zakelijk",
  beschrijving:
    "Personenauto's en werkbusjes in Dordrecht, op een vast ritme. Geen prijs op de site: je krijgt eerst een voorstel.",
  pad: "/zakelijk",
});

export default function ZakelijkPage() {
  return (
    <article className="relative overflow-hidden border-b border-line/10">
      <img src="/fotos/deur-na.webp" alt="" className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-1/3 rounded-4xl object-cover opacity-20 lg:block" />
      <div className="relative mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="kicker">Voor bedrijven</p>
        <h1 className="neon-tekst mt-3 font-display text-4xl leading-tight text-brand-text sm:text-6xl">Zakelijk</h1>
        <p className="mt-5 text-lg leading-relaxed text-silver">
          Personenauto&apos;s en werkbusjes of bedrijfsbussen, op een ritme dat bij het werk past.
          Op deze pagina staan geen prijzen. Je krijgt eerst een voorstel. Twijfel je wat een auto nodig heeft? De{" "}
          <Link href="/keuzehulp" className="text-paper underline decoration-brand underline-offset-4">
            keuzehulp
          </Link>{" "}
          staat bij Tools. Een bedrijf krijgt daarna alsnog een voorstel.
        </p>

        <div className="mt-10 space-y-8">
          <section>
            <h2 className="font-display text-2xl">Hoe vaak</h2>
            <p className="mt-2 leading-relaxed text-silver">
              Wekelijks, om de week of maandelijks. Dat spreken we af. Eén aanspreekpunt.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl">Welke voertuigen</h2>
            <p className="mt-2 leading-relaxed text-silver">Personenauto&apos;s en werkbusjes of bedrijfsbussen.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl">Wat we doen bij een auto</h2>
            <p className="mt-2 leading-relaxed text-silver">
              Interieur en buitenkant, of een glansbeurt als de lak dof is. Stof, vlekken en aanslag gaan eraf.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl">Wat we doen bij een werkbus</h2>
            <p className="mt-2 leading-relaxed text-silver">
              Cabine, deuren en de buitenkant. De laadruimte doen we als je dat wilt. Vuil en stof gaan eraf.
              Schade repareren we niet. Gescheurd vinyl blijft gescheurd.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl">De prijs</h2>
            <p className="mt-2 leading-relaxed text-silver">
              Die hangt af van het aantal voertuigen, hoe vies ze zijn en hoe vaak we komen.
              Je hoort het bedrag in het voorstel, voordat we starten.
            </p>
          </section>
        </div>

        <div className="mt-10">
          <Acties bericht="Hoi Fresh Ride Lab, ik wil een voorstel voor mijn auto's of werkbusjes." />
        </div>

        <div className="mt-14">
          <h2 className="font-display text-3xl">Vraag een voorstel</h2>
          <p className="mt-2 mb-6 text-silver">Zeg hoeveel voertuigen, hoe vaak, en of het auto&apos;s, busjes of allebei zijn.</p>
          <OfferteFormulier />
        </div>
      </div>
    </article>
  );
}
