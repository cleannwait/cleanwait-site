import { netjes } from "@/lib/tekst";

const VOERTUIGEN = ["Auto", "Bedrijfsbus", "Lesauto", "Anders"] as const;
const SOORTEN = ["Autodealer", "Bouw / bussen", "Rijschool", "Anders"] as const;

export type Voertuig = (typeof VOERTUIGEN)[number];
export type Bedrijfssoort = (typeof SOORTEN)[number];

export type BoekingInvoer = {
  pakketId: string;
  start: string;
  naam: string;
  telefoon: string;
  email: string;
  kenteken: string;
  voertuig: Voertuig;
  cw_hp: string;
};

export type OfferteInvoer = {
  bedrijfsnaam: string;
  naam: string;
  telefoon: string;
  email: string;
  soort: Bedrijfssoort;
  aantal: string;
  bericht: string;
  cw_hp: string;
};

export type ContactInvoer = {
  naam: string;
  email: string;
  bericht: string;
  cw_hp: string;
};

function veld(bron: Record<string, unknown>, sleutel: string): string {
  const waarde = bron[sleutel];
  return typeof waarde === "string" ? netjes(waarde) : "";
}

function emailOk(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 120;
}

function telefoonOk(telefoon: string): boolean {
  const cijfers = telefoon.replace(/\D/g, "");
  return cijfers.length >= 8 && cijfers.length <= 15;
}

export function valideerBoeking(
  bron: Record<string, unknown>,
): { ok: true; data: BoekingInvoer } | { ok: false; fout: string } {
  const voertuig = veld(bron, "voertuig");
  const kentekenRuig = veld(bron, "kenteken").toUpperCase();
  const kenteken = kentekenRuig.replace(/[^A-Z0-9-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
  const data: BoekingInvoer = {
    pakketId: veld(bron, "pakketId"),
    start: typeof bron.start === "string" ? bron.start.trim() : "",
    naam: veld(bron, "naam"),
    telefoon: veld(bron, "telefoon"),
    email: veld(bron, "email").toLowerCase(),
    kenteken,
    voertuig: VOERTUIGEN.includes(voertuig as Voertuig) ? (voertuig as Voertuig) : "Auto",
    cw_hp: typeof bron.cw_hp === "string" ? bron.cw_hp : "",
  };

  if (data.cw_hp) return { ok: true, data };
  if (!data.pakketId) return { ok: false, fout: "Kies een pakket." };
  if (!data.start) return { ok: false, fout: "Kies een dag en een tijd." };
  if (data.naam.length < 2 || data.naam.length > 80) {
    return { ok: false, fout: "Vul je naam in." };
  }
  if (!telefoonOk(data.telefoon)) return { ok: false, fout: "Vul een geldig telefoonnummer in." };
  if (!emailOk(data.email)) return { ok: false, fout: "Vul een geldig e-mailadres in." };
  const plaat = data.kenteken.replace(/-/g, "");
  if (plaat.length < 2 || plaat.length > 12) {
    return { ok: false, fout: "Vul het kenteken in." };
  }
  if (!VOERTUIGEN.includes(data.voertuig)) {
    return { ok: false, fout: "Kies het type voertuig." };
  }
  return { ok: true, data };
}

export function valideerOfferte(
  bron: Record<string, unknown>,
): { ok: true; data: OfferteInvoer } | { ok: false; fout: string } {
  const soort = veld(bron, "soort");
  const data: OfferteInvoer = {
    bedrijfsnaam: veld(bron, "bedrijfsnaam"),
    naam: veld(bron, "naam"),
    telefoon: veld(bron, "telefoon"),
    email: veld(bron, "email").toLowerCase(),
    soort: SOORTEN.includes(soort as Bedrijfssoort) ? (soort as Bedrijfssoort) : "Anders",
    aantal: veld(bron, "aantal").slice(0, 40),
    bericht: typeof bron.bericht === "string" ? bron.bericht.replace(/\r/g, "").trim() : "",
    cw_hp: typeof bron.cw_hp === "string" ? bron.cw_hp : "",
  };
  if (data.cw_hp) return { ok: true, data };
  if (data.bedrijfsnaam.length < 2 || data.bedrijfsnaam.length > 80) {
    return { ok: false, fout: "Vul de bedrijfsnaam in." };
  }
  if (data.naam.length < 2 || data.naam.length > 80) return { ok: false, fout: "Vul je naam in." };
  if (!telefoonOk(data.telefoon)) return { ok: false, fout: "Vul een geldig telefoonnummer in." };
  if (!emailOk(data.email)) return { ok: false, fout: "Vul een geldig e-mailadres in." };
  if (!SOORTEN.includes(data.soort)) return { ok: false, fout: "Kies het type bedrijf." };
  if (data.bericht.length < 10 || data.bericht.length > 2000) {
    return { ok: false, fout: "Schrijf kort wat je nodig hebt (minimaal een zin)." };
  }
  return { ok: true, data };
}

export function valideerContact(
  bron: Record<string, unknown>,
): { ok: true; data: ContactInvoer } | { ok: false; fout: string } {
  const data: ContactInvoer = {
    naam: veld(bron, "naam"),
    email: veld(bron, "email").toLowerCase(),
    bericht: typeof bron.bericht === "string" ? bron.bericht.replace(/\r/g, "").trim() : "",
    cw_hp: typeof bron.cw_hp === "string" ? bron.cw_hp : "",
  };
  if (data.cw_hp) return { ok: true, data };
  if (data.naam.length < 2 || data.naam.length > 80) return { ok: false, fout: "Vul je naam in." };
  if (!emailOk(data.email)) return { ok: false, fout: "Vul een geldig e-mailadres in." };
  if (data.bericht.length < 10 || data.bericht.length > 2000) {
    return { ok: false, fout: "Schrijf een bericht van minstens een zin." };
  }
  return { ok: true, data };
}

export { VOERTUIGEN, SOORTEN };
