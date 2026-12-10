import Link from "next/link";
import { OnderhoudTool } from "@/components/tools/OnderhoudTool";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Hoe vaak onderhoud?",
  beschrijving: "Hoe vaak een auto terug moet voor een vaste beurt. Zonder bedrag: dat spreken we vooraf af.",
  pad: "/tools/onderhoud",
});

export default function OnderhoudPagina() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="kicker">Tools</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">Hoe vaak onderhoud?</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-silver">
        Vragen over waar de auto staat, hoe vaak je rijdt en wat erop komt. Je ziet een ritme. Het bedrag van een contract
        staat niet op de site.
      </p>
      <p className="mt-3 text-sm text-mute">
        <Link href="/tools" className="font-semibold text-paper underline decoration-brand-text underline-offset-4">
          Alle tools
        </Link>
      </p>
      <div className="mt-10">
        <OnderhoudTool />
      </div>
    </article>
  );
}
