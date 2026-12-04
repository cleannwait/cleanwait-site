import { timingSafeEqual } from "node:crypto";

export type MedewerkerLogin = { naam: string; wachtwoord: string };

export function medewerkersUitEnv(): MedewerkerLogin[] {
  const lijst: MedewerkerLogin[] = [];
  const eigenaar = process.env.STAFF_OWNER_NAME?.trim();
  const eigenaarWachtwoord = process.env.STAFF_OWNER_PASSWORD ?? "";
  if (eigenaar && eigenaarWachtwoord) {
    lijst.push({ naam: eigenaar, wachtwoord: eigenaarWachtwoord });
  }

  const extra = process.env.STAFF_USERS?.trim();
  if (!extra) return lijst;
  try {
    const parsed = JSON.parse(extra) as { naam?: string; wachtwoord?: string }[];
    if (!Array.isArray(parsed)) return lijst;
    for (const persoon of parsed) {
      const naam = persoon.naam?.trim();
      if (naam && persoon.wachtwoord) lijst.push({ naam, wachtwoord: persoon.wachtwoord });
    }
  } catch (error) {
    console.error("STAFF_USERS is geen geldige lijst.", error);
  }
  return lijst;
}

export function wachtwoordKlopt(invoer: string, verwacht: string): boolean {
  const a = Buffer.from(invoer);
  const b = Buffer.from(verwacht);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

const pogingen = new Map<string, { aantal: number; tot: number }>();

export function magInloggen(ip: string): boolean {
  const nu = Date.now();
  const rij = pogingen.get(ip);
  if (!rij || rij.tot < nu) return true;
  return rij.aantal < 8;
}

export function inloggenMislukt(ip: string): void {
  const nu = Date.now();
  const rij = pogingen.get(ip);
  if (!rij || rij.tot < nu) {
    pogingen.set(ip, { aantal: 1, tot: nu + 15 * 60 * 1000 });
    return;
  }
  rij.aantal += 1;
}

export function inloggenGelukt(ip: string): void {
  pogingen.delete(ip);
}
