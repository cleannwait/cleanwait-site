import "server-only";
import { DateTime } from "luxon";
import { agenda } from "@/data/config";
import { opslagActief, wijzig } from "@/lib/staff/store";

function nu() {
  return new Date().toISOString();
}

function id() {
  return crypto.randomUUID();
}

function moment(iso: string): { datum: string; tijd: string } {
  const start = DateTime.fromISO(iso, { setZone: true }).setZone(agenda.tijdzone);
  return { datum: start.toISODate() ?? "", tijd: start.toFormat("HH:mm") };
}

/** Bewaart alleen als de gratis opslag aan staat. De bezoeker merkt hier niets van. */
export async function bewaarBoekingVanSite(input: {
  startIso: string;
  naam: string;
  telefoon: string;
  email: string;
  kenteken: string;
  voertuig: string;
  werk: string;
  bevestigd: boolean;
}): Promise<void> {
  if (!opslagActief()) return;
  const wanneer = moment(input.startIso);
  await wijzig((bestand) => {
    bestand.afspraken.unshift({
      id: id(),
      datum: wanneer.datum,
      tijd: wanneer.tijd,
      klantId: "",
      klantNaam: input.naam,
      telefoon: input.telefoon,
      voertuig: input.voertuig,
      kenteken: input.kenteken,
      werk: input.werk,
      status: "gepland",
      wensen: "",
      notities: input.bevestigd
        ? `Via de site. E-mail: ${input.email}`
        : `Via de site, nog niet bevestigd in de agenda. E-mail: ${input.email}`,
      bron: "website",
      aangemaakt: nu(),
    });
  });
}

export async function bewaarAanvraagVanSite(input: {
  soort: "contact" | "offerte";
  naam: string;
  email: string;
  telefoon: string;
  tekst: string;
}): Promise<void> {
  if (!opslagActief()) return;
  await wijzig((bestand) => {
    bestand.aanvragen.unshift({
      id: id(),
      soort: input.soort,
      naam: input.naam,
      email: input.email,
      telefoon: input.telefoon,
      tekst: input.tekst,
      status: "open",
      aangemaakt: nu(),
    });
  });
}
