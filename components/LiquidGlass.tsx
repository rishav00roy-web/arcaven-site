"use client";

import { useEffect } from "react";
import { QUALITY_EVENT, isLite } from "@/components/Quality";

/* liquidGL (github.com/naughtyduk/liquidGL, MIT, vendored at
   public/vendor/liquidgl) turns the floating "Ask our AI" button into a real
   lens: WebGPU/WebGL refraction with a bevelled edge and a moving highlight.
   It is made for fixed elements like this one; the big in-page panels keep
   the CSS glass. It loads after the page is idle, never in lite mode, and if
   it can't run the button simply keeps its CSS glass. Phones and touch
   screens skip it: a full-page snapshot is heavy there, and the button must
   open the chat on the first tap. */

type Lens = { destroy?: () => void };
type LiquidGL = (opts: Record<string, unknown>) => Lens | Lens[];

declare global {
  interface Window {
    liquidGL?: LiquidGL;
  }
}

function load(): Promise<LiquidGL> {
  if (window.liquidGL) return Promise.resolve(window.liquidGL);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "/vendor/liquidgl/liquidGL.js";
    s.async = true;
    s.onload = () => (window.liquidGL ? resolve(window.liquidGL) : reject(new Error("liquidGL did not load")));
    s.onerror = () => reject(new Error("liquidGL did not load"));
    document.head.appendChild(s);
  });
}

export default function LiquidGlass() {
  useEffect(() => {
    let lenses: Lens[] = [];
    let cancelled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const destroy = () => {
      lenses.forEach((l) => l.destroy?.());
      lenses = [];
    };

    const start = () => {
      if (cancelled || isLite()) return;
      if (window.matchMedia("(max-width: 640px), (pointer: coarse)").matches) return;
      load()
        .then((liquidGL) => {
          if (cancelled || isLite()) return;
          const made = liquidGL({
            target: ".chat-launcher",
            snapshot: "body",
            resolution: 1.5,
            refraction: 0.02,
            bevelDepth: 0.1,
            bevelWidth: 0.25,
            frost: 2,
            specular: !reduce,
            shadow: false,
            reveal: reduce ? "none" : "fade",
          });
          lenses = Array.isArray(made) ? made : [made];
        })
        .catch(() => {
          /* Decoration only: the CSS glass stays. */
        });
    };

    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1));
    const timer = window.setTimeout(() => idle(start), 3000);
    window.addEventListener(QUALITY_EVENT, destroy);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener(QUALITY_EVENT, destroy);
      destroy();
    };
  }, []);
  return null;
}
