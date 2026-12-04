import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { huidigeMedewerker } from "@/app/medewerkers/actions";
import { Schil } from "@/components/medewerkers/Schil";

export const dynamic = "force-dynamic";

export default async function PaneelLayout({ children }: { children: ReactNode }) {
  const naam = await huidigeMedewerker();
  if (!naam) redirect("/medewerkers/login");
  return <Schil naam={naam}>{children}</Schil>;
}
