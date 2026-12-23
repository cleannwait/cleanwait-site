import type { Metadata } from "next";
import { site } from "@/data/config";

export function paginaMeta(opts: { titel: string; beschrijving: string; pad: string }): Metadata {
  const url = `${site.url}${opts.pad}`;
  return {
    title: opts.titel,
    description: opts.beschrijving,
    alternates: { canonical: opts.pad },
    openGraph: {
      title: `${opts.titel} | ${site.naam}`,
      description: opts.beschrijving,
      url,
      images: [
        {
          url: "/og.jpg",
          width: 1024,
          height: 1024,
          alt: `${site.naam} — autodetailing in Dordrecht`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${opts.titel} | ${site.naam}`,
      description: opts.beschrijving,
      images: ["/og.jpg"],
    },
  };
}
