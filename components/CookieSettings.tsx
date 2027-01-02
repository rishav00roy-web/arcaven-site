"use client";

import { reopenCookies } from "@/lib/consent";

export default function CookieSettings() {
  return (
    <button type="button" className="footer__cookies" onClick={reopenCookies}>
      Cookie settings
    </button>
  );
}
