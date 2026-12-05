import { Pakketten } from "@/components/Pakketten";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Pakketten",
  beschrijving: "Interieur, exterieur, compleet en losse behandelingen in Dordrecht. Alleen de glansbeurt en Particulier compleet hebben al een prijs.",
  pad: "/pakketten",
});

export default function PakkettenPage() {
  return <Pakketten />;
}
