import type { MetadataRoute } from "next";
import { SEO } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SEO.url }];
}
