/**
 * PAKKETTEN EN PRIJZEN
 *
 * Dit is het enige bestand met bedragen. De site leest het vanzelf.
 *
 * Een prijs invullen:
 * 1. Zet `prijs` op wat de bezoeker ziet, bijvoorbeeld "€80" of "€90–120".
 * 2. Zet `prijsVan` op het laagste bedrag, als getal zonder euroteken.
 * 3. Zet `prijsSoort` op "richtprijs" of "vast".
 * 4. Zet `boekbaar` op true als iemand hem online mag plannen.
 * 5. Zet `duurMinuten` op hoelang de agenda dan dichtgaat.
 *
 * Zolang je het bedrag niet weet: laat `prijs` op "Prijs op aanvraag",
 * `prijsVan` op null, `prijsSoort` op "aanvraag" en `boekbaar` op false.
 * Verzin hier geen bedrag.
 */

export type CategorieId = "beurt" | "lak" | "bescherming" | "binnen" | "buiten";
export type PrijsSoort = "vast" | "richtprijs" | "aanvraag";

export type Pakket = {
  id: string;
  naam: string;
  prijs: string;
  prijsVan: number | null;
  prijsSoort: PrijsSoort;
  duurMinuten: number;
  categorie: CategorieId;
  voor: string;
  kort: string;
  punten: string[];
  boekbaar: boolean;
};

export const categorieen: { id: CategorieId; label: string; tekst: string; los: boolean }[] = [
  {
    id: "beurt",
    label: "Beurten",
    tekst: "Een hele beurt. Compleet is binnen en buiten samen. Interieur en exterieur zijn elk één kant.",
    los: false,
  },
  {
    id: "lak",
    label: "Lak",
    tekst: "Alleen de lak. Los, of bovenop een beurt. Eén stap maakt glans. Meerdere stappen pakken sterkere krassen aan. Kleien gaat vóór het polijsten.",
    los: true,
  },
  {
    id: "bescherming",
    label: "Bescherming",
    tekst: "Een laag op schone lak. Wax gaat het kortst mee. Sealant langer. Coating het langst. Geen merk en geen jaren als belofte.",
    los: true,
  },
  {
    id: "binnen",
    label: "Binnen",
    tekst: "Eén gerichte behandeling van de binnenkant. Los, of bovenop een interieurbeurt.",
    los: true,
  },
  {
    id: "buiten",
    label: "Buiten",
    tekst: "Eén gerichte behandeling van de buitenkant. Los, of bovenop een exterieurbeurt.",
    los: true,
  },
];

const volgorde = [
  "particulier",
  "interieur",
  "exterieur",
  "glans",
  "correctie",
  "kleien",
  "wax",
  "sealant",
  "coating",
  "extractor",
  "leer",
  "ozon",
  "haren",
  "velgen",
  "motor",
];

const aanvraag = "Prijs op aanvraag";

