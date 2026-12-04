"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { menu } from "@/data/menu";
import { site } from "@/data/config";
import { whatsappUrl } from "@/lib/tekst";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const sluit = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", sluit);
    return () => window.removeEventListener("keydown", sluit);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative h-11 w-11 shrink-0 overflow-hidden">
            <img
              src="/logo.jpg"
              alt=""
              className="pointer-events-none absolute left-1/2 top-0 w-[138%] max-w-none -translate-x-1/2"
            />
          </span>
          <span className="truncate font-display text-lg tracking-wide">Clean&Wait</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link href="/boeken" className="knop min-h-12 px-3 py-2 text-sm sm:px-4">
            Boek nu
          </Link>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center border border-white/20"
            aria-expanded={open}
            aria-controls="hoofdmenu"
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            onClick={() => setOpen((waarde) => !waarde)}
          >
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-white transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-white transition ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-white transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="hoofdmenu"
          className="fixed inset-0 z-50 flex flex-col bg-black px-6 pb-10 pt-5"
          aria-label="Hoofdmenu"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-lg">Menu</span>
            <button
              type="button"
              className="flex h-12 w-12 items-center justify-center border border-white/20"
              aria-label="Menu sluiten"
              onClick={() => setOpen(false)}
            >
              <span className="relative block h-3.5 w-5">
                <span className="absolute left-0 top-1.5 h-0.5 w-5 rotate-45 bg-white" />
                <span className="absolute left-0 top-1.5 h-0.5 w-5 -rotate-45 bg-white" />
              </span>
            </button>
          </div>
          <ul className="mt-8 flex flex-col">
            {menu.map((link) => {
              const actief = pathname === link.href;
              return (
                <li key={link.href} className="border-b border-white/10">
                  <Link
                    href={link.href}
                    className={`block py-4 font-display text-4xl sm:text-5xl ${actief ? "text-brand" : "text-paper"}`}
                    aria-current={actief ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:max-w-sm">
            <Link href="/boeken" className="knop min-h-12" onClick={() => setOpen(false)}>
              Boek nu
            </Link>
            <a
              className="knop-lijn min-h-12"
              href={whatsappUrl("Hoi Clean&Wait, ik wil graag een afspraak maken.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Appen via WhatsApp
            </a>
            <a className="knop-lijn min-h-12" href={`mailto:${site.email}`}>
              Mail ons
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
