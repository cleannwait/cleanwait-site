import "server-only";
import { leegBestand, type Aanvraag, type Afspraak, type Bestand, type Klant } from "@/lib/staff/types";

const SLEUTEL = "cleanwait:medewerkers";
const MAX = 400;

type Redis = { url: string; token: string };

function redis(): Redis | null {
  const url = process.env.KV_REST_API_URL?.trim() || process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.KV_REST_API_TOKEN?.trim() || process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

export function opslagActief(): boolean {
  return redis() !== null;
}

const globaal = globalThis as unknown as { __cwBestand?: Bestand };

function geheugen(): Bestand {
  if (!globaal.__cwBestand) globaal.__cwBestand = leegBestand();
  return globaal.__cwBestand;
}

async function redisCommando(verbinding: Redis, args: string[]): Promise<unknown> {
  const antwoord = await fetch(verbinding.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${verbinding.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  if (!antwoord.ok) throw new Error(`Opslag ${antwoord.status}`);
  const json = (await antwoord.json()) as { result?: unknown };
  return json.result;
}

function schoon(bestand: Bestand): Bestand {
  return {
    klanten: Array.isArray(bestand.klanten) ? bestand.klanten.slice(0, MAX) : [],
    afspraken: Array.isArray(bestand.afspraken) ? bestand.afspraken.slice(0, MAX) : [],
    aanvragen: Array.isArray(bestand.aanvragen) ? bestand.aanvragen.slice(0, MAX) : [],
  };
}

export async function leesBestand(): Promise<Bestand> {
  const verbinding = redis();
  if (!verbinding) return geheugen();
  const resultaat = await redisCommando(verbinding, ["GET", SLEUTEL]);
  if (typeof resultaat !== "string" || !resultaat) return leegBestand();
  try {
    return schoon(JSON.parse(resultaat) as Bestand);
  } catch {
    return leegBestand();
  }
}

export async function schrijfBestand(bestand: Bestand): Promise<void> {
  const veilig = schoon(bestand);
  const verbinding = redis();
  if (!verbinding) {
    globaal.__cwBestand = veilig;
    return;
  }
  await redisCommando(verbinding, ["SET", SLEUTEL, JSON.stringify(veilig)]);
}

export async function wijzig(werk: (bestand: Bestand) => void): Promise<void> {
  const bestand = await leesBestand();
  werk(bestand);
  await schrijfBestand(bestand);
}

export function vandaagAmsterdam(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Amsterdam",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function plusDagen(datum: string, dagen: number): string {
  const [jaar, maand, dag] = datum.split("-").map(Number);
  const dt = new Date(Date.UTC(jaar, maand - 1, dag));
  dt.setUTCDate(dt.getUTCDate() + dagen);
  return dt.toISOString().slice(0, 10);
}

export type { Afspraak, Aanvraag, Klant };
