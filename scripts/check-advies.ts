import assert from "node:assert/strict";
import { interieurAdvies, keuzeAdvies, onderhoudAdvies, polijstAdvies } from "../src/lib/advies";

const compleet = keuzeAdvies({
  wie: "particulier",
  wat: "allebei",
  vies: "normaal",
  bekleding: "stof",
  lak: "goed",
  vaak: "eenmalig",
  extra: "geen",
});
assert.equal(compleet.hoofdId, "particulier");
assert.deepEqual(compleet.extraIds, []);
assert.equal(compleet.stappen[0]?.label, "Boek nu");
assert.equal(compleet.stappen[0]?.href, "/boeken?pakket=particulier");
assert.equal(compleet.stappen[1]?.href, "/pakketten#particulier");
assert.equal(compleet.toonHoofdprijs, true);
assert.match(compleet.titel, /Particulier compleet/);

const buitenVelgen = keuzeAdvies({
  wie: "particulier",
  wat: "buiten",
  lak: "goed",
  vaak: "eenmalig",
  extra: "velgen",
});
assert.equal(buitenVelgen.hoofdId, "exterieur");
assert.deepEqual(buitenVelgen.extraIds, ["velgen"]);

const buitenMotor = keuzeAdvies({
  wie: "particulier",
  wat: "buiten",
  lak: "goed",
  vaak: "eenmalig",
  extra: "velgen,motor",
});
assert.equal(buitenMotor.hoofdId, "exterieur");
assert.deepEqual(buitenMotor.extraIds, ["velgen", "motor"]);
assert.match(buitenMotor.waarom, /motorruimte/i);
assert.match(buitenMotor.niet, /geen diagnose/i);

const binnenMotor = keuzeAdvies({
  wie: "particulier",
  wat: "binnen",
  vies: "licht",
  bekleding: "stof",
  vaak: "eenmalig",
  extra: "motor,geur",
});
assert.equal(binnenMotor.extraIds.includes("motor"), false);
assert.deepEqual(binnenMotor.extraIds, ["ozon"]);

const lakKrassen = keuzeAdvies({
  wie: "particulier",
  wat: "lak",
  lak: "krassen",
  vaak: "eenmalig",
  extra: "geen",
});
assert.equal(lakKrassen.hoofdId, "correctie");
assert.equal(lakKrassen.stappen[0]?.label, "Vraag de prijs");

const swirlsVaak = keuzeAdvies({
  wie: "particulier",
  wat: "buiten",
  lak: "swirls",
  straat: "vaak",
  vaak: "eenmalig",
  extra: "geen",
});
assert.equal(swirlsVaak.hoofdId, "correctie");

const allebeiDof = keuzeAdvies({
  wie: "particulier",
  wat: "allebei",
  vies: "licht",
  bekleding: "leer",
  lak: "dof",
  vaak: "eenmalig",
  extra: "geur,dieren",
});
assert.equal(allebeiDof.hoofdId, "particulier");
assert.deepEqual(allebeiDof.extraIds, ["glans", "leer", "ozon", "haren"]);
assert.doesNotMatch(allebeiDof.niet, /Geur is een aparte behandeling/);

const contract = keuzeAdvies({
  wie: "particulier",
  wat: "allebei",
  vies: "flink",
  bekleding: "stof",
  lak: "goed",
  vaak: "regelmatig",
  extra: "geen",
});
assert.equal(contract.hoofdId, "particulier");
assert.ok(contract.extraIds.includes("extractor"));
assert.equal(contract.toonHoofdprijs, false);
assert.equal(contract.stappen[0]?.href, "/contracten");
assert.match(contract.waarom, /elke maand/);

const zakelijk = keuzeAdvies({
  wie: "zakelijk",
  wat: "buiten",
  lak: "dof",
  vaak: "regelmatig",
  extra: "velgen",
});
assert.equal(zakelijk.hoofdId, "glans");
assert.deepEqual(zakelijk.extraIds, ["velgen"]);
assert.equal(zakelijk.toonPrijs, false);
assert.equal(zakelijk.toonHoofdprijs, false);
assert.equal(zakelijk.prijs, undefined);
assert.equal(zakelijk.stappen[0]?.href, "/zakelijk");

