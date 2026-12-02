import Link from "next/link";
import { OfferteFormulier } from "@/components/OfferteFormulier";
import { getPakket } from "@/data/pakketten";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Zakelijk detailing",
  beschrijving:
    "Vaste tarieven en flexibel plannen voor autodealers, bouwbedrijven met bussen en rijscholen in Dordrecht. Vraag een offerte aan.",
  pad: "/zakelijk",
});

const doelgroepen = [
  {
    titel: "Autodealers",
    tekst: "Showroomauto's en inruilers die er verkoopklaar uit moeten, zonder dat ze een dag stilstaan.",
  },
  {
    titel: "Bouw en bussen",
    tekst: "Bedrijfsbussen die modder zien, maar wel netjes bij de klant aankomen.",
  },
  {
    titel: "Rijscholen",
    tekst: "Lesauto's tussen twee lessen door, fris voor de volgende leerling.",
  },
];

export default function ZakelijkPage() {
  const b2b = getPakket("b2b-snel");
  return (
    <>
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="kicker">Voor bedrijven</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[0.98] sm:text-6xl">
            Je wagenpark presentabel. Zonder dat het stilstaat.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-silver">
            Voor autodealers, bouwbedrijven met bedrijfsbussen en rijscholen in en rond Dordrecht.
            Vaste prijs, een ritme dat jullie past, en desnoods halen we de auto op.
          </p>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-6xl gap-px bg-white/10 sm:grid-cols-3">
          {doelgroepen.map((item) => (
            <article key={item.titel} className="bg-black px-5 py-8 sm:px-8">
              <h2 className="font-display text-2xl">{item.titel}</h2>
              <p className="mt-3 text-sm leading-relaxed text-silver">{item.tekst}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div className="space-y-8">
            <article>
              <h2 className="font-display text-3xl">Vaste tarieven</h2>
              <p className="mt-3 leading-relaxed text-silver">
                Een afgesproken prijs per auto of per bus. Geen verrassing per beurt.
                {b2b ? ` ${b2b.naam} is ${b2b.prijs} voor een onderhoudsbeurt in- en exterieur van ongeveer twee uur.` : ""}{" "}
                Afwijkende formaten spreken we vooraf af.
              </p>
            </article>
            <article>
              <h2 className="font-display text-3xl">Contracten</h2>
              <p className="mt-3 leading-relaxed text-silver">
                Wekelijks, tweewekelijks of maandelijks. Eén aanspreekpunt en vaste momenten.
                Facturatie regelen we in overleg. Er gaat niets in tot jij akkoord bent.
              </p>
            </article>
            <article>
              <h2 className="font-display text-3xl">Ophalen en terugbrengen</h2>
              <p className="mt-3 leading-relaxed text-silver">
                In en rond Dordrecht kunnen we een auto of bus ophalen en terugbrengen.
                Dat plannen we samen, zodat jouw mensen niet hoeven te wachten.
              </p>
            </article>
            <article>
              <h2 className="font-display text-3xl">Flexibel inplannen</h2>
              <p className="mt-3 leading-relaxed text-silver">
                Vroeg, vóór de eerste rit. Tussen twee lessen door. Of aan het eind van de dag.
                Jij geeft de vensters, wij schuiven in.
              </p>
            </article>
          </div>
          <div>
            <p className="kicker">Offerte</p>
            <h2 className="mt-3 font-display text-4xl">Vertel wat er rondrijdt</h2>
            <p className="mt-3 mb-6 text-silver">
              We antwoorden met een voorstel. Liever meteen een los moment?{" "}
              <Link href="/boeken?pakket=b2b-snel" className="text-paper underline decoration-brand underline-offset-4">
                Boek {b2b?.naam ?? "B2B Snel"}
              </Link>
              .
            </p>
            <OfferteFormulier />
          </div>
        </div>
      </section>
    </>
  );
}
