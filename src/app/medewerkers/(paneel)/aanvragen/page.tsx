import { zetAanvraag } from "@/app/medewerkers/actions";
import { leesBestand } from "@/lib/staff/store";

export const dynamic = "force-dynamic";

export default async function AanvragenPage() {
  const bestand = await leesBestand();
  const lijst = [...bestand.aanvragen].sort((a, b) => b.aangemaakt.localeCompare(a.aangemaakt));

  return (
    <>
      <h1 className="font-display text-4xl">Aanvragen</h1>
      <p className="mt-2 text-sm text-silver">Berichten en offertes van de site, als de opslag aan staat.</p>
      {lijst.length === 0 ? (
        <p className="mt-6 text-silver">Nog geen aanvragen.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {lijst.map((item) => (
            <li key={item.id} className="border border-white/10 p-4">
              <p className="text-sm text-mute">
                {item.soort} · {item.status} · {item.aangemaakt.slice(0, 16).replace("T", " ")}
              </p>
              <p className="mt-1 text-paper">{item.naam}</p>
              <p className="text-sm text-silver">{[item.telefoon, item.email].filter(Boolean).join(" · ")}</p>
              <p className="mt-3 whitespace-pre-wrap text-sm text-silver">{item.tekst}</p>
              <form action={zetAanvraag} className="mt-3">
                <input type="hidden" name="id" value={item.id} />
                <input type="hidden" name="status" value={item.status === "open" ? "afgehandeld" : "open"} />
                <button className="knop-lijn min-h-11" type="submit">
                  {item.status === "open" ? "Afgehandeld" : "Weer open"}
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
