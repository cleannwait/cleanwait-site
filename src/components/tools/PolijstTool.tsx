"use client";

import { AanbodKaarten, OpnieuwKnop, uniek } from "@/components/tools/AanbodKaarten";
import { Quiz, type QuizVraag } from "@/components/tools/Quiz";

const vragen: QuizVraag[] = [
  {
    id: "lak",
    titel: "Hoe is de lak nu?",
    opties: [
      { id: "vuil", label: "Alleen vuil", tekst: "Stof en aanslag. Weinig krassen." },
      { id: "dof", label: "Dof", tekst: "Weinig glans, bijna geen krassen." },
      { id: "swirls", label: "Swirls", tekst: "Spinneweb en lichte waskrassen." },
      { id: "diep", label: "Diepe krassen", tekst: "Je ziet ze duidelijk, of je voelt ze." },
    ],
  },
  {
    id: "kleur",
    titel: "Welke kleur is de lak?",
    opties: [
      { id: "donker", label: "Donker", tekst: "Zwart, grijs, donkerblauw of donkerrood." },
      { id: "licht", label: "Licht", tekst: "Wit, zilver of een lichte kleur." },
    ],
  },
  {
    id: "leeftijd",
    titel: "Hoe oud is de lak?",
    opties: [
      { id: "nieuw", label: "Tot 2 jaar", tekst: "Nieuw, of net gespoten." },
      { id: "middel", label: "2 tot 7 jaar", tekst: "Gewoon gebruikt." },
      { id: "oud", label: "Ouder", tekst: "De lak heeft al jaren mee." },
      { id: "weetniet", label: "Weet ik niet", tekst: "Geen probleem. We kijken mee." },
    ],
  },
  {
    id: "straat",
    titel: "Hoe vaak een wasstraat?",
    opties: [
      { id: "nooit", label: "Bijna nooit", tekst: "Eerder met de hand." },
      { id: "soms", label: "Soms", tekst: "Af en toe een borstelstraat." },
      { id: "vaak", label: "Vaak", tekst: "Wekelijks of vaker." },
    ],
  },
  {
    id: "ruw",
    titel: "Voelt de lak ruw?",
    opties: [
      { id: "ja", label: "Ja, korrelig", tekst: "Vastzittend vuil, niet alleen stof." },
      { id: "nee", label: "Nee, glad", tekst: "Na het wassen voelt hij glad." },
      { id: "weetniet", label: "Weet ik niet", tekst: "Dan kleien we als dat nodig is." },
    ],
  },
  {
    id: "doel",
    titel: "Wat moet het worden?",
    opties: [
      { id: "bescherm", label: "Schoon en beschermd", tekst: "Wassen en een laag erop." },
      { id: "glans", label: "Glans terug", tekst: "Meer diepte, zonder zware correctie." },
      { id: "krassen", label: "Krassen aanpakken", tekst: "Swirls en krassen zover de lak dat toelaat." },
    ],
  },
  {
    id: "bescherming",
    titel: "Welke bescherming daarna?",
    opties: [
      { id: "wax", label: "Wax", tekst: "Korte glans." },
      { id: "sealant", label: "Sealant", tekst: "Langer mee dan wax." },
      { id: "coating", label: "Coating", tekst: "De langste laag. Geen merkbelofte." },
      { id: "weetniet", label: "Weet ik nog niet", tekst: "We leggen het verschil uit." },
    ],
  },
  {
    id: "eerder",
    titel: "Is de lak al gepolijst?",
    opties: [
      { id: "nee", label: "Nog niet", tekst: "Of het is al jaren geleden." },
      { id: "eenkeer", label: "Eén keer", tekst: "Een eerdere glansbeurt." },
      { id: "vaak", label: "Vaker", tekst: "Meerdere keren machinaal." },
    ],
  },
];

function advies(antwoorden: Record<string, string>): { ids: string[]; waarom: string } {
  const lak = antwoorden.lak;
  const zwaar = lak === "diep" || antwoorden.doel === "krassen" || (lak === "swirls" && (antwoorden.leeftijd === "oud" || antwoorden.straat === "vaak"));
  const ids: string[] = [];
  let waarom: string;

  if (lak === "vuil" && antwoorden.doel !== "krassen") {
    ids.push("exterieur");
    if (antwoorden.doel === "glans") {
      ids.push("glans");
      waarom = "Eerst wassen. Blijft de lak daarna dof, dan is één polijststap genoeg. Een zware correctie is hier niet nodig.";
    } else {
      waarom = "De lak is vuil, niet beschadigd. Een exterieurbeurt is genoeg. Polijsten kan wachten.";
    }
  } else if (antwoorden.eerder === "vaak" && lak !== "diep" && antwoorden.doel !== "krassen") {
    ids.push("glans");
    waarom = "De lak is al vaker gepolijst. Nog een zware correctie haalt onnodig lak weg. Eén lichte stap is het maximum, en alleen als hij dof is.";
  } else if (zwaar) {
    ids.push("correctie");
    waarom = "Eén polijststap haalt diepe krassen of een zwaar gebruikte lak niet weg. Meerdere stappen gaan van grof naar fijn. Niet elke kras verdwijnt: lak is eindig.";
    if (antwoorden.eerder === "vaak") {
      waarom += " Omdat er al vaker gepolijst is, kijken we eerst of de lak nog dik genoeg oogt.";
    }
  } else {
    ids.push("glans");
    waarom = "De lak is dof of heeft lichte swirls. Eén polijststap geeft glans terug. Diepe krassen blijven deels zitten.";
  }

  if (antwoorden.kleur === "donker" && (ids.includes("glans") || ids.includes("correctie"))) {
    waarom += " Donkere lak laat swirls eerder zien. Dat maakt de beurt niet vanzelf zwaarder.";
  }

  const polijsten = ids.includes("glans") || ids.includes("correctie");
  if (antwoorden.ruw !== "nee" && (polijsten || antwoorden.ruw === "ja")) {
    const hoofd = ids.findIndex((id) => id === "glans" || id === "correctie" || id === "exterieur");
    ids.splice(Math.max(hoofd, 0) + 1, 0, "kleien");
    waarom += " De lak voelt ruw, of je weet het niet. Kleien haalt vastzittend vuil weg vóór het polijsten.";
  }

  if (antwoorden.bescherming === "wax") {
    ids.push("wax");
    waarom += " Daarna een wax: korte bescherming en een warme glans.";
  } else if (antwoorden.bescherming === "sealant") {
    ids.push("sealant");
    waarom += " Daarna een sealant. Die gaat langer mee dan wax en is geen coating.";
  } else if (antwoorden.bescherming === "coating") {
    ids.push("coating");
    waarom += " Een coating komt op een schone lak, ná het wassen en polijsten als dat nodig is. Hoe lang hij meegaat, hangt af van gebruik. We noemen geen merk en geen jaren.";
  } else if (antwoorden.doel === "bescherm") {
    ids.push("sealant");
    waarom += " Je weet de bescherming nog niet. Een sealant zit tussen wax en coating in. Wil je iets anders, dan wisselen we dat.";
  } else {
    waarom += " Wax, sealant of coating kan er daarna op. Zeg het als je dat wilt.";
  }

  return { ids: uniek(ids), waarom };
}

export function PolijstTool() {
  return (
    <Quiz
      vragen={vragen}
      uitslag={(antwoorden, opnieuw) => {
        const uitkomst = advies(antwoorden);
        return (
          <div>
            <p className="kicker">Polijstadvies</p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl">Dit heeft de lak nodig</h2>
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
