import { Pakketten } from "@/components/Pakketten";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Pakketten",
  beschrijving: "Eerst de beurten, daarna losse behandelingen voor lak, bescherming, binnen en buiten. Alleen de glansbeurt en Particulier compleet hebben al een prijs.",
  pad: "/pakketten",
});

export default function PakkettenPage() {
  return <Pakketten />;
}
