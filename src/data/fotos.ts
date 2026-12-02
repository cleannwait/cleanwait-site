/**
 * FOTO'S
 *
 * De bestanden zelf staan in de map public/fotos.
 *
 * Snelste manier: vervang een bestand door een echte foto met dezelfde naam.
 * Dan hoef je hier niets te wijzigen.
 *
 * Nieuwe foto? Zet het bestand in public/fotos en verander het pad hier,
 * bijvoorbeeld "/fotos/mijn-foto.jpg".
 *
 * before = de foto vóór de reiniging (links in de schuif).
 * after  = de foto ná de reiniging (rechts in de schuif).
 * Gebruik voor een set twee foto's vanuit dezelfde hoek.
 */

export type VoorNaSet = {
  id: string;
  titel: string;
  before: string;
  after: string;
  altBefore: string;
  altAfter: string;
};

export const voorNa: VoorNaSet[] = [
  {
    id: "exterieur",
    titel: "Lak",
    before: "/fotos/voor-exterieur.jpg",
    after: "/fotos/na-exterieur.jpg",
    altBefore: "Placeholder van lak vóór de behandeling",
    altAfter: "Placeholder van lak ná de behandeling",
  },
  {
    id: "interieur",
    titel: "Interieur",
    before: "/fotos/voor-interieur.jpg",
    after: "/fotos/na-interieur.jpg",
    altBefore: "Placeholder van een interieur vóór de reiniging",
    altAfter: "Placeholder van een interieur ná de reiniging",
  },
];

export type GalerijFoto = {
  src: string;
  alt: string;
  onderschrift: string;
};

export const galerij: GalerijFoto[] = [
  {
    src: "/fotos/galerij-lak.jpg",
    alt: "Placeholder van glans op lak",
    onderschrift: "Lak — voorbeeldfoto",
  },
  {
    src: "/fotos/galerij-velg.jpg",
    alt: "Placeholder van een velg",
    onderschrift: "Velg — voorbeeldfoto",
  },
  {
    src: "/fotos/galerij-interieur.jpg",
    alt: "Placeholder van een interieur",
    onderschrift: "Interieur — voorbeeldfoto",
  },
  {
    src: "/fotos/galerij-koplamp.jpg",
    alt: "Placeholder van een koplamp",
    onderschrift: "Koplamp — voorbeeldfoto",
  },
];
