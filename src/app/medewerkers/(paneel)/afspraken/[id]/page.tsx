import { notFound } from "next/navigation";
import { bewaarAfspraak, verwijderAfspraak } from "@/app/medewerkers/actions";
import { leesBestand } from "@/lib/staff/store";
import type { Afspraak } from "@/lib/staff/types";

export const dynamic = "force-dynamic";

const leeg: Afspraak = {
  id: "",
  datum: "",
  tijd: "",
  klantId: "",
  klantNaam: "",
  telefoon: "",
  voertuig: "personenauto",
  kenteken: "",
  werk: "",
  status: "gepland",
  wensen: "",
  notities: "",
  bron: "handmatig",
  aangemaakt: "",
};

export default async function AfspraakPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ fout?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const bestand = await leesBestand();
  const bestaand = id === "nieuw" ? leeg : bestand.afspraken.find((item) => item.id === id);
  if (!bestaand) notFound();

  return (
    <>
      <h1 className="font-display text-4xl">{id === "nieuw" ? "Nieuwe afspraak" : "Afspraak"}</h1>
      {query.fout && <p className="mt-3 text-sm text-brand-text">Vul datum, tijd en naam in.</p>}
      <form action={bewaarAfspraak} className="mt-6 grid gap-4 sm:grid-cols-2">
        <input type="hidden" name="id" value={bestaand.id} />
        <div>
          <label className="lbl" htmlFor="datum">Datum</label>
          <input id="datum" name="datum" type="date" className="veld" required defaultValue={bestaand.datum} />
        </div>
        <div>
          <label className="lbl" htmlFor="tijd">Tijd</label>
          <input id="tijd" name="tijd" type="time" className="veld" required defaultValue={bestaand.tijd} />
        </div>
        <div className="sm:col-span-2">
          <label className="lbl" htmlFor="klantId">Bestaande klant</label>
          <select id="klantId" name="klantId" className="veld" defaultValue={bestaand.klantId}>
            <option value="">Geen koppeling</option>
            {bestand.klanten.map((klant) => (
              <option key={klant.id} value={klant.id}>{klant.naam}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="lbl" htmlFor="klantNaam">Naam</label>
          <input id="klantNaam" name="klantNaam" className="veld" required defaultValue={bestaand.klantNaam} />
        </div>
        <div>
          <label className="lbl" htmlFor="telefoon">Telefoon</label>
          <input id="telefoon" name="telefoon" className="veld" defaultValue={bestaand.telefoon} />
        </div>
        <div>
          <label className="lbl" htmlFor="kenteken">Kenteken</label>
          <input id="kenteken" name="kenteken" className="veld" defaultValue={bestaand.kenteken} />
        </div>
        <div>
          <label className="lbl" htmlFor="voertuig">Voertuig</label>
          <input id="voertuig" name="voertuig" className="veld" defaultValue={bestaand.voertuig} placeholder="personenauto of werkbus" />
        </div>
        <div className="sm:col-span-2">
          <label className="lbl" htmlFor="werk">Pakket of klus</label>
          <input id="werk" name="werk" className="veld" defaultValue={bestaand.werk} placeholder="Particulier compleet" />
        </div>
        <div>
          <label className="lbl" htmlFor="status">Status</label>
          <select id="status" name="status" className="veld" defaultValue={bestaand.status}>
            <option value="gepland">Gepland</option>
            <option value="bezig">Bezig</option>
            <option value="klaar">Klaar</option>
            <option value="afgezegd">Afgezegd</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="lbl" htmlFor="wensen">Wensen</label>
          <textarea id="wensen" name="wensen" className="veld min-h-24" defaultValue={bestaand.wensen} />
        </div>
        <div className="sm:col-span-2">
          <label className="lbl" htmlFor="notities">Notities</label>
          <textarea id="notities" name="notities" className="veld min-h-24" defaultValue={bestaand.notities} />
        </div>
        <button className="knop min-h-12 sm:col-span-2" type="submit">Opslaan</button>
      </form>
      {bestaand.id && (
        <form action={verwijderAfspraak} className="mt-4">
          <input type="hidden" name="id" value={bestaand.id} />
          <button className="knop-lijn min-h-12" type="submit">Verwijderen</button>
        </form>
      )}
    </>
  );
}
