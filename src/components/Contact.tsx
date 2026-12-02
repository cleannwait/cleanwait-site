"use client";

import { FormEvent, useState } from "react";
import { openingsregels, site } from "@/data/config";
import { whatsappUrl } from "@/lib/tekst";
import { Honeypot } from "@/components/Honeypot";

type Resultaat =
  | { modus: "mail" }
  | { modus: "fallback"; whatsappUrl: string; mailtoUrl: string }
  | { modus: "stil" };

export function Contact() {
  const [naam, setNaam] = useState("");
  const [email, setEmail] = useState("");
  const [bericht, setBericht] = useState("");
  const [cwHp, setCwHp] = useState("");
  const [fout, setFout] = useState("");
  const [bezig, setBezig] = useState(false);
  const [resultaat, setResultaat] = useState<Resultaat | null>(null);

  async function verstuur(event: FormEvent) {
    event.preventDefault();
    setFout("");
    setBezig(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ naam, email, bericht, cw_hp: cwHp }),
      });
      const data = (await response.json()) as { ok?: boolean; fout?: string } & Resultaat;
      if (!response.ok || !data.ok) {
        setFout(data.fout || "Versturen lukte niet. Probeer het opnieuw of app ons.");
        return;
      }
      setResultaat(data);
    } catch {
      setFout("Versturen lukte niet. Probeer het opnieuw of app ons.");
    } finally {
      setBezig(false);
    }
  }

  return (
    <section id="contact" className="border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="kicker">05 — Contact</p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Zeg het maar</h2>
          <p className="mt-4 max-w-md text-silver">
            Een vraag over een pakket, een bus of een moment dat niet in de planner past? Stuur een bericht.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            <li>
              <a className="text-paper underline decoration-brand underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="text-paper underline decoration-brand underline-offset-4" href={whatsappUrl("Hoi Clean&Wait, ik heb een vraag.")} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
            <li className="text-silver">{site.stad}, {site.regio}</li>
            {openingsregels().map((regel) => (
              <li key={regel.dagen} className="capitalize text-silver">
                {regel.dagen} {regel.uren}
              </li>
            ))}
          </ul>
        </div>

        <div aria-live="polite">
          {resultaat?.modus === "mail" || resultaat?.modus === "stil" ? (
            <div className="border border-white/10 bg-panel p-6">
              <h3 className="font-display text-3xl">Bericht ontvangen</h3>
              <p className="mt-3 text-silver">We lezen het en reageren via e-mail.</p>
            </div>
          ) : resultaat?.modus === "fallback" ? (
            <div className="border border-white/10 bg-panel p-6">
              <h3 className="font-display text-3xl">Stuur het zelf even door</h3>
              <p className="mt-3 text-silver">
                De mail vanaf de site is nog niet gekoppeld. Je bericht staat klaar in WhatsApp of in je e-mailprogramma.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a className="knop" href={resultaat.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <a className="knop-lijn" href={resultaat.mailtoUrl}>E-mail</a>
              </div>
            </div>
          ) : (
            <form onSubmit={verstuur} className="relative space-y-4">
              <Honeypot value={cwHp} onChange={setCwHp} />
              <div>
                <label className="lbl" htmlFor="contact-naam">Naam</label>
                <input id="contact-naam" className="veld" autoComplete="name" value={naam} onChange={(event) => setNaam(event.target.value)} required />
              </div>
              <div>
                <label className="lbl" htmlFor="contact-email">E-mail</label>
                <input id="contact-email" className="veld" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>
              <div>
                <label className="lbl" htmlFor="contact-bericht">Bericht</label>
                <textarea id="contact-bericht" className="veld min-h-36" value={bericht} onChange={(event) => setBericht(event.target.value)} required />
              </div>
              {fout && <p className="text-sm text-brand" role="alert">{fout}</p>}
              <button className="knop w-full sm:w-auto" type="submit" disabled={bezig}>
                {bezig ? "Versturen…" : "Verstuur"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
