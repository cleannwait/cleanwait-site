import Link from "next/link";
import { Onthul } from "@/components/Onthul";
import { toolKaarten } from "@/data/tools";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Tools",
  beschrijving:
    "Kies een hulp van Clean&Wait. De keuzehulp wijst een beurt aan. Daarnaast is er advies voor lak, interieur en onderhoud.",
  pad: "/tools",
});

export default function ToolsPage() {
  const hoofd = toolKaarten.find((tool) => tool.hoofd);
  const rest = toolKaarten.filter((tool) => !tool.hoofd);

  return (
    <article className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_center,rgba(225,6,19,0.2),transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="kicker">Tools</p>
        <h1 className="mt-3 max-w-3xl text-balance font-display text-4xl leading-tight sm:text-6xl">Wat heeft de auto nodig?</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-silver">
          Weet je het niet, start dan bovenaan. Weet je het wel, kies lak, de binnenkant of een vast ritme. Clean&Wait voert
          de beurt uit in Dordrecht.
        </p>
        {hoofd && (
          <Onthul className="mt-10">
            <Link href={hoofd.href} className="glas block border-brand p-6 shadow-[0_0_28px_rgba(225,6,19,0.28)] sm:p-8">
              <span className="kicker">{hoofd.kicker}</span>
              <span className="mt-3 block font-display text-4xl leading-tight sm:text-5xl">Weet je niet wat je nodig hebt?</span>
              <span className="mt-3 block max-w-2xl text-silver">{hoofd.tekst}</span>
              <span className="knop mt-6 min-h-12">Start de keuzehulp</span>
            </Link>
          </Onthul>
        )}
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {rest.map((tool, index) => (
            <li key={tool.href}>
              <Onthul wacht={index * 80} className="h-full">
                <Link href={tool.href} className="glas flex h-full flex-col p-6">
                  {tool.kicker ? <span className="kicker">{tool.kicker}</span> : null}
                  <span className={`${tool.kicker ? "mt-3" : ""} font-display text-3xl leading-tight`}>{tool.titel}</span>
                  <span className="mt-3 text-silver">{tool.tekst}</span>
                  <span className="mt-6 text-sm font-semibold text-brand-text">Start</span>
                </Link>
              </Onthul>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
