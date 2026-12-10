/**
 * FOTO'S
 *
 * De bestanden zelf staan in de map public/fotos.
 *
 * Snelste manier: vervang een bestand door een echte foto met dezelfde naam.
 * Dan hoef je hier niets te wijzigen.
 *
 * before = de foto vóór de reiniging (links in de schuif).
 * after  = de foto ná de reiniging (rechts in de schuif).
 * Gebruik voor een set twee foto's vanuit dezelfde hoek.
 * noot = een eerlijke zin onder de schuif, bijvoorbeeld over schade die we niet repareren.
 */

export type VoorNaSet = {
  id: string;
  titel: string;
  before: string;
  after: string;
  altBefore: string;
  altAfter: string;
  noot?: string;
};

/** Eigen voor- en nafoto van een Toyota-motorruimte. Alleen bij het pakket Motorruimte. */
export const motorruimte: VoorNaSet = {
  id: "motorruimte",
  titel: "Motorruimte",
  before: "/fotos/motorruimte-voor.webp",
  after: "/fotos/motorruimte-na.webp",
  altBefore: "Toyota-motorruimte vóór de reiniging, met stof en aanslag",
  altAfter: "Dezelfde Toyota-motorruimte na de reiniging",
};

export const voorNa: VoorNaSet[] = [
  {
    id: "stoel",
    titel: "Stoel",
    before: "/fotos/stoel-voor.webp",
    after: "/fotos/stoel-na.webp",
    altBefore: "Stoel vóór de reiniging, met vlekken en stof",
    altAfter: "Dezelfde stoel na de reiniging",
  },
  {
    id: "deur",
    titel: "Deur",
    before: "/fotos/deur-voor.webp",
    after: "/fotos/deur-na.webp",
    altBefore: "Deurpaneel vóór de reiniging, stoffig en met gebruikssporen",
    altAfter: "Hetzelfde deurpaneel na de reiniging. De scheuren bovenaan zijn oude schade.",
    noot: "De scheuren in het vinyl bovenaan zaten er al. Die hebben we niet gerepareerd.",
  },
];
