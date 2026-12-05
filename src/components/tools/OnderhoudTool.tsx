"use client";

import Link from "next/link";
import { AanbodKaarten, OpnieuwKnop, uniek } from "@/components/tools/AanbodKaarten";
import { Quiz, type QuizVraag } from "@/components/tools/Quiz";

const vragen: QuizVraag[] = [
  {
    id: "staan",
    titel: "Waar staat de auto?",
    opties: [
      { id: "garage", label: "Garage of carport", tekst: "Uit de regen en de zon." },
      { id: "buiten", label: "Buiten", tekst: "Oprit of parkeerplaats." },
      { id: "straat", label: "Op straat", tekst: "Stof, bomen of zout." },
    ],
  },
  {
    id: "rijden",
    titel: "Hoeveel rij je?",
    opties: [
      { id: "weinig", label: "Weinig", tekst: "Korte ritjes, of de auto staat vaak stil." },
      { id: "normaal", label: "Normaal", tekst: "Naar werk en boodschappen." },
      { id: "veel", label: "Veel", tekst: "Elke dag een flink stuk." },
    ],
  },
  {
    id: "straat",
    titel: "Wasstraat?",
    opties: [
      { id: "nooit", label: "Bijna nooit", tekst: "Liever met de hand." },
      { id: "maand", label: "Ongeveer maandelijks", tekst: "Af en toe een borstelstraat." },
      { id: "week", label: "Wekelijks of vaker", tekst: "De borstels komen vaak langs." },
    ],
  },
  {
    id: "gezin",
    titel: "Kinderen of dieren mee?",
    opties: [
      { id: "nee", label: "Nee", tekst: "De binnenkant blijft rustig." },
      { id: "ja", label: "Ja", tekst: "Kruimels, modder of haren." },
    ],
  },
  {
    id: "vuil",
    titel: "Wat komt er het meest op?",
    opties: [
      { id: "normaal", label: "Gewoon wegvuil", tekst: "Stof en regen." },
      { id: "zout", label: "Winterzout", tekst: "Pekel in de koude maanden." },
      { id: "hars", label: "Bomen of hars", tekst: "Onder bomen, of plakkerige aanslag." },
    ],
  },
  {
    id: "deel",
    titel: "Wat houden we bij?",
    opties: [
      { id: "binnen", label: "De binnenkant", tekst: "Stoelen, matten, dashboard." },
      { id: "buiten", label: "De buitenkant", tekst: "Was, velgen, lak in de gaten houden." },
      { id: "allebei", label: "Allebei", tekst: "Een vaste complete beurt." },
    ],
  },
  {
    id: "laag",
    titel: "Zit er al bescherming op de lak?",
    opties: [
      { id: "geen", label: "Nee", tekst: "Alleen de kale lak, of ik weet het niet." },
      { id: "wax", label: "Wax of sealant", tekst: "Een laag die we bijhouden." },
      { id: "coating", label: "Coating", tekst: "Die onderhouden we, we leggen hem niet elke keer opnieuw." },
    ],
  },
];

function advies(antwoorden: Record<string, string>): { ids: string[]; ritme: string; waarom: string } {
  const ids: string[] = [];
  if (antwoorden.deel === "binnen") ids.push("interieur");
  else if (antwoorden.deel === "buiten") ids.push("exterieur");
  else ids.push("particulier");

  let ritme: string;
  if (antwoorden.straat === "week" || antwoorden.vuil === "zout") {
    ritme = "ongeveer elke maand. In de winter, of bij veel zout, een extra blik op de lak.";
  } else if (antwoorden.staan === "garage" && antwoorden.rijden === "weinig" && antwoorden.gezin === "nee" && antwoorden.straat === "nooit") {
    ritme = "een paar keer per jaar. Vaker wassen kan. Vaker polijsten niet: dat slijt de lak.";
  } else if (antwoorden.gezin === "ja" || antwoorden.staan === "straat" || antwoorden.rijden === "veel") {
    ritme = "ongeveer elke maand tot elk kwartaal. Kinderen, dieren of buiten staan maakt hem sneller vuil.";
  } else {
    ritme = "ongeveer elk kwartaal.";
  }

  let waarom = `Een vast ritme van ${ritme} Op de site staat daar geen bedrag bij. We spreken dat vooraf af, en het is voordeliger dan steeds een losse beurt.`;

  if (antwoorden.straat === "week") {
    ids.push("glans");
    waarom += " Een wasstraat geeft swirls. Die halen we niet bij elk bezoek weg. Eén glansbeurt kan, als de lak dof is. Niet maandelijks.";
  }

  if (antwoorden.laag === "geen" && antwoorden.deel !== "binnen") {
    ids.push("sealant");
    waarom += " Er zit nog geen laag op de lak. Een sealant beschermt langer dan wax. Een coating kan ook, als de lak eerst schoon genoeg is.";
  } else if (antwoorden.laag === "coating") {
    waarom += " Een coating leggen we niet elke beurt opnieuw. We wassen eromheen en houden hem in de gaten.";
  }

  if (antwoorden.vuil === "hars" && antwoorden.deel !== "binnen") {
    waarom += " Hars en boom-aanslag halen we bij de was weg, voor het indroogt.";
  }

  return { ids: uniek(ids), ritme, waarom };
}

export function OnderhoudTool() {
  return (
    <Quiz
      vragen={vragen}
      uitslag={(antwoorden, opnieuw) => {
        const uitkomst = advies(antwoorden);
        return (
          <div>
            <p className="kicker">Onderhoud</p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl">Zo vaak is genoeg</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-silver">{uitkomst.waarom}</p>
            <div className="glas mt-6 p-5">
              <p className="kicker">Contract</p>
              <p className="mt-2 font-display text-2xl">Geen bedrag op deze site</p>
              <p className="mt-2 text-silver">Het ritme hierboven is een voorstel. Het bedrag hoor je voor we iets vastzetten.</p>
              <Link href="/contracten" className="knop mt-5 min-h-12 max-sm:w-[calc(100%-3.5rem)]">
                Bekijk contracten
              </Link>
            </div>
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
