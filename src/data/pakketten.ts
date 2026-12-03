/**
 * PAKKETTEN EN PRIJZEN
 *
 * Pas hier de prijzen aan. Meer hoef je niet te doen: de homepage,
 * de boekingspagina en de zakelijke pagina lezen dit bestand.
 *
 * prijs: precies zoals de bezoeker het ziet. Voorbeelden: "€140–195" of "€125–150".
 * prijsVan: het laagste bedrag, alleen als getal (zonder euroteken).
 * duurMinuten: hoelang het moment in de agenda wordt geblokkeerd.
 * prijsSoort: "vast" of "richtprijs".
 * punten: de korte opsomming onder het pakket. Elk punt tussen aanhalingstekens.
 */

export type Pakket = {
  id: string;
  naam: string;
  prijs: string;
  prijsVan: number;
  prijsSoort: "vast" | "richtprijs";
  duurMinuten: number;
  voor: string;
  kort: string;
  punten: string[];
};

export const pakketten: Pakket[] = [
  {
    id: "glans",
    naam: "1-staps glans / polijsten",
    prijs: "€125–150",
    prijsVan: 125,
    prijsSoort: "richtprijs",
    duurMinuten: 180,
    voor: "Lak",
    kort: "Eén polijststap voor meer diepte en glans.",
    punten: [
      "Eén stap polijsten",
      "Swirls worden zachter, de lak krijgt glans terug",
      "Geen meerlaagse lakcorrectie",
      "Je hoort vooraf wat één stap op jouw lak doet",
    ],
  },
  {
    id: "particulier",
    naam: "Particulier compleet",
    prijs: "€140–195",
    prijsVan: 140,
    prijsSoort: "richtprijs",
    duurMinuten: 180,
    voor: "Particulier",
    kort: "Grondige beurt voor je eigen auto, binnen en buiten.",
    punten: [
      "Naden, deurposten en matten",
      "Velgen en een zorgvuldige buitenkant",
      "Dashboard, middenconsole en ruiten",
      "De prijs hangt af van formaat en staat",
    ],
  },
];

export function getPakket(id: string): Pakket | undefined {
  return pakketten.find((pakket) => pakket.id === id);
}

export function duurVan(pakket: Pakket): number {
  return pakket.duurMinuten > 0 ? pakket.duurMinuten : 120;
}
