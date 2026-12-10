"use client";

import Link from "next/link";
import { AanbodKaarten, OpnieuwKnop, uniek } from "@/components/tools/AanbodKaarten";
import { Quiz, type QuizVraag } from "@/components/tools/Quiz";
import { getPakket } from "@/data/pakketten";

const vragen: QuizVraag[] = [
  {
    id: "wie",
    titel: "Voor wie is het?",
    opties: [
      { id: "particulier", label: "Particulier", tekst: "Je eigen auto." },
      { id: "zakelijk", label: "Zakelijk", tekst: "Auto's of werkbusjes van het bedrijf." },
    ],
  },
  {
    id: "wat",
    titel: "Wat moet er gebeuren?",
    opties: [
      { id: "binnen", label: "Alleen binnen", tekst: "Stoelen, matten, dashboard." },
      { id: "buiten", label: "Alleen buiten", tekst: "Wassen, of de lak." },
      { id: "allebei", label: "Binnen en buiten", tekst: "Eén complete beurt." },
      { id: "lak", label: "Vooral de lak", tekst: "Glans of krassen." },
    ],
  },
  {
    id: "vies",
    titel: "Hoe vies is de binnenkant?",
    opties: [
      { id: "licht", label: "Licht", tekst: "Stof. Bijna geen vlekken." },
      { id: "normaal", label: "Normaal", tekst: "Gebruikssporen." },
      { id: "flink", label: "Flink", tekst: "Vlekken, modder of kruimels." },
      { id: "nvt", label: "Doet er niet toe", tekst: "De binnenkant blijft zoals hij is." },
    ],
  },
  {
    id: "bekleding",
    titel: "Wat zit er op de stoelen?",
    opties: [
      { id: "stof", label: "Stof", tekst: "Textiel." },
      { id: "leer", label: "Leer", tekst: "Lederen stoelen." },
      { id: "mix", label: "Allebei", tekst: "Deels leer, deels stof." },
      { id: "nvt", label: "Niet van toepassing", tekst: "We doen de stoelen niet." },
    ],
  },
  {
    id: "lak",
    titel: "Hoe is de lak?",
    opties: [
      { id: "goed", label: "Tevreden", tekst: "Schoon is genoeg." },
      { id: "dof", label: "Dof", tekst: "Weinig glans." },
      { id: "swirls", label: "Swirls", tekst: "Lichte waskrassen." },
      { id: "krassen", label: "Duidelijke krassen", tekst: "Die wil ik aanpakken." },
    ],
  },
  {
    id: "straat",
    titel: "Wasstraat?",
    opties: [
      { id: "zelden", label: "Zelden", tekst: "Eerder met de hand." },
      { id: "soms", label: "Soms", tekst: "Af en toe." },
      { id: "vaak", label: "Vaak", tekst: "De borstels komen vaak langs." },
    ],
  },
  {
    id: "vaak",
    titel: "Hoe vaak wil je langskomen?",
    opties: [
      { id: "eenmalig", label: "Eenmalig", tekst: "Eén beurt." },
      { id: "regelmatig", label: "Regelmatig", tekst: "Een vast ritme." },
    ],
  },
  {
    id: "extra",
    titel: "Is er iets extra's?",
    opties: [
      { id: "geen", label: "Nee", tekst: "Dit is het." },
      { id: "geur", label: "Geur", tekst: "Rook, muf of huisdier." },
      { id: "dieren", label: "Dierenhaar", tekst: "Haren in stoelen en naden." },
      { id: "velgen", label: "Vieze velgen", tekst: "Remstof die er niet afgaat." },
    ],
  },
];

const naastElkaar = ["interieur", "exterieur", "particulier", "glans"];

function beurtIds(antwoorden: Record<string, string>): string[] {
  const ids: string[] = [];
  const lakZwaar = antwoorden.lak === "krassen" || (antwoorden.lak === "swirls" && antwoorden.straat === "vaak");
  const lakLicht = antwoorden.lak === "dof" || (antwoorden.lak === "swirls" && !lakZwaar);
  const binnen = antwoorden.wat === "binnen" || antwoorden.wat === "allebei";

  if (antwoorden.wat === "binnen") {
    if (antwoorden.vies === "flink") ids.push("extractor");
    ids.push("interieur");
  } else if (antwoorden.wat === "buiten") {
    if (antwoorden.lak === "goed") ids.push("exterieur");
    else ids.push(lakZwaar ? "correctie" : "glans");
  } else if (antwoorden.wat === "lak") {
    if (antwoorden.lak === "goed") ids.push("exterieur");
    else ids.push(lakZwaar ? "correctie" : "glans");
  } else {
    ids.push("particulier");
    if (lakZwaar) ids.push("correctie");
    else if (lakLicht) ids.push("glans");
    if (antwoorden.vies === "flink") ids.push("extractor");
  }

  if (binnen && (antwoorden.bekleding === "leer" || antwoorden.bekleding === "mix")) ids.push("leer");
  if (antwoorden.extra === "geur" && binnen) ids.push("ozon");
  if (antwoorden.extra === "dieren" && binnen) ids.push("haren");
  if (antwoorden.extra === "velgen" && antwoorden.wat === "binnen") ids.push("velgen");
  if (antwoorden.extra === "velgen" && antwoorden.wat === "lak") ids.push("velgen");

  return uniek(ids);
}

