"use client";

import { useEffect, useState } from "react";
import { COMPANY } from "@/lib/site";

/* Email address with a one-tap copy, for visitors whose mailto link has
   nowhere to go (no mail app set up). */
export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${COMPANY.email}`;
    }
  }

  return (
    <button type="button" className="copy-email" onClick={copy}>
      {COMPANY.email}
      <span className="copy-email__hint">{copied ? "Copied" : "Copy"}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
}
