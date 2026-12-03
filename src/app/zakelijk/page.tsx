import Link from "next/link";
import { OfferteFormulier } from "@/components/OfferteFormulier";
import { pakketten } from "@/data/pakketten";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Meerdere auto's",
  beschrijving:
    "Meerdere auto's laten reinigen in Dordrecht? Zelfde pakketten als voor je eigen auto. Vraag een voorstel, of boek meteen.",
  pad: "/zakelijk",
});

export default function ZakelijkPage() {
  return (
    <>
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="kicker">Voor een bedrijf</p>
          <h1 className="mt-4 font-display text-4xl leading-[0.98] sm:text-6xl">
            Meerdere auto&apos;s. Eén aanspreekpunt.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-silver">
            Dezelfde beurten als voor een eigen auto. Geen aparte prijslijst. We spreken het bedrag af
            vóór we beginnen, en plannen een vast moment.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/boeken" className="knop min-h-12 w-full sm:w-auto">
              Boek nu
            </Link>
            <a href="#offerte" className="knop-lijn min-h-12 w-full sm:w-auto">
              Vraag een voorstel
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-3xl gap-8 px-5 py-14 sm:px-8">
          <article>
            <h2 className="font-display text-2xl">Dezelfde pakketten</h2>
            <ul className="mt-3 space-y-2 text-silver">
              {pakketten.map((pakket) => (
                <li key={pakket.id}>
                  {pakket.naam}: {pakket.prijs} ({pakket.prijsSoort === "vast" ? "vaste prijs" : "richtprijs"})
                </li>
              ))}
            </ul>
          </article>
          <article>
            <h2 className="font-display text-2xl">Vast moment</h2>
            <p className="mt-3 leading-relaxed text-silver">
              Wekelijks of maandelijks kan. Eén aanspreekpunt. Factuur in overleg. Er start niets tot jij ja zegt.
            </p>
          </article>
          <article>
            <h2 className="font-display text-2xl">Ophalen</h2>
            <p className="mt-3 leading-relaxed text-silver">
              In en rond Dordrecht kunnen we een auto ophalen en terugbrengen. Dat spreken we vooraf af.
            </p>
          </article>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="kicker">Voorstel</p>
          <h2 className="mt-3 font-display text-4xl">Vertel hoeveel auto&apos;s</h2>
          <p className="mt-3 mb-6 text-silver">
            We antwoorden met een voorstel. Liever meteen een moment? Boek hierboven.
          </p>
          <OfferteFormulier />
        </div>
      </section>
    </>
  );
}
