"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/config";
import { whatsappUrl } from "@/lib/tekst";

const links = [
  { href: "/#concept", label: "Het idee" },
  { href: "/#pakketten", label: "Pakketten" },
  { href: "/#resultaat", label: "Resultaat" },
  { href: "/zakelijk", label: "Zakelijk" },
  { href: "/#contact", label: "Contact" },
];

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

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-[4.5rem] sm:px-8">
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

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Hoofdmenu">
          {links.map((link) => {
            const actief = link.href === "/zakelijk" && pathname === "/zakelijk";
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide ${actief ? "text-white" : "text-silver hover:text-white"}`}
                aria-current={actief ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/boeken" className="knop px-3 py-2 text-sm sm:px-4">
            Boek nu
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-white/15 lg:hidden"
            aria-expanded={open}
            aria-controls="mobiel-menu"
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            onClick={() => setOpen((waarde) => !waarde)}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-white transition ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span className={`absolute left-0 top-1.5 h-px w-5 bg-white transition ${open ? "opacity-0" : ""}`} />
              <span
                className={`absolute left-0 h-px w-5 bg-white transition ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobiel-menu" className="border-t border-white/10 bg-black px-5 py-6 lg:hidden" aria-label="Mobiel menu">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-3 font-display text-3xl"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-4 flex flex-col gap-3">
              <a className="knop min-h-12 w-full" href={whatsappUrl("Hoi Clean&Wait, ik wil graag een afspraak maken.")} target="_blank" rel="noopener noreferrer">
                App via WhatsApp
              </a>
              <a className="knop-lijn min-h-12 w-full" href={`mailto:${site.email}`}>
                Mail ons
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
