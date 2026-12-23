import { logoBron } from "@/data/logo";
import { agenda, site, urenOp } from "@/data/config";
import { pakketten } from "@/data/pakketten";

const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function localBusinessJsonLd() {
  const openingHoursSpecification = WEEK.flatMap((day, index) => {
    const uren = urenOp(index + 1);
    if (!uren) return [];
    return [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: day,
        opens: uren.open,
        closes: uren.dicht,
      },
    ];
  });

  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: site.stad,
    addressRegion: site.regio,
    addressCountry: site.land,
  };
  if (site.straat) address.streetAddress = site.straat;
  if (site.postcode) address.postalCode = site.postcode;

  return {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    name: site.naam,
    description:
      "Schoonmaken, polijsten en verzorgen van auto's, busjes, motoren en scooters in Dordrecht.",
    url: site.url,
    image: `${site.url}${logoBron}`,
    email: site.email,
    address,
    areaServed: {
      "@type": "City",
      name: site.stad,
    },
    priceRange: "€125–€195",
    currenciesAccepted: "EUR",
    openingHoursSpecification,
    makesOffer: pakketten
      .filter((pakket) => pakket.prijsVan != null && pakket.prijsSoort !== "aanvraag")
      .map((pakket) => ({
        "@type": "Offer",
        name: pakket.naam,
        description: pakket.kort,
        priceCurrency: "EUR",
        price: pakket.prijsVan,
        url: `${site.url}/boeken?pakket=${pakket.id}`,
        availability: "https://schema.org/InStock",
      })),
    slogan: "Schoonmaken, polijsten en verzorgen.",
    knowsLanguage: "nl",
    timeZone: agenda.tijdzone,
  };
}
