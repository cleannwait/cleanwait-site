import { PolijstTool } from "@/components/tools/PolijstTool";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Polijstadvies",
  beschrijving: "Acht vragen over je lak. Je ziet of één polijststap, een correctie, kleien of een beschermlaag past.",
  pad: "/tools/polijsten",
});

export default function PolijstPagina() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="kicker">Tools</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">Polijstadvies</h1>
      <p className="mt-4 max-w-2xl text-silver">
        Over swirls, krassen, wasstraat en de laag erna. We beloven niet dat elke kras weggaat.
      </p>
      <div className="mt-10">
        <PolijstTool />
      </div>
    </article>
  );
}
