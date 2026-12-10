export type ToolKaart = {
  href: string;
  kicker: string;
  titel: string;
  tekst: string;
  hoofd?: boolean;
};

/** Zelfde volgorde op de homepage, de toolspagina en in het menu. */
export const toolKaarten: ToolKaart[] = [
  {
    href: "/keuzehulp",
    kicker: "Start hier",
    titel: "Keuzehulp",
    tekst: "Weet je niet wat de auto nodig heeft? Een paar vragen, daarna een advies en een volgende stap.",
    hoofd: true,
  },
  {
    href: "/tools/polijsten",
    kicker: "Lak",
    titel: "Polijstadvies",
    tekst: "Dof, swirls of krassen. Je ziet of wassen genoeg is, of dat er gepolijst moet worden.",
  },
  {
    href: "/tools/interieur",
    kicker: "Binnen",
    titel: "Stoelen en interieur",
    tekst: "Stof, leer, vlekken, geur of haren. Je ziet wat de binnenkant nodig heeft.",
  },
  {
    href: "/tools/onderhoud",
    kicker: "Ritme",
    titel: "Hoe vaak onderhoud?",
    tekst: "Hoe vaak terugkomen. Een contract heeft geen prijs op de site.",
  },
];
