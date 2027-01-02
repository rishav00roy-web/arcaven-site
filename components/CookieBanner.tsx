"use client";

import { useEffect, useSyncExternalStore } from "react";
import { startClarity, stopClarity } from "@/lib/clarity";
import { choose, cookieState, notCounted, subscribe } from "@/lib/consent";

/* Asks once before Clarity sets cookies. Both answers look the same and take
   one tap; the footer's "Cookie settings" brings the question back. */
export default function CookieBanner() {
  const state = useSyncExternalStore(subscribe, cookieState, () => "no" as const);

  useEffect(() => {
    if (state === "yes" && !notCounted()) startClarity();
    if (state === "no") stopClarity();
  }, [state]);

  if (state !== "ask") return null;

  return (
    <section className="cookies" aria-label="Cookies">
      <p>
        <strong>Can we use cookies?</strong> Microsoft Clarity would record clicks and scrolling, so we can improve this
        site. <a href="/privacy">Privacy Policy</a>
      </p>
      <div className="cookies__actions">
        <button type="button" onClick={() => choose("no")}>
          Decline
        </button>
        <button type="button" onClick={() => choose("yes")}>
          Accept
        </button>
      </div>
    </section>
  );
}
