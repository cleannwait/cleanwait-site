import Link from "next/link";
import { site } from "@/data/config";
import { whatsappUrl } from "@/lib/tekst";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(225,6,19,0.22),transparent_36%)]" />
      <div className="streep top-8" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[auto_1fr] lg:gap-14 lg:py-20">
        <div className="rise glow logo-sweep mx-auto w-52 sm:w-64 lg:mx-0 lg:w-72">
          <img src="/logo.jpg" alt="Clean&Wait, monogram CW" className="w-full" />
        </div>
        <div>
          <p className="kicker rise rise-2">Autodetailing · {site.stad}</p>
          <h1 className="rise rise-2 mt-4 font-display text-5xl leading-[0.92] tracking-tight sm:text-7xl">
            Schoon.
            <span className="neon-tekst mt-1 block text-brand">Terwijl jij wacht.</span>
          </h1>
          <div className="lijn-groei mt-5 h-px w-40 bg-brand shadow-[0_0_12px_#e10613]" />
          <p className="rise rise-3 mt-5 max-w-md text-base text-silver sm:text-lg">
            Je auto professioneel gereinigd. Jij blijft in de buurt.
          </p>
          <div className="rise rise-4 mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/boeken" className="knop min-h-12 w-full sm:w-auto">
              Boek nu
            </Link>
            <Link href="/keuzehulp" className="knop-lijn min-h-12 w-full sm:w-auto">
              Keuzehulp
            </Link>
            <a
              href={whatsappUrl("Hoi Clean&Wait, ik wil graag een afspraak maken.")}
              className="knop-lijn min-h-12 w-full sm:w-auto"
              target="_blank"
              rel="noopener noreferrer"
            >
              Appen via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
