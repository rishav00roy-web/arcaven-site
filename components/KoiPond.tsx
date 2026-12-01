"use client";

import { useEffect, useRef, useState } from "react";

/* ASCII Koi (github.com/pursurer/ascii-koi, MIT) recoloured in Arcaven's
   navy and blues. "hero" is a quiet backdrop behind the headline; "footer"
   is the reward at the bottom of the page, where visitors can stir the water
   and feed the koi. Each pond only runs while it is on screen, and holds
   still for anyone who prefers reduced motion. Text only, no images. */

type Rgb = [number, number, number];
type Scheme = { red: Rgb; white: Rgb; black: Rgb; fin: Rgb };
type Pond = {
  size(w: number, h: number): void;
  colors(): void;
  start(): void;
  stop(): void;
  resume(): void;
  paw(x: number, y: number): void;
  feed(x: number, y: number): void;
};
type KoiLib = {
  createPond(opts: {
    canvas: HTMLCanvasElement;
    palette: () => Record<string, string | boolean>;
    reduce?: boolean;
    most?: number;
    dim?: () => { left: number; top: number; right: number; bottom: number; width: number; height: number } | null;
    koi?: (c: { dark: boolean; water: Rgb; mixC: (a: Rgb, b: Rgb, k: number) => Rgb }) => Record<string, Scheme>;
  }): Pond;
};

declare global {
  interface Window {
    AsciiKoi?: KoiLib;
  }
}

let loading: Promise<KoiLib> | null = null;
function loadKoi(): Promise<KoiLib> {
  if (window.AsciiKoi) return Promise.resolve(window.AsciiKoi);
  loading ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "/vendor/ascii-koi/pond.js";
    s.async = true;
    s.onload = () => (window.AsciiKoi ? resolve(window.AsciiKoi) : reject(new Error("ASCII Koi did not load")));
    s.onerror = () => reject(new Error("ASCII Koi did not load"));
    document.head.appendChild(s);
  });
  return loading;
}

const NAVY: Rgb = [15, 27, 51];
const LOGO: Rgb = [10, 122, 185];
const SKY: Rgb = [71, 202, 254];
const PAPER: Rgb = [246, 244, 239];

const THEMES = {
  hero: {
    palette: { water: "#f6f4ef", ink: "#0f1b33", accent: "#0a7ab9", koiLight: "#ffffff", koiDark: "#0f1b33", dark: false },
    koi: ({ water, mixC }: { water: Rgb; mixC: (a: Rgb, b: Rgb, k: number) => Rgb }) => {
      const fin = mixC(water, NAVY, 0.3);
      const white: Rgb = [255, 255, 255];
      return {
        course: { red: LOGO, white, black: NAVY, fin },
        vermilion: { red: SKY, white, black: NAVY, fin },
        gold: { red: [30, 58, 110] as Rgb, white, black: NAVY, fin },
        sakura: { red: [120, 170, 214] as Rgb, white, black: [40, 52, 80] as Rgb, fin },
      };
    },
  },
  footer: {
    palette: { water: "#0a1324", ink: "#f6f4ef", accent: "#47cafe", koiLight: "#f6f4ef", koiDark: "#1c2c4c", dark: true },
    koi: ({ water, mixC }: { water: Rgb; mixC: (a: Rgb, b: Rgb, k: number) => Rgb }) => {
      const fin = mixC(PAPER, water, 0.25);
      return {
        course: { red: SKY, white: PAPER, black: [28, 44, 76] as Rgb, fin },
        vermilion: { red: LOGO, white: PAPER, black: [20, 34, 60] as Rgb, fin },
        gold: { red: [150, 214, 255] as Rgb, white: [228, 236, 244] as Rgb, black: [36, 56, 92] as Rgb, fin },
        sakura: { red: [56, 150, 220] as Rgb, white: PAPER, black: [24, 38, 66] as Rgb, fin },
      };
    },
  },
};

