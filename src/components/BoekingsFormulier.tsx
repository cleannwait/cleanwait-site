"use client";

import { FormEvent, useEffect, useRef, useState, type ReactNode } from "react";
import { DateTime } from "luxon";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { boekbarePakketten, getPakket } from "@/data/pakketten";
import { duurLabel } from "@/lib/duur";
import { MaandAgenda } from "@/components/MaandAgenda";
import type { Dag } from "@/lib/slots";
import { Honeypot } from "@/components/Honeypot";
import { VOERTUIGEN, type Voertuig } from "@/lib/validatie";

type AgendaData = {
  ok: boolean;
  fout?: string;
  configured: boolean;
  agendaFout: boolean;
  dagen: Dag[];
};
type Resultaat =
  | { modus: "agenda"; wanneer: string; samenvatting: string; emailVerstuurd: boolean; email?: string }
  | { modus: "fallback"; reden?: string; wanneer: string; samenvatting: string; whatsappUrl?: string; mailtoUrl: string }
  | { modus: "stil" };

export function BoekingsFormulier() {
  const params = useSearchParams();
  const gevraagd = params.get("pakket") ?? "";
  const gevonden = getPakket(gevraagd);
  const startPakket = gevonden?.boekbaar ? gevonden.id : "";

  const [stap, setStap] = useState(startPakket ? 2 : 1);
  const [pakketId, setPakketId] = useState(startPakket);
  const [dagen, setDagen] = useState<Dag[] | null>(null);
  const [laden, setLaden] = useState(false);
  const [configured, setConfigured] = useState(false);
  const [agendaFout, setAgendaFout] = useState(false);
  const [datum, setDatum] = useState("");
  const [maand, setMaand] = useState("");
  const [vernieuwing, setVernieuwing] = useState(0);
  const [momentConflict, setMomentConflict] = useState("");
  const [start, setStart] = useState("");
  const [naam, setNaam] = useState("");
  const [telefoon, setTelefoon] = useState("");
  const [email, setEmail] = useState("");
  const [kenteken, setKenteken] = useState("");
  const [voertuig, setVoertuig] = useState<Voertuig>("Auto");
  const [cwHp, setCwHp] = useState("");
  const [fout, setFout] = useState("");
  const [bezig, setBezig] = useState(false);
  const [resultaat, setResultaat] = useState<Resultaat | null>(null);

  const stapKop = useRef<HTMLHeadingElement>(null);
  const laatsteStap = useRef(stap);
  const conflictdatum = useRef("");

  useEffect(() => {
    if (laatsteStap.current !== stap || resultaat) stapKop.current?.focus();
    laatsteStap.current = stap;
  }, [stap, resultaat]);

  const pakket = getPakket(pakketId);

  useEffect(() => {
    if (!pakketId) return;
    const controller = new AbortController();
    setLaden(true);
    setDagen(null);
    setStart("");
    setFout("");
    fetch(`/api/beschikbaarheid?pakket=${encodeURIComponent(pakketId)}`, { cache: "no-store", signal: controller.signal })
      .then((response) => response.json())
      .then((data: AgendaData) => {
        if (controller.signal.aborted) return;
        if (!data.ok) {
          setFout(data.fout || "De planner is even niet bereikbaar.");
          setDagen([]);
          return;
        }
        setDagen(data.dagen);
        setConfigured(data.configured);
        setAgendaFout(data.agendaFout);
        const eerste = data.dagen.find((dag) => dag.slots.some((slot) => slot.beschikbaar));
        const vorigeDag = data.dagen.find((dag) => dag.datum === conflictdatum.current);
        conflictdatum.current = "";
        const geselecteerdeDag = vorigeDag ?? eerste;
        const heeftTijden = geselecteerdeDag?.slots.some((slot) => slot.beschikbaar);
        setDatum(heeftTijden ? geselecteerdeDag?.datum ?? "" : "");
        setMaand((geselecteerdeDag?.datum || data.dagen[0]?.datum || "").slice(0, 7));
      })
      .catch(() => {
        if (!controller.signal.aborted) setFout("De planner is even niet bereikbaar. Vernieuw de pagina of neem contact op.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLaden(false);
      });
    return () => {
      controller.abort();
    };
  }, [pakketId, vernieuwing]);

  const gekozenDag = dagen?.find((dag) => dag.datum === datum);
  const gekozenSlot = gekozenDag?.slots.find((slot) => slot.beschikbaar && slot.start === start);
  const datumLabel = gekozenDag ? DateTime.fromISO(gekozenDag.datum, { zone: "utc", locale: "nl" }).toFormat("cccc d LLLL") : "";

  async function bevestig(event: FormEvent) {
    event.preventDefault();
    if (!pakket || !gekozenSlot || bezig) return;
    setFout("");
    setBezig(true);
    try {
      const response = await fetch("/api/boeking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pakketId,
          start,
          naam,
          telefoon,
          email,
          kenteken,
          voertuig,
          cw_hp: cwHp,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; fout?: string } & Resultaat;
      if (response.status === 409) {
        conflictdatum.current = datum;
        setMomentConflict(data.fout || "Dit moment is inmiddels bezet. Kies een ander tijdstip.");
        setStart("");
        setStap(2);
        setVernieuwing((huidig) => huidig + 1);
        return;
      }
      if (!response.ok || !data.ok) {
        setFout(data.fout || "Boeken lukte niet. Kies een ander moment of app ons.");
        return;
      }
      setResultaat(data);
    } catch {
      setFout("Boeken lukte niet. Probeer het opnieuw of app ons.");
    } finally {
      setBezig(false);
    }
  }

  if (resultaat?.modus === "stil") {
    return (
      <Kader>
        <h1 ref={stapKop} tabIndex={-1} className="font-display text-4xl">Bedankt</h1>
        <p className="mt-3 text-silver">We hebben je verzoek.</p>
      </Kader>
    );
  }

  if (resultaat?.modus === "agenda") {
    return (
      <Kader>
        <p className="kicker">Afspraak</p>
        <h1 ref={stapKop} tabIndex={-1} className="mt-3 font-display text-4xl sm:text-5xl">Je staat in de agenda</h1>
        <p className="mt-4 text-lg text-paper">{resultaat.wanneer}</p>
        <p className="mt-2 text-silver">{resultaat.samenvatting}</p>
        <p className="mt-4 text-silver">
          {resultaat.emailVerstuurd
            ? `Een bevestiging is onderweg naar ${resultaat.email}.`
            : "De afspraak staat gepland. Een automatische e-mail is nog niet ingesteld, bewaar deze gegevens dus even."}
        </p>
        <p className="mt-4 text-sm text-mute">
          We werken op afspraak in Dordrecht. De exacte plek bevestigen we nog per mail of WhatsApp.
        </p>
      </Kader>
    );
  }

  if (resultaat?.modus === "fallback") {
    const tekst =
      resultaat.reden === "agenda-fout"
        ? "De agenda reageerde niet, dus de afspraak is nog niet vastgezet. Stuur je aanvraag hieronder, dan plannen we hem handmatig."
        : "Open hieronder het ingevulde bericht en verstuur het zelf. We bevestigen je voorkeursmoment persoonlijk.";
    return (
      <Kader>
        <p className="kicker">Afspraak</p>
        <h1 ref={stapKop} tabIndex={-1} className="mt-3 font-display text-4xl sm:text-5xl">Verstuur je aanvraag</h1>
        <p className="mt-4 text-silver">{tekst}</p>
        <p className="mt-4 text-paper">{resultaat.wanneer}</p>
        <p className="mt-1 text-sm text-mute">{resultaat.samenvatting}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {resultaat.whatsappUrl && (
            <a className="knop" href={resultaat.whatsappUrl} target="_blank" rel="noopener noreferrer">
            Appen via WhatsApp
          </a>
          )}
          <a className="knop-lijn" href={resultaat.mailtoUrl}>
            Stuur via e-mail
          </a>
        </div>
      </Kader>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="kicker">Afspraak</p>
      <h1 className="mt-3 font-display text-4xl leading-tight sm:text-6xl">Plan je beurt</h1>
      <p className="mt-4 max-w-xl text-silver">
        Kies een pakket, een moment en laat je gegevens achter. Bij een richtprijs hoor je het precieze bedrag voor we beginnen.
        Hier plan je Particulier compleet en 1-staps glans. Andere beurten zijn prijs op aanvraag. Die vraag je via{" "}
        <Link href="/contact" className="text-paper underline decoration-brand underline-offset-4">
          contact
        </Link>
        , of je start de{" "}
        <Link href="/keuzehulp" className="text-paper underline decoration-brand underline-offset-4">
          keuzehulp
        </Link>
        .
      </p>

      <ol className="mt-8 flex gap-4 text-[0.7rem] font-semibold uppercase tracking-[0.18em]">
        {["Pakket", "Moment", "Gegevens"].map((label, index) => {
          const nummer = index + 1;
          const actief = stap === nummer;
          const klaar = stap > nummer;
          return (
            <li key={label} aria-current={actief ? "step" : undefined} className={actief ? "text-brand-text" : klaar ? "text-paper" : "text-mute"}>
              0{nummer} {label}
            </li>
          );
        })}
      </ol>

      {stap === 1 && (
        <div className="boekingsstap mt-8 space-y-3">
          <h2 ref={stapKop} tabIndex={-1} className="mb-4 font-display text-2xl">Kies een pakket</h2>
          {boekbarePakketten().map((item) => {
            const gekozen = item.id === pakketId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (gekozen) return;
                  setMomentConflict("");
                  setPakketId(item.id);
                }}
                className={`block w-full rounded-2xl border p-4 text-left ${gekozen ? "border-brand bg-line/[0.03]" : "border-line/15"}`}
                aria-pressed={gekozen}
              >
                <span className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-4">
                  <span>
                    <span className="kicker">{item.voor}</span>
                    <span className="mt-1 block font-display text-2xl">{item.naam}</span>
                    <span className="mt-1 block text-sm text-silver">{item.kort}</span>
                  </span>
                  <span className="shrink-0 sm:text-right">
                    <span className="block whitespace-nowrap font-display text-2xl">{item.prijs}</span>
                    <span className="text-xs text-mute">{duurLabel(item.duurMinuten)}</span>
                  </span>
                </span>
              </button>
            );
          })}
          <div className="mt-4 pr-20 sm:pr-0">
            <button type="button" className="knop w-full sm:w-auto" disabled={!pakketId} onClick={() => setStap(2)}>
              Verder
            </button>
          </div>
        </div>
      )}

      {stap === 2 && pakket && (
        <div className="boekingsstap mt-8">
          <h2 ref={stapKop} tabIndex={-1} className="mb-4 font-display text-2xl">Kies een moment</h2>
          <p className="text-sm text-silver">
            {pakket.naam} · {pakket.prijs} · {duurLabel(pakket.duurMinuten)}. De tijd is het startmoment.
          </p>
          {dagen && !configured && !agendaFout && !fout && (
            <p className="mt-3 text-sm text-mute">
              De online agenda is nog niet gekoppeld. Kies een voorkeurstijd. Je kunt je aanvraag in de laatste stap zelf versturen.
            </p>
          )}
          {agendaFout && (
            <p className="mt-3 text-sm text-mute">
              De agenda reageerde niet. Kies een voorkeur, we bevestigen het moment persoonlijk.
            </p>
          )}
          <p role="status" className={laden ? "mt-6 text-silver" : "sr-only"}>{laden ? "Momenten laden…" : ""}</p>
          {fout && <p className="mt-4 text-sm text-brand-text" role="alert">{fout}</p>}
          {momentConflict && <p className="mt-4 text-sm text-brand-text" role="alert">{momentConflict}</p>}
          {dagen && maand && (
            <MaandAgenda
              dagen={dagen}
              maand={maand}
              datum={datum}
              onMaand={(waarde) => {
                setMaand(waarde);
                setDatum("");
                setStart("");
              }}
              onDatum={(waarde) => {
                setDatum(waarde);
                setStart("");
                setMomentConflict("");
              }}
            />
          )}
          {dagen && !laden && !fout && (
            <section className="mt-5" aria-labelledby="boekingsuren">
              <h3 id="boekingsuren" className="font-display text-lg font-bold" aria-live="polite">
                {datumLabel ? `Starttijden op ${datumLabel}` : "Starttijden"}
              </h3>
              {gekozenDag ? (
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {gekozenDag.slots.map((slot) => (
                    <button
                      key={slot.start}
                      type="button"
                      disabled={!slot.beschikbaar}
                      aria-pressed={start === slot.start}
                      onClick={() => {
                        setStart(slot.start);
                        setMomentConflict("");
                      }}
                      className={`min-h-11 rounded-full border px-2 py-2 text-sm ${
                        start === slot.start ? "border-brand bg-brand text-white" : "border-line/15"
                      } disabled:opacity-45`}
                    >
                      {slot.label}
                      {!slot.beschikbaar && <span className="ml-1 text-xs">bezet</span>}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-mute">
                  {dagen.some((dag) => dag.datum.startsWith(maand) && dag.slots.some((slot) => slot.beschikbaar))
                    ? "Kies een dag om de starttijden te zien."
                    : "Deze maand zijn er binnen de boekingsperiode geen vrije momenten."}
                </p>
              )}
            </section>
          )}
          <div className="mt-8 flex flex-col gap-3 pr-20 sm:flex-row sm:pr-0">
            <button type="button" className="knop-lijn" onClick={() => setStap(1)}>
              Terug
            </button>
            <button type="button" className="knop" disabled={!gekozenSlot} onClick={() => setStap(3)}>
              Verder
            </button>
          </div>
        </div>
      )}

      {stap === 3 && pakket && gekozenSlot && (
        <form onSubmit={bevestig} className="boekingsstap relative mt-8 space-y-4">
          <h2 ref={stapKop} tabIndex={-1} className="mb-4 font-display text-2xl">Vul je gegevens in</h2>
          <Honeypot value={cwHp} onChange={setCwHp} />
          <div className="rounded-2xl border border-line/10 bg-panel p-4 text-sm">
            <p className="font-display text-2xl">{pakket.naam}</p>
            <p className="mt-1 text-silver">
              {gekozenDag?.weekdagKort} {gekozenDag?.dagNummer} {gekozenDag?.maand} · {gekozenSlot.label} · {pakket.prijs}
            </p>
            <button type="button" className="mt-2 text-brand-text" onClick={() => setStap(2)}>
              Moment wijzigen
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="lbl" htmlFor="naam">Naam</label>
              <input id="naam" className="veld" autoComplete="name" value={naam} onChange={(event) => setNaam(event.target.value)} required />
            </div>
            <div>
              <label className="lbl" htmlFor="telefoon">Telefoon</label>
              <input id="telefoon" className="veld" type="tel" autoComplete="tel" inputMode="tel" value={telefoon} onChange={(event) => setTelefoon(event.target.value)} required />
            </div>
            <div>
              <label className="lbl" htmlFor="email">E-mail</label>
              <input id="email" className="veld" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </div>
            <div>
              <label className="lbl" htmlFor="kenteken">Kenteken</label>
              <input id="kenteken" className="veld uppercase" autoComplete="off" value={kenteken} onChange={(event) => setKenteken(event.target.value)} required />
            </div>
            <div>
              <label className="lbl" htmlFor="voertuig">Voertuig</label>
              <select id="voertuig" className="veld" value={voertuig} onChange={(event) => setVoertuig(event.target.value as Voertuig)}>
                {VOERTUIGEN.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>
          {fout && <p className="text-sm text-brand-text" role="alert">{fout}</p>}
          <div className="flex flex-col gap-3 pr-20 sm:flex-row sm:pr-0">
            <button type="button" className="knop-lijn" onClick={() => setStap(2)}>
              Terug
            </button>
            <button type="submit" className="knop" disabled={bezig}>
              {bezig ? "Bezig…" : configured && !agendaFout ? "Bevestig afspraak" : "Doorgaan naar versturen"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function Kader({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">{children}</div>;
}
