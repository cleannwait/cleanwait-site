import { getPakket, prijsSoortLabel, type Pakket } from "@/data/pakketten";
import { duurLabel } from "@/lib/duur";
import { mailtoUrl } from "@/lib/tekst";

export type Antwoorden = Record<string, string>;

export type AdviesStap = {
  label: string;
  href: string;
  primair: boolean;
};

export type Advies = {
  kicker: string;
  titel: string;
  ondertitel?: string;
  prijs?: string;
  prijsToelichting?: string;
  waarom: string;
  gebeurt: string;
  niet: string;
  stappen: AdviesStap[];
  hoofdId: string;
  extraIds: string[];
  /** Prijzen op de aanvullingen. Bij zakelijk blijft dit uit. */
  toonPrijs: boolean;
  /** Het grote bedrag bij de titel. Uit bij een contract of een zakelijk voorstel. */
  toonHoofdprijs: boolean;
};

export function lijst(waarde: string | undefined): string[] {
  if (!waarde) return [];
  return waarde
    .split(",")
    .map((deel) => deel.trim())
    .filter(Boolean);
}

function uniek(ids: string[]): string[] {
  return [...new Set(ids)].filter((id) => getPakket(id));
}

function zin(delen: Array<string | false | undefined>): string {
  return delen.filter((deel): deel is string => Boolean(deel)).join(" ");
}

function hoofdprijs(pakket: Pakket): { prijs: string; prijsToelichting: string } {
  if (pakket.prijsSoort === "aanvraag") {
    return { prijs: pakket.prijs, prijsToelichting: "Het bedrag hoor je voor we beginnen." };
  }
  const duur = pakket.duurMinuten > 0 ? ` · ${duurLabel(pakket.duurMinuten)}` : "";
  return { prijs: pakket.prijs, prijsToelichting: `${prijsSoortLabel(pakket)}${duur}. Het precieze bedrag hoor je voor we beginnen.` };
}

function stappenVoor(hoofdId: string, modus: "boek" | "contract" | "zakelijk"): AdviesStap[] {
  const pakket = getPakket(hoofdId);
  const naarPakket: AdviesStap = {
    label: "Bekijk op pakketten",
    href: `/pakketten#${hoofdId}`,
    primair: false,
  };

  if (modus === "zakelijk") {
    return [
      { label: "Vraag een voorstel", href: "/zakelijk", primair: true },
      naarPakket,
    ];
  }

  if (modus === "contract") {
    return [
      { label: "Bekijk contracten", href: "/contracten", primair: true },
      naarPakket,
    ];
  }

  if (pakket?.boekbaar) {
    return [
      { label: "Boek nu", href: `/boeken?pakket=${hoofdId}`, primair: true },
      naarPakket,
    ];
  }

  const naam = pakket?.naam ?? "deze beurt";
  return [
    { label: "Vraag de prijs", href: mailtoUrl("Prijs aanvragen", `Hoi Fresh Ride Lab, wat kost ${naam}?`), primair: true },
    naarPakket,
  ];
}

function afronden(
  basis: Omit<Advies, "prijs" | "prijsToelichting" | "stappen" | "extraIds"> & { extraIds: string[] },
  modus: "boek" | "contract" | "zakelijk",
): Advies {
  const pakket = getPakket(basis.hoofdId);
  const prijs = basis.toonHoofdprijs && pakket ? hoofdprijs(pakket) : {};
  const extraIds = uniek(basis.extraIds.filter((id) => id !== basis.hoofdId));
  return {
    ...basis,
    ...prijs,
    extraIds,
    stappen: stappenVoor(basis.hoofdId, modus),
  };
}

