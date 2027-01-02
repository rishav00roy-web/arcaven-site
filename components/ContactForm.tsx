"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import CopyEmail from "@/components/CopyEmail";
import { COMPANY, CONTACT } from "@/lib/site";

const STEPS = CONTACT.steps;
const TOTAL = STEPS.length + 1; // the questions, then the email screen

/* One question at a time. No backend: the last step opens the visitor's
   email app with every answer filled into a message to the team. */
export default function ContactForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "opening" | "sent">("idle");
  const body = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const dir = useRef(1);
  const advance = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (state !== "opening") return;
    const t = setTimeout(() => setState("sent"), 1200);
    return () => clearTimeout(t);
  }, [state]);

  useEffect(() => () => {
    if (advance.current) clearTimeout(advance.current);
  }, []);

  /* Each new screen slides in from the side it was reached from. */
  useLayoutEffect(() => {
    if (!moved.current) return;
    title.current?.focus({ preventScroll: true });
    const el = body.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.children,
        { opacity: 0, x: 28 * dir.current },
        { opacity: 1, x: 0, duration: 0.5, ease: "expo.out", stagger: 0.05, clearProps: "transform,opacity" },
      );
    });
    return () => ctx.revert();
  }, [step]);

  function go(next: number) {
    if (advance.current) clearTimeout(advance.current);
    dir.current = next > step ? 1 : -1;
    moved.current = true;
    setStep(next);
  }

  function pick(key: string, option: string, multi?: boolean) {
    const current = answers[key] ?? [];
    if (multi) {
      const next = current.includes(option) ? current.filter((o) => o !== option) : [...current, option];
      setAnswers({ ...answers, [key]: next });
      return;
    }
    setAnswers({ ...answers, [key]: [option] });
    if (advance.current) clearTimeout(advance.current);
    advance.current = setTimeout(() => go(step + 1), 260);
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < STEPS.length) return;
    const a = (k: string) => (answers[k] ?? []).join(", ") || "Not answered";
    const lines = [
      `Email: ${email.trim()}`,
      "",
      ...STEPS.map((s) => `${s.title}\n${a(s.key)}`),
    ];
    const subject = `New message: ${a("need")}, ${a("volume")} a week`;
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n\n"))}`;
    setState("opening");
  }

  const q = STEPS[step];
  const chosen = q ? answers[q.key] ?? [] : [];

  return (
    <form className="form quiz" onSubmit={onSubmit} data-clarity-mask="true">
      <div className="quiz__top">
        <p className="quiz__step" aria-live="polite">
          Step {step + 1} of {TOTAL}
        </p>
        <div className="quiz__bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${(step + 1) / TOTAL})` }} />
        </div>
      </div>

      <div className="quiz__body" ref={body} key={step}>
        {q ? (
          <fieldset className="quiz__set">
            <legend className="sr-only">{q.title}</legend>
            <h3 className="quiz__q" ref={title} tabIndex={-1}>
              {q.title}
            </h3>
            {q.hint ? <p className="quiz__hint">{q.hint}</p> : null}
            <div className="quiz__options">
              {q.options.map((o) => {
                const on = chosen.includes(o);
                return (
                  <button
                    key={o}
                    type="button"
                    className="quiz__option"
                    aria-pressed={on}
                    onClick={() => pick(q.key, o, q.multi)}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ) : (
          <div className="quiz__set">
            <h3 className="quiz__q" ref={title} tabIndex={-1}>
              <label htmlFor="quiz-email">{CONTACT.emailTitle}</label>
            </h3>
            <p className="quiz__hint">We only reply by email, within 2 business hours.</p>
            <div className="field quiz__email">
              <input
                id="quiz-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@yourbusiness.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
        )}
      </div>

      <div className="quiz__nav">
        {step > 0 ? (
          <button type="button" className="quiz__back link" onClick={() => go(step - 1)}>
            Back
          </button>
        ) : (
          <span />
        )}
        {q && (q.multi || chosen.length) ? (
          <button type="button" className="button" onClick={() => go(step + 1)}>
            {chosen.length ? "Next" : "Skip"}
          </button>
        ) : null}
        {!q ? (
          <button className="button" type="submit" disabled={state === "opening"} aria-busy={state === "opening"}>
            {state === "opening" ? "Opening your email app…" : CONTACT.submit}
          </button>
        ) : null}
      </div>

      {!q ? (
        <p className="form__note" role="status">
          {state === "sent" ? (
            <>
              Your email is ready with your answers filled in. Press send and the team replies within 2 business
              hours. Nothing opened? Write to <CopyEmail />.
            </>
          ) : (
            "Sending opens your email app with your answers ready to go."
          )}
        </p>
      ) : null}
    </form>
  );
}
