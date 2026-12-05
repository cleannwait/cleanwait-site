import { NextResponse } from "next/server";
import { DateTime } from "luxon";
import { getPakket } from "@/data/pakketten";
import { agenda } from "@/data/config";
import { bezetteMomenten, leesAgendaKoppeling, overlapt } from "@/lib/google";
import { maakDagen } from "@/lib/slots";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const pakket = getPakket(url.searchParams.get("pakket") ?? "");
  if (!pakket || !pakket.boekbaar) {
    return NextResponse.json({ ok: false, fout: "Onbekend pakket." }, { status: 400 });
  }

  const dagen = maakDagen(pakket);
  const koppeling = leesAgendaKoppeling();
  let agendaFout = false;

  if (koppeling) {
    const nu = DateTime.now().setZone(agenda.tijdzone);
    const tot = nu.plus({ days: agenda.dagenVooruit }).endOf("day");
    try {
      const bezet = await bezetteMomenten(
        koppeling,
        nu.toISO() ?? new Date().toISOString(),
        tot.toISO() ?? new Date().toISOString(),
      );
      for (const dag of dagen) {
        for (const slot of dag.slots) {
          if (overlapt(slot.start, slot.end, bezet)) slot.beschikbaar = false;
        }
      }
    } catch (error) {
      agendaFout = true;
      console.error("Beschikbaarheid ophalen mislukt.", error);
    }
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
