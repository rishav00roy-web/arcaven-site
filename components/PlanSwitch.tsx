"use client";

import { useRef, useState } from "react";
import { PLANS } from "@/lib/site";

/* People, AI agents or both: a three-way switch that replays one customer
   conversation the way each plan would handle it. */
export default function PlanSwitch() {
  const [active, setActive] = useState("hybrid");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const plan = PLANS.find((p) => p.id === active) ?? PLANS[2];

  function onKey(e: React.KeyboardEvent, i: number) {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + PLANS.length) % PLANS.length;
    setActive(PLANS[next].id);
    tabs.current[next]?.focus();
  }

  return (
    <div className="plans">
      <div className="plans__tabs" role="tablist" aria-label="Choose a plan">
        {PLANS.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${p.id}`}
            aria-selected={active === p.id}
            aria-controls="plan-panel"
            tabIndex={active === p.id ? 0 : -1}
            onClick={() => setActive(p.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="plans__panel" id="plan-panel" role="tabpanel" aria-labelledby={`tab-${plan.id}`}>
        <div className="plans__copy">
          <p className="plans__line">{plan.line}</p>
          <p className="plans__for">{plan.bestFor}</p>
          <a className="button button--light" href="#contact">
            Try {plan.id === "hybrid" ? "both" : plan.name.toLowerCase()} free
          </a>
        </div>
        <ol className="chat" key={plan.id} aria-label={`How ${plan.name} handles a message`}>
          {plan.flow.map((m, i) => (
            <li key={i} data-who={m.who} style={{ animationDelay: `${i * 0.45}s` }}>
              <span>{m.who}</span>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
