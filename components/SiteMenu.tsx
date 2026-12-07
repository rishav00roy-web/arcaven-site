"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { COMPANY, CONTACT_HREF, PLANS, SERVICES } from "@/lib/site";
import { lockScroll, scrollToHash } from "@/components/Motion";

/* The main menu: a navy panel drops from the top over the page, four
   columns of big muted headings with short uppercase links under them, a
   close button top right and two small lines at the foot. Opening, the
   panel unrolls downward, then the headings and links rise out of their
   own lines one after another; closing plays it back faster. With reduced
   motion it simply appears and disappears. */

type Item = { label: string; href: string };
const COLUMNS: { title: string; items: Item[] }[] = [
  {
    title: "Services",
    items: SERVICES.map((s) => ({ label: s.name, href: "/#services" })),
  },
  {
    title: "Plans",
    items: [
      ...PLANS.map((p) => ({ label: p.name, href: "/#plans" })),
      { label: "Pricing", href: "/#pricing" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "How it works", href: "/#how" },
      { label: "A day on your inbox", href: "/#day" },
      { label: "Who we are", href: "/#about" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Contact",
    items: [
      { label: "Send us a message", href: CONTACT_HREF },
      { label: "Email us", href: `mailto:${COMPANY.email}` },
    ],
  },
];

const noop = () => () => {};

export default function SiteMenu() {
  const [open, setOpen] = useState(false);
  /* The header's glass makes it the containing block for fixed children, so
     the menu renders into <body> once the page has mounted. */
  const host = useSyncExternalStore(
    noop,
    () => document.body,
    () => null,
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const after = useRef<string | null>(null);

  /* One timeline, built once: played forward to open, reversed to close. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const q = gsap.utils.selector(root);
    const t = gsap.timeline({
      paused: true,
      onReverseComplete: () => {
        gsap.set(root, { visibility: "hidden" });
        lockScroll(false);
        if (after.current) scrollToHash(after.current);
        after.current = null;
      },
    });
    t.set(root, { visibility: "visible" });
    if (reduce) {
      t.to({}, { duration: 0.01 });
    } else {
      t.fromTo(
        q(".smenu__scrim"),
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.5, ease: "power2.out" },
        0,
      )
        .fromTo(
          q(".smenu__panel"),
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "expo.inOut" },
          0,
        )
        .fromTo(
          q(".smenu__top > *"),
          { opacity: 0 },
          { opacity: 1, duration: 0.4 },
          0.45,
        )
        .fromTo(
          q(".smenu__h span"),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.8, ease: "power4.out", stagger: 0.07 },
          0.5,
        )
        .fromTo(
          q(".smenu__link span"),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.7, ease: "power4.out", stagger: 0.025 },
          0.62,
        )
        .fromTo(
          q(".smenu__foot > *"),
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 },
          0.9,
        );
    }
    tl.current = t;
    return () => {
      t.kill();
    };
  }, [host]);

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    if (open) {
      lockScroll(true);
      gsap.set(rootRef.current, { visibility: "visible" });
      t.timeScale(1).play();
      closeRef.current?.focus({ preventScroll: true });
    } else if (t.progress() > 0) {
      t.timeScale(1.7).reverse();
      openRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  /* Escape closes; Tab stays inside the open menu. */
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") return setOpen(false);
    if (e.key !== "Tab") return;
    const f = rootRef.current?.querySelectorAll<HTMLElement>(
      ".smenu__panel a, .smenu__panel button",
    );
    if (!f?.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function go(e: React.MouseEvent, href: string) {
    /* On the home page, close the menu and then glide; elsewhere the link opens the home page. */
    if (!href.startsWith("/#") || window.location.pathname !== "/") return;
    e.preventDefault();
    after.current = href.slice(1);
    setOpen(false);
  }

  return (
    <>
      <button
        ref={openRef}
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(true)}
      >
        <span className="menu-btn__label">Menu</span>
        <svg
          viewBox="0 0 16 16"
          width="16"
          height="16"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M2 4.5h12M2 8h12M2 11.5h12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {host &&
        createPortal(
          <div
            id="site-menu"
            ref={rootRef}
            className="smenu"
            onKeyDown={onKeyDown}
            data-lenis-prevent
          >
            <div
              className="smenu__scrim"
              aria-hidden="true"
              onClick={() => setOpen(false)}
            />
            <div
              className="smenu__panel"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
            >
              <div className="wrap">
                <div className="smenu__top">
                  <span className="smenu__mark">
                    Arcaven Solutions<span>.</span>
                  </span>
                  <button
                    ref={closeRef}
                    type="button"
                    className="smenu__close"
                    onClick={() => setOpen(false)}
                  >
                    <span className="sr-only">Close menu</span>
                    <svg
                      viewBox="0 0 16 16"
                      width="18"
                      height="18"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        d="M3.5 3.5l9 9M12.5 3.5l-9 9"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>

                <nav className="smenu__cols" aria-label="Site">
                  {COLUMNS.map((c) => (
                    <div key={c.title}>
                      <p className="smenu__h">
                        <span>{c.title}</span>
                      </p>
                      <ul>
                        {c.items.map((i) => (
                          <li key={i.label}>
                            <a
                              className="smenu__link"
                              href={i.href}
                              onClick={(e) => go(e, i.href)}
                            >
                              <span>{i.label}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </nav>

                <div className="smenu__foot">
                  <p>
                    US, UK, Canada, Australia,
                    <br />
                    New Zealand and Ireland
                  </p>
                  <p>Replies within 2 business hours</p>
                </div>
              </div>
            </div>
          </div>,
          host,
        )}
    </>
  );
}
