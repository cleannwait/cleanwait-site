import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Medewerkers",
  robots: { index: false, follow: false },
};

export default function MedewerkersLayout({ children }: { children: ReactNode }) {
  return children;
}
