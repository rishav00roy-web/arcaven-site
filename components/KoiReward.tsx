"use client";

import { useRef } from "react";
import { KOI_EVENT, type KoiAction, type KoiEventDetail } from "@/components/KoiPond";

/* The footer's clear window onto the site-wide pond: click to stir the water,
   right-click or long-press to feed. With reduced motion the pond holds
   still, so CSS hides the controls and the window is just the wordmark. */
function send(action: KoiAction, x: number, y: number) {
  window.dispatchEvent(new CustomEvent<KoiEventDetail>(KOI_EVENT, { detail: { action, x, y } }));
}

export default function KoiReward({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const held = useRef<{ x: number; y: number; timer: number } | null>(null);

  function somewhere(action: KoiAction) {
    const r = ref.current!.getBoundingClientRect();
    send(action, r.left + r.width * (0.3 + Math.random() * 0.4), r.top + r.height * (0.35 + Math.random() * 0.3));
  }

  function onPointerDown(e: React.PointerEvent) {
    if (e.button !== 0 || (e.target as HTMLElement).closest("button")) return;
    const p = { x: e.clientX, y: e.clientY };
    if (e.pointerType === "mouse") return send("paw", p.x, p.y);
    if (held.current) clearTimeout(held.current.timer);
    held.current = {
      ...p,
      timer: window.setTimeout(() => {
        if (held.current) send("feed", held.current.x, held.current.y);
        held.current = null;
      }, 450),
    };
  }
  function onPointerUp() {
    if (held.current) {
      clearTimeout(held.current.timer);
      send("paw", held.current.x, held.current.y);
    }
    held.current = null;
  }

  return (
    <div
      ref={ref}
      className="reward"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (held.current = null)}
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        e.preventDefault();
        send("feed", e.clientX, e.clientY);
      }}
    >
      {children}
      <div className="reward__controls">
        <p className="reward__hint">
          <span className="reward__mouse">Click the water to stir it. Right-click to feed the koi.</span>
          <span className="reward__touch">Tap the water to stir it. Hold to feed the koi.</span>
        </p>
        <div className="reward__buttons">
          <button type="button" onClick={() => somewhere("paw")}>
            Stir the water
          </button>
          <button type="button" onClick={() => somewhere("feed")}>
            Drop food
          </button>
        </div>
      </div>
    </div>
  );
}
