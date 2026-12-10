import Link from "next/link";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Tools",
  beschrijving:
    "Korte vragen over lak, interieur, een pakket of een vast ritme. Het advies wijst naar een echte beurt van Clean&Wait.",
  pad: "/tools",
});

const tools = [
  {
    href: "/tools/polijsten",
    kicker: "Lak",
    titel: "Polijstadvies",
    tekst: "Swirls, doffe lak, wasstraat en de laag erna. Eén stap, een correctie, of eerst kleien.",
  },
  {
    href: "/tools/interieur",
    kicker: "Binnen",
    titel: "Stoelen en interieur",
    tekst: "Stof of leer, vlekken, geur, huisdieren en rook. Van opfrissen tot extractie.",
  },
  {
    href: "/keuzehulp",
    kicker: "Pakket",
    titel: "Keuzehulp",
    tekst: "Particulier, een contract of zakelijk. Met een concretere beurt erbij.",
  },
  {
    href: "/tools/onderhoud",
    kicker: "Ritme",
    titel: "Hoe vaak onderhoud?",
    tekst: "Hoe vaak terugkomen. Zonder bedrag: dat spreken we af.",
  },
];

export default function ToolsPage() {
  return (
    <article className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_center,rgba(225,6,19,0.2),transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="kicker">Tools</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">Wat heeft de auto nodig?</h1>
        <p className="mt-4 max-w-2xl text-silver">
          Elke tool stelt een reeks vragen. Je krijgt een advies, de reden, en een knop naar die beurt. Alleen twee beurten
          hebben al een prijs. De rest is prijs op aanvraag.
        </p>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {tools.map((tool) => (
            <li key={tool.href}>
              <Link href={tool.href} className="glas flex h-full flex-col p-6">
                <span className="kicker">{tool.kicker}</span>
                <span className="mt-3 font-display text-3xl">{tool.titel}</span>
                <span className="mt-3 text-silver">{tool.tekst}</span>
                <span className="mt-6 text-sm font-semibold text-brand-text">Start</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
