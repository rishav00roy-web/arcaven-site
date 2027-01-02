"use client";

import { Analytics } from "@vercel/analytics/next";
import { notCounted } from "@/lib/consent";

/* Vercel Web Analytics, which uses no cookies, minus browsers that opted out
   with ?count=off (see lib/consent.ts). */
export default function VisitCount() {
  return <Analytics beforeSend={(event) => (notCounted() ? null : event)} />;
}
