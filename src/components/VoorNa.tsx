"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { voorNa, type VoorNaSet } from "@/data/fotos";

export function VoorNa({ kop = true }: { kop?: boolean }) {
  const [actief, setActief] = useState(0);
  const set = voorNa[actief] ?? voorNa[0];

  return (
    <section id="resultaat" className="border-t border-line/10">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        {kop && (
          <>
            <p className="kicker">Voor en na</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Sleep de lijn</h2>
          </>
        )}
        <p className="mt-4 max-w-2xl text-silver">
          Zelfde plek, vóór en na de reiniging. Sleep of veeg over de foto.
        </p>
        <div className="mt-6">
          <VoorNaSchuif set={set} />
        </div>
        {voorNa.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Kies een vergelijking">
            {voorNa.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === actief}
                className={`min-h-12 rounded-full px-5 text-sm ${index === actief ? "bg-brand text-white" : "border border-line/15 text-silver"}`}
                onClick={() => setActief(index)}
              >
                {item.titel}
              </button>
            ))}
          </div>
        )}
        {set.noot && <p className="mt-3 max-w-xl text-sm text-silver">{set.noot}</p>}
        <p className="mt-2 text-sm text-mute">Met het toetsenbord: pijltjes links en rechts.</p>
      </div>
    </section>
  );
}

export function VoorNaSchuif({
  set,
  verhouding,
  sizes = "(max-width: 768px) 100vw, 576px",
  vlakClassName = "relative mx-auto aspect-[3/4] w-full max-w-xl touch-none select-none overflow-hidden bg-panel outline-none ring-brand focus-visible:ring-2",
  handvatClassName = "absolute top-1/2 -ml-6 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black text-white",
}: {
  set: VoorNaSet;
  verhouding?: string;
  sizes?: string;
  vlakClassName?: string;
  handvatClassName?: string;
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-mute">
        <span>Voor</span>
        <span className="text-brand-text">Na</span>
      </div>
      <Vergelijker
        set={set}
        verhouding={verhouding}
        sizes={sizes}
        vlakClassName={vlakClassName}
        handvatClassName={handvatClassName}
      />
    </div>
  );
}

function Vergelijker({
  set,
  verhouding,
  sizes,
  vlakClassName,
  handvatClassName,
}: {
  set: VoorNaSet;
  verhouding?: string;
  sizes: string;
  vlakClassName: string;
  handvatClassName: string;
}) {
  const vlak = useRef<HTMLDivElement>(null);
  const sleep = useRef(false);
  const [pos, setPos] = useState(58);

  useEffect(() => {
    setPos(58);
  }, [set.id]);

  const naar = (clientX: number) => {
    const el = vlak.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    setPos((x / rect.width) * 100);
  };

  return (
    <div
      ref={vlak}
      className={vlakClassName}
      style={verhouding ? { aspectRatio: verhouding } : undefined}
      role="slider"
      tabIndex={0}
      aria-label={`Vergelijk voor en na: ${set.titel}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      aria-valuetext={`${Math.round(pos)} procent voor-foto zichtbaar`}
      onPointerDown={(event) => {
        sleep.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        naar(event.clientX);
      }}
      onPointerMove={(event) => {
        if (!sleep.current) return;
        naar(event.clientX);
      }}
      onPointerUp={(event) => {
        sleep.current = false;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      }}
      onPointerCancel={() => {
        sleep.current = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          setPos((waarde) => Math.max(2, waarde - 4));
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          setPos((waarde) => Math.min(98, waarde + 4));
        }
      }}
    >
      <Image src={set.after} alt={set.altAfter} fill sizes={sizes} className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={set.before} alt={set.altBefore} fill sizes={sizes} className="object-cover" draggable={false} />
      </div>
      <div className="pointer-events-none absolute inset-y-0 z-10" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -ml-px w-0.5 bg-white" />
        <div className={handvatClassName}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M7 4 L3 9 L7 14 M11 4 L15 9 L11 14" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </div>
      </div>
      <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-white/50" />
      <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-white/50" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-white/50" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-white/50" />
    </div>
  );
}
