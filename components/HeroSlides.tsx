"use client";

import { useState } from "react";
import { BOOK_CALL_HREF } from "@/lib/site";

/* The line under the hero headline: three short facts the visitor can step
   through with the dots or arrows. Nothing moves on its own. */
const SLIDES = [
  { label: "Coverage", text: "AI agents for the 3 AM questions. A real team for everything else." },
  { label: "Markets", text: "Customers in the US, UK, Canada, Australia, New Zealand and Ireland." },
  { label: "Terms", text: "One flat monthly retainer. No lock-in, 30 days' notice." },
];

export default function HeroSlides() {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + SLIDES.length) % SLIDES.length);
  const slide = SLIDES[i];

  return (
    <div className="hero__meta">
      <div className="hero__row" aria-live="polite">
        <span className="hero__index">{String(i + 1).padStart(2, "0")}</span>
        <span className="hero__label">{slide.label}</span>
        <p className="hero__fact" key={i}>
          {slide.text}
        </p>
      </div>

      <div className="hero__controls">
        <div className="hero__dots" role="group" aria-label="Choose a fact">
          {SLIDES.map((s, n) => (
            <button key={s.label} type="button" aria-label={s.label} aria-pressed={n === i} onClick={() => go(n)} />
          ))}
        </div>
        <a className="hero__cta" href={BOOK_CALL_HREF}>
          <span aria-hidden="true">+</span> Book a 15-min call
        </a>
        <div className="hero__arrows">
          <button type="button" aria-label="Previous fact" onClick={() => go(i - 1)}>
            <svg viewBox="0 0 20 12" width="20" height="12" aria-hidden="true" focusable="false">
              <path d="M19 6H2M6 1 1 6l5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
          <button type="button" aria-label="Next fact" onClick={() => go(i + 1)}>
            <svg viewBox="0 0 20 12" width="20" height="12" aria-hidden="true" focusable="false">
              <path d="M1 6h17M14 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