export function keuzeAdvies(antwoorden: Antwoorden): Advies {
  const wat = antwoorden.wat;
  const binnen = wat === "binnen" || wat === "allebei";
  const lakWerk = wat === "buiten" || wat === "allebei" || wat === "lak";
  const lakZwaar = antwoorden.lak === "krassen" || (antwoorden.lak === "swirls" && antwoorden.straat === "vaak");
  const lakLicht = antwoorden.lak === "dof" || (antwoorden.lak === "swirls" && !lakZwaar);
  const extra = lijst(antwoorden.extra).filter((id) => id !== "geen");

  let hoofd = "particulier";
  const extras: string[] = [];

  if (wat === "binnen") {
    hoofd = antwoorden.vies === "flink" ? "extractor" : "interieur";
    if (hoofd === "extractor") extras.push("interieur");
  } else if (wat === "buiten" || wat === "lak") {
    if (!antwoorden.lak || antwoorden.lak === "goed") hoofd = "exterieur";
    else if (lakZwaar) hoofd = "correctie";
    else hoofd = "glans";
  } else {
    hoofd = "particulier";
    if (lakZwaar) extras.push("correctie");
    else if (lakLicht) extras.push("glans");
    if (antwoorden.vies === "flink") extras.push("extractor");
  }

  if (binnen && (antwoorden.bekleding === "leer" || antwoorden.bekleding === "mix")) extras.push("leer");
  if (binnen && extra.includes("geur")) extras.push("ozon");
  if (binnen && extra.includes("dieren")) extras.push("haren");
  if (lakWerk && extra.includes("velgen")) extras.push("velgen");
  if (lakWerk && extra.includes("motor")) extras.push("motor");

  const waarom: string[] = [];
  const gebeurt: string[] = [];
  const niet: string[] = [];

  if (hoofd === "particulier") {
    waarom.push("Je wilt de binnenkant en de buitenkant in één beurt. Daar past Particulier compleet.");
    if (antwoorden.vies === "normaal") waarom.push("Binnen zie je gebruikssporen van alledag. Die horen bij deze beurt.");
    else if (antwoorden.vies === "licht") waarom.push("Binnen zie je vooral stof. Dat hoort bij deze beurt.");
    gebeurt.push("We maken de auto van binnen en van buiten schoon: matten, dashboard, ruiten, naden, velgen en de lak wassen.");
  } else if (hoofd === "interieur") {
    waarom.push(
      antwoorden.vies === "normaal"
        ? "Je ziet gebruikssporen van alledag. Een gewone interieurbeurt haalt die weg. Diepe vlekken zitten er niet in."
        : "Je ziet vooral stof, bijna geen vlekken. Een gewone interieurbeurt is genoeg.",
    );
    gebeurt.push("Stofzuigen van stoelen, matten en kofferbak. Dashboard, middenconsole, deurpanelen en de ruiten van binnen.");
    niet.push("Geen sproei-extractie. Vlekken die in de stof zitten, blijven dan zitten.");
  } else if (hoofd === "extractor") {
    waarom.push("Het vuil zit in de stof. Stofzuigen haalt dat niet weg. Daarom dieptereiniging van de stoelen.");
    gebeurt.push("Sproei-extractie wast de stof en zuigt het vuile water weer op.");
    niet.push("De stof moet daarna drogen. Een scheur of gat repareren we niet.");
  } else if (hoofd === "exterieur") {
    waarom.push(
      antwoorden.wat === "lak"
        ? "Je wilt vooral de lak. Die is in orde, dus wassen is nu genoeg."
        : "De buitenkant moet schoon. De lak hoeft nu niet gepolijst te worden.",
    );
    gebeurt.push("Wassen met de hand, drogen, velgen, banden, deurposten en naden.");
    niet.push("De lak wordt niet gepolijst. Swirls en krassen blijven zitten.");
  } else if (hoofd === "glans") {
    waarom.push(
      antwoorden.lak === "swirls"
        ? "De lak heeft lichte swirls. Eén polijststap maakt die zachter en geeft glans terug."
        : "De lak is dof. Eén polijststap geeft glans terug.",
    );
    gebeurt.push("We wassen eerst. Daarna polijsten we in één stap.");
    niet.push("Geen meerstaps correctie. Diepe krassen blijven deels zitten.");
  } else if (hoofd === "correctie") {
    waarom.push(
      antwoorden.lak === "krassen"
        ? "Duidelijke krassen vragen meer dan één polijststap."
        : "Lichte swirls die vaak terugkomen door de wasstraat vragen meer dan één polijststap.",
    );
    gebeurt.push("Meerdere polijststappen, van grof naar fijn. Eerst kijken we of één stap toch genoeg is.");
    niet.push("Niet elke kras verdwijnt. Lak is eindig. We noemen geen percentage.");
  }

  if (extras.includes("glans")) {
    waarom.push(
      antwoorden.lak === "swirls"
        ? "De lak heeft daarnaast lichte swirls. Eén polijststap komt erbij."
        : "De lak is daarnaast dof. Eén polijststap komt erbij.",
    );
    niet.push("Die stap is geen meerstaps correctie. Diepe krassen blijven deels zitten.");
  }
  if (extras.includes("correctie")) {
    waarom.push("De lak vraagt naast de complete beurt een meerstaps correctie.");
    niet.push("Ook daarbij verdwijnt niet elke kras. Lak is eindig.");
  }
  if (extras.includes("extractor")) {
    waarom.push("De binnenkant is flink vuil. De stoelen hebben dieptereiniging nodig, bovenop de beurt.");
    niet.push("De stof moet daarna drogen.");
  }
  if (extras.includes("interieur") && hoofd === "extractor") {
    gebeurt.push("Daarnaast de rest van de binnenkant: dashboard, ruiten, matten en kofferbak.");
  }
  if (extras.includes("leer")) {
    waarom.push(
      antwoorden.bekleding === "mix"
        ? "De stoelen zijn deels stof en deels leer. Het leer reinigen en voeden we apart."
        : "De stoelen zijn leer. Dat reinigen en voeden we apart.",
    );
    niet.push("Scheuren en een nieuwe kleur doen we niet.");
  }
  if (extras.includes("ozon")) {
    waarom.push("Er is een geur. Ozon doen we nadat het vuil weg is. Anders komt de geur terug.");
    niet.push("Wordt er nog gerookt, dan komt de geur terug.");
  }
  if (extras.includes("haren")) {
    waarom.push("Dierenhaar halen we uit stoelen en naden. Dat is apart werk.");
    niet.push(extras.includes("ozon") ? "Haren van de volgende rit komen terug." : "Haren van de volgende rit komen terug. Geur is een aparte behandeling.");
  }
  if (extras.includes("velgen")) {
    waarom.push("Op de velgen zit remstof die met een gewone was blijft zitten.");
    niet.push("Stoeprandschade aan de velg repareren we niet.");
  }
  if (extras.includes("motor")) {
    waarom.push("De motorruimte maken we apart schoon. Stof en aanslag gaan weg.");
    gebeurt.push("We nemen de motorruimte voorzichtig af. Geen hogedruk op stekkers en elektronica.");
    niet.push("De motorruimte wordt alleen uiterlijk schoon. Geen reparatie en geen diagnose.");
  }

  if (hoofd === "particulier") {
    const ontbreekt = [
      !extras.includes("glans") && !extras.includes("correctie") ? "polijsten" : "",
      !extras.includes("leer") ? "leer voeden" : "",
      !extras.includes("extractor") ? "vlekken uit de stof trekken" : "",
    ].filter(Boolean);
    if (ontbreekt.length > 0) niet.push(`${opsomming(ontbreekt)} zit niet in de complete beurt.`);
  }

  const zakelijk = antwoorden.wie === "zakelijk";
  const contract = !zakelijk && antwoorden.vaak === "regelmatig";
  const modus = zakelijk ? "zakelijk" : contract ? "contract" : "boek";
  const pakket = getPakket(hoofd);

  if (zakelijk) {
    waarom.unshift(
      "Dit is voor het bedrijf. Het bedrag hangt af van het aantal voertuigen, hoe vies ze zijn en hoe vaak we komen. De prijs op de pakketpagina is niet het voorstel.",
    );
    if (antwoorden.vaak === "regelmatig") waarom.push("Een vast ritme zetten we in het voorstel.");
  } else if (contract) {
    const ritme = antwoorden.straat === "vaak" || antwoorden.vies === "flink" ? "ongeveer elke maand" : "elke paar maanden";
    waarom.unshift(
      `Je wilt vaker terug, ${ritme}. Dat wordt een contract. Op de site staat daar geen bedrag bij. Het is lager dan steeds een losse beurt.`,
    );
  }

  return afronden(
    {
      kicker: zakelijk ? "Zakelijk voorstel" : contract ? "Vast ritme" : "Jouw advies",
      titel: pakket?.naam ?? "Beurt",
      ondertitel: zakelijk ? "Eerst een voorstel, daarna de beurt" : contract ? "Contract, daarna deze beurt" : undefined,
      waarom: zin(waarom),
      gebeurt: zin(gebeurt),
      niet: zin(niet),
      hoofdId: hoofd,
      extraIds: extras,
      toonPrijs: !zakelijk,
      toonHoofdprijs: modus === "boek",
    },
    modus,
  );
}

