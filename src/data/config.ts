/**
 * INSTELLINGEN VAN DE ZAAK
 *
 * Dit bestand mag je aanpassen. De website leest het vanzelf.
 * Op GitHub: open dit bestand, klik op het potlood, verander de tekst
 * tussen de aanhalingstekens, en klik op Commit changes.
 *
 * whatsapp: jouw nummer zonder + en zonder spaties.
 *   Het voorbeeldnummer 31600000000 opent het contactvenster met e-mail.
 * kvk: vervang "volgt" door het echte nummer zodra je het hebt.
 * straat en postcode: leeg laten tot je een vast adres hebt.
 */

export const site = {
  naam: "Clean&Wait",
  stad: "Dordrecht",
  regio: "Zuid-Holland",
  land: "NL",
  email: "info@cleanwait.nl",
  domein: "cleanwait.nl",
  url: "https://cleanwait.nl",
  whatsapp: "31600000000",
  kvk: "volgt",
  straat: "",
  postcode: "",
};

export const agenda = {
  tijdzone: "Europe/Amsterdam",
  /**
   * Standaard lengte van een afspraak, in minuten.
   * Een pakket kan een eigen duur hebben in pakketten.ts.
   */
  slotMinuten: 120,
  /** Afstand in minuten tussen twee aangeboden starttijden. */
  startIntervalMinuten: 30,
  /** Hoeveel uur van tevoren iemand nog mag boeken. */
  minUrenVooruit: 4,
  /** Hoeveel dagen vooruit de agenda open staat. */
  dagenVooruit: 60,
  /**
   * 1 = maandag … 7 = zondag.
   * null = die dag dicht.
   * Tijden als "uu:mm", 24-uurs.
   */
  openingstijden: {
    1: { open: "08:00", dicht: "20:00" },
    2: { open: "08:00", dicht: "20:00" },
    3: { open: "08:00", dicht: "20:00" },
    4: { open: "08:00", dicht: "20:00" },
    5: { open: "08:00", dicht: "20:00" },
    6: { open: "09:00", dicht: "18:00" },
    7: null,
  } satisfies Record<number, { open: string; dicht: string } | null>,
};

export type Uren = { open: string; dicht: string };

export function urenOp(weekdag: number): Uren | null {
  const tabel = agenda.openingstijden as Record<number, Uren | null>;
  return tabel[weekdag] ?? null;
}

const kort = ["", "ma", "di", "wo", "do", "vr", "za", "zo"];

export function openingsregels(): { dagen: string; uren: string }[] {
  const groepen: { van: number; tot: number; uren: string }[] = [];
  for (let dag = 1; dag <= 7; dag++) {
    const uren = urenOp(dag);
    const tekst = uren ? `${uren.open}–${uren.dicht}` : "gesloten";
    const laatste = groepen[groepen.length - 1];
    if (laatste && laatste.uren === tekst && laatste.tot === dag - 1) {
      laatste.tot = dag;
    } else {
      groepen.push({ van: dag, tot: dag, uren: tekst });
    }
  }
  return groepen.map((groep) => ({
    dagen: groep.van === groep.tot ? kort[groep.van] : `${kort[groep.van]}–${kort[groep.tot]}`,
    uren: groep.uren,
  }));
}
