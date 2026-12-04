import type { MetadataRoute } from "next";
import { site } from "@/data/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/medewerkers"] },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
