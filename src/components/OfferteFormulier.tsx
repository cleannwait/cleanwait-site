"use client";

import { FormEvent, useState } from "react";
import { Honeypot } from "@/components/Honeypot";
import { SOORTEN, type Bedrijfssoort } from "@/lib/validatie";

type Resultaat =
  | { modus: "mail" }
  | { modus: "fallback"; whatsappUrl?: string; mailtoUrl: string }
  | { modus: "stil" };

export function OfferteFormulier() {
  const [bedrijfsnaam, setBedrijfsnaam] = useState("");
  const [naam, setNaam] = useState("");
  const [telefoon, setTelefoon] = useState("");
  const [email, setEmail] = useState("");
  const [soort, setSoort] = useState<Bedrijfssoort>("Bedrijf");
  const [aantal, setAantal] = useState("");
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
      const response = await fetch("/api/offerte", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bedrijfsnaam, naam, telefoon, email, soort, aantal, bericht, cw_hp: cwHp }),
      });
      const data = (await response.json()) as { ok?: boolean; fout?: string } & Resultaat;
      if (!response.ok || !data.ok) {
        setFout(data.fout || "Versturen lukte niet.");
        return;
      }
      setResultaat(data);
    } catch {
      setFout("Versturen lukte niet. Probeer het opnieuw of app ons.");
    } finally {
      setBezig(false);
    }
  }

  if (resultaat?.modus === "mail" || resultaat?.modus === "stil") {
    return (
      <div className="rounded-2xl border border-line/10 bg-panel p-6">
        <h3 className="font-display text-3xl">Aanvraag binnen</h3>
        <p className="mt-3 text-silver">We reageren met een voorstel. Geen contract voordat jij ja zegt.</p>
      </div>
    );
  }

  if (resultaat?.modus === "fallback") {
    return (
      <div className="rounded-2xl border border-line/10 bg-panel p-6">
        <h3 className="font-display text-3xl">Stuur de aanvraag door</h3>
        <p className="mt-3 text-silver">
          De mail vanaf de site is nog niet gekoppeld. Open de ingevulde aanvraag hieronder en verstuur die zelf.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {resultaat.whatsappUrl && (
            <a className="knop min-h-12" href={resultaat.whatsappUrl} target="_blank" rel="noopener noreferrer">Appen via WhatsApp</a>
          )}
          <a className="knop-lijn" href={resultaat.mailtoUrl}>E-mail</a>
        </div>
      </div>
    );
  }

  return (
    <form id="offerte" onSubmit={verstuur} className="relative scroll-mt-28 space-y-4">
      <Honeypot value={cwHp} onChange={setCwHp} />
      <div>
        <label className="lbl" htmlFor="bedrijf">Bedrijfsnaam</label>
        <input id="bedrijf" className="veld" autoComplete="organization" value={bedrijfsnaam} onChange={(event) => setBedrijfsnaam(event.target.value)} required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="lbl" htmlFor="offerte-naam">Naam</label>
          <input id="offerte-naam" className="veld" autoComplete="name" value={naam} onChange={(event) => setNaam(event.target.value)} required />
        </div>
        <div>
          <label className="lbl" htmlFor="offerte-tel">Telefoon</label>
          <input id="offerte-tel" className="veld" type="tel" autoComplete="tel" value={telefoon} onChange={(event) => setTelefoon(event.target.value)} required />
        </div>
      </div>
      <div>
        <label className="lbl" htmlFor="offerte-email">E-mail</label>
        <input id="offerte-email" className="veld" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="lbl" htmlFor="soort">Type bedrijf</label>
          <select id="soort" className="veld" value={soort} onChange={(event) => setSoort(event.target.value as Bedrijfssoort)}>
            {SOORTEN.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="lbl" htmlFor="aantal">Aantal voertuigen</label>
          <input id="aantal" className="veld" placeholder="bijvoorbeeld 3 auto's" value={aantal} onChange={(event) => setAantal(event.target.value)} />
        </div>
      </div>
      <div>
        <label className="lbl" htmlFor="offerte-bericht">Wat heb je nodig?</label>
        <textarea id="offerte-bericht" className="veld min-h-32" value={bericht} onChange={(event) => setBericht(event.target.value)} required />
      </div>
      {fout && <p className="text-sm text-brand-text" role="alert">{fout}</p>}
      <button className="knop w-full sm:w-auto" type="submit" disabled={bezig}>
        {bezig ? "Versturen…" : "Vraag een offerte aan"}
      </button>
    </form>
  );
}
