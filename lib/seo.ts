import type { Metadata } from "next";
import { COMPANY } from "@/lib/site";

/* One page's search and share tags: its own title, description, canonical
   address and share card, so no page borrows the home page's. */
/* The share picture from app/opengraph-image.tsx. Next attaches it to the
   home page by itself; every other page has to name it. */
const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Arcaven Solutions: outsourced customer support, AI and human",
};

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: COMPANY.name, title, description, images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}