function opsomming(delen: string[]): string {
  if (delen.length === 1) return delen[0].charAt(0).toUpperCase() + delen[0].slice(1);
  if (delen.length === 2) return `${delen[0].charAt(0).toUpperCase()}${delen[0].slice(1)} en ${delen[1]}`;
  return `${delen.slice(0, -1).join(", ")} en ${delen[delen.length - 1]}`.replace(/^./, (letter) => letter.toUpperCase());
}

export function polijstAdvies(antwoorden: Antwoorden): Advies {
  const lak = antwoorden.lak;
  const doel = antwoorden.doel;
  const zwaar =
    lak === "diep" || doel === "krassen" || (lak === "swirls" && (antwoorden.leeftijd === "oud" || antwoorden.straat === "vaak"));
  const alVaak = antwoorden.eerder === "vaak";
  const alleenVuil = lak === "vuil" && doel !== "krassen";
  const vuilMaarKrassen = lak === "vuil" && doel === "krassen";

  let hoofd = "glans";
  const extras: string[] = [];
  const waarom: string[] = [];
  const gebeurt: string[] = [];
  const niet: string[] = [];

  if (alleenVuil && doel === "glans") {
    hoofd = "exterieur";
    extras.push("glans");
    waarom.push("De lak is vuil, niet beschadigd. Eerst wassen. Blijft hij daarna dof, dan is één polijststap genoeg.");
    gebeurt.push("We wassen en drogen de buitenkant. Als de lak dof blijft, polijsten we in één stap.");
    niet.push("Geen meerstaps correctie. Een wasbeurt haalt swirls niet weg.");
  } else if (alleenVuil) {
    hoofd = "exterieur";
    waarom.push("De lak is vuil, niet beschadigd. Een wasbeurt is genoeg. Polijsten is nu niet nodig.");
    gebeurt.push("Wassen met de hand, drogen, velgen, deurposten en naden.");
    niet.push("De lak wordt niet gepolijst.");
  } else if (vuilMaarKrassen) {
    hoofd = "exterieur";
    waarom.push("Je ziet nu alleen vuil, en je wilt krassen aanpakken. Eerst wassen. Daarna kijken we of er krassen onder het vuil zitten.");
    gebeurt.push("Wassen met de hand, drogen, velgen, deurposten en naden. Pas daarna zeggen we of polijsten nodig is.");
    niet.push("We polijsten niet op een vuile lak. Een correctie beloven we niet voordat de lak schoon is.");
  } else if (alVaak && lak !== "diep" && doel !== "krassen") {
    hoofd = "glans";
    waarom.push("De lak is al vaker gepolijst. Nog een zware correctie haalt onnodig lak weg. Eén lichte stap is het maximum.");
    gebeurt.push("Eén polijststap, alleen voor de glans. Eerst wassen we.");
    niet.push("Geen grove correctie. Diepe krassen blijven deels zitten.");
  } else if (zwaar) {
    hoofd = "correctie";
    waarom.push(
      lak === "diep" || doel === "krassen"
        ? "Duidelijke krassen of een lak die je wilt laten corrigeren, vragen meerdere stappen."
        : "Lichte swirls op een oudere lak, of een lak die vaak door de wasstraat gaat, vragen meer dan één stap.",
    );
    if (alVaak) waarom.push("Er is al vaker gepolijst. We kijken eerst of de lak nog dik genoeg oogt.");
    gebeurt.push("Meerdere polijststappen, van grof naar fijn. Eerst kijken we of één stap toch genoeg is.");
    niet.push("Niet elke kras verdwijnt. Lak is eindig. We noemen geen percentage.");
  } else {
    hoofd = "glans";
    waarom.push(
      doel === "bescherm"
        ? lak === "swirls"
          ? "Je wilt de lak schoon en beschermd. Er zitten lichte swirls, dus eerst één polijststap. Daarna de laag."
          : "Je wilt de lak schoon en beschermd. De lak is dof, dus eerst één polijststap. Daarna de laag."
        : lak === "swirls"
          ? "De lak heeft lichte swirls. Eén polijststap maakt die zachter."
          : "De lak is dof. Eén polijststap geeft glans terug.",
    );
    if (antwoorden.eerder === "eenkeer") waarom.push("De lak is één keer eerder gepolijst. Eén lichte stap is genoeg.");
    gebeurt.push("We wassen eerst. Daarna polijsten we in één stap.");
    niet.push("Geen meerstaps correctie. Diepe krassen blijven deels zitten.");
  }

  const gaatPolijsten = hoofd === "glans" || hoofd === "correctie" || extras.includes("glans");
  if (antwoorden.ruw === "ja" || (antwoorden.ruw === "weetniet" && gaatPolijsten)) {
    extras.unshift("kleien");
    if (antwoorden.ruw === "ja" && gaatPolijsten) {
      waarom.push("De lak voelt ruw. Kleien haalt vastzittend vuil weg, vóór het polijsten.");
    } else if (antwoorden.ruw === "ja") {
      waarom.push("De lak voelt ruw. Kleien haalt dat vastzittende vuil weg. Polijsten is daarvoor niet nodig.");
    } else {
      waarom.push("Je weet niet of de lak ruw aanvoelt. Kleien doen we als dat nodig is, vóór het polijsten.");
    }
    niet.push("Kleien maakt de lak niet spiegelglad. Het haalt alleen het vastzittende vuil weg.");
  }

  if (antwoorden.bescherming === "wax") {
    extras.push("wax");
    gebeurt.push("Daarna een wax: warme glans, korter mee dan een sealant.");
    niet.push("Wax is geen coating.");
  } else if (antwoorden.bescherming === "sealant") {
    extras.push("sealant");
    gebeurt.push("Daarna een sealant. Die gaat langer mee dan wax en is geen coating.");
  } else if (antwoorden.bescherming === "coating") {
    extras.push("coating");
    gebeurt.push("Een coating komt op schone lak, na het wassen en na het polijsten als dat nodig is.");
    niet.push("Hoe lang een coating meegaat, hangt af van gebruik. We noemen geen merk en geen jaren.");
  } else if (doel === "bescherm") {
    extras.push("sealant");
    gebeurt.push("Je weet de laag nog niet. We stellen een sealant voor: langer dan wax, geen coating. Wil je iets anders, dan wisselen we dat.");
  } else {
    gebeurt.push("Wax, sealant of coating kan daarna op de schone lak. Dat kies je als je een laag wilt.");
  }

  const pakket = getPakket(hoofd);
  return afronden(
    {
      kicker: "Polijstadvies",
      titel: pakket?.naam ?? "Lak",
      waarom: zin(waarom),
      gebeurt: zin(gebeurt),
      niet: zin(niet),
      hoofdId: hoofd,
      extraIds: extras,
      toonPrijs: true,
      toonHoofdprijs: true,
    },
    "boek",
  );
}

