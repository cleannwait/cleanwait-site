"use client";

import { AdviesBlok } from "@/components/tools/AdviesBlok";
import { Quiz, type QuizVraag } from "@/components/tools/Quiz";
import { keuzeAdvies, type Antwoorden } from "@/lib/advies";

const binnenOfAllebei = (antwoorden: Antwoorden) => antwoorden.wat === "binnen" || antwoorden.wat === "allebei";
const lakRelevant = (antwoorden: Antwoorden) => antwoorden.wat === "buiten" || antwoorden.wat === "allebei" || antwoorden.wat === "lak";

const vragen: QuizVraag[] = [
  {
    id: "wie",
    titel: "Voor wie is de auto?",
    uitleg: "Een eigen auto krijgt een beurt of een contract. Een bedrijf krijgt een voorstel, zonder prijs op de site.",
    opties: [
      { id: "particulier", label: "Mijn eigen auto", tekst: "Eén of een paar auto's van jou." },
      { id: "zakelijk", label: "Auto's van het bedrijf", tekst: "Personenauto's of werkbusjes." },
    ],
  },
  {
    id: "wat",
    titel: "Wat moet er gebeuren?",
    uitleg: "Kies wat je nu wilt. Een extra behandeling kan er later bij.",
    opties: [
      { id: "binnen", label: "Alleen de binnenkant", tekst: "Stoelen, matten en dashboard." },
      { id: "buiten", label: "Alleen de buitenkant", tekst: "Wassen, of de lak." },
      { id: "allebei", label: "Binnen en buiten", tekst: "Eén complete beurt." },
      { id: "lak", label: "Vooral de lak", tekst: "Glans of krassen." },
    ],
  },
  {
    id: "vies",
    titel: "Hoe vies is de binnenkant?",
    uitleg: "Licht is stof. Flink betekent vlekken die in de stof zitten.",
    tonen: binnenOfAllebei,
    opties: [
      { id: "licht", label: "Licht", tekst: "Stof, bijna geen vlekken." },
      { id: "normaal", label: "Normaal", tekst: "Gebruikssporen van alledag." },
      { id: "flink", label: "Flink", tekst: "Vlekken, modder of kruimels in de stof." },
    ],
  },
  {
    id: "bekleding",
    titel: "Wat zit er op de stoelen?",
    uitleg: "Leer reinigen en voeden we apart. Diepe vlekken in stof gaan naar de dieptereiniging.",
    tonen: binnenOfAllebei,
    opties: [
      { id: "stof", label: "Stof", tekst: "Textiel of een suède-achtige stof." },
      { id: "leer", label: "Leer", tekst: "Lederen stoelen." },
      { id: "mix", label: "Stof en leer", tekst: "Deels leer, deels stof." },
    ],
  },
  {
    id: "lak",
    titel: "Hoe is de lak?",
    uitleg: "In orde betekent: wassen is genoeg. Duidelijke krassen vragen meer dan één polijststap.",
    tonen: lakRelevant,
    opties: [
      { id: "goed", label: "In orde", tekst: "Schoonmaken is genoeg." },
      { id: "dof", label: "Dof", tekst: "Weinig glans, bijna geen krassen." },
      { id: "swirls", label: "Lichte swirls", tekst: "Fijne krasjes, vaak van de wasstraat." },
      { id: "krassen", label: "Duidelijke krassen", tekst: "Die wil ik laten behandelen." },
    ],
  },
  {
    id: "straat",
    titel: "Hoe vaak ga je naar de wasstraat?",
    uitleg: "Dit telt mee bij lichte swirls. Vaak door de borstels maakt de lakbehandeling zwaarder.",
    tonen: (antwoorden) => lakRelevant(antwoorden) && antwoorden.lak === "swirls",
    opties: [
      { id: "zelden", label: "Zelden", tekst: "Meestal met de hand." },
      { id: "soms", label: "Soms", tekst: "Af en toe een borstelstraat." },
      { id: "vaak", label: "Vaak", tekst: "Wekelijks of vaker." },
    ],
  },
  {
    id: "vaak",
    titel: "Hoe vaak wil je langskomen?",
    uitleg: "Eén keer is een losse beurt. Vaker wordt een contract of een vast voorstel. Daar staat geen prijs op de site.",
    opties: [
      { id: "eenmalig", label: "Eén keer", tekst: "Een losse beurt." },
      { id: "regelmatig", label: "Vaker", tekst: "Een vast ritme." },
    ],
  },
  {
    id: "extra",
    titel: "Is er iets extra's?",
    uitleg: "Vink aan wat erbij hoort. Meer dan één mag. Geen extra's nodig laat de beurt zoals die is.",
    meerdere: true,
    exclusief: "geen",
    opties: [
      { id: "geur", label: "Geur", tekst: "Rook, muf of huisdier.", tonen: binnenOfAllebei },
      { id: "dieren", label: "Dierenhaar", tekst: "Haren in stoelen en naden.", tonen: binnenOfAllebei },
      {
        id: "velgen",
        label: "Vieze velgen",
        tekst: "Remstof die met een gewone was blijft zitten.",
        tonen: lakRelevant,
      },
      {
        id: "motor",
        label: "Motorruimte",
        tekst: "Stof en aanslag uit de motorruimte.",
        tonen: lakRelevant,
      },
      { id: "geen", label: "Geen extra's nodig", tekst: "De gekozen beurt is genoeg." },
    ],
  },
];

export function Keuzehulp() {
  return (
    <Quiz
      vragen={vragen}
      uitslag={(antwoorden, opnieuw) => <AdviesBlok advies={keuzeAdvies(antwoorden)} opnieuw={opnieuw} />}
    />
  );
}
