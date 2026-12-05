"use client";

import { AanbodKaarten, OpnieuwKnop, uniek } from "@/components/tools/AanbodKaarten";
import { Quiz, type QuizVraag } from "@/components/tools/Quiz";

const vragen: QuizVraag[] = [
  {
    id: "bekleding",
    titel: "Wat zit er op de stoelen?",
    opties: [
      { id: "stof", label: "Stof", tekst: "Textiel of een suède-achtige stof." },
      { id: "leer", label: "Leer", tekst: "Lederen stoelen." },
      { id: "mix", label: "Allebei", tekst: "Deels leer, deels stof." },
      { id: "weetniet", label: "Weet ik niet", tekst: "We zien het ter plekke." },
    ],
  },
  {
    id: "vlekken",
    titel: "Hoe zitten de vlekken?",
    opties: [
      { id: "geen", label: "Bijna geen", tekst: "Stof en gebruikssporen." },
      { id: "paar", label: "Een paar", tekst: "Zichtbaar, niet diep ingetrokken." },
      { id: "veel", label: "Veel of diep", tekst: "Ingetrokken in de stof." },
    ],
  },
  {
    id: "geur",
    titel: "Hoe ruikt het?",
    opties: [
      { id: "geen", label: "Gewoon", tekst: "Geen storende geur." },
      { id: "beetje", label: "Een beetje", tekst: "Muf of niet fris." },
      { id: "sterk", label: "Sterk", tekst: "Je ruikt het meteen." },
    ],
  },
  {
    id: "dieren",
    titel: "Huisdieren?",
    opties: [
      { id: "nee", label: "Nee", tekst: "Geen hond of kat in de auto." },
      { id: "haren", label: "Vooral haren", tekst: "Haren in stoelen en naden." },
      { id: "geur", label: "Haren en geur", tekst: "Je ruikt het dier nog." },
    ],
  },
  {
    id: "kinderen",
    titel: "Kinderen of kruimels?",
    opties: [
      { id: "nee", label: "Nee", tekst: "Weinig geknoei." },
      { id: "soms", label: "Soms", tekst: "Af en toe kruimels of een vlek." },
      { id: "vaak", label: "Vaak", tekst: "Drank, eten of modder." },
    ],
  },
  {
    id: "rook",
    titel: "Gerookt in de auto?",
    opties: [
      { id: "nee", label: "Nee", tekst: "Nooit." },
      { id: "vroeger", label: "Vroeger", tekst: "De lucht zit er nog een beetje." },
      { id: "nu", label: "Nog steeds", tekst: "Er wordt nog gerookt." },
    ],
  },
  {
    id: "doel",
    titel: "Wat moet er gebeuren?",
    opties: [
      { id: "opfris", label: "Opfrissen", tekst: "Stofzuigen en afnemen." },
      { id: "diep", label: "Echt schoon", tekst: "Ook wat in de stof zit." },
      { id: "geurweg", label: "Vooral de geur", tekst: "De lucht moet weg." },
    ],
  },
  {
    id: "nat",
    titel: "Matten, hemel en kofferbak?",
    opties: [
      { id: "normaal", label: "Normaal", tekst: "Stoffig, niet doorweekt." },
      { id: "flink", label: "Flink vuil", tekst: "Modder, vlekken of een natte plek." },
    ],
  },
];

function advies(antwoorden: Record<string, string>): { ids: string[]; waarom: string } {
  const diep = antwoorden.vlekken === "veel" || antwoorden.kinderen === "vaak" || antwoorden.doel === "diep" || antwoorden.nat === "flink" || antwoorden.dieren === "haren";
  const geur = antwoorden.geur !== "geen" || antwoorden.rook !== "nee" || antwoorden.dieren === "geur" || antwoorden.doel === "geurweg";
  const leer = antwoorden.bekleding === "leer" || antwoorden.bekleding === "mix";
  const ids: string[] = [];
  const stukken: string[] = [];

  if (diep) {
    ids.push("extractor");
    stukken.push("Vlekken of vuil zitten in de stof. Sproei-extractie trekt dat eruit. De stoelen moeten daarna drogen.");
  }

  if (!diep || antwoorden.nat === "flink" || antwoorden.doel !== "geurweg") {
    ids.push("interieur");
    stukken.push(
      diep
        ? "Daarnaast de rest van de binnenkant: dashboard, ruiten, matten en kofferbak."
        : "Een gewone interieurbeurt is genoeg: stofzuigen, dashboard en ruiten. Geen extractie.",
    );
  }

  if (leer) {
    ids.push("leer");
    stukken.push("Leer reinigen we en voeden we. Scheuren en kleur herstellen we niet.");
  } else if (antwoorden.bekleding === "weetniet") {
    stukken.push("Weet je de bekleding niet, dan kijken we ter plekke of leer voeding nodig heeft.");
  }

  if (antwoorden.dieren === "haren" || antwoorden.dieren === "geur") {
    ids.push("haren");
    stukken.push("Dierenhaar gaat apart uit de naden. Nieuwe haren na de volgende rit komen terug.");
  }

  if (geur) {
    ids.push("ozon");
    stukken.push("Ozon pakt de geur aan nadat het vuil weg is. Anders komt de lucht terug. De auto is leeg tijdens de behandeling, en we luchten hem daarna. Wordt er nog gerookt, dan komt de geur terug.");
  }

  if (ids.length === 0) ids.push("interieur");

  return { ids: uniek(ids), waarom: stukken.join(" ") };
}

export function InterieurTool() {
  return (
    <Quiz
      vragen={vragen}
      uitslag={(antwoorden, opnieuw) => {
        const uitkomst = advies(antwoorden);
        return (
          <div>
            <p className="kicker">Interieur</p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl">Dit heeft de binnenkant nodig</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-silver">{uitkomst.waarom}</p>
            <AanbodKaarten ids={uitkomst.ids} />
            <div className="mt-6">
              <OpnieuwKnop onClick={opnieuw} />
            </div>
          </div>
        );
      }}
    />
  );
}
