import type { ReactNode } from "react";
import Link from "next/link";
import { uitloggen } from "@/app/medewerkers/actions";
import { opslagActief } from "@/lib/staff/store";

const links = [
  { href: "/medewerkers", label: "Vandaag" },
  { href: "/medewerkers/afspraken", label: "Afspraken" },
  { href: "/medewerkers/klanten", label: "Klanten" },
  { href: "/medewerkers/aanvragen", label: "Aanvragen" },
];

export function Schil({ naam, children }: { naam: string; children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <div className="border-b border-line/10 bg-ink">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 text-sm">
          <span className="font-display text-base">Medewerkers</span>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="min-h-11 inline-flex items-center text-silver hover:text-paper">
              {link.label}
            </Link>
          ))}
          <form action={uitloggen} className="ml-auto">
            <button type="submit" className="knop-lijn min-h-11 text-mute hover:text-paper">
              Uitloggen ({naam})
            </button>
          </form>
        </div>
      </div>
      {!opslagActief() && (
        <p className="bg-brand/15 px-4 py-3 text-sm text-paper">
          Opslag staat uit. Wat je nu invult blijft niet bewaard op de live site. Zet in Vercel een gratis Redis aan
          (Storage → Create → Redis). Daarna Redeploy.
        </p>
      )}
      <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
    </div>
  );
}
