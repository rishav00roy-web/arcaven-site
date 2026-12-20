"use client";

import { useRef, useState } from "react";
import { scrollToElement } from "@/components/Motion";
import { serviceHrefById } from "@/lib/services";
import { CONTACT_HREF, PROBLEMS, SERVICES } from "@/lib/site";

/* "Pick your problem" prompts, then the seven services as rows that open.
   A prompt opens the service that fixes it and scrolls it into view. */
export default function Explore() {
  const [open, setOpen] = useState<string | null>(SERVICES[0].id);
  const listRef = useRef<HTMLOListElement>(null);

  function pick(id: string) {
    setOpen(id);
    requestAnimationFrame(() => {
      const el = listRef.current?.querySelector<HTMLElement>(`[data-service="${id}"]`);
      if (!el) return;
      scrollToElement(el);
      el.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
    });
  }

  return (
    <>
      <div className="picker reveal">
        <p className="label">Start with what&apos;s bugging you</p>
        <ul>
          {PROBLEMS.map((p) => (
            <li key={p.label}>
              <button type="button" onClick={() => pick(p.service)}>
                {p.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ol className="menu" ref={listRef}>
        {SERVICES.map((s, i) => {
          const isOpen = open === s.id;
          return (
            <li key={s.id} data-service={s.id} data-open={isOpen} className="reveal">
              {/* The heading wraps the button (the usual accordion pattern), so
                  each service has a real heading without changing the look. */}
              <h3 className="menu__h">
              <button
                type="button"
                className="menu__head"
                aria-expanded={isOpen}
                aria-controls={`panel-${s.id}`}
                onClick={() => setOpen(isOpen ? null : s.id)}
              >
                <span className="menu__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="menu__name">
                  {s.name}
                </span>
                <span className="menu__pitch">{s.pitch}</span>
                <span className="menu__toggle" aria-hidden="true" />
              </button>
              </h3>
              <div className="menu__panel" id={`panel-${s.id}`} role="region" aria-label={s.name} hidden={!isOpen}>
                <p>{s.detail}</p>
                <ul>
                  {s.includes.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <div className="menu__links">
                  {serviceHrefById(s.id) && (
                    <a className="link" href={serviceHrefById(s.id)}>
                      More about {s.name.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}
                    </a>
                  )}
                  <a className="link" href={CONTACT_HREF}>
                    Talk to us about {s.name.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