export const pakketten: Pakket[] = [
  {
    id: "interieur",
    naam: "Interieur",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "beurt",
    voor: "Beurt",
    kort: "De binnenkant opfrissen. Stof en aanslag gaan eraf.",
    punten: [
      "Stofzuigen van stoelen, matten en kofferbak",
      "Dashboard, middenconsole en deurpanelen",
      "Ruiten van binnen",
      "Geen sproei-extractie en geen leerbehandeling",
    ],
    boekbaar: false,
  },
  {
    id: "exterieur",
    naam: "Exterieur",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "beurt",
    voor: "Beurt",
    kort: "De buitenkant wassen en drogen. De lak wordt niet gepolijst.",
    punten: [
      "Wassen met de hand en drogen",
      "Velgen en banden",
      "Deurposten en naden",
      "Geen polijstbeurt",
    ],
    boekbaar: false,
  },
  {
    id: "particulier",
    naam: "Particulier compleet",
    prijs: "€140–195",
    prijsVan: 140,
    prijsSoort: "richtprijs",
    duurMinuten: 180,
    categorie: "beurt",
    voor: "Beurt",
    kort: "Grondige beurt voor je eigen auto, binnen en buiten.",
    punten: [
      "Naden, deurposten en matten",
      "Velgen en een zorgvuldige buitenkant",
      "Dashboard, middenconsole en ruiten",
      "De prijs hangt af van formaat en staat",
    ],
    boekbaar: true,
  },
  {
    id: "glans",
    naam: "1-staps glans / polijsten",
    prijs: "€125–150",
    prijsVan: 125,
    prijsSoort: "richtprijs",
    duurMinuten: 180,
    categorie: "lak",
    voor: "Lak",
    kort: "Eén polijststap voor meer diepte en glans.",
    punten: [
      "Eén stap polijsten",
      "Swirls worden zachter, de lak krijgt glans terug",
      "Geen meerlaagse lakcorrectie",
      "Je hoort vooraf wat één stap op jouw lak doet",
    ],
    boekbaar: true,
  },
  {
    id: "correctie",
    naam: "Meerstaps correctie",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "lak",
    voor: "Lak",
    kort: "Meerdere polijststappen voor sterkere swirls en krassen.",
    punten: [
      "Eerst kijken of één stap genoeg is",
      "Daarna meerdere stappen, van grof naar fijn",
      "Niet elke kras gaat weg. Lak is eindig",
      "Geen belofte in procenten",
    ],
    boekbaar: false,
  },
  {
    id: "kleien",
    naam: "Kleien",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "lak",
    voor: "Lak",
    kort: "Vastzittend vuil van de lak halen, vóór het polijsten.",
    punten: [
      "Haalt aanslag weg die wassen laat zitten",
      "Denk aan spoorstof en ruwe plekken",
      "Gebeurt vóór een glansbeurt of correctie",
      "Op zichzelf maakt kleien de lak niet spiegelglad",
    ],
    boekbaar: false,
  },
  {
    id: "wax",
    naam: "Wax",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "bescherming",
    voor: "Bescherming",
    kort: "Een dunne laag voor glans en korte bescherming.",
    punten: [
      "Komt op een schone lak",
      "Geeft een warme glans",
      "Gaat minder lang mee dan een sealant",
      "Geen coating",
    ],
    boekbaar: false,
  },
  {
    id: "sealant",
    naam: "Sealant",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "bescherming",
    voor: "Bescherming",
    kort: "Een synthetische laag. Langer dan wax, korter dan een coating.",
    punten: [
      "Komt op een schone lak",
      "Beschermt langer dan wax",
      "Is geen coating",
      "Hoe lang hij meegaat, hangt af van wassen en weer",
    ],
    boekbaar: false,
  },
  {
    id: "coating",
    naam: "Coating",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "bescherming",
    voor: "Bescherming",
    kort: "Een beschermlaag op een lak die eerst schoon en glad genoeg is.",
    punten: [
      "Eerst wassen, en kleien of polijsten als dat nodig is",
      "Daarna de laag",
      "Hoe lang hij meegaat, hangt af van gebruik",
      "Geen merknaam en geen jaartal als belofte",
    ],
    boekbaar: false,
  },
  {
    id: "leer",
    naam: "Leerbehandeling",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "binnen",
    voor: "Binnen",
    kort: "Leder reinigen en voeden.",
    punten: [
      "Vuil en oude aanslag van het leer",
      "Daarna voeden, zodat het soepel blijft",
      "Geen reparatie van scheuren",
      "Geen nieuwe kleur",
    ],
    boekbaar: false,
  },
  {
    id: "ozon",
    naam: "Ozonbehandeling",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "binnen",
    voor: "Binnen",
    kort: "Geur in het interieur aanpakken.",
    punten: [
      "Voor rook, huisdier of een muffe lucht",
      "Eerst het vuil weg, anders komt de geur terug",
      "De auto is leeg tijdens de behandeling",
      "Daarna luchten we hem",
    ],
    boekbaar: false,
  },
  {
    id: "extractor",
    naam: "Dieptereiniging stoelen",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "binnen",
    voor: "Binnen",
    kort: "Sproei-extractie: vuil uit de stof trekken.",
    punten: [
      "Voor ingetrokken vlekken in stoelen en bekleding",
      "Reinigen en het vuile water weer opzuigen",
      "De stof moet daarna drogen",
      "Een scheur of gat blijft zitten",
    ],
    boekbaar: false,
  },
  {
    id: "velgen",
    naam: "Velgen reinigen",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "buiten",
    voor: "Buiten",
    kort: "Remstof en aanslag van de velg.",
    punten: [
      "Velg schoon van remstof en aanslag",
      "De band blijft heel",
      "Geen reparatie van stoeprandschade",
      "Kan los, of bij een exterieurbeurt",
    ],
    boekbaar: false,
  },
  {
    id: "motor",
    naam: "Motorruimte",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "buiten",
    voor: "Buiten",
    kort: "Stof en aanslag weg, zonder de elektra nat te spuiten.",
    punten: [
      "Voorzichtig afnemen",
      "Geen hogedruk op stekkers en elektronica",
      "Alleen uiterlijk schoon",
      "Geen reparatie en geen diagnose",
    ],
    boekbaar: false,
  },
  {
    id: "haren",
    naam: "Dierenhaar verwijderen",
    prijs: aanvraag,
    prijsVan: null,
    prijsSoort: "aanvraag",
    duurMinuten: 0,
    categorie: "binnen",
    voor: "Binnen",
    kort: "Haren uit stoelen, naden en matten.",
    punten: [
      "Haren uit stof en naden",
      "Werkt samen met een interieurbeurt of extractie",
      "Geur is een aparte behandeling",
      "Nieuwe haren na de rit komen terug",
    ],
    boekbaar: false,
  },
];

export function getPakket(id: string): Pakket | undefined {
  return pakketten.find((pakket) => pakket.id === id);
}

export function boekbarePakketten(): Pakket[] {
  return pakketten.filter((pakket) => pakket.boekbaar);
}

export function pakkettenIn(categorie: CategorieId): Pakket[] {
  return pakketten
    .filter((pakket) => pakket.categorie === categorie)
    .sort((a, b) => volgorde.indexOf(a.id) - volgorde.indexOf(b.id));
}

export function duurVan(pakket: Pakket): number {
  return pakket.duurMinuten > 0 ? pakket.duurMinuten : 120;
}

export function prijsSoortLabel(pakket: Pakket): string {
  if (pakket.prijsSoort === "vast") return "vaste prijs";
  if (pakket.prijsSoort === "richtprijs") return "richtprijs";
  return "prijs op aanvraag";
}
