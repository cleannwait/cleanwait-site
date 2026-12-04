import Link from "next/link";
import { leesBestand, opslagActief, plusDagen, vandaagAmsterdam } from "@/lib/staff/store";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const bestand = await leesBestand();
  const vandaag = vandaagAmsterdam();
  const tot = plusDagen(vandaag, 7);
  const vanVandaag = bestand.afspraken
    .filter((item) => item.datum === vandaag && item.status !== "afgezegd")
    .sort((a, b) => a.tijd.localeCompare(b.tijd));
  const open = bestand.aanvragen.filter((item) => item.status === "open");
  const herinnering = bestand.klanten.filter(
    (klant) => klant.soort === "contract" && klant.volgendeBeurt && klant.volgendeBeurt <= tot,
  );

  return (
    <>
      <h1 className="font-display text-4xl">Vandaag</h1>
      <p className="mt-2 text-sm text-mute">
        {vandaag}
        {opslagActief() ? " · opslag aan" : " · opslag uit"}
      </p>

      <section className="mt-8">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl">Afspraken</h2>
          <Link href="/medewerkers/afspraken/nieuw" className="knop min-h-11 px-3 text-sm">
            Nieuwe afspraak
          </Link>
        </div>
        {vanVandaag.length === 0 ? (
          <p className="mt-3 text-silver">Nog niets voor vandaag.</p>
        ) : (
          <ul className="mt-3 divide-y divide-white/10 border border-white/10">
            {vanVandaag.map((item) => (
              <li key={item.id}>
                <Link href={`/medewerkers/afspraken/${item.id}`} className="block px-4 py-3 hover:bg-white/[0.03]">
                  <span className="font-display text-xl">{item.tijd}</span> {item.klantNaam}
                  <span className="mt-1 block text-sm text-mute">
                    {item.werk || "Geen pakket"} · {item.kenteken || "geen kenteken"} · {item.status}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link href="/medewerkers/aanvragen" className="border border-white/10 p-4">
          <p className="text-sm text-mute">Open aanvragen</p>
          <p className="font-display text-4xl">{open.length}</p>
        </Link>
        <div className="border border-white/10 p-4">
          <p className="text-sm text-mute">Contract, beurt binnen 7 dagen</p>
          {herinnering.length === 0 ? (
            <p className="mt-2 text-silver">Geen.</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {herinnering.map((klant) => (
                <li key={klant.id}>
                  <Link href={`/medewerkers/klanten/${klant.id}`} className="hover:text-white">
                    {klant.naam} · {klant.volgendeBeurt}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
