"use client";

import { useEffect } from "react";

/* Gives the header its scroll states: frosted once the page has moved,
   tucked away while scrolling down, back as soon as the visitor scrolls up. */
export default function HeaderScroll() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".header");
    if (!header) return;
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 8);
      if (Math.abs(y - last) > 6) {
        header.classList.toggle("is-hidden", y > last && y > 200 && !header.contains(document.activeElement));
        last = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
