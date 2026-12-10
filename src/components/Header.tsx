"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { menu } from "@/data/menu";
import { site } from "@/data/config";
import { whatsappUrl } from "@/lib/tekst";

export function Header() {
  const appLink = whatsappUrl("Hoi Clean&Wait, ik wil graag een afspraak maken.");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuKnop = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open || !header.current) return;
    const buitenMenu = [...document.body.children].filter(
      (element): element is HTMLElement =>
        element instanceof HTMLElement && element !== header.current && !element.inert,
    );
    const eerdereOverflow = document.body.style.overflow;
    buitenMenu.forEach((element) => { element.inert = true; });
    document.body.style.overflow = "hidden";

    const bedienMenu = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        menuKnop.current?.focus();
      }
      if (event.key !== "Tab") return;
      const acties = header.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!acties?.length) return;
      const eerste = acties[0];
      const laatste = acties[acties.length - 1];
      if (event.shiftKey && document.activeElement === eerste) {
        event.preventDefault();
        laatste.focus();
      } else if (!event.shiftKey && document.activeElement === laatste) {
        event.preventDefault();
        eerste.focus();
      }
    };
    window.addEventListener("keydown", bedienMenu);
    return () => {
      buitenMenu.forEach((element) => { element.inert = false; });
      document.body.style.overflow = eerdereOverflow;
      window.removeEventListener("keydown", bedienMenu);
    };
  }, [open]);

  return (
    <header ref={header} className="sticky top-0 z-50">
      <div className={`${open ? "fixed inset-x-0 top-0 z-[70]" : ""} border-b border-brand/40 bg-black/90 backdrop-blur-md`}>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
          <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <span className="relative h-11 w-11 shrink-0 overflow-hidden shadow-[0_0_16px_rgba(225,6,19,0.55)]">
              <img
                src="/logo.jpg"
                alt=""
                className="pointer-events-none absolute left-1/2 top-0 w-[138%] max-w-none -translate-x-1/2"
              />
            </span>
            <span className="truncate font-display text-lg tracking-wide">Clean&Wait</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link href="/boeken" className="knop min-h-12 px-3 py-2 text-sm sm:px-4" onClick={() => setOpen(false)}>
              Boek nu
            </Link>
            <button
              ref={menuKnop}
              type="button"
              className="flex h-12 w-12 items-center justify-center border border-brand/70 shadow-[0_0_16px_rgba(225,6,19,0.45)]"
              aria-expanded={open}
              aria-controls={open ? "hoofdmenu" : undefined}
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
      </div>

      {open && (
        <nav
          id="hoofdmenu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-black px-6 pb-12 pt-20"
          aria-label="Hoofdmenu"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(225,6,19,0.28),transparent_46%)]" />
          <div className="streep top-24" />
          <ul className="relative mx-auto flex w-full max-w-3xl flex-col">
            {menu.map((link, index) => {
              const actief = pathname === link.href;
              return (
                <li
                  key={link.href}
                  className="menu-in border-b border-brand/25"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <Link
                    href={link.href}
                    className={`block py-2.5 font-display text-4xl transition sm:py-3 sm:text-5xl ${
                      actief ? "neon-tekst text-brand" : "text-paper hover:text-brand hover:drop-shadow-[0_0_16px_rgba(225,6,19,0.85)]"
                    }`}
                    aria-current={actief ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="menu-in relative mx-auto mt-6 grid w-full max-w-3xl gap-3 sm:grid-cols-2" style={{ animationDelay: "420ms" }}>
            <Link href="/keuzehulp" className="knop-lijn min-h-12" onClick={() => setOpen(false)}>
              Welk pakket past bij jou?
            </Link>
            <Link href="/boeken" className="knop min-h-12" onClick={() => setOpen(false)}>
              Boek nu
            </Link>
            {appLink && (
              <a
                className="knop-lijn min-h-12"
                href={appLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Appen via WhatsApp
              </a>
            )}
            <a className="knop-lijn min-h-12" href={`mailto:${site.email}`}>
              Mail ons
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