export function interieurAdvies(antwoorden: Antwoorden): Advies {
  const alleenLeer = antwoorden.bekleding === "leer";
  const leer = antwoorden.bekleding === "leer" || antwoorden.bekleding === "mix";
  const diepStof =
    !alleenLeer &&
    (antwoorden.vlekken === "veel" || antwoorden.doel === "diep" || antwoorden.kinderen === "vaak");
  const diepMat = antwoorden.nat === "flink";
  const diep = diepStof || diepMat;
  const geur =
    (antwoorden.geur !== undefined && antwoorden.geur !== "geen") ||
    (antwoorden.rook !== undefined && antwoorden.rook !== "nee") ||
    antwoorden.dieren === "geur" ||
    antwoorden.doel === "geurweg";
  const haren = antwoorden.dieren === "haren" || antwoorden.dieren === "geur";

  let hoofd = "interieur";
  const extras: string[] = [];

  if (diep) {
    hoofd = "extractor";
    extras.push("interieur");
  } else if (alleenLeer && (antwoorden.vlekken === "veel" || antwoorden.doel === "diep")) {
    hoofd = "leer";
    extras.push("interieur");
  }

  if (leer && hoofd !== "leer") extras.push("leer");
  if (haren) extras.push("haren");
  if (geur) extras.push("ozon");

  const waarom: string[] = [];
  const gebeurt: string[] = [];
  const niet: string[] = [];

  if (hoofd === "extractor") {
    waarom.push(
      alleenLeer
        ? "De stoelen zijn leer. De matten, de hemel of de kofferbak zijn flink vuil. Die maken we grondig schoon. Het leer zelf gaat niet in de extractie."
        : antwoorden.doel === "opfris"
          ? "Je wilt opfrissen, maar het vuil zit in de stof. Een gewone beurt haalt dat niet weg."
          : "Vlekken of vuil zitten in de stof. Stofzuigen is dan niet genoeg.",
    );
    gebeurt.push("Sproei-extractie wast de stof en zuigt het vuile water weer op.");
    gebeurt.push("Daarnaast de rest van de binnenkant: dashboard, ruiten, matten en kofferbak.");
    niet.push("De stof moet daarna drogen. Een scheur of gat repareren we niet.");
  } else if (hoofd === "leer") {
    waarom.push("De stoelen zijn leer en daar zitten de vlekken. Extractie is voor stof, niet voor leer.");
    gebeurt.push("We reinigen het leer en voeden het, zodat het soepel blijft. De rest van de binnenkant doen we ook: dashboard, ruiten en matten.");
    niet.push("Scheuren en een nieuwe kleur doen we niet.");
  } else {
    waarom.push(
      antwoorden.vlekken === "paar"
        ? "Er zijn een paar zichtbare vlekken. Die zitten niet diep in de stof. Een gewone interieurbeurt is genoeg."
        : "Een gewone interieurbeurt is genoeg. Het vuil zit niet diep in de stof.",
    );
    gebeurt.push("Stofzuigen, dashboard, middenconsole, deurpanelen en de ruiten van binnen.");
    niet.push("Geen sproei-extractie. Vlekken die in de stof zitten, blijven dan zitten.");
  }

  if (hoofd === "extractor" && antwoorden.kinderen === "vaak" && antwoorden.vlekken !== "veel" && antwoorden.doel !== "diep") {
    waarom.push("Er gaan vaak kinderen mee, met drank, eten of modder. Dat zit in de stof, ook als je weinig vlekken ziet.");
  }
  if (antwoorden.kinderen === "soms" && hoofd !== "extractor") {
    gebeurt.push("Kruimels die er soms liggen, zuigen we op.");
  }
  if (alleenLeer && antwoorden.kinderen === "vaak" && hoofd !== "extractor") {
    waarom.push("Er gaan vaak kinderen mee. Kruimels en modder op de matten zuigen we op. De stoelen zelf blijven een leerbehandeling.");
  }

  if (antwoorden.bekleding === "weetniet") {
    waarom.push("Je weet de bekleding niet. Zien we leer, dan voeden we dat. Extractie blijft voor de stof.");
  }
  if (extras.includes("leer") && hoofd !== "leer") {
    waarom.push("Leer reinigen en voeden we apart.");
    niet.push("Scheuren en een nieuwe kleur doen we niet.");
  }
  if (extras.includes("haren")) {
    waarom.push("Dierenhaar gaat apart uit de naden.");
    niet.push(extras.includes("ozon") ? "Haren van de volgende rit komen terug." : "Haren van de volgende rit komen terug. Geur is een aparte behandeling.");
  }
  if (extras.includes("ozon")) {
    waarom.push(
      antwoorden.geur === "sterk"
        ? "De geur valt meteen op. Die pakken we aan nadat het vuil weg is. Anders komt ze terug."
        : antwoorden.geur === "beetje"
          ? "Er is een lichte geur. Die pakken we aan nadat het vuil weg is. Anders komt ze terug."
          : "De geur pakken we aan nadat het vuil weg is. Anders komt ze terug.",
    );
    gebeurt.push("Tijdens de ozonbehandeling is de auto leeg. Daarna luchten we hem.");
    niet.push(antwoorden.rook === "nu" ? "Er wordt nog gerookt. Dan komt de geur terug." : "Ozon is geen vervanging van schoonmaken.");
  }

  const pakket = getPakket(hoofd);
  return afronden(
    {
      kicker: "Interieur",
      titel: pakket?.naam ?? "Interieur",
      waarom: zin(waarom),
      gebeurt: zin(gebeurt),
      niet: zin(niet),
      hoofdId: hoofd,
      extraIds: extras,
      toonPrijs: true,
      toonHoofdprijs: true,
    },
    "boek",
  );
}

