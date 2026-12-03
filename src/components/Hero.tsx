import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/config";
import { whatsappUrl } from "@/lib/tekst";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at 78% 18%, rgba(225,6,19,0.22), transparent 42%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at center, black 15%, transparent 72%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <p className="kicker rise flex items-center gap-3">
            <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M7 0 L8 6 L14 7 L8 8 L7 14 L6 8 L0 7 L6 6 Z" fill="#e10613" />
            </svg>
            Autodetailing · Dordrecht
          </p>
          <h1 className="rise rise-2 mt-4 font-display text-[2.4rem] leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Professioneel schoon.
            <span className="mt-2 block text-silver">Terwijl jij wacht of werkt.</span>
          </h1>
          <p className="rise rise-3 mt-5 max-w-xl text-base leading-relaxed text-silver sm:text-lg">
            Je auto, tot in de details gereinigd. Jij blijft in de buurt. Wij leveren hem blinkend terug.
          </p>
          <div className="rise rise-4 mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/boeken" className="knop min-h-12 w-full sm:w-auto">
              Boek nu
            </Link>
            <a
              href={whatsappUrl("Hoi Clean&Wait, ik wil graag een afspraak maken.")}
              className="knop-lijn min-h-12 w-full sm:w-auto"
              target="_blank"
              rel="noopener noreferrer"
            >
              App via WhatsApp
            </a>
            <a href={`mailto:${site.email}`} className="knop-lijn min-h-12 w-full sm:w-auto">
              Mail {site.email}
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-sm">
            <div>
              <dt className="text-mute">Werkwijze</dt>
              <dd className="mt-1 text-paper">Op afspraak</dd>
            </div>
            <div>
              <dt className="text-mute">Plek</dt>
              <dd className="mt-1 text-paper">Dordrecht</dd>
            </div>
            <div>
              <dt className="text-mute">Prijs</dt>
              <dd className="mt-1 text-paper">Vooraf duidelijk</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto hidden w-full max-w-md md:block">
          <div className="glow pointer-events-none absolute -inset-8 bg-[radial-gradient(circle,rgba(225,6,19,0.35),transparent_62%)]" />
          <Image
            src="/logo.jpg"
            alt="Logo van Clean&Wait"
            width={720}
            height={720}
            priority
            className="relative h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
