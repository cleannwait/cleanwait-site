import { notFound } from "next/navigation";
import { bewaarKlant, verwijderKlant } from "@/app/medewerkers/actions";
import { leesBestand } from "@/lib/staff/store";
import type { Klant } from "@/lib/staff/types";

export const dynamic = "force-dynamic";

const leeg: Klant = {
  id: "",
  naam: "",
  telefoon: "",
  email: "",
  soort: "particulier",
  voertuigen: [],
  wensen: "",
  notities: "",
  ritme: "",
  volgendeBeurt: "",
  aangemaakt: "",
};

export default async function KlantPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ fout?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const bestand = await leesBestand();
  const klant = id === "nieuw" ? leeg : bestand.klanten.find((item) => item.id === id);
  if (!klant) notFound();
  const regels = klant.voertuigen.map((item) => `${item.kenteken} ${item.type}`.trim()).join("\n");

  return (
    <>
      <h1 className="font-display text-4xl">{id === "nieuw" ? "Nieuwe klant" : klant.naam}</h1>
      {query.fout && <p className="mt-3 text-sm text-brand-text">Vul een naam in.</p>}
      <form action={bewaarKlant} className="mt-6 grid gap-4">
        <input type="hidden" name="id" value={klant.id} />
        <div>
          <label className="lbl" htmlFor="naam">Naam</label>
          <input id="naam" name="naam" className="veld" required defaultValue={klant.naam} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="lbl" htmlFor="telefoon">Telefoon</label>
            <input id="telefoon" name="telefoon" className="veld" defaultValue={klant.telefoon} />
          </div>
          <div>
            <label className="lbl" htmlFor="email">E-mail</label>
            <input id="email" name="email" type="email" className="veld" defaultValue={klant.email} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="lbl" htmlFor="soort">Soort</label>
            <select id="soort" name="soort" className="veld" defaultValue={klant.soort}>
              <option value="particulier">Particulier</option>
              <option value="zakelijk">Zakelijk</option>
              <option value="contract">Contract</option>
            </select>
          </div>
          <div>
            <label className="lbl" htmlFor="volgendeBeurt">Volgende beurt</label>
            <input id="volgendeBeurt" name="volgendeBeurt" type="date" className="veld" defaultValue={klant.volgendeBeurt} />
          </div>
        </div>
        <div>
          <label className="lbl" htmlFor="ritme">Ritme bij een contract</label>
          <input id="ritme" name="ritme" className="veld" defaultValue={klant.ritme} placeholder="elke maand" />
        </div>
        <div>
          <label className="lbl" htmlFor="voertuigen">Voertuigen</label>
          <textarea id="voertuigen" name="voertuigen" className="veld min-h-24" defaultValue={regels} placeholder={"AB-12-CD personenauto\nV-123-BB werkbus"} />
          <p className="mt-1 text-xs text-mute">Eén voertuig per regel. Eerst kenteken, dan het type.</p>
        </div>
        <div>
          <label className="lbl" htmlFor="wensen">Wensen</label>
          <textarea id="wensen" name="wensen" className="veld min-h-28" defaultValue={klant.wensen} placeholder="Bijvoorbeeld: hondendeken, geen luchtverfrisser" />
        </div>
        <div>
          <label className="lbl" htmlFor="notities">Notities</label>
          <textarea id="notities" name="notities" className="veld min-h-24" defaultValue={klant.notities} />
        </div>
        <button className="knop min-h-12" type="submit">Opslaan</button>
      </form>
      {klant.id && (
        <form action={verwijderKlant} className="mt-4">
          <input type="hidden" name="id" value={klant.id} />
          <button className="knop-lijn min-h-12" type="submit">Verwijderen</button>
        </form>
      )}
    </>
  );
}
