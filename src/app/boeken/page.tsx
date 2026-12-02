import { Suspense } from "react";
import { BoekingsFormulier } from "@/components/BoekingsFormulier";
import { site } from "@/data/config";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Afspraak maken",
  beschrijving:
    "Boek een detailingbeurt in Dordrecht. Kies een pakket, een dag en een tijd voor je auto, lesauto of bedrijfsbus.",
  pad: "/boeken",
});

export default function BoekenPage() {
  return (
    <>
      <noscript>
        <div className="mx-auto max-w-3xl px-5 pt-10 text-silver">
          <p>
            JavaScript staat uit. Mail je voorkeur naar{" "}
            <a className="text-paper underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>{" "}
            of gebruik de WhatsApp-knop.
          </p>
        </div>
      </noscript>
      <Suspense fallback={<p className="px-5 py-24 text-silver">De planner laden…</p>}>
        <BoekingsFormulier />
      </Suspense>
    </>
  );
}
