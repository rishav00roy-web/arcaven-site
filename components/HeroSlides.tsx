"use client";

import { useState } from "react";
import { CONTACT_HREF } from "@/lib/site";
import Icon from "@/components/Icon";

/* The line under the hero headline: three short facts the visitor can step
   through with the dots or arrows. Nothing moves on its own. */
const SLIDES = [
  { label: "Coverage", text: "AI agents for the 3 AM questions. A real team for everything else." },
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
        <div className="hero__links">
          <a className="hero__cta" href={CONTACT_HREF}>
            <span aria-hidden="true">+</span> Send us a message
          </a>
          <a className="hero__cta" href="/pricing">
            <span aria-hidden="true">+</span> See pricing
          </a>
        </div>
        <div className="hero__arrows">
          <button type="button" aria-label="Previous fact" onClick={() => go(i - 1)}>
            <Icon name="arrow-left" size={22} />
          </button>
          <button type="button" aria-label="Next fact" onClick={() => go(i + 1)}>
            <Icon name="arrow-right" size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