const binnenGeur = keuzeAdvies({
  wie: "particulier",
  wat: "binnen",
  vies: "licht",
  bekleding: "stof",
  vaak: "eenmalig",
  extra: "geur",
});
assert.equal(binnenGeur.hoofdId, "interieur");
assert.deepEqual(binnenGeur.extraIds, ["ozon"]);
assert.equal(binnenGeur.extraIds.includes("velgen"), false);

const wasGlans = polijstAdvies({
  lak: "vuil",
  doel: "glans",
  ruw: "nee",
  bescherming: "weetniet",
});
assert.equal(wasGlans.hoofdId, "exterieur");
assert.deepEqual(wasGlans.extraIds, ["glans"]);
assert.match(wasGlans.titel, /Exterieur/);

const kleiEerst = polijstAdvies({
  lak: "dof",
  doel: "glans",
  ruw: "ja",
  eerder: "nee",
  bescherming: "wax",
});
assert.equal(kleiEerst.hoofdId, "glans");
assert.deepEqual(kleiEerst.extraIds, ["kleien", "wax"]);
assert.match(kleiEerst.waarom, /vóór het polijsten/);

const alVaak = polijstAdvies({
  lak: "swirls",
  doel: "glans",
  ruw: "nee",
  straat: "vaak",
  leeftijd: "oud",
  eerder: "vaak",
  bescherming: "sealant",
});
assert.equal(alVaak.hoofdId, "glans");
assert.equal(alVaak.extraIds.includes("correctie"), false);

const diep = polijstAdvies({
  lak: "diep",
  doel: "krassen",
  ruw: "nee",
  eerder: "vaak",
  bescherming: "coating",
});
assert.equal(diep.hoofdId, "correctie");
assert.ok(diep.extraIds.includes("coating"));
assert.match(diep.waarom, /dik genoeg/);

const haren = interieurAdvies({
  doel: "opfris",
  bekleding: "stof",
  vlekken: "geen",
  nat: "normaal",
  geur: "geen",
  rook: "nee",
  dieren: "haren",
  kinderen: "nee",
});
assert.equal(haren.hoofdId, "interieur");
assert.deepEqual(haren.extraIds, ["haren"]);
assert.equal(haren.extraIds.includes("extractor"), false);

const leerVlek = interieurAdvies({
  doel: "opfris",
  bekleding: "leer",
  vlekken: "veel",
  nat: "normaal",
  geur: "geen",
  rook: "nee",
  dieren: "nee",
  kinderen: "nee",
});
assert.equal(leerVlek.hoofdId, "leer");
assert.ok(leerVlek.extraIds.includes("interieur"));
assert.equal(leerVlek.extraIds.includes("extractor"), false);

const leerMat = interieurAdvies({
  doel: "opfris",
  bekleding: "leer",
  vlekken: "geen",
  nat: "flink",
  geur: "geen",
  rook: "nee",
  dieren: "nee",
  kinderen: "nee",
});
assert.equal(leerMat.hoofdId, "extractor");
assert.ok(leerMat.extraIds.includes("leer"));

const binnenOnderhoud = onderhoudAdvies({
  deel: "binnen",
  staan: "straat",
  rijden: "veel",
  gezin: "ja",
  straat: "week",
  vuil: "zout",
  laag: "geen",
});
assert.equal(binnenOnderhoud.hoofdId, "interieur");
assert.deepEqual(binnenOnderhoud.extraIds, []);
assert.equal(binnenOnderhoud.toonHoofdprijs, false);
assert.equal(binnenOnderhoud.stappen[0]?.href, "/contracten");
assert.doesNotMatch(binnenOnderhoud.waarom, /lak/);

const maand = onderhoudAdvies({
  deel: "allebei",
  staan: "garage",
  rijden: "normaal",
  gezin: "nee",
  straat: "week",
  vuil: "normaal",
  laag: "coating",
});
assert.equal(maand.titel, "Ongeveer elke maand");
assert.equal(maand.hoofdId, "particulier");
assert.deepEqual(maand.extraIds, ["glans"]);
assert.match(maand.gebeurt, /niet elke beurt opnieuw/i);

const rustig = onderhoudAdvies({
  deel: "buiten",
  staan: "garage",
  rijden: "weinig",
  gezin: "nee",
  straat: "nooit",
  vuil: "hars",
  laag: "geen",
});
assert.equal(rustig.titel, "Een paar keer per jaar");
assert.equal(rustig.hoofdId, "exterieur");
assert.deepEqual(rustig.extraIds, ["sealant", "kleien"]);

