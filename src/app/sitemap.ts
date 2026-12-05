import type { MetadataRoute } from "next";
import { site } from "@/data/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const nu = new Date();
  return [
    { url: site.url, lastModified: nu, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/tools`, lastModified: nu, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/tools/polijsten`, lastModified: nu, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/tools/interieur`, lastModified: nu, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/tools/onderhoud`, lastModified: nu, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/keuzehulp`, lastModified: nu, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/pakketten`, lastModified: nu, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/contracten`, lastModified: nu, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/zakelijk`, lastModified: nu, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/werk`, lastModified: nu, changeFrequency: "weekly", priority: 0.7 },
    { url: `${site.url}/contact`, lastModified: nu, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/boeken`, lastModified: nu, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/privacy`, lastModified: nu, changeFrequency: "yearly", priority: 0.3 },
  ];
}
