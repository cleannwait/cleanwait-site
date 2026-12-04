import { Pakketten } from "@/components/Pakketten";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Pakketten",
  beschrijving: "Twee beurten voor je auto in Dordrecht: een glansbeurt of een complete reiniging. De prijs hoor je voor we beginnen.",
  pad: "/pakketten",
});

export default function PakkettenPage() {
  return <Pakketten />;
}
