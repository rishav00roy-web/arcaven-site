"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/* The hero headline in two offset lines, editorial style, split into letters
   (kept whole per word so lines wrap cleanly). GSAP staggers the letters up
   into place, then draws an accent underline under "never". Screen readers
   get the plain sentence. */
const FIRST = ["Shopify", "customer", "support"];
const BEFORE = ["that"];
const ACCENT = "never";
const AFTER = ["clocks", "out."];
const SENTENCE = [...FIRST, ...BEFORE, ACCENT, ...AFTER].join(" ");
/* The brand leads the heading for search engines and screen readers; the
   header's wordmark already shows it, so the letters on screen stay the same. */
const BRAND = "Arcaven Solutions";

function Word({ word }: { word: string }) {
  return (
    <span className="ht__word">
      {word.split("").map((c, i) => (
        <span className="ht__char" key={i}>
          {c}
        </span>
      ))}
    </span>
  );
}

export default function HeroTitle() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const chars = el.querySelectorAll(".ht__char");
    const line = el.querySelector(".ht__underline");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-done");
      return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(chars, { opacity: 0, y: "0.45em", rotate: 6 }, { opacity: 1, y: 0, rotate: 0, duration: 0.9, ease: "expo.out", stagger: 0.028 });
      if (line) tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power4.inOut" }, "-=0.4");
    });
    el.classList.add("is-running");
    return () => {
      ctx.revert();
      el.classList.remove("is-running");
    };
  }, []);

  return (
    <h1 id="hero-title" className="display ht" ref={ref} aria-label={`${BRAND}: ${SENTENCE}`}>
      <span className="sr-only">{BRAND}: </span>
      <span className="ht__line" aria-hidden="true">
        {FIRST.map((w, i) => (
          <span key={w}>
            <Word word={w} />
            {i < FIRST.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
      {/* A space between the lines, so search engines read "support that",
          not "supportthat". The lines are blocks, so nothing moves on screen. */}{" "}
      <span className="ht__line ht__line--offset" aria-hidden="true">
        {BEFORE.map((w) => (
          <span key={w}>
            <Word word={w} />{" "}
          </span>
        ))}
        <span className="ht__accent">
          <Word word={ACCENT} />
          <span className="ht__underline" />
        </span>{" "}
        <span className="ht__tail">
          {AFTER.map((w, i) => (
            <span key={w}>
              <Word word={w} />
              {i < AFTER.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      </span>
    </h1>
  );
}
