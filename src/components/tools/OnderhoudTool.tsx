"use client";

import { AdviesBlok } from "@/components/tools/AdviesBlok";
import { Quiz, type QuizVraag } from "@/components/tools/Quiz";
import { onderhoudAdvies } from "@/lib/advies";

const nietAlleenBinnen = (antwoorden: Record<string, string>) => antwoorden.deel !== "binnen";

const vragen: QuizVraag[] = [
  {
    id: "deel",
    titel: "Wat houden we bij?",
    uitleg: "Dit is de beurt die terugkomt. Lakvragen slaan we over als je alleen de binnenkant wilt.",
    opties: [
      { id: "binnen", label: "De binnenkant", tekst: "Stoelen, matten en dashboard." },
      { id: "buiten", label: "De buitenkant", tekst: "Wassen, velgen en de lak in de gaten houden." },
      { id: "allebei", label: "Binnen en buiten", tekst: "Een vaste complete beurt." },
    ],
  },
  {
    id: "staan",
    titel: "Waar staat de auto?",
    uitleg: "Buiten en op straat wordt een auto sneller vuil dan in een garage.",
    opties: [
      { id: "garage", label: "Garage of carport", tekst: "Uit de regen en de zon." },
      { id: "buiten", label: "Buiten", tekst: "Oprit of parkeerplaats." },
      { id: "straat", label: "Op straat", tekst: "Stof, bomen of zout." },
    ],
  },
  {
    id: "rijden",
    titel: "Hoeveel rij je?",
    uitleg: "Veel kilometers betekent vaker vuil, en dus een korter ritme.",
    opties: [
      { id: "weinig", label: "Weinig", tekst: "Korte ritten, of de auto staat vaak stil." },
      { id: "normaal", label: "Normaal", tekst: "Naar het werk en boodschappen." },
      { id: "veel", label: "Veel", tekst: "Elke dag een flink stuk." },
    ],
  },
  {
    id: "gezin",
    titel: "Gaan er kinderen of dieren mee?",
    uitleg: "Kruimels, modder en haren maken de binnenkant sneller vuil.",
    opties: [
      { id: "nee", label: "Nee", tekst: "Weinig kruimels of haren." },
      { id: "ja", label: "Ja", tekst: "Kruimels, modder of haren." },
    ],
  },
  {
    id: "straat",
    titel: "Hoe vaak ga je naar de wasstraat?",
    uitleg: "Een borstelstraat maakt swirls. Die halen we niet bij elke onderhoudsbeurt weg.",
    tonen: nietAlleenBinnen,
    opties: [
      { id: "nooit", label: "Bijna nooit", tekst: "Meestal met de hand." },
      { id: "maand", label: "Ongeveer maandelijks", tekst: "Af en toe een borstelstraat." },
      { id: "week", label: "Wekelijks of vaker", tekst: "Wekelijks of vaker door de borstelstraat." },
    ],
  },
  {
    id: "vuil",
    titel: "Wat komt er het meest op de lak?",
    uitleg: "Zout en hars vragen meer aandacht dan stof en regen.",
    tonen: nietAlleenBinnen,
    opties: [
      { id: "normaal", label: "Stof en regen", tekst: "Vuil van de weg." },
      { id: "zout", label: "Winterzout", tekst: "Pekel in de koude maanden." },
      { id: "hars", label: "Bomen of hars", tekst: "Onder bomen, of plakkerige aanslag." },
    ],
  },
  {
    id: "laag",
    titel: "Zit er al bescherming op de lak?",
    uitleg: "Een coating leggen we niet elke beurt opnieuw. Wax of sealant houden we bij.",
    tonen: nietAlleenBinnen,
    opties: [
      { id: "geen", label: "Nog geen laag", tekst: "Kale lak, of dat weet ik niet." },
      { id: "wax", label: "Wax of sealant", tekst: "Een laag die we bijhouden." },
      { id: "coating", label: "Coating", tekst: "Die houden we bij. We leggen niet elke beurt een nieuwe." },
    ],
  },
];

export function OnderhoudTool() {
  return (
    <Quiz
      vragen={vragen}
      uitslag={(antwoorden, opnieuw) => <AdviesBlok advies={onderhoudAdvies(antwoorden)} opnieuw={opnieuw} />}
    />
  );
}
