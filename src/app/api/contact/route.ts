import { NextResponse } from "next/server";
import { site } from "@/data/config";
import { mailNaarZaak } from "@/lib/mail";
import { mailtoUrl, whatsappUrl } from "@/lib/tekst";
import { valideerContact } from "@/lib/validatie";
import { bewaarAanvraagVanSite } from "@/lib/staff/van-website";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const ruw = await request.text();
  if (ruw.length > 20_000) {
    return NextResponse.json({ ok: false, fout: "Het bericht is te lang." }, { status: 400 });
  }
  let body: unknown;
  try {
    body = JSON.parse(ruw);
  } catch {
    return NextResponse.json({ ok: false, fout: "Ongeldig verzoek." }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, fout: "Ongeldig verzoek." }, { status: 400 });
  }

  const gecontroleerd = valideerContact(body as Record<string, unknown>);
  if (!gecontroleerd.ok) {
    return NextResponse.json({ ok: false, fout: gecontroleerd.fout }, { status: 400 });
  }
  const data = gecontroleerd.data;
  if (data.cw_hp) return NextResponse.json({ ok: true, modus: "stil" });

  const regels = [`Bericht via ${site.domein}`, `Naam: ${data.naam}`, `E-mail: ${data.email}`, "", data.bericht];
  const tekst = regels.join("\n");
  await bewaarAanvraagVanSite({
    soort: "contact",
    naam: data.naam,
    email: data.email,
    telefoon: "",
    tekst: data.bericht,
  }).catch((error) => console.error("Bericht niet in medewerkers opgeslagen.", error));

  try {
    const verstuurd = await mailNaarZaak({
      onderwerp: `Bericht van ${data.naam}`,
      regels,
      replyTo: data.email,
    });
    if (verstuurd) return NextResponse.json({ ok: true, modus: "mail" });
  } catch (error) {
    console.error("Contactmail mislukt.", error);
  }

  return NextResponse.json({
    ok: true,
    modus: "fallback",
    whatsappUrl: whatsappUrl(tekst),
    mailtoUrl: mailtoUrl(`Bericht van ${data.naam}`, tekst),
  });
}
