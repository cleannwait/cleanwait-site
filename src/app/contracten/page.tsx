import Link from "next/link";
import { logoBron } from "@/data/logo";
import { Acties } from "@/components/Acties";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Contracten",
  beschrijving:
    "Vaste afspraak voor je eigen auto in Dordrecht. Voordeliger dan een losse beurt. Het bedrag spreken we vooraf af.",
  pad: "/contracten",
});

export default function ContractenPage() {
  return (
    <article className="relative overflow-hidden">
      <img src={logoBron} alt="" className="pointer-events-none absolute -right-8 top-6 w-48 rounded-full opacity-[0.14] sm:w-72" />
      <div className="relative mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="kicker">Particulier</p>
        <h1 className="mt-3 font-display text-4xl leading-tight sm:text-6xl">
          Contracten voor <span className="neon-tekst text-brand-text">particuliere klanten</span>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-silver">
          Kom je vaker terug, dan spreken we een vaste afspraak af. Die is voordeliger dan steeds een losse beurt.
          Het precieze bedrag hoor je vooraf.
        </p>

        <div className="mt-10 space-y-8">
          <section>
            <h2 className="font-display text-2xl">Hoe vaak</h2>
            <p className="mt-2 leading-relaxed text-silver">
              Elke maand, of om de paar maanden. Jij kiest het ritme. Wij zetten het vast in de agenda. Een voorstel voor
              dat ritme krijg je bij{" "}
              <Link href="/tools/onderhoud" className="text-paper underline decoration-brand underline-offset-4">
                Hoe vaak onderhoud?
              </Link>
              , onder Tools.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl">Wat er in zit</h2>
            <p className="mt-2 leading-relaxed text-silver">
              In principe dezelfde beurt als een los pakket: de complete reiniging, of een glansbeurt.
              Wat precies meedoet, spreken we vooraf af.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl">De prijs</h2>
            <p className="mt-2 leading-relaxed text-silver">
              Geen bedrag op deze pagina. Een vast contract is lager dan een eenmalige beurt.
              Hoeveel lager, dat rekenen we per auto uit. Je hoort het voor we beginnen. Geen verrassing achteraf.
            </p>
          </section>
        </div>

        <div className="mt-10">
          <Acties bericht="Hoi Fresh Ride Lab, ik wil een vast contract voor mijn auto bespreken." />
        </div>
      </div>
    </article>
  );
}
