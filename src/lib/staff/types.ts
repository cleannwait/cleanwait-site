export type KlantSoort = "particulier" | "zakelijk" | "contract";
export type AfspraakStatus = "gepland" | "bezig" | "klaar" | "afgezegd";

export type Voertuig = {
  kenteken: string;
  type: string;
};

export type Klant = {
  id: string;
  naam: string;
  telefoon: string;
  email: string;
  soort: KlantSoort;
  voertuigen: Voertuig[];
  wensen: string;
  notities: string;
  ritme: string;
  volgendeBeurt: string;
  aangemaakt: string;
};

export type Afspraak = {
  id: string;
  datum: string;
  tijd: string;
  klantId: string;
  klantNaam: string;
  telefoon: string;
  voertuig: string;
  kenteken: string;
  werk: string;
  status: AfspraakStatus;
  wensen: string;
  notities: string;
  bron: "handmatig" | "website";
  aangemaakt: string;
};

export type Aanvraag = {
  id: string;
  soort: "contact" | "offerte" | "boeking";
  naam: string;
  email: string;
  telefoon: string;
  tekst: string;
  status: "open" | "afgehandeld";
  aangemaakt: string;
};

export type Bestand = {
  klanten: Klant[];
  afspraken: Afspraak[];
  aanvragen: Aanvraag[];
};

export function leegBestand(): Bestand {
  return { klanten: [], afspraken: [], aanvragen: [] };
}
