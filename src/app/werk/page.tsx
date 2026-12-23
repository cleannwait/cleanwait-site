import Link from "next/link";
import { Acties } from "@/components/Acties";
import { VoorNa } from "@/components/VoorNa";
import { site } from "@/data/config";
import { reviews } from "@/data/reviews";
import { whatsappUrl } from "@/lib/tekst";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Resultaten",
  beschrijving: "Voor- en nafoto's van Fresh Ride Lab in Dordrecht. Nog geen reviews online.",
  pad: "/werk",
});

export default function WerkPage() {
  const appLink = whatsappUrl("Hoi Fresh Ride Lab, ik wil een korte review sturen.");
  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 sm:pt-20">
        <p className="kicker">Resultaten</p>
        <h1 className="mt-3 font-display text-4xl leading-tight sm:text-6xl">Voor en na</h1>
        <p className="mt-4 max-w-xl text-silver">Echte foto&apos;s van uitgevoerde beurten. Sleep de lijn om voor en na te vergelijken.</p>
      </div>
      <VoorNa kop={false} />

      <section className="border-t border-line/10">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="font-display text-3xl sm:text-4xl">Reviews</h2>
          {reviews.length === 0 ? (
            <div className="glas mt-5 border-dashed p-6">
              <p className="font-display text-2xl">Nog geen reviews online. Jij kunt de eerste zijn.</p>
              <p className="mt-3 leading-relaxed text-silver">
                Tevreden over een beurt? Stuur ons een kort bericht.
                We plaatsen alleen echte reacties, en alleen als jij dat wilt. Geen verzonnen cijfers.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
                <a className="knop-lijn min-h-12" href={`mailto:${site.email}?subject=Review`}>
                  Mail ons
                </a>
              </div>
            </div>
          ) : (
            <ul className="mt-6 space-y-4">
              {reviews.map((review) => (
                <li key={`${review.naam}-${review.datum}`} className="border border-line/10 p-5">
                  <p className="text-paper">{review.tekst}</p>
                  <p className="mt-3 text-sm text-mute">
                    {review.naam} · {review.datum}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-6 text-sm text-mute">
            Nieuwe foto&apos;s komen op deze pagina. Een afspraak maak je via{" "}
            <Link href="/boeken" className="text-paper underline decoration-brand underline-offset-4">
              Boek nu
            </Link>
            .
          </p>
          <div className="mt-8">
            <Acties />
          </div>
        </div>
      </section>
    </>
  );
}
