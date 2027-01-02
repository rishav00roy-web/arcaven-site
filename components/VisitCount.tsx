"use client";

import { Analytics } from "@vercel/analytics/next";

/* Vercel Web Analytics, with a way to leave your own visits out. Open any
   page once with ?count=off to stop this browser being counted, and with
   ?count=on to count it again. */
const KEY = "arcaven:count";

function skipped() {
  try {
    const q = new URLSearchParams(window.location.search).get("count");
    if (q === "off") localStorage.setItem(KEY, "off");
    if (q === "on") localStorage.removeItem(KEY);
    return localStorage.getItem(KEY) === "off";
  } catch {
    return false;
  }
}

export default function VisitCount() {
  return <Analytics beforeSend={(event) => (skipped() ? null : event)} />;
}