function waaromTekst(antwoorden: Record<string, string>, ids: string[]): string {
  const namen = ids
    .map((id) => getPakket(id)?.naam)
    .filter((naam): naam is string => Boolean(naam))
    .join(", ");
  if (antwoorden.wat === "lak" && antwoorden.lak === "goed") {
    return "De lak is in orde. Polijsten kan wachten. Een exterieurbeurt is genoeg.";
  }
  if (ids.includes("correctie")) {
    return `Duidelijke krassen of een lak die vaak door de wasstraat gaat, vragen meer dan één polijststap. We noemen geen percentage dat weggaat. Advies: ${namen}.`;
  }
  if (ids.includes("glans") && ids.includes("particulier")) {
    return `De complete beurt maakt hem schoon. De lak is daarnaast dof of heeft lichte swirls, dus één polijststap erbij. Advies: ${namen}.`;
  }
  return `Dit sluit aan op wat je aankruiste: ${namen}. Het bedrag van een nieuwe behandeling hoor je voor we beginnen.`;
}

export function Keuzehulp() {
  return (
    <Quiz
      vragen={vragen}
      uitslag={(antwoorden, opnieuw) => {
        const ids = beurtIds(antwoorden);
        const zakelijk = antwoorden.wie === "zakelijk";
        const contract = !zakelijk && antwoorden.vaak === "regelmatig";
        const ritme = antwoorden.straat === "vaak" || antwoorden.vies === "flink" ? "ongeveer elke maand" : "elke paar maanden";

        return (
          <div>
            <p className="kicker">Keuzehulp</p>
            {zakelijk ? (
              <>
                <h2 className="neon-tekst mt-2 font-display text-4xl text-brand-text sm:text-5xl">Zakelijk</h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-silver">
                  Voor een bedrijf maken we een voorstel. Daar staat geen bedrag op deze site. Het hangt af van het aantal
                  voertuigen, hoe vies ze zijn en hoe vaak we komen.
                </p>
                <Link href="/zakelijk" className="knop mt-6 min-h-12 max-sm:w-[calc(100%-3.5rem)]">
                  Vraag een voorstel
                </Link>
                <p className="mt-8 text-silver">Dit soort werk past bij je antwoorden. De prijs op de pakketpagina is niet het zakelijke voorstel.</p>
                <AanbodKaarten ids={ids} toonPrijs={false} />
              </>
            ) : (
              <>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl">
                  {contract ? "Een vast ritme" : "Dit past bij je antwoorden"}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-silver">
                  {contract
                    ? `Je wilt vaker terug, ${ritme}. Een contract heeft geen bedrag op deze site. We spreken het af, en het is voordeliger dan steeds los. De beurt zelf staat hieronder.`
                    : waaromTekst(antwoorden, ids)}
                </p>
                {contract && (
                  <Link href="/contracten" className="knop mt-6 min-h-12 max-sm:w-[calc(100%-3.5rem)]">
                    Bekijk contracten
                  </Link>
                )}
                <AanbodKaarten ids={ids} />
              </>
            )}

            <h3 className="mt-12 font-display text-2xl sm:text-3xl">Naast elkaar</h3>
            <p className="mt-2 max-w-2xl text-silver">
              De vier hoofdpaden. Wat bij jouw antwoorden hoort, licht op. Prijzen komen uit het aanbod. Een contract en een zakelijk voorstel hebben geen eurobedrag.
            </p>
            <div className="mt-6 grid gap-4 lg:grid-cols-4">
              {naastElkaar.map((id) => {
                const item = getPakket(id);
                if (!item) return null;
                const aanbevolen = ids.includes(id);
                return (
                  <article
                    key={id}
                    className={`glas flex flex-col p-5 ${aanbevolen ? "border-brand shadow-[0_0_28px_rgba(225,6,19,0.45)]" : "opacity-80"}`}
                  >
                    <p className={aanbevolen ? "kicker" : "text-xs uppercase tracking-[0.2em] text-mute"}>
                      {aanbevolen ? "In je advies" : item.voor}
                    </p>
                    <h4 className="mt-2 font-display text-2xl leading-tight">{item.naam}</h4>
                    <p className={`mt-3 font-display text-2xl ${aanbevolen ? "neon-tekst text-brand-text" : ""}`}>{item.prijs}</p>
                    <p className="mt-3 text-sm text-silver">{item.kort}</p>
                  </article>
                );
              })}
            </div>
            <div className="mt-6">
              <OpnieuwKnop onClick={opnieuw} />
            </div>
          </div>
        );
      }}
    />
  );
}
