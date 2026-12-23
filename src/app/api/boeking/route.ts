import { NextResponse } from "next/server";
import { site } from "@/data/config";
import { getPakket, prijsSoortLabel } from "@/data/pakketten";
import { duurLabel } from "@/lib/duur";
import { leesAgendaKoppeling, maakAfspraak, overlapt } from "@/lib/google";
import { mailNaarKlantEnZaak } from "@/lib/mail";
import { bezetteBoekingsmomenten, formatWanneer, vindSlot } from "@/lib/slots";
import { mailtoUrl, whatsappUrl } from "@/lib/tekst";
import { valideerBoeking } from "@/lib/validatie";
import { metBoekingsslot } from "@/lib/staff/store";
import { bewaarBoekingVanSite } from "@/lib/staff/van-website";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function berichtVan(input: {
  pakket: string;
  prijs: string;
  wanneer: string;
  naam: string;
  telefoon: string;
  email: string;
  kenteken: string;
  voertuig: string;
}) {
  return [
    `Hoi ${site.naam}, ik wil graag een afspraak.`,
    "",
    `Pakket: ${input.pakket} (${input.prijs})`,
    `Voorkeur: ${input.wanneer}`,
    `Naam: ${input.naam}`,
    `Telefoon: ${input.telefoon}`,
    `E-mail: ${input.email}`,
    `Kenteken: ${input.kenteken}`,
    `Voertuig: ${input.voertuig}`,
  ].join("\n");
}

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

  const gecontroleerd = valideerBoeking(body as Record<string, unknown>);
  if (!gecontroleerd.ok) {
    return NextResponse.json({ ok: false, fout: gecontroleerd.fout }, { status: 400 });
  }
  const data = gecontroleerd.data;
  if (data.cw_hp) {
    return NextResponse.json({ ok: true, modus: "stil" });
  }

  const pakket = getPakket(data.pakketId);
  if (!pakket || !pakket.boekbaar) {
    return NextResponse.json({ ok: false, fout: "Dit onderdeel boek je nog niet online. Vraag de prijs even na." }, { status: 400 });
  }
  const slot = vindSlot(pakket, data.start);
  if (!slot) {
    return NextResponse.json(
      { ok: false, fout: "Dit tijdstip kan niet. Kies een moment uit de lijst." },
      { status: 400 },
    );
  }

  const wanneer = formatWanneer(slot.start, slot.end);
  const samenvatting = `${pakket.naam} · ${wanneer} · ${data.kenteken}`;
  const tekst = berichtVan({
    pakket: pakket.naam,
    prijs: pakket.prijs,
    wanneer,
    naam: data.naam,
    telefoon: data.telefoon,
    email: data.email,
    kenteken: data.kenteken,
    voertuig: data.voertuig,
  });
  const links = {
    whatsappUrl: whatsappUrl(tekst),
    mailtoUrl: mailtoUrl(`Afspraak ${pakket.naam} ${data.kenteken}`, tekst),
  };

  const koppeling = leesAgendaKoppeling();
  try {
    const geboekt = await metBoekingsslot(slot.start.slice(0, 10), async () => {
      const bezet = await bezetteBoekingsmomenten(koppeling, slot.start, slot.end);
      if (overlapt(slot.start, slot.end, bezet)) return "bezet";
      if (!koppeling) return "voorkeur";

      await maakAfspraak(koppeling, {
        summary: `${site.naam} · ${pakket.naam} · ${data.kenteken}`,
        description: [
          `Naam: ${data.naam}`,
          `Telefoon: ${data.telefoon}`,
          `E-mail: ${data.email}`,
          `Kenteken: ${data.kenteken}`,
          `Voertuig: ${data.voertuig}`,
          `Pakket: ${pakket.naam} (${pakket.prijs}, ${prijsSoortLabel(pakket)})`,
          `Duur: ${duurLabel(pakket.duurMinuten)}`,
          "",
          `Aangemaakt via ${site.domein}`,
        ].join("\n"),
        start: slot.start,
        end: slot.end,
      });
      return "bevestigd";
    });

    if (geboekt === null || geboekt === "bezet") {
      return NextResponse.json(
        { ok: false, fout: geboekt === "bezet"
          ? "Dit moment is net bezet. Kies een ander tijdstip."
          : "Er wordt net een boeking verwerkt. Kies het tijdstip opnieuw of probeer een ander moment." },
        { status: 409 },
      );
    }
    if (geboekt === "voorkeur") {
      await bewaarBoekingVanSite({
        startIso: slot.start,
        naam: data.naam,
        telefoon: data.telefoon,
        email: data.email,
        kenteken: data.kenteken,
        voertuig: data.voertuig,
        werk: pakket.naam,
        bevestigd: false,
      }).catch((error) => console.error("Boeking niet in medewerkers opgeslagen.", error));
      return NextResponse.json({
        ok: true,
        modus: "fallback",
        reden: "niet-gekoppeld",
        wanneer,
        samenvatting,
        ...links,
      });
    }
  } catch (error) {
    console.error("Afspraak zetten in Google Agenda mislukt.", error);
    await bewaarBoekingVanSite({
      startIso: slot.start,
      naam: data.naam,
      telefoon: data.telefoon,
      email: data.email,
      kenteken: data.kenteken,
      voertuig: data.voertuig,
      werk: pakket.naam,
      bevestigd: false,
    }).catch((fout) => console.error("Boeking niet in medewerkers opgeslagen.", fout));
    return NextResponse.json({
      ok: true,
      modus: "fallback",
      reden: "agenda-fout",
      wanneer,
      samenvatting,
      ...links,
    });
  }

  let emailVerstuurd = false;
  try {
    emailVerstuurd = await mailNaarKlantEnZaak({
      naarKlant: data.email,
      onderwerpKlant: `Je afspraak bij ${site.naam} — ${wanneer}`,
      onderwerpZaak: `Nieuwe afspraak · ${pakket.naam} · ${data.kenteken}`,
      regelsKlant: [
        `Hoi ${data.naam},`,
        `Je afspraak staat gepland: ${wanneer}.`,
        `Pakket: ${pakket.naam} (${pakket.prijs}, ${prijsSoortLabel(pakket)}).`,
        `Kenteken: ${data.kenteken}. Voertuig: ${data.voertuig}.`,
        `We werken op afspraak in ${site.stad}. De exacte plek bevestigen we per e-mail of WhatsApp.`,
        "Wil je verzetten? Antwoord op deze mail.",
      ],
      regelsZaak: [
        "Nieuwe afspraak via de website.",
        wanneer,
        `Pakket: ${pakket.naam} (${pakket.prijs})`,
        `Naam: ${data.naam}`,
        `Telefoon: ${data.telefoon}`,
        `E-mail: ${data.email}`,
        `Kenteken: ${data.kenteken}`,
        `Voertuig: ${data.voertuig}`,
      ],
    });
  } catch (error) {
    console.error("Bevestigingsmail mislukt.", error);
  }

  await bewaarBoekingVanSite({
    startIso: slot.start,
    naam: data.naam,
    telefoon: data.telefoon,
    email: data.email,
    kenteken: data.kenteken,
    voertuig: data.voertuig,
    werk: pakket.naam,
    bevestigd: true,
  }).catch((error) => console.error("Boeking niet in medewerkers opgeslagen.", error));

  return NextResponse.json({
    ok: true,
    modus: "agenda",
    wanneer,
    samenvatting,
    emailVerstuurd,
    email: data.email,
  });
}