const licht = keuzeAdvies({
  wie: "particulier",
  wat: "binnen",
  vies: "licht",
  bekleding: "stof",
  vaak: "eenmalig",
  extra: "geen",
});
const normaal = keuzeAdvies({
  wie: "particulier",
  wat: "binnen",
  vies: "normaal",
  bekleding: "stof",
  vaak: "eenmalig",
  extra: "geen",
});
assert.equal(licht.hoofdId, "interieur");
assert.equal(normaal.hoofdId, "interieur");
assert.notEqual(licht.waarom, normaal.waarom);
assert.match(licht.waarom, /stof/);
assert.match(normaal.waarom, /gebruikssporen/);

const leerKeuze = keuzeAdvies({
  wie: "particulier",
  wat: "binnen",
  vies: "licht",
  bekleding: "leer",
  vaak: "eenmalig",
  extra: "geen",
});
const mixKeuze = keuzeAdvies({
  wie: "particulier",
  wat: "binnen",
  vies: "licht",
  bekleding: "mix",
  vaak: "eenmalig",
  extra: "geen",
});
assert.match(leerKeuze.waarom, /stoelen zijn leer/);
assert.match(mixKeuze.waarom, /deels stof en deels leer/);
assert.notEqual(leerKeuze.waarom, mixKeuze.waarom);

const kinderenVaak = interieurAdvies({
  doel: "opfris",
  bekleding: "stof",
  vlekken: "geen",
  nat: "normaal",
  geur: "geen",
  rook: "nee",
  dieren: "nee",
  kinderen: "vaak",
});
assert.equal(kinderenVaak.hoofdId, "extractor");
assert.match(kinderenVaak.waarom, /drank, eten of modder/);

const geurLicht = interieurAdvies({
  doel: "opfris",
  bekleding: "stof",
  vlekken: "geen",
  nat: "normaal",
  geur: "beetje",
  rook: "nee",
  dieren: "nee",
  kinderen: "nee",
});
const geurSterk = interieurAdvies({
  doel: "opfris",
  bekleding: "stof",
  vlekken: "geen",
  nat: "normaal",
  geur: "sterk",
  rook: "nee",
  dieren: "nee",
  kinderen: "nee",
});
assert.deepEqual(geurLicht.extraIds, ["ozon"]);
assert.deepEqual(geurSterk.extraIds, ["ozon"]);
assert.notEqual(geurLicht.waarom, geurSterk.waarom);
assert.match(geurSterk.waarom, /meteen op/);

const buitenStaan = onderhoudAdvies({
  deel: "buiten",
  staan: "buiten",
  rijden: "normaal",
  gezin: "nee",
  straat: "nooit",
  vuil: "normaal",
  laag: "wax",
});
const garageStaan = onderhoudAdvies({
  deel: "buiten",
  staan: "garage",
  rijden: "normaal",
  gezin: "nee",
  straat: "nooit",
  vuil: "normaal",
  laag: "wax",
});
assert.equal(garageStaan.titel, "Ongeveer elk kwartaal");
assert.equal(buitenStaan.titel, "Elke maand tot elk kwartaal");
assert.match(buitenStaan.waarom, /buiten staat/);

const gezinBuiten = onderhoudAdvies({
  deel: "buiten",
  staan: "garage",
  rijden: "normaal",
  gezin: "ja",
  straat: "nooit",
  vuil: "normaal",
  laag: "wax",
});
assert.equal(gezinBuiten.titel, garageStaan.titel);
assert.match(gezinBuiten.waarom, /binnenkant/);

const vuilKrassen = polijstAdvies({
  lak: "vuil",
  doel: "krassen",
  ruw: "nee",
  eerder: "nee",
  bescherming: "wax",
});
assert.equal(vuilKrassen.hoofdId, "exterieur");
assert.match(vuilKrassen.waarom, /Eerst wassen/);

const dofBescherm = polijstAdvies({
  lak: "dof",
  doel: "bescherm",
  ruw: "nee",
  eerder: "nee",
  bescherming: "wax",
});
const dofGlans = polijstAdvies({
  lak: "dof",
  doel: "glans",
  ruw: "nee",
  eerder: "nee",
  bescherming: "wax",
});
assert.equal(dofBescherm.hoofdId, "glans");
assert.equal(dofGlans.hoofdId, "glans");
assert.notEqual(dofBescherm.waarom, dofGlans.waarom);
assert.match(dofBescherm.waarom, /beschermd/);

console.log("advies-check ok");
