"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { menu } from "@/data/menu";
import { themaSleutel } from "@/lib/thema";

export function Header() {
  const pathname = usePathname();
  const [licht, setLicht] = useState(false);

  useEffect(() => {
    setLicht(document.documentElement.dataset.thema === "licht");
  }, []);

  function wisselThema() {
    const volgend = document.documentElement.dataset.thema === "licht" ? "donker" : "licht";
    document.documentElement.dataset.thema = volgend;
    setLicht(volgend === "licht");
    try {
      localStorage.setItem(themaSleutel, volgend);
    } catch {
      // De schakelaar werkt ook als de browser opslag blokkeert.
    }
  }

  return (
    <header className="donkere-balk sticky top-0 z-50 border-b border-line/15 bg-ink pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 sm:px-8 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-5">
        <Link href="/" className="my-2 flex min-h-11 min-w-0 items-center gap-2 sm:gap-3">
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl sm:h-10 sm:w-10">
            <img
              src="/logo.jpg"
              alt=""
              className="pointer-events-none absolute left-1/2 top-0 w-[138%] max-w-none -translate-x-1/2"
            />
          </span>
          <span className="truncate font-display text-sm font-bold sm:text-base">Clean&Wait</span>
        </Link>

        <div className="flex items-center gap-2 lg:col-start-3 lg:row-start-1">
          <button
            type="button"
            onClick={wisselThema}
            aria-label="Lichte modus"
            aria-pressed={licht}
            title={licht ? "Schakel naar donkere modus" : "Schakel naar lichte modus"}
            className="themaknop flex h-11 w-11 items-center justify-center rounded-full border border-line/25 text-paper hover:bg-line/10"
          >
            <svg className="thema-zon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" />
            </svg>
            <svg className="thema-maan" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
            </svg>
          </button>
          <Link href="/boeken" className="knop whitespace-nowrap">Boek nu</Link>
        </div>

        <nav aria-label="Hoofdmenu" className="col-span-2 border-t border-line/10 py-1 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:border-0 lg:py-0">
          <ul className="grid grid-cols-4 gap-1 rounded-2xl bg-line/5 p-1 lg:mx-auto lg:flex lg:w-fit lg:justify-center lg:rounded-full">
            {menu.map((link) => {
              const actief =
                link.href === "/tools"
                  ? pathname === "/tools" || pathname.startsWith("/tools/") || pathname === "/keuzehulp"
                  : pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href + "/"));
              return (
                <li key={link.href} className="min-w-0">
                  <Link
                    href={link.href}
                    aria-current={actief ? (pathname === link.href ? "page" : "location") : undefined}
                    className={`headerlink flex min-h-11 items-center justify-center rounded-full px-1 text-[0.8rem] font-semibold sm:px-2 sm:text-sm ${actief ? "text-brand-text" : "text-silver hover:bg-line/5 hover:text-paper"}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
