import { createHash, timingSafeEqual } from "node:crypto";

/* Private lead list for the /leads page.
   The repository is public, so lead data never lives in code: it comes from
   the LEADS_JSON environment variable on Vercel (raw JSON or base64 JSON),
   and the page opens only with LEADS_PASSWORD. */

export type Lead = {
  brand: string;
  site: string;
  market: string;
  score: number;
  signal: string;
  whyNow: string;
  contact: string;
  linkedin: string;
  email: string;
  note: string;
  emailDraft: string;
  source: string;
  status: string;
  found: string;
};

export const LEADS_COOKIE = "arcaven_leads";

export function loadLeads(): Lead[] {
  const raw = process.env.LEADS_JSON?.trim();
  if (!raw) return [];
  try {
    const text = raw.startsWith("[") ? raw : Buffer.from(raw, "base64").toString("utf8");
    const data = JSON.parse(text);
    return Array.isArray(data) ? (data as Lead[]).sort((a, b) => b.score - a.score) : [];
  } catch {
    return [];
  }
}

/* The cookie holds a hash of the password, never the password itself. */
export function passwordToken(): string | null {
  const pw = process.env.LEADS_PASSWORD;
  if (!pw) return null;
  return createHash("sha256").update(`arcaven-leads:${pw}`).digest("hex");
}

export function sameSecret(a: string, b: string): boolean {
  const x = createHash("sha256").update(a).digest();
  const y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
}
