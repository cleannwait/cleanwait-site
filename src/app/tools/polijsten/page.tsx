import Link from "next/link";
import { PolijstTool } from "@/components/tools/PolijstTool";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Polijstadvies",
  beschrijving: "Vragen over je lak. Je ziet of wassen genoeg is, of dat één polijststap, een correctie, kleien of een beschermlaag past.",
  pad: "/tools/polijsten",
});

export default function PolijstPagina() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="kicker">Tools</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">Polijstadvies</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-silver">
        Vragen over swirls, krassen, de wasstraat en de laag erna. Niet elke kras gaat weg. Lak is eindig.
      </p>
      <p className="mt-3 text-sm text-mute">
        <Link href="/tools" className="font-semibold text-paper underline decoration-brand-text underline-offset-4">
          Alle tools
        </Link>
      </p>
      <div className="mt-10">
        <PolijstTool />
      </div>
    </article>
  );
}
