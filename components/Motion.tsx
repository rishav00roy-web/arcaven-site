"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* Site-wide motion. Lenis smooths the scroll and GSAP's ticker drives it, so
   ScrollTrigger reads the same scroll position Lenis paints. On top of that:
   sections fade up once as they enter, the koi pond shines in the hero and drifts a little against
   the scroll, and the footer wordmark rises into its window. With reduced
   motion none of this runs: native scroll, no reveals, still pond. Content
   is visible by default; only this script hides it, just before animating. */

let instance: Lenis | null = null;

/* Smooth-scrolls to an element when Lenis is running, else scrolls natively. */
export function scrollToElement(el: HTMLElement) {
  if (instance) instance.scrollTo(el, { offset: -window.innerHeight / 2 + el.offsetHeight / 2 });
  else el.scrollIntoView({ block: "center" });
}

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    /* gsap.matchMedia sets everything up only while the visitor allows
       motion, and tears it all down if they switch reduced motion on. */
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ duration: 1.05, anchors: { offset: -72 }, autoRaf: false });
      instance = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      ScrollTrigger.batch(".reveal", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(els, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.08 }),
      });

      /* The pond is the hero's picture: brighter at the top, back to a faint
         background once the hero scrolls away. */
      gsap.fromTo(
        ".pond",
        { "--boost": 0.36 },
        { "--boost": 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } },
      );

      gsap.fromTo(
        ".pond",
        { yPercent: 4 },
        { yPercent: -4, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: true } },
      );

      gsap.fromTo(
        ".footer__mark",
        { yPercent: 35 },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".reward", start: "top bottom", end: "bottom bottom", scrub: true } },
      );

      /* Web fonts change line heights; measure again once they are in. */
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        instance = null;
      };
    });
    return () => mm.revert();
  }, []);

  return null;
}
