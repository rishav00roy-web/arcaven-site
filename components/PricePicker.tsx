"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { PRICING, type PlanKey } from "@/lib/site";

/* Pick a plan, drag to your monthly ticket volume, watch the price roll.
   The pattern of the uselayouts "paywall" block (segmented control, detent
   slider, counting price), rebuilt in this site's own tokens, with keyboard
   support on the slider. Prices are placeholders until the team sets them. */

const SNAPPY = { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.6 };
const DRAG = { type: "spring" as const, stiffness: 900, damping: 60, mass: 0.5 };

export default function PricePicker() {
  const [plan, setPlan] = useState<PlanKey>("both");
  const [step, setStep] = useState(2);
  const reduce = useReducedMotion() ?? false;

  const current = PRICING.plans.find((p) => p.key === plan)!;
  const price = current.prices[step];

  return (
    <div className="pricer">
      <p className="pricer__title">
        Pick your plan.
        <br />
        See your price.
      </p>

      <Segmented plan={plan} onChange={setPlan} reduce={reduce} />

      <div className="pricer__price" aria-live="polite" aria-atomic="true">
        <span className="sr-only">
          {current.label}, about {PRICING.volumes[step]} tickets a month: ${price.toLocaleString("en-US")} a month
        </span>
        <Price value={price} plan={plan} reduce={reduce} />
        <span className="pricer__per" aria-hidden="true">
          /month
        </span>
      </div>

      <PlanLine text={current.line} reduce={reduce} />

      <Detent step={step} onChange={setStep} reduce={reduce} />

      <div className="pricer__caption">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={step}
            initial={reduce ? false : { opacity: 0, filter: "blur(4px)", y: 4 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)", y: -4 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
          >
            {PRICING.captions[step]}
          </motion.p>
        </AnimatePresence>
      </div>

      <motion.a
        href="#contact"
        className="pricer__cta"
        whileTap={reduce ? undefined : { scale: 0.96 }}
        transition={SNAPPY}
      >
        Get my exact quote
      </motion.a>
      <p className="pricer__note">
        {PRICING.note.split(/(\S+-\S+)/).map((part, i) =>
          i % 2 ? (
            <span className="nowrap" key={i}>
              {part}
            </span>
          ) : (
            part
          ),
        )}
      </p>
    </div>
  );
}

function Segmented({ plan, onChange, reduce }: { plan: PlanKey; onChange: (p: PlanKey) => void; reduce: boolean }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const keys = PRICING.plans.map((p) => p.key);

  function onKey(e: React.KeyboardEvent, i: number) {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + keys.length) % keys.length;
    onChange(keys[next]);
    refs.current[next]?.focus();
  }

  return (
    <div className="pricer__seg" role="radiogroup" aria-label="Plan">
      {PRICING.plans.map((p, i) => {
        const on = plan === p.key;
        return (
          <button
            key={p.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(p.key)}
            onKeyDown={(e) => onKey(e, i)}
            data-on={on}
          >
            {on && (
              <motion.span
                layoutId="pricer-pill"
                className="pricer__pill"
                transition={reduce ? { duration: 0 } : SNAPPY}
              />
            )}
            <span className="pricer__seg-label">{p.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* The price counts from the old figure to the new one with GSAP: a short
   ease-out count when the slider moves, a slower glide when the plan changes. */
function Price({ value, plan, reduce }: { value: number; plan: PlanKey; reduce: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef({ v: value });
  const lastPlan = useRef(plan);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const write = () => (el.textContent = Math.round(shown.current.v).toLocaleString("en-US"));
    const planChanged = lastPlan.current !== plan;
    lastPlan.current = plan;
    if (reduce) {
      shown.current.v = value;
      write();
      return;
    }
    const tween = gsap.to(shown.current, {
      v: value,
      duration: planChanged ? 0.9 : 0.52,
      ease: planChanged ? "power2.inOut" : "expo.out",
      onUpdate: write,
    });
    return () => {
      tween.kill();
    };
  }, [value, plan, reduce]);

  return (
    <span className="pricer__digits" aria-hidden="true">
      <span className="pricer__currency">$</span>
      <span ref={ref} className="pricer__count">
        {value.toLocaleString("en-US")}
      </span>
    </span>
  );
}

/* The plan's one-liner eases across when the plan changes. */
function PlanLine({ text, reduce }: { text: string; reduce: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduce || !ref.current) return;
    const tween = gsap.fromTo(ref.current, { opacity: 0, y: "0.5rem" }, { opacity: 1, y: 0, duration: 0.52, ease: "power3.out" });
    return () => {
      tween.kill();
    };
  }, [text, reduce]);
  return (
    <p className="pricer__plan-line" ref={ref}>
      {text}
    </p>
  );
}

function Detent({ step, onChange, reduce }: { step: number; onChange: (s: number) => void; reduce: boolean }) {
  const count = PRICING.volumes.length;
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [finger, setFinger] = useState(0);
  const [width, setWidth] = useState(0);

  const H = 56;
  const TRACK = 30;
  const THUMB = 46;
  const DOT = 10;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const inset = TRACK / 2;
  const usable = Math.max(width - TRACK, 1);
  const resting = step / (count - 1);
  const raw = dragging ? finger : resting;
  const band = (o: number) => 0.06 * (1 - 1 / (8 * o + 1));
  const p = raw < 0 ? -band(-raw) : raw > 1 ? 1 + band(raw - 1) : raw;
  const center = inset + usable * p;

  function fromPointer(x: number) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const v = (x - r.left - inset) / usable;
    setFinger(v);
    const nearest = Math.round(Math.min(Math.max(v, 0), 1) * (count - 1));
    if (nearest !== step) onChange(nearest);
  }

  function onKey(e: React.KeyboardEvent) {
    const map: Record<string, number> = {
      ArrowRight: step + 1,
      ArrowUp: step + 1,
      ArrowLeft: step - 1,
      ArrowDown: step - 1,
      Home: 0,
      End: count - 1,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    onChange(Math.min(Math.max(map[e.key], 0), count - 1));
  }

  const spring = reduce ? { duration: 0 } : dragging ? DRAG : SNAPPY;

  return (
    <div className="pricer__slider">
      <div
        ref={ref}
        className="pricer__track"
        role="slider"
        tabIndex={0}
        aria-label="Tickets per month"
        aria-valuemin={0}
        aria-valuemax={count - 1}
        aria-valuenow={step}
        aria-valuetext={`About ${PRICING.volumes[step]} tickets a month`}
        onKeyDown={onKey}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => dragging && fromPointer(e.clientX)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        style={{ height: H }}
      >
        <span className="pricer__rail" style={{ top: (H - TRACK) / 2, height: TRACK }} />
        <motion.span
          className="pricer__fill"
          initial={false}
          animate={{ width: Math.max(TRACK, center + inset) }}
          transition={spring}
          style={{ top: (H - TRACK) / 2, height: TRACK }}
        />
        {PRICING.volumes.map((_, i) => (
          <span
            key={i}
            className="pricer__dot"
            data-on={i <= step}
            style={{ top: (H - DOT) / 2, width: DOT, height: DOT, transform: `translateX(${inset + usable * (i / (count - 1)) - DOT / 2}px)` }}
          />
        ))}
        <motion.span
          className="pricer__thumb"
          initial={false}
          animate={{ x: center - THUMB / 2, scale: dragging && !reduce ? 1.12 : 1 }}
          transition={spring}
          style={{ top: (H - THUMB) / 2, width: THUMB, height: THUMB }}
          data-dragging={dragging}
        >
          <span />
        </motion.span>
      </div>
      <div className="pricer__scale" aria-hidden="true">
        {PRICING.volumes.map((v, i) => (
          <span key={v} data-on={i === step}>
            {v}
          </span>
        ))}
      </div>
      <p className="pricer__scale-label">Tickets per month</p>
    </div>
  );
}
