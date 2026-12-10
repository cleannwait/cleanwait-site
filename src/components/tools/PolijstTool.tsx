"use client";

import { AdviesBlok } from "@/components/tools/AdviesBlok";
import { Quiz, type QuizVraag } from "@/components/tools/Quiz";
import { polijstAdvies } from "@/lib/advies";

const vragen: QuizVraag[] = [
  {
    id: "lak",
    titel: "Hoe is de lak nu?",
    uitleg: "Alleen vuil is geen kras. Diepe krassen zie je, of je voelt ze met een nagel.",
    opties: [
      { id: "vuil", label: "Alleen vuil", tekst: "Stof en aanslag. Weinig krassen." },
      { id: "dof", label: "Dof", tekst: "Weinig glans, bijna geen krassen." },
      { id: "swirls", label: "Swirls", tekst: "Fijne krasjes in een web, vaak van de wasstraat." },
      { id: "diep", label: "Diepe krassen", tekst: "Je ziet ze duidelijk, of je voelt ze." },
    ],
  },
  {
    id: "doel",
    titel: "Wat moet het worden?",
    uitleg: "Dit is het doel. De staat van de lak bepaalt of dat in één stap kan.",
    opties: [
      { id: "bescherm", label: "Schoon en beschermd", tekst: "Wassen, en daarna een laag." },
      { id: "glans", label: "Glans terug", tekst: "Meer diepte, zonder zware correctie." },
      { id: "krassen", label: "Krassen aanpakken", tekst: "Zover de lak dat toelaat." },
    ],
  },
  {
    id: "ruw",
    titel: "Voelt de lak ruw?",
    uitleg: "Ruw is vastzittend vuil, niet alleen stof. Dat halen we weg met kleien, vóór het polijsten.",
    opties: [
      { id: "ja", label: "Ja, ruw", tekst: "Vastzittend vuil, niet alleen stof." },
      { id: "nee", label: "Nee, glad", tekst: "Na het wassen voelt de lak glad." },
      { id: "weetniet", label: "Weet ik niet", tekst: "Dan kijken we of kleien nodig is." },
    ],
  },
  {
    id: "straat",
    titel: "Hoe vaak ga je naar de wasstraat?",
    uitleg: "Borstels maken fijne krasjes. Vaak door de wasstraat maakt de behandeling zwaarder.",
    tonen: (antwoorden) => antwoorden.lak === "swirls",
    opties: [
      { id: "nooit", label: "Bijna nooit", tekst: "Meestal met de hand." },
      { id: "soms", label: "Soms", tekst: "Af en toe een borstelstraat." },
      { id: "vaak", label: "Vaak", tekst: "Wekelijks of vaker." },
    ],
  },
  {
    id: "leeftijd",
    titel: "Hoe oud is de lak?",
    uitleg: "Oudere lak met swirls heeft vaker meer dan één polijststap nodig.",
    tonen: (antwoorden) => antwoorden.lak === "swirls",
    opties: [
      { id: "nieuw", label: "Tot 2 jaar", tekst: "Nieuw, of net gespoten." },
      { id: "middel", label: "2 tot 7 jaar", tekst: "Dagelijks gebruikt." },
      { id: "oud", label: "Ouder dan 7 jaar", tekst: "De lak heeft al jaren mee." },
      { id: "weetniet", label: "Weet ik niet", tekst: "Dat zien we bij de auto." },
    ],
  },
  {
    id: "eerder",
    titel: "Is de lak al gepolijst?",
    uitleg: "Vaak polijsten slijt de lak. Dan blijven we bij één lichte stap, tenzij de krassen diep zijn.",
    tonen: (antwoorden) => !(antwoorden.lak === "vuil" && antwoorden.doel !== "krassen"),
    opties: [
      { id: "nee", label: "Nog niet", tekst: "Of het is al jaren geleden." },
      { id: "eenkeer", label: "Eén keer", tekst: "Een eerdere glansbeurt." },
      { id: "vaak", label: "Vaker", tekst: "Meerdere keren met de machine." },
    ],
  },
  {
    id: "bescherming",
    titel: "Welke bescherming daarna?",
    uitleg: "Wax gaat het kortst mee. Sealant langer. Coating het langst. We noemen geen merk en geen jaren.",
    opties: [
      { id: "wax", label: "Wax", tekst: "Warme glans, voor kortere tijd." },
      { id: "sealant", label: "Sealant", tekst: "Langer mee dan wax. Geen coating." },
      { id: "coating", label: "Coating", tekst: "De laag die het langst meegaat." },
      { id: "weetniet", label: "Weet ik nog niet", tekst: "Dan stellen we een sealant voor als je bescherming wilt." },
    ],
  },
];

export function PolijstTool() {
  return (
    <Quiz
      vragen={vragen}
      uitslag={(antwoorden, opnieuw) => <AdviesBlok advies={polijstAdvies(antwoorden)} opnieuw={opnieuw} />}
    />
  );
}
