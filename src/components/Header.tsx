"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { icoonBron, logoBreedBron } from "@/data/logo";
import { menu } from "@/data/menu";
import { site } from "@/data/config";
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
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 sm:px-8 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-x-5">
        <Link href="/" aria-label={site.naam} className="my-2 flex min-h-11 min-w-0 items-center gap-2 sm:gap-3">
          <img
            src={icoonBron}
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 shrink-0 rounded-full object-cover sm:hidden"
          />
          <span className="truncate font-display text-sm font-bold sm:hidden">{site.naam}</span>
          <img
            src={logoBreedBron}
            alt=""
            width={292}
            height={40}
            className="hidden h-9 w-auto max-w-full object-contain sm:block lg:h-10"
          />
        </Link>

        <div className="flex items-center gap-2 xl:col-start-3 xl:row-start-1">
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

        <nav aria-label="Hoofdmenu" className="col-span-2 border-t border-line/10 py-1 xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:border-0 xl:py-0">
          <ul className="grid grid-cols-4 gap-1 rounded-2xl bg-line/5 p-1 xl:mx-auto xl:flex xl:w-fit xl:justify-center xl:rounded-full">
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
