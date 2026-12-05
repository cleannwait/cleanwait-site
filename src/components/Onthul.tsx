"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function Onthul({
  children,
  className = "",
  wacht = 0,
}: {
  children: ReactNode;
  className?: string;
  wacht?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [aan, setAan] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setAan(true);
        obs.disconnect();
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${className} ${aan ? "rise" : ""}`} style={aan ? { animationDelay: `${wacht}ms` } : undefined}>
      {children}
    </div>
  );
}
