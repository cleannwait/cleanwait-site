"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { MEDEWERKER_COOKIE, leesToken, maakToken } from "@/lib/staff/token";
import { inloggenGelukt, inloggenMislukt, magInloggen, medewerkersUitEnv, wachtwoordKlopt } from "@/lib/staff/wachtwoord";
import { leesBestand, wijzig } from "@/lib/staff/store";
import type { AfspraakStatus, KlantSoort } from "@/lib/staff/types";

const SOORTEN: KlantSoort[] = ["particulier", "zakelijk", "contract"];
const STATUSSEN: AfspraakStatus[] = ["gepland", "bezig", "klaar", "afgezegd"];

function tekst(form: FormData, sleutel: string, max = 2000): string {
  const waarde = form.get(sleutel);
  return typeof waarde === "string" ? waarde.replace(/\r/g, "").trim().slice(0, max) : "";
}

function soortVan(waarde: string): KlantSoort {
  return SOORTEN.includes(waarde as KlantSoort) ? (waarde as KlantSoort) : "particulier";
}

function statusVan(waarde: string): AfspraakStatus {
  return STATUSSEN.includes(waarde as AfspraakStatus) ? (waarde as AfspraakStatus) : "gepland";
}

function voertuigenVan(regels: string) {
  return regels
    .split("\n")
    .map((regel) => regel.trim())
    .filter(Boolean)
    .slice(0, 30)
    .map((regel) => {
      const [kenteken, ...rest] = regel.split(/\s+/);
      return { kenteken: (kenteken ?? "").toUpperCase().slice(0, 12), type: rest.join(" ").slice(0, 40) };
    });
}

async function ipAdres(): Promise<string> {
  const kop = await headers();
  return kop.get("x-forwarded-for")?.split(",")[0]?.trim() || "onbekend";
}

async function cookieZetten(token: string) {
  const kop = await headers();
  const veilig = kop.get("x-forwarded-proto")?.split(",")[0]?.trim() === "https";
  const pot = await cookies();
  pot.set(MEDEWERKER_COOKIE, token, {
    httpOnly: true,
    secure: veilig,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function huidigeMedewerker(): Promise<string | null> {
  const geheim = process.env.STAFF_SECRET ?? "";
  const token = (await cookies()).get(MEDEWERKER_COOKIE)?.value;
  const sessie = await leesToken(token, geheim);
  return sessie?.naam ?? null;
}

export async function inloggen(form: FormData) {
  const ip = await ipAdres();
  if (!magInloggen(ip)) redirect("/medewerkers/login?fout=wachten");
  const geheim = process.env.STAFF_SECRET ?? "";
  const mensen = medewerkersUitEnv();
  if (!geheim || mensen.length === 0) redirect("/medewerkers/login?fout=instelling");

  const naam = tekst(form, "naam", 80);
  const wachtwoord = tekst(form, "wachtwoord", 200);
  const persoon = mensen.find((item) => item.naam.toLowerCase() === naam.toLowerCase());
  if (!persoon || !wachtwoordKlopt(wachtwoord, persoon.wachtwoord)) {
    inloggenMislukt(ip);
    redirect("/medewerkers/login?fout=wachtwoord");
  }
  inloggenGelukt(ip);
  await cookieZetten(await maakToken(persoon.naam, geheim));
  redirect("/medewerkers");
}

export async function uitloggen() {
  (await cookies()).delete(MEDEWERKER_COOKIE);
  redirect("/medewerkers/login");
}

async function eisNaam() {
  const naam = await huidigeMedewerker();
  if (!naam) redirect("/medewerkers/login");
  return naam;
}

export async function bewaarKlant(form: FormData) {
  await eisNaam();
  const bestaand = tekst(form, "id", 80);
  const naam = tekst(form, "naam", 80);
  if (naam.length < 2) redirect(`/medewerkers/klanten/${bestaand || "nieuw"}?fout=naam`);
  const klant = {
    id: bestaand || crypto.randomUUID(),
    naam,
    telefoon: tekst(form, "telefoon", 40),
    email: tekst(form, "email", 120),
    soort: soortVan(tekst(form, "soort", 20)),
    voertuigen: voertuigenVan(tekst(form, "voertuigen")),
    wensen: tekst(form, "wensen"),
    notities: tekst(form, "notities"),
    ritme: tekst(form, "ritme", 80),
    volgendeBeurt: tekst(form, "volgendeBeurt", 10),
    aangemaakt: new Date().toISOString(),
  };
  await wijzig((bestand) => {
    const index = bestand.klanten.findIndex((item) => item.id === klant.id);
    if (index >= 0) {
      klant.aangemaakt = bestand.klanten[index].aangemaakt;
      bestand.klanten[index] = klant;
    } else {
      bestand.klanten.unshift(klant);
    }
  });
  redirect(`/medewerkers/klanten/${klant.id}`);
}

export async function verwijderKlant(form: FormData) {
  await eisNaam();
  const id = tekst(form, "id", 80);
  await wijzig((bestand) => {
    bestand.klanten = bestand.klanten.filter((item) => item.id !== id);
  });
  redirect("/medewerkers/klanten");
}

export async function bewaarAfspraak(form: FormData) {
  await eisNaam();
  const bestaand = tekst(form, "id", 80);
  const datum = tekst(form, "datum", 10);
  const tijd = tekst(form, "tijd", 5);
  const klantNaam = tekst(form, "klantNaam", 80);
  if (!datum || !tijd || klantNaam.length < 2) {
    redirect(`/medewerkers/afspraken/${bestaand || "nieuw"}?fout=invul`);
  }
  const klantId = tekst(form, "klantId", 80);
  const bestandNu = await leesBestand();
  const gekoppeld = bestandNu.klanten.find((item) => item.id === klantId);
  const afspraak = {
    id: bestaand || crypto.randomUUID(),
    datum,
    tijd,
    klantId,
    klantNaam: gekoppeld?.naam || klantNaam,
    telefoon: tekst(form, "telefoon", 40) || gekoppeld?.telefoon || "",
    voertuig: tekst(form, "voertuig", 40),
    kenteken: tekst(form, "kenteken", 12).toUpperCase(),
    werk: tekst(form, "werk", 120),
    status: statusVan(tekst(form, "status", 20)),
    wensen: tekst(form, "wensen"),
    notities: tekst(form, "notities"),
    bron: "handmatig" as "handmatig" | "website",
    aangemaakt: new Date().toISOString(),
  };
  await wijzig((bestand) => {
    const index = bestand.afspraken.findIndex((item) => item.id === afspraak.id);
    if (index >= 0) {
      afspraak.bron = bestand.afspraken[index].bron;
      afspraak.aangemaakt = bestand.afspraken[index].aangemaakt;
      bestand.afspraken[index] = afspraak;
    } else {
      bestand.afspraken.unshift(afspraak);
    }
  });
  redirect(`/medewerkers/afspraken/${afspraak.id}`);
}

export async function verwijderAfspraak(form: FormData) {
  await eisNaam();
  const id = tekst(form, "id", 80);
  await wijzig((bestand) => {
    bestand.afspraken = bestand.afspraken.filter((item) => item.id !== id);
  });
  redirect("/medewerkers/afspraken");
}

export async function zetAanvraag(form: FormData) {
  await eisNaam();
  const id = tekst(form, "id", 80);
  const status = tekst(form, "status", 20) === "open" ? "open" : "afgehandeld";
  await wijzig((bestand) => {
    const item = bestand.aanvragen.find((aanvraag) => aanvraag.id === id);
    if (item) item.status = status;
  });
  redirect("/medewerkers/aanvragen");
}
