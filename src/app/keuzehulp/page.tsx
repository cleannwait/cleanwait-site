import Link from "next/link";
import { Keuzehulp } from "@/components/Keuzehulp";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Keuzehulp",
  beschrijving: "Een paar vragen. Daarna zie je welke beurt past, waarom, en of je boekt, de prijs vraagt of een voorstel aanvraagt.",
  pad: "/keuzehulp",
});

export default function KeuzehulpPage() {
  return (
    <article className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_center,rgba(46,230,184,0.2),transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="kicker">Tools</p>
        <h1 className="mt-3 max-w-3xl text-balance font-display text-4xl leading-tight sm:text-6xl">Welk pakket past bij jou?</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-silver">
          Een paar vragen. Daarna zie je de beurt, waarom die past, en wat je daarna doet.
        </p>
        <p className="mt-3 text-sm text-mute">
          <Link href="/tools" className="font-semibold text-paper underline decoration-brand-text underline-offset-4">
            Alle tools
          </Link>
        </p>
        <div className="mt-10">
          <Keuzehulp />
        </div>
      </div>
    </article>
  );
}
