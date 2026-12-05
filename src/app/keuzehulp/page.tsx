import { Keuzehulp } from "@/components/Keuzehulp";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Keuzehulp",
  beschrijving:
    "Acht vragen over je auto. Je ziet welke beurt past: particulier, een contract of een zakelijk voorstel.",
  pad: "/keuzehulp",
});

export default function KeuzehulpPage() {
  return (
    <article className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_center,rgba(225,6,19,0.2),transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="kicker">Keuzehulp</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">Welk pakket past bij jou?</h1>
        <p className="mt-4 max-w-2xl text-silver">
          Acht vragen over binnen, buiten, lak en hoe vaak je terugkomt. Een contract en een zakelijk voorstel hebben geen
          bedrag op de site. Andere prijzen komen uit het aanbod. Wat nog niet vaststaat, is prijs op aanvraag.
        </p>
        <div className="mt-10">
          <Keuzehulp />
        </div>
      </div>
    </article>
  );
}
