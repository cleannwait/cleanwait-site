"use client";

import { AdviesBlok } from "@/components/tools/AdviesBlok";
import { Quiz, type QuizVraag } from "@/components/tools/Quiz";
import { interieurAdvies } from "@/lib/advies";

const vragen: QuizVraag[] = [
  {
    id: "doel",
    titel: "Wat moet er gebeuren?",
    uitleg: "Opfrissen is stofzuigen en afnemen. Grondig schoon haalt vuil uit de stof. Geur is een aparte behandeling.",
    opties: [
      { id: "opfris", label: "Opfrissen", tekst: "Stofzuigen en afnemen." },
      { id: "diep", label: "Grondig schoon", tekst: "Ook het vuil dat in de stof zit." },
      { id: "geurweg", label: "Vooral de geur", tekst: "De geur moet weg." },
    ],
  },
  {
    id: "bekleding",
    titel: "Wat zit er op de stoelen?",
    uitleg: "Leer reinigen en voeden we. Extractie is voor stof, niet voor leer.",
    opties: [
      { id: "stof", label: "Stof", tekst: "Textiel of een suède-achtige stof." },
      { id: "leer", label: "Leer", tekst: "Lederen stoelen." },
      { id: "mix", label: "Stof en leer", tekst: "Deels leer, deels stof." },
      { id: "weetniet", label: "Weet ik niet", tekst: "Dat zien we bij de auto." },
    ],
  },
  {
    id: "vlekken",
    titel: "Hoe zitten de vlekken?",
    uitleg: "Diep in de stof vraagt sproei-extractie. Een gewone beurt haalt dat niet weg.",
    opties: [
      { id: "geen", label: "Bijna geen", tekst: "Stof en gebruikssporen." },
      { id: "paar", label: "Een paar", tekst: "Zichtbaar, niet diep in de stof." },
      { id: "veel", label: "Veel of diep", tekst: "Ingetrokken in de stof." },
    ],
  },
  {
    id: "nat",
    titel: "Matten, hemel en kofferbak?",
    uitleg: "Flink vuil op de matten of in de hemel vraagt meer dan stofzuigen.",
    opties: [
      { id: "normaal", label: "Normaal", tekst: "Stoffig, niet nat." },
      { id: "flink", label: "Flink vuil", tekst: "Modder, vlekken of een natte plek." },
    ],
  },
  {
    id: "geur",
    titel: "Hoe ruikt de auto?",
    uitleg: "Een geur behandelen we pas nadat het vuil weg is. Anders komt ze terug.",
    opties: [
      { id: "geen", label: "Geen bijzondere geur", tekst: "De auto ruikt zoals altijd." },
      { id: "beetje", label: "Een beetje", tekst: "Muf of niet fris." },
      { id: "sterk", label: "Sterk", tekst: "De geur valt meteen op." },
    ],
  },
  {
    id: "rook",
    titel: "Is er gerookt in de auto?",
    uitleg: "Rook blijft in de stof zitten. Wordt er nog gerookt, dan komt de geur na de behandeling terug.",
    opties: [
      { id: "nee", label: "Nee", tekst: "Er is niet gerookt." },
      { id: "vroeger", label: "Vroeger", tekst: "De geur zit er nog een beetje." },
      { id: "nu", label: "Nog steeds", tekst: "Er wordt nog gerookt." },
    ],
  },
  {
    id: "dieren",
    titel: "Gaan er huisdieren mee?",
    uitleg: "Haren uit de naden is apart werk. De geur van een dier is weer een andere behandeling.",
    opties: [
      { id: "nee", label: "Nee", tekst: "Geen hond of kat in de auto." },
      { id: "haren", label: "Vooral haren", tekst: "Haren in stoelen en naden." },
      { id: "geur", label: "Haren en geur", tekst: "De geur van het dier zit er nog." },
    ],
  },
  {
    id: "kinderen",
    titel: "Kinderen of kruimels?",
    uitleg: "Kruimels zuigen we op. Drank en modder die in de stof zitten, vragen meer.",
    opties: [
      { id: "nee", label: "Nee", tekst: "Weinig kruimels of vlekken." },
      { id: "soms", label: "Soms", tekst: "Af en toe kruimels of een vlek." },
      { id: "vaak", label: "Vaak", tekst: "Drank, eten of modder." },
    ],
  },
];

export function InterieurTool() {
  return (
    <Quiz
      vragen={vragen}
      uitslag={(antwoorden, opnieuw) => <AdviesBlok advies={interieurAdvies(antwoorden)} opnieuw={opnieuw} />}
    />
  );
}
