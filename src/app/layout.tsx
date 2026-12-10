import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Outfit, Syne } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "@/data/config";
import { localBusinessJsonLd } from "@/lib/jsonld";
import { themaInitialisatie } from "@/lib/thema";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], display: "swap" });
const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const beschrijving =
  "Professionele reiniging van je auto in Dordrecht. Jij wacht of werkt, wij maken hem blinkend schoon. Boek een pakket online.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Clean&Wait | Autodetailing in Dordrecht",
    template: "%s | Clean&Wait",
  },
  description: beschrijving,
  applicationName: "Clean&Wait",
  authors: [{ name: "Clean&Wait", url: site.url }],
  keywords: [
    "autodetailing Dordrecht",
    "auto poetsen Dordrecht",
    "interieurreiniging",
    "polijsten",
    "Clean&Wait",
  ],
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: site.naam,
    title: "Clean&Wait | Autodetailing in Dordrecht",
    description: beschrijving,
    url: site.url,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Clean&Wait — autodetailing in Dordrecht" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clean&Wait | Autodetailing in Dordrecht",
    description: beschrijving,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = JSON.stringify(localBusinessJsonLd()).replace(/</g, "\\u003c");
  return (
    <html lang="nl" className={syne.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themaInitialisatie }} />
      </head>
      <body className={`${outfit.className} ${syne.variable} flex min-h-screen flex-col antialiased`}>
        <a className="skip" href="#inhoud">
          Naar de inhoud
        </a>
        <Header />
        <main id="inhoud" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      </body>
    </html>
  );
}
