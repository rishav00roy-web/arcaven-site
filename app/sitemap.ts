import type { MetadataRoute } from "next";
import { SERVICE_PAGES, servicePath } from "@/lib/services";
import { LEGAL, SEO } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SEO.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SEO.url}/pricing`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...SERVICE_PAGES.map((p) => ({ url: `${SEO.url}${servicePath(p.slug)}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...LEGAL.map((l) => ({ url: `${SEO.url}${l.href}`, lastModified, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
