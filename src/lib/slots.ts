import "server-only";
import { DateTime } from "luxon";
import { agenda, urenOp } from "@/data/config";
import { duurVan, pakketten, type Pakket } from "@/data/pakketten";
import { bezetteMomenten, type AgendaKoppeling, type BezetBlok } from "@/lib/google";
import { leesBestand, opslagActief } from "@/lib/staff/store";

export type Slot = {
  start: string;
  end: string;
  label: string;
  beschikbaar: boolean;
};

export type Dag = {
  datum: string;
  weekdagKort: string;
  dagNummer: string;
  maand: string;
  open: boolean;
  slots: Slot[];
};

function labels(datum: DateTime) {
  const parts = new Intl.DateTimeFormat("nl-NL", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: agenda.tijdzone,
  }).formatToParts(datum.toJSDate());
  const map = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  const schoon = (waarde: string | undefined) => (waarde ?? "").replace(/\./g, "");
  return {
    weekdagKort: schoon(map.weekday),
    dagNummer: schoon(map.day),
    maand: schoon(map.month),
  };
}

function opTijd(dag: DateTime, hhmm: string): DateTime {
  const [uur, minuut] = hhmm.split(":").map(Number);
  return dag.set({ hour: uur, minute: minuut, second: 0, millisecond: 0 });
}

export function maakDagen(pakket: Pakket, nu = DateTime.now().setZone(agenda.tijdzone)): Dag[] {
  const duur = duurVan(pakket);
  const interval = Math.max(1, agenda.startIntervalMinuten);
  const grens = nu.plus({ hours: agenda.minUrenVooruit });
  const dagen: Dag[] = [];

  for (let i = 0; i < agenda.dagenVooruit; i++) {
    const dag = nu.startOf("day").plus({ days: i });
    const tekst = labels(dag);
    const uren = urenOp(dag.weekday);
    if (!uren) {
      dagen.push({ datum: dag.toISODate() ?? "", ...tekst, open: false, slots: [] });
      continue;
    }

    const open = opTijd(dag, uren.open);
    const dicht = opTijd(dag, uren.dicht);
    const slots: Slot[] = [];
    const openingsuur = open.startOf("hour");
    let cursor = openingsuur < open ? openingsuur.plus({ hours: 1 }) : openingsuur;
    while (cursor.plus({ minutes: duur }) <= dicht) {
      const einde = cursor.plus({ minutes: duur });
      if (cursor >= grens) {
        slots.push({
          start: cursor.toISO({ suppressMilliseconds: true }) ?? "",
          end: einde.toISO({ suppressMilliseconds: true }) ?? "",
          label: cursor.toFormat("HH:mm"),
          beschikbaar: true,
        });
      }
      cursor = cursor.plus({ minutes: interval });
    }

    dagen.push({
      datum: dag.toISODate() ?? "",
      ...tekst,
      open: true,
      slots,
    });
  }

  return dagen;
}

export function vindSlot(pakket: Pakket, startIso: string): Slot | null {
  const start = DateTime.fromISO(startIso, { setZone: true });
  if (!start.isValid) return null;
  const datum = start.setZone(agenda.tijdzone).toISODate();
  if (!datum) return null;
  const dag = maakDagen(pakket).find((item) => item.datum === datum);
  if (!dag) return null;
  const doel = start.toMillis();
  return dag.slots.find((slot) => DateTime.fromISO(slot.start).toMillis() === doel) ?? null;
}

export async function bezetteBoekingsmomenten(
  koppeling: AgendaKoppeling | null,
  start: string,
  einde: string,
): Promise<BezetBlok[]> {
  const [agendaBlokken, medewerkers] = await Promise.all([
    koppeling ? bezetteMomenten(koppeling, start, einde) : [],
    opslagActief() ? leesBestand() : null,
  ]);
  if (!medewerkers) return agendaBlokken;

  const blokken = [...agendaBlokken];
  for (const afspraak of medewerkers.afspraken) {
    if (afspraak.bron !== "handmatig" || afspraak.status === "afgezegd") continue;
    const vanaf = DateTime.fromISO(`${afspraak.datum}T${afspraak.tijd}`, { zone: agenda.tijdzone });
    if (!vanaf.isValid) continue;
    const pakket = pakketten.find((item) => item.naam === afspraak.werk);
    const tot = vanaf.plus({ minutes: pakket ? duurVan(pakket) : agenda.slotMinuten });
    const startIso = vanaf.toISO();
    const eindIso = tot.toISO();
    if (startIso && eindIso) blokken.push({ start: startIso, end: eindIso });
  }
  return blokken;
}

export function formatWanneer(startIso: string, endIso: string): string {
  const start = DateTime.fromISO(startIso, { setZone: true }).setZone(agenda.tijdzone);
  const end = DateTime.fromISO(endIso, { setZone: true }).setZone(agenda.tijdzone);
  const dag = new Intl.DateTimeFormat("nl-NL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: agenda.tijdzone,
  }).format(start.toJSDate());
  return `${dag}, ${start.toFormat("HH:mm")}–${end.toFormat("HH:mm")}`;
}
