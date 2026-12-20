import type { Metadata } from "next";
import { COMPANY } from "@/lib/site";

/* One page's search and share tags: its own title, description, canonical
   address and share card, so no page borrows the home page's. The share
   image comes from app/opengraph-image.tsx. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: COMPANY.name, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}
