"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* Site-wide motion. Lenis smooths the scroll and GSAP's ticker drives it, so
   ScrollTrigger reads the same scroll position Lenis paints. On top of that:
   sections fade up once as they enter, the steps and the day timeline draw
   themselves in, the koi pond shines in the hero and drifts a little against
   the scroll, and the footer wordmark rises into its window. With reduced
   motion none of this runs: native scroll, no reveals, still pond. Content
   is visible by default; only this script hides it, just before animating. */

let instance: Lenis | null = null;

/* Smooth-scrolls to an element when Lenis is running, else scrolls natively. */
export function scrollToElement(el: HTMLElement) {
  if (instance) instance.scrollTo(el, { offset: -window.innerHeight / 2 + el.offsetHeight / 2 });
  else el.scrollIntoView({ block: "center" });
}

/* Smooth-scrolls to a section by its hash, under the sticky header. */
export function scrollToHash(hash: string) {
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return;
  if (instance) instance.scrollTo(el, { offset: -72 });
  else el.scrollIntoView({ block: "start" });
  history.replaceState(null, "", hash);
}

/* Holds the page still while an overlay (the menu) is open. */
export function lockScroll(on: boolean) {
  if (on) instance?.stop();
  else instance?.start();
  document.documentElement.classList.toggle("is-locked", on);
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

      /* Three steps: the rule draws across in one stroke, column by column,
         and each number rises out of it, then its title and line. */
      if (document.querySelector(".steps")) {
        gsap
          .timeline({ scrollTrigger: { trigger: ".steps", start: "top 82%", once: true } })
          .fromTo(".steps li", { "--draw": 0 }, { "--draw": 1, duration: 0.45, ease: "none", stagger: 0.45 })
          .fromTo(
            ".steps__num",
            { yPercent: 60, clipPath: "inset(-30% 0 130% 0)" },
            {
              yPercent: 0,
              clipPath: "inset(-30% 0 -30% 0)",
              duration: 0.9,
              ease: "power4.out",
              stagger: 0.45,
              clearProps: "clipPath",
            },
            0.15,
          )
          .fromTo(
            ".steps h3, .steps p",
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.225 },
            0.4,
          );
      }

      /* A day on your inbox: the four city clocks tick in one after another,
         and an accent line runs down the timeline with the scroll, lighting
         each hour as it passes. */
      if (document.querySelector(".day")) {
        gsap.fromTo(
          ".clock__cities > div",
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: ".day__clock", start: "top 85%", once: true },
          },
        );
        gsap.fromTo(
          ".day",
          { "--line": 0 },
          { "--line": 1, ease: "none", scrollTrigger: { trigger: ".day", start: "top 65%", end: "bottom 65%", scrub: 0.6 } },
        );
        gsap.utils.toArray<HTMLElement>(".day li").forEach((li) =>
          ScrollTrigger.create({ trigger: li, start: "top 65%", toggleClass: { targets: li, className: "is-lit" } }),
        );
      }

      /* Web fonts change line heights; measure again once they are in. */
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        instance = null;
      };
    });
    /* A link straight to a section (/#pricing) lands early: the browser jumps
       before fonts, the open service and the clocks have grown the page above
       it. Once everything has settled, jump to the section again. */
    const hash = window.location.hash;
    let settle = 0;
    const land = () => {
      const el = hash.length > 1 ? document.querySelector<HTMLElement>(hash) : null;
      if (!el) return;
      settle = window.setTimeout(() => {
        if (instance) instance.scrollTo(el, { offset: -72, immediate: true });
        else el.scrollIntoView({ block: "start" });
        ScrollTrigger.refresh();
      }, 150);
    };
    if (hash.length > 1) {
      if (document.readyState === "complete") document.fonts?.ready.then(land) ?? land();
      else window.addEventListener("load", () => (document.fonts?.ready.then(land) ?? land()), { once: true });
    }

    return () => {
      window.clearTimeout(settle);
      mm.revert();
    };
  }, []);

  return null;
}
