"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { galerij } from "@/data/fotos";

export function Galerij() {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open === null) {
      if (element.open) element.close();
    } else if (!element.open) {
      element.showModal();
    }
  }, [open]);

  const foto = open === null ? null : galerij[open];

  return (
    <section id="galerij" className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <p className="kicker">04 — Galerij</p>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl">Details</h2>
        <p className="mt-4 max-w-2xl text-silver">
          Ook dit zijn voorbeeldfoto&apos;s. Ze worden vervangen door werk dat we in Dordrecht doen.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {galerij.map((item, index) => (
            <li key={item.src}>
              <button type="button" className="group block w-full text-left" onClick={() => setOpen(index)}>
                <span className="relative block aspect-[4/5] overflow-hidden bg-panel">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-2 block text-sm text-silver">{item.onderschrift}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        className="h-full w-full"
        onClose={() => setOpen(null)}
        aria-label={foto?.alt ?? "Foto"}
      >
        {foto && (
          <div className="flex h-full flex-col items-center justify-center p-4" onClick={() => setOpen(null)}>
            <div className="relative w-full max-w-3xl" onClick={(event) => event.stopPropagation()}>
              <Image src={foto.src} alt={foto.alt} width={1000} height={1250} className="h-auto max-h-[78vh] w-full object-contain" />
              <p className="mt-3 text-sm text-silver">{foto.onderschrift}</p>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  className="knop-lijn"
                  onClick={() => setOpen((waarde) => (waarde === null ? 0 : (waarde + galerij.length - 1) % galerij.length))}
                >
                  Vorige
                </button>
                <button
                  type="button"
                  className="knop-lijn"
                  onClick={() => setOpen((waarde) => (waarde === null ? 0 : (waarde + 1) % galerij.length))}
                >
                  Volgende
                </button>
                <button type="button" className="knop" onClick={() => setOpen(null)}>
                  Sluiten
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
