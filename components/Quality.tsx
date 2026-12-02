"use client";

import { useEffect, useSyncExternalStore } from "react";

/* Adaptive quality. Most machines hold 60 fps with the full effects. When
   frames start arriving slowly (integrated graphics, busy laptops), the site
   switches to "lite": no refracting or blurred glass on the big panels, a
   lower-resolution koi pond at about 30 fps, a still line figure and no
   liquid-glass lens. The choice is kept for the visit (sessionStorage), and
   the head script applies it before first paint on later pages.
   ?quality=full or ?quality=lite in the address pins either mode. */

export const QUALITY_EVENT = "arcaven:quality";
const KEY = "arcaven:quality";

export function isLite() {
  return typeof document !== "undefined" && document.documentElement.dataset.quality === "lite";
}

function goLite() {
  if (isLite()) return;
  document.documentElement.dataset.quality = "lite";
  try {
    sessionStorage.setItem(KEY, "lite");
  } catch {}
  window.dispatchEvent(new Event(QUALITY_EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(QUALITY_EVENT, cb);
  return () => window.removeEventListener(QUALITY_EVENT, cb);
}

/* For components: true once the site has dropped to lite. */
export function useLite() {
  return useSyncExternalStore(subscribe, isLite, () => false);
}

/* Average frame time over a run of frames; slow runs trip lite mode. */
function sample(frames: number, limitMs: number, done: () => void) {
  let n = 0;
  let total = 0;
  let last = 0;
  let id = 0;
  const step = (now: number) => {
    if (last) {
      /* Ignore one-off stalls (tab switches, GC) so only steady slowness counts. */
      total += Math.min(now - last, 100);
      n++;
    }
    last = now;
    /* A run ends after its frames, or after two seconds on a slow machine. */
    if (n < frames && !(n >= 10 && total > 2000)) id = requestAnimationFrame(step);
    else {
      if (total / n > limitMs) goLite();
      done();
    }
  };
  id = requestAnimationFrame(step);
  return () => cancelAnimationFrame(id);
}

export default function Quality() {
  useEffect(() => {
    /* Pinned by ?quality=full or ?quality=lite: nothing to measure. */
    if (isLite() || document.documentElement.dataset.pin) return;
    let stop = () => {};
    let scrollRuns = 0;
    /* Once the page has settled: about two seconds of frames at rest. */
    const settle = window.setTimeout(() => {
      stop = sample(120, 21, () => {});
    }, 2500);
    /* And while scrolling, where lag shows most: a few runs of 60 frames. */
    let sampling = false;
    const onScroll = () => {
      if (sampling || scrollRuns >= 4 || isLite()) return;
      sampling = true;
      scrollRuns++;
      stop = sample(60, 24, () => {
        sampling = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(settle);
      window.removeEventListener("scroll", onScroll);
      stop();
    };
  }, []);
  return null;
}
