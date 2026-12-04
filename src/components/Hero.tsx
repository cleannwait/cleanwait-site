import Image from "next/image";
import { Acties } from "@/components/Acties";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src="/fotos/deur-na.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_30%] opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/88 to-black/70" />
      <img
        src="/logo.jpg"
        alt=""
        className="pointer-events-none absolute -right-6 top-6 hidden w-56 opacity-[0.18] sm:block"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="kicker">Autodetailing · Dordrecht</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.92] tracking-tight sm:text-7xl">
          Schoon.
          <span className="mt-1 block text-silver">Terwijl jij wacht.</span>
        </h1>
        <p className="mt-5 max-w-md text-base text-silver sm:text-lg">
          Je auto professioneel gereinigd. Jij blijft in de buurt.
        </p>
        <div className="mt-7">
          <Acties />
        </div>
      </div>
    </section>
  );
}
