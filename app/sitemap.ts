import type { MetadataRoute } from "next";
import { LEGAL, SEO } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SEO.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    ...LEGAL.map((l) => ({ url: `${SEO.url}${l.href}`, lastModified, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
