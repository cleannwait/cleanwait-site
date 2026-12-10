"use client";

import { FormEvent, useState } from "react";
import { Honeypot } from "@/components/Honeypot";

type Resultaat =
  | { modus: "mail" }
  | { modus: "fallback"; whatsappUrl?: string; mailtoUrl: string }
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
    <section id="bericht" className="border-t border-line/10">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-display text-3xl">Stuur een bericht</h2>
          <p className="mt-3 text-silver">Een vraag over een pakket of een moment dat niet in de planner past.</p>
        </div>
        <div aria-live="polite">
          {resultaat?.modus === "mail" || resultaat?.modus === "stil" ? (
            <div className="rounded-2xl border border-line/10 bg-panel p-6">
              <h3 className="font-display text-3xl">Bericht ontvangen</h3>
              <p className="mt-3 text-silver">We lezen het en reageren via e-mail.</p>
            </div>
          ) : resultaat?.modus === "fallback" ? (
            <div className="rounded-2xl border border-line/10 bg-panel p-6">
              <h3 className="font-display text-3xl">Stuur het zelf even door</h3>
              <p className="mt-3 text-silver">
                De mail vanaf de site is nog niet gekoppeld. Open het ingevulde bericht hieronder en verstuur het zelf.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {resultaat.whatsappUrl && (
                  <a className="knop min-h-12" href={resultaat.whatsappUrl} target="_blank" rel="noopener noreferrer">Appen via WhatsApp</a>
                )}
                <a className="knop-lijn" href={resultaat.mailtoUrl}>E-mail</a>
              </div>
            </div>
          ) : (
            <form onSubmit={verstuur} className="relative space-y-4">
              <Honeypot value={cwHp} onChange={setCwHp} />
              <div>
                <label className="lbl" htmlFor="contact-naam">Naam</label>
                <input id="contact-naam" className="veld" autoComplete="name" placeholder="Bijv. Sam de Vries" value={naam} onChange={(event) => setNaam(event.target.value)} required />
              </div>
              <div>
                <label className="lbl" htmlFor="contact-email">E-mail</label>
                <input id="contact-email" className="veld" type="email" autoComplete="email" placeholder="Bijv. sam@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>
              <div>
                <label className="lbl" htmlFor="contact-bericht">Bericht</label>
                <textarea id="contact-bericht" className="veld min-h-36" placeholder="Bijv. Hebben jullie zaterdag plek voor een interieurreiniging?" value={bericht} onChange={(event) => setBericht(event.target.value)} required />
              </div>
              {fout && <p className="text-sm text-brand-text" role="alert">{fout}</p>}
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