export function onderhoudAdvies(antwoorden: Antwoorden): Advies {
  const binnen = antwoorden.deel === "binnen";
  const binnenKant = antwoorden.deel !== "buiten";
  const hoofd = antwoorden.deel === "binnen" ? "interieur" : antwoorden.deel === "buiten" ? "exterieur" : "particulier";
  const gezinTelt = binnenKant && antwoorden.gezin === "ja";
  const zoutOfStraat = !binnen && (antwoorden.straat === "week" || antwoorden.vuil === "zout");
  const rustig =
    antwoorden.staan === "garage" &&
    antwoorden.rijden === "weinig" &&
    (!binnenKant || antwoorden.gezin === "nee") &&
    (binnen || antwoorden.straat === "nooit");
  const druk =
    gezinTelt ||
    antwoorden.staan === "straat" ||
    antwoorden.staan === "buiten" ||
    antwoorden.rijden === "veel" ||
    (!binnen && antwoorden.straat === "maand");
  const redenen = [
    !binnen && antwoorden.vuil === "zout" ? "er zit winterzout op de lak" : "",
    !binnen && antwoorden.straat === "week" ? "je gaat wekelijks door de borstelstraat" : "",
    !binnen && antwoorden.straat === "maand" ? "je gaat ongeveer maandelijks door de wasstraat" : "",
    antwoorden.staan === "straat" ? "de auto op straat staat" : "",
    antwoorden.staan === "buiten" ? "de auto buiten staat" : "",
    antwoorden.rijden === "veel" ? "je rijdt veel" : "",
    gezinTelt ? "er gaan kinderen of dieren mee" : "",
  ].filter(Boolean);

  let titel = "Ongeveer elk kwartaal";
  let ritme = "ongeveer elk kwartaal";
  if (zoutOfStraat) {
    titel = "Ongeveer elke maand";
    ritme = "ongeveer elke maand";
  } else if (rustig) {
    titel = "Een paar keer per jaar";
    ritme = "een paar keer per jaar";
  } else if (druk) {
    titel = "Elke maand tot elk kwartaal";
    ritme = "elke maand tot elk kwartaal";
  }

  const extras: string[] = [];
  if (!binnen && antwoorden.straat === "week") extras.push("glans");
  if (!binnen && antwoorden.laag === "geen") extras.push("sealant");
  if (!binnen && antwoorden.vuil === "hars") extras.push("kleien");

  const naam = getPakket(hoofd)?.naam ?? "de beurt";
  const kant = binnen ? "de binnenkant" : antwoorden.deel === "buiten" ? "de buitenkant" : "binnen en buiten";

  return afronden(
    {
      kicker: "Onderhoud",
      titel,
      ondertitel: `De beurt: ${naam}`,
      waarom: zin([
        redenen.length > 0
          ? `Dit ritme past omdat ${redenen.length === 1 ? redenen[0] : `${redenen.slice(0, -1).join(", ")} en ${redenen[redenen.length - 1]}`}.`
          : `Een vast ritme van ${ritme} past bij een auto die rustig wordt gebruikt.`,
        `We houden ${kant} bij.`,
        !binnenKant && antwoorden.gezin === "ja"
          ? "Kinderen of dieren maken de binnenkant vuil. Die houd je nu niet bij, dus het ritme van de buitenkant verandert daardoor niet."
          : "",
        zoutOfStraat && antwoorden.vuil === "zout" ? "Winterzout vraagt in de koude maanden extra aandacht voor de lak." : "",
        zoutOfStraat && antwoorden.straat === "week" ? "Een wasstraat maakt swirls. Die halen we niet elke maand weg." : "",
        rustig ? "De auto staat droog en rijdt weinig. Vaker wassen kan. Vaker polijsten niet, want dat slijt de lak." : "",
      ]),
      gebeurt: zin([
        `De terugkerende beurt is ${naam}.`,
        "Het contractbedrag staat niet op de site. Het is lager dan steeds een losse beurt. Je hoort het voor we iets vastzetten.",
        extras.includes("glans") ? "Eén glansbeurt kan als de lak dof is. Niet elke maand." : "",
        extras.includes("sealant")
          ? "Er zit nog geen laag op de lak. Een sealant beschermt langer dan wax. Een coating kan ook, als de lak eerst schoon genoeg is."
          : "",
        antwoorden.laag === "wax" ? "Wax of sealant houden we bij. We leggen niet elke beurt een nieuwe laag, tenzij de laag weg is." : "",
        antwoorden.laag === "coating" ? "Een coating leggen we niet elke beurt opnieuw. We wassen eromheen en houden hem in de gaten." : "",
        extras.includes("kleien") ? "Hars halen we bij de was weg. Blijft de lak ruw, dan kleien we." : "",
      ]),
      niet: zin([
        "Geen prijs voor het contract op deze site.",
        extras.includes("glans") ? "Polijsten hoort niet bij elke beurt." : "We polijsten niet standaard bij elke beurt.",
        "Schade repareren we niet.",
      ]),
      hoofdId: hoofd,
      extraIds: extras,
      toonPrijs: true,
      toonHoofdprijs: false,
    },
    "contract",
  );
}
