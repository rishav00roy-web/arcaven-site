"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_HREF, PLANS } from "@/lib/site";
import { ChatTime, askChat } from "@/components/ChatTime";

/* People, AI agents or both: a three-way switch over one live chat window.
   Each plan opens with its scripted conversation, then the visitor can type
   and get a real reply (Groq, through /api/chat) in that plan's style. */

type Plan = (typeof PLANS)[number];
type Line = { who: string; text: string; at?: number; mine?: boolean };

const SPEAKER: Record<string, string> = { people: "Arcaven Solutions team", ai: "AI agent", hybrid: "AI agent" };
const PROMPT: Record<string, string> = {
  people: "Can I swap to a medium?",
  ai: "Where's my order?",
  hybrid: "My parcel never arrived",
};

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
          <a className="button" href={CONTACT_HREF}>
            Ask about {plan.id === "hybrid" ? "both" : plan.name.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}
          </a>
          <p className="plans__more">
            <a className="link" href={plan.more.href}>
              {plan.more.label}
            </a>
          </p>
        </div>
        <LiveChat key={plan.id} plan={plan} />
      </div>
    </div>
  );
}

function LiveChat({ plan }: { plan: Plan }) {
  /* The scripted opening is stamped a minute apart, ending when the tab opened. */
  const [opened] = useState(() => Date.now());
  const script: Line[] = plan.flow.map((m, i) => ({ ...m, at: opened - (plan.flow.length - 1 - i) * 60_000 }));
  const [live, setLive] = useState<Line[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLOListElement>(null);
  const lines = [...script, ...live];

  useEffect(() => {
    const log = logRef.current;
    if (log && live.length) log.scrollTop = log.scrollHeight;
  }, [live, busy]);

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    const text = draft.trim();
    if (!text || busy) return;
    const mine: Line = { who: "You", text, at: Date.now(), mine: true };
    const next = [...live, mine];
    setLive(next);
    setDraft("");
    setBusy(true);
    /* Only the visitor's own turns and the live replies go to the server. */
    const history = next.map((l) => ({ role: l.mine ? ("user" as const) : ("assistant" as const), content: l.text }));
    const { reply, team } = await askChat(history, plan.id);
    setLive((l) => [...l, { who: SPEAKER[plan.id], text: reply, at: Date.now() }]);
    if (team) {
      await new Promise((r) => setTimeout(r, 900));
      setLive((l) => [...l, { who: "Arcaven Solutions team", text: team, at: Date.now() }]);
    }
    setBusy(false);
  }

  return (
    <div className="demo">
      <header className="demo__head">
        <p className="demo__title">Your support inbox</p>
        <p className="demo__plan">{plan.name} plan</p>
      </header>

      <ol className="chat" ref={logRef} aria-label={`How ${plan.name} handles a message`} aria-live="polite" data-lenis-prevent data-clarity-mask="true">
        {lines.map((m, i) =>
          m.who === "Your brand" ? (
            <li key={i} className="chat__aside" style={{ animationDelay: `${i * 0.45}s` }}>
              {m.text}
            </li>
          ) : (
            <li
              key={i}
              data-who={m.mine ? "Customer" : m.who}
              data-mine={m.mine || undefined}
              style={i < script.length ? { animationDelay: `${i * 0.45}s` } : undefined}
            >
              <span>{m.who}</span>
              <p>{m.text}</p>
              <ChatTime at={m.at} />
            </li>
          ),
        )}
        {busy && (
          <li data-who={SPEAKER[plan.id]} className="chat__typing">
            <span>{SPEAKER[plan.id]}</span>
            <p>
              <span className="sr-only">Typing</span>
              <span className="dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </p>
          </li>
        )}
      </ol>

      <form className="demo__form" onSubmit={send}>
        <label className="sr-only" htmlFor={`demo-input-${plan.id}`}>
          Write in as a customer
        </label>
        <input
          id={`demo-input-${plan.id}`}
          type="text"
          maxLength={600}
          autoComplete="off"
          placeholder={PROMPT[plan.id]}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button type="submit" className="chatbox__send" disabled={busy || !draft.trim()}>
          Send
        </button>
      </form>
      <p className="demo__note">Live demo. Replies are written by AI to show each plan&rsquo;s style.</p>
    </div>
  );
}
