import { NextResponse } from "next/server";
import { site } from "@/data/config";
import { mailNaarZaak } from "@/lib/mail";
import { mailtoUrl, whatsappUrl } from "@/lib/tekst";
import { valideerOfferte } from "@/lib/validatie";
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

  const gecontroleerd = valideerOfferte(body as Record<string, unknown>);
  if (!gecontroleerd.ok) {
    return NextResponse.json({ ok: false, fout: gecontroleerd.fout }, { status: 400 });
  }
  const data = gecontroleerd.data;
  if (data.cw_hp) return NextResponse.json({ ok: true, modus: "stil" });

  const regels = [
    `Offerte-aanvraag via ${site.domein}`,
    `Bedrijf: ${data.bedrijfsnaam}`,
    `Contact: ${data.naam}`,
    `Telefoon: ${data.telefoon}`,
    `E-mail: ${data.email}`,
    `Type: ${data.soort}`,
    `Aantal voertuigen: ${data.aantal || "niet ingevuld"}`,
    "",
    data.bericht,
  ];
  const tekst = regels.join("\n");
  await bewaarAanvraagVanSite({
    soort: "offerte",
    naam: data.naam,
    email: data.email,
    telefoon: data.telefoon,
    tekst: `${data.bedrijfsnaam} · ${data.soort} · ${data.aantal || "aantal niet ingevuld"}\n${data.bericht}`,
  }).catch((error) => console.error("Offerte niet in medewerkers opgeslagen.", error));

  try {
    const verstuurd = await mailNaarZaak({
      onderwerp: `Offerte · ${data.bedrijfsnaam}`,
      regels,
      replyTo: data.email,
    });
    if (verstuurd) {
      return NextResponse.json({ ok: true, modus: "mail" });
    }
  } catch (error) {
    console.error("Offerte-mail mislukt.", error);
  }

  return NextResponse.json({
    ok: true,
    modus: "fallback",
    whatsappUrl: whatsappUrl(tekst),
    mailtoUrl: mailtoUrl(`Offerte ${data.bedrijfsnaam}`, tekst),
  });
}
