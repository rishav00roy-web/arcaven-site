import type { MetadataRoute } from "next";
import { LEGAL, SEO } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SEO.url }, ...LEGAL.map((l) => ({ url: `${SEO.url}${l.href}` }))];
}
