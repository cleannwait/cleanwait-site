import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { pakketten } from "@/data/pakketten";

const tegels = [
  {
    href: "/pakketten",
    titel: "Pakketten",
    tekst: "Twee beurten. De prijs hoor je vooraf.",
    foto: "/fotos/stoel-na.webp",
  },
  {
    href: "/contracten",
    titel: "Contracten",
    tekst: "Vaker langs. Voordeliger dan een losse beurt.",
    foto: "",
  },
  {
    href: "/zakelijk",
    titel: "Zakelijk",
    tekst: "Auto's en werkbusjes, op een vast ritme.",
    foto: "/fotos/deur-na.webp",
  },
  {
    href: "/werk",
    titel: "Werk",
    tekst: "Voor en na. Nog geen reviews online.",
    foto: "/fotos/stoel-voor.webp",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-px bg-white/10 sm:grid-cols-2">
          {tegels.map((tegel) => (
            <Link key={tegel.href} href={tegel.href} className="group relative min-h-36 overflow-hidden bg-black px-5 py-8 sm:px-8">
              {tegel.foto ? (
                <Image src={tegel.foto} alt="" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover opacity-30 transition duration-500 group-hover:opacity-45" />
              ) : null}
              <span className="relative block">
                <span className="font-display text-3xl">{tegel.titel}</span>
                <span className="mt-2 block max-w-xs text-sm text-silver">{tegel.tekst}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="text-sm text-mute">Losse beurt</p>
            <ul className="mt-1 flex flex-col gap-1 sm:flex-row sm:gap-6">
              {pakketten.map((pakket) => (
                <li key={pakket.id} className="text-paper">
                  <span className="text-silver">{pakket.naam}</span>{" "}
                  <span className="font-display text-xl">{pakket.prijs}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/pakketten" className="text-sm font-semibold text-brand">
            Bekijk de pakketten
          </Link>
        </div>
      </section>
      <p className="mx-auto max-w-6xl px-5 py-6 text-sm text-mute sm:px-8">
        Binnenkort: onze eigen wachtruimte. Die is er nog niet.{" "}
        <Link href="/contact" className="text-paper underline decoration-brand underline-offset-4">
          Contact
        </Link>
      </p>
    </>
  );
}
