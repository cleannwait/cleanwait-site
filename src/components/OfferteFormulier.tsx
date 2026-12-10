"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { Honeypot } from "@/components/Honeypot";
import { SOORTEN, type Bedrijfssoort, valideerOfferte } from "@/lib/validatie";

type Resultaat =
  | { modus: "mail" }
  | { modus: "fallback"; whatsappUrl?: string; mailtoUrl: string }
  | { modus: "stil" };

const verplicht = <span aria-hidden="true"> *</span>;

export function OfferteFormulier() {
  const [bedrijfsnaam, setBedrijfsnaam] = useState("");
  const [naam, setNaam] = useState("");
  const [telefoon, setTelefoon] = useState("");
  const [email, setEmail] = useState("");
  const [soort, setSoort] = useState<Bedrijfssoort | "">("");
  const [aantal, setAantal] = useState("");
  const [bericht, setBericht] = useState("");
  const [cwHp, setCwHp] = useState("");
  const [fout, setFout] = useState("");
  const [bezig, setBezig] = useState(false);
  const [resultaat, setResultaat] = useState<Resultaat | null>(null);

  const resultaatKop = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (resultaat) resultaatKop.current?.focus();
  }, [resultaat]);

  async function verstuur(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (bezig) return;
    const invoer = { bedrijfsnaam, naam, telefoon, email, soort, aantal, bericht, cw_hp: cwHp };
    const gecontroleerd = valideerOfferte(invoer);
    if (!gecontroleerd.ok) {
      setFout(gecontroleerd.fout);
      return;
    }
    setFout("");
    setBezig(true);
    try {
      const response = await fetch("/api/offerte", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(invoer),
      });
      const data = (await response.json()) as { ok?: boolean; fout?: string } & Resultaat;
      if (!response.ok || !data.ok) {
        setFout(data.fout || "Versturen lukte niet.");
        return;
      }
      setResultaat(data);
    } catch {
      setFout("Versturen lukte niet. Probeer het opnieuw of mail ons.");
    } finally {
      setBezig(false);
    }
  }

  if (resultaat?.modus === "mail" || resultaat?.modus === "stil") {
    return (
      <div id="offerte" className="scroll-mt-28 rounded-2xl border border-line/10 bg-panel p-6">
        <h3 ref={resultaatKop} tabIndex={-1} className="font-display text-3xl">Aanvraag binnen</h3>
        <p className="mt-3 text-silver">We reageren met een voorstel. Geen contract voordat jij ja zegt.</p>
      </div>
    );
  }

  if (resultaat?.modus === "fallback") {
    return (
      <div id="offerte" className="scroll-mt-28 rounded-2xl border border-line/10 bg-panel p-6">
        <h3 ref={resultaatKop} tabIndex={-1} className="font-display text-3xl">Stuur de aanvraag door</h3>
        <p className="mt-3 text-silver">
          Automatisch mailen is momenteel niet beschikbaar. Open hieronder je ingevulde aanvraag en verstuur die zelf.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {resultaat.whatsappUrl && (
            <a className="knop min-h-12" href={resultaat.whatsappUrl} target="_blank" rel="noopener noreferrer">Appen via WhatsApp</a>
          )}
          <a className="knop-lijn" href={resultaat.mailtoUrl}>Open aanvraag in e-mail</a>
        </div>
      </div>
    );
  }

  return (
    <form id="offerte" onSubmit={verstuur} aria-busy={bezig} className="relative scroll-mt-28 space-y-4">
      <Honeypot value={cwHp} onChange={setCwHp} />
      <p className="text-sm text-mute">Velden met een * zijn verplicht.</p>
      <div>
        <label className="lbl" htmlFor="bedrijf">Bedrijfsnaam{verplicht}</label>
        <input id="bedrijf" className="veld" autoComplete="organization" placeholder="Studio Noord" minLength={2} maxLength={80} value={bedrijfsnaam} onChange={(event) => setBedrijfsnaam(event.target.value)} required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="lbl" htmlFor="offerte-naam">Naam{verplicht}</label>
          <input id="offerte-naam" className="veld" autoComplete="name" placeholder="Sam de Vries" minLength={2} maxLength={80} value={naam} onChange={(event) => setNaam(event.target.value)} required />
        </div>
        <div>
          <label className="lbl" htmlFor="offerte-tel">Telefoon{verplicht}</label>
          <input id="offerte-tel" className="veld" type="tel" autoComplete="tel" placeholder="06 12 34 56 78" value={telefoon} onChange={(event) => setTelefoon(event.target.value)} required />
        </div>
      </div>
      <div>
        <label className="lbl" htmlFor="offerte-email">E-mail{verplicht}</label>
        <input id="offerte-email" className="veld" type="email" autoComplete="email" placeholder="sam@example.com" maxLength={120} value={email} onChange={(event) => setEmail(event.target.value)} required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="lbl" htmlFor="soort">Type bedrijf{verplicht}</label>
          <select id="soort" className="veld" value={soort} onChange={(event) => setSoort(event.target.value as Bedrijfssoort | "")} required>
            <option value="" disabled>Kies een type</option>
            {SOORTEN.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="lbl" htmlFor="aantal">Aantal voertuigen (optioneel)</label>
          <input id="aantal" className="veld" placeholder="3 auto's en 2 busjes" maxLength={40} value={aantal} onChange={(event) => setAantal(event.target.value)} />
        </div>
      </div>
      <div>
        <label className="lbl" htmlFor="offerte-bericht">Wat heb je nodig?{verplicht}</label>
        <textarea id="offerte-bericht" className="veld min-h-32" placeholder="We zoeken maandelijks interieuronderhoud voor onze bedrijfswagens." minLength={10} maxLength={2000} value={bericht} onChange={(event) => setBericht(event.target.value)} required />
      </div>
      {fout && <p className="text-sm text-brand-text" role="alert">{fout}</p>}
      <button className="knop w-full sm:w-auto" type="submit" disabled={bezig}>
        {bezig ? "Versturen…" : "Vraag een offerte aan"}
      </button>
    </form>
  );
}
