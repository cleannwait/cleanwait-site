import Link from "next/link";
import { leesBestand } from "@/lib/staff/store";

export const dynamic = "force-dynamic";

const label: Record<string, string> = {
  particulier: "Particulier",
  zakelijk: "Zakelijk",
  contract: "Contract",
};

export default async function KlantenPage() {
  const bestand = await leesBestand();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-4xl">Klanten</h1>
        <Link href="/medewerkers/klanten/nieuw" className="knop min-h-12">
          Toevoegen
        </Link>
      </div>
      {bestand.klanten.length === 0 ? (
        <p className="mt-6 text-silver">Nog geen klanten.</p>
      ) : (
        <ul className="mt-6 divide-y divide-white/10 border border-white/10">
          {bestand.klanten.map((klant) => (
            <li key={klant.id}>
              <Link href={`/medewerkers/klanten/${klant.id}`} className="block px-4 py-3 hover:bg-white/[0.03]">
                <span className="text-paper">{klant.naam}</span>
                <span className="mt-1 block text-sm text-mute">
                  {label[klant.soort]} · {klant.voertuigen.length} voertuig{klant.voertuigen.length === 1 ? "" : "en"}
                  {klant.ritme ? ` · ${klant.ritme}` : ""}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
