"use client";

import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

/* The hero headline, split into letters (kept whole per word so lines wrap
   as before). anime.js staggers the letters up into place, then draws an
   accent underline under "never". Screen readers get the plain sentence. */
const BEFORE = ["Customer", "support", "that"];
const ACCENT = "never";
const AFTER = ["clocks", "out."];
const SENTENCE = [...BEFORE, ACCENT, ...AFTER].join(" ");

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
    chars.forEach((c) => ((c as HTMLElement).style.opacity = "0"));
    if (line) (line as HTMLElement).style.transform = "scaleX(0)";
    el.classList.add("is-running");
    const a = animate(chars, {
      opacity: [0, 1],
      translateY: ["0.45em", "0em"],
      rotate: [6, 0],
      delay: stagger(28),
      duration: 900,
      ease: "outExpo",
    });
    const b = line
      ? animate(line, { scaleX: [0, 1], duration: 900, delay: chars.length * 28 + 250, ease: "inOutQuart" })
      : null;
    return () => {
      a.revert();
      b?.revert();
      el.classList.remove("is-running");
    };
  }, []);

  return (
    <h1 id="hero-title" className="display ht" ref={ref} aria-label={SENTENCE}>
      <span aria-hidden="true">
        {BEFORE.map((w) => (
          <span key={w}>
            <Word word={w} />{" "}
          </span>
        ))}
        <span className="ht__accent">
          <Word word={ACCENT} />
          <span className="ht__underline" />
        </span>{" "}
        {AFTER.map((w, i) => (
          <span key={w}>
            <Word word={w} />
            {i < AFTER.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </h1>
  );
}
