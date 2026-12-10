import { NextResponse } from "next/server";
import { DateTime } from "luxon";
import { getPakket } from "@/data/pakketten";
import { agenda } from "@/data/config";
import { leesAgendaKoppeling, overlapt } from "@/lib/google";
import { bezetteBoekingsmomenten, maakDagen } from "@/lib/slots";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const pakket = getPakket(url.searchParams.get("pakket") ?? "");
  if (!pakket || !pakket.boekbaar) {
    return NextResponse.json({ ok: false, fout: "Onbekend pakket." }, { status: 400 });
  }

  const nu = DateTime.now().setZone(agenda.tijdzone);
  const dagen = maakDagen(pakket, nu);
  const koppeling = leesAgendaKoppeling();
  let agendaFout = false;

  try {
    const tot = nu.startOf("day").plus({ days: agenda.dagenVooruit });
    const bezet = await bezetteBoekingsmomenten(koppeling, nu.toISO()!, tot.toISO()!);
    for (const dag of dagen) {
      for (const slot of dag.slots) {
        if (overlapt(slot.start, slot.end, bezet)) slot.beschikbaar = false;
      }
    }
  } catch (error) {
    agendaFout = true;
    console.error("Beschikbaarheid ophalen mislukt.", error);
  }

  return NextResponse.json(
    {
      ok: true,
      configured: Boolean(koppeling),
      agendaFout,
      pakket: {
        id: pakket.id,
        naam: pakket.naam,
        prijs: pakket.prijs,
        duurMinuten: pakket.duurMinuten,
      },
      dagen,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