export default function KoiPond({
  variant,
  dimSelector,
  className,
}: {
  variant: "hero" | "footer";
  /* An element the koi should fade under (the hero headline), so text stays legible. */
  dimSelector?: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pondRef = useRef<Pond | null>(null);
  const [ready, setReady] = useState(false);
  const [reduce, setReduce] = useState(false);
  const interactive = variant === "footer";

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduce(prefersReduce);
    let cancelled = false;
    let io: IntersectionObserver | null = null;
    let ro: ResizeObserver | null = null;
    let onVis: (() => void) | null = null;

    loadKoi()
      .then((lib) => {
        if (cancelled) return;
        const theme = THEMES[variant];
        const pond = lib.createPond({
          canvas,
          reduce: prefersReduce,
          most: variant === "hero" ? 8 : 10,
          palette: () => theme.palette,
          koi: theme.koi,
          dim: dimSelector
            ? () => {
                const el = document.querySelector(dimSelector);
                if (!el) return null;
                const a = el.getBoundingClientRect();
                const b = canvas.getBoundingClientRect();
                const left = a.left - b.left, top = a.top - b.top;
                return { left, top, right: left + a.width, bottom: top + a.height, width: a.width, height: a.height, x: left, y: top } as DOMRect;
              }
            : undefined,
        });
        pondRef.current = pond;
        const fit = () => {
          const r = wrap.getBoundingClientRect();
          if (r.width && r.height) pond.size(r.width, r.height);
        };
        fit();
        ro = new ResizeObserver(fit);
        ro.observe(wrap);

        let visible = false;
        let started = false;
        const sync = () => {
          const run = visible && !document.hidden;
          if (run && !started) {
            pond.start();
            started = true;
          } else if (run) pond.resume();
          else pond.stop();
        };
        io = new IntersectionObserver(([e]) => {
          visible = e.isIntersecting;
          sync();
        });
        io.observe(wrap);
        onVis = sync;
        document.addEventListener("visibilitychange", onVis);
        setReady(true);
      })
      .catch(() => {
        /* The pond is decoration; the page works without it. */
      });

    return () => {
      cancelled = true;
      io?.disconnect();
      ro?.disconnect();
      if (onVis) document.removeEventListener("visibilitychange", onVis);
      pondRef.current?.stop();
      pondRef.current = null;
    };
  }, [variant, dimSelector]);

  /* Footer hands: click for the cat paw, right-click or long press for food. */
  const held = useRef<{ x: number; y: number; timer: number } | null>(null);
  const local = (e: { clientX: number; clientY: number }) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  function onPointerDown(e: React.PointerEvent) {
    const pond = pondRef.current;
    if (!pond || e.button !== 0) return;
    const p = local(e);
    if (e.pointerType === "touch" || e.pointerType === "pen") {
      if (held.current) clearTimeout(held.current.timer);
      held.current = {
        ...p,
        timer: window.setTimeout(() => {
          if (held.current) pond.feed(held.current.x, held.current.y);
          held.current = null;
        }, 450),
      };
      return;
    }
    pond.paw(p.x, p.y);
  }
  function onPointerUp() {
    const pond = pondRef.current;
    if (held.current && pond) {
      clearTimeout(held.current.timer);
      pond.paw(held.current.x, held.current.y);
    }
    held.current = null;
  }
  function onContextMenu(e: React.MouseEvent) {
    const pond = pondRef.current;
    if (!pond) return;
    e.preventDefault();
    const p = local(e);
    pond.feed(p.x, p.y);
  }
  function at(fx: number, fy: number) {
    const r = wrapRef.current!.getBoundingClientRect();
    return { x: r.width * fx, y: r.height * fy };
  }

  return (
    <div ref={wrapRef} className={`koi koi--${variant} ${className ?? ""}`} data-ready={ready}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        onPointerDown={interactive ? onPointerDown : undefined}
        onPointerUp={interactive ? onPointerUp : undefined}
        onPointerCancel={interactive ? () => (held.current = null) : undefined}
        onContextMenu={interactive ? onContextMenu : undefined}
      />
      {interactive && ready && !reduce && (
        <div className="koi__controls">
          <p className="koi__hint">
            <span className="koi__mouse">Click to stir the water. Right-click to feed.</span>
            <span className="koi__touch">Tap to stir the water. Hold to feed.</span>
          </p>
          <div className="koi__buttons">
            <button
              type="button"
              onClick={() => {
                const p = at(0.3 + Math.random() * 0.4, 0.4 + Math.random() * 0.3);
                pondRef.current?.paw(p.x, p.y);
              }}
            >
              Stir the water
            </button>
            <button
              type="button"
              onClick={() => {
                const p = at(0.25 + Math.random() * 0.5, 0.35 + Math.random() * 0.35);
                pondRef.current?.feed(p.x, p.y);
              }}
            >
              Drop food
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
