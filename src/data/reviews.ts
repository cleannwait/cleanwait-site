/**
 * Alleen echte reacties van klanten.
 * Laat de lijst leeg tot je een bericht hebt dat je mag plaatsen.
 * Velden: naam, tekst, datum (bijvoorbeeld "maart 2026").
 */
export type Review = {
  naam: string;
  tekst: string;
  datum: string;
};

export const reviews: Review[] = [];
