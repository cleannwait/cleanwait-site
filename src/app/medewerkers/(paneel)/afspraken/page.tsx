import Link from "next/link";
import { leesBestand } from "@/lib/staff/store";

export const dynamic = "force-dynamic";

export default async function AfsprakenPage() {
  const bestand = await leesBestand();
  const lijst = [...bestand.afspraken].sort((a, b) => `${a.datum}${a.tijd}`.localeCompare(`${b.datum}${b.tijd}`));

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-4xl">Afspraken</h1>
        <Link href="/medewerkers/afspraken/nieuw" className="knop min-h-12">
          Toevoegen
        </Link>
      </div>
      {lijst.length === 0 ? (
        <p className="mt-6 text-silver">Nog geen afspraken. Voeg er een toe, of wacht tot de site er een binnenkrijgt.</p>
      ) : (
        <ul className="mt-6 divide-y divide-white/10 border border-white/10">
          {lijst.map((item) => (
            <li key={item.id}>
              <Link href={`/medewerkers/afspraken/${item.id}`} className="block px-4 py-3 hover:bg-white/[0.03]">
                <span className="text-paper">
                  {item.datum} · {item.tijd} · {item.klantNaam}
                </span>
                <span className="mt-1 block text-sm text-mute">
                  {item.voertuig || "voertuig"} {item.kenteken} · {item.werk || "klus"} · {item.status}
                  {item.bron === "website" ? " · via site" : ""}
                </span>
                {item.wensen && <span className="mt-1 block text-sm text-silver">Wens: {item.wensen}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
