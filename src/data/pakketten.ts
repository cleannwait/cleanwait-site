/**
 * PAKKETTEN EN PRIJZEN
 *
 * Pas hier de prijzen aan. Meer hoef je niet te doen: de homepage,
 * de boekingspagina en de zakelijke pagina lezen dit bestand.
 *
 * prijs: precies zoals de bezoeker het ziet. Voorbeelden: "€80" of "€55–70".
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
    id: "b2b-snel",
    naam: "B2B Snel",
    prijs: "€80",
    prijsVan: 80,
    prijsSoort: "vast",
    duurMinuten: 120,
    voor: "Zakelijk",
    kort: "Onderhoudsbeurt in- en exterieur, ongeveer 2 uur.",
    punten: [
      "Stofzuigen en kunststof afnemen",
      "Ruiten binnen en buiten",
      "Buitenkant wassen en streeploos drogen",
      "Voor auto's en bedrijfsbussen die er weer netjes uit moeten",
    ],
  },
  {
    id: "lesauto",
    naam: "Lesauto",
    prijs: "€55–70",
    prijsVan: 55,
    prijsSoort: "richtprijs",
    duurMinuten: 90,
    voor: "Rijscholen",
    kort: "Snel weer fris voor de volgende leerling.",
    punten: [
      "Interieur en exterieur",
      "Afgestemd op lesauto's",
      "Ongeveer 1,5 uur",
      "De prijs hangt af van formaat en hoe vies de auto is",
    ],
  },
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
