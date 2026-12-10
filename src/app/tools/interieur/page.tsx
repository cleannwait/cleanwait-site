import Link from "next/link";
import { InterieurTool } from "@/components/tools/InterieurTool";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Stoelen en interieur",
  beschrijving: "Vragen over stof, leer, vlekken, geur en huisdieren. Het advies wijst een echte interieurbeurt aan.",
  pad: "/tools/interieur",
});

export default function InterieurPagina() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="kicker">Tools</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">Stoelen en interieur</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-silver">
        Vragen over stof, leer, vlekken, geur, dieren en rook. Het advies noemt alleen behandelingen die we echt doen.
      </p>
      <p className="mt-3 text-sm text-mute">
        <Link href="/tools" className="font-semibold text-paper underline decoration-brand-text underline-offset-4">
          Alle tools
        </Link>
      </p>
      <div className="mt-10">
        <InterieurTool />
      </div>
    </article>
  );
}
