"use client";

import { useEffect, useRef, useState } from "react";
import { QUALITY_EVENT, isLite } from "@/components/Quality";

/* ASCII Koi (github.com/pursurer/ascii-koi, MIT), recoloured in Arcaven's
   navy and blues, as one faint pond fixed behind the whole site. It fades
   under the hero text, pauses while the tab is hidden, and holds still
   for anyone who prefers reduced motion. The footer's KoiReward stirs and
   feeds it through window events. Text only, no images. */

type Rgb = [number, number, number];
type Rect = { left: number; top: number; right: number; bottom: number; width: number; height: number };
type Pond = {
  size(w: number, h: number): void;
  start(): void;
  stop(): void;
  resume(): void;
  paw(x: number, y: number): void;
  feed(x: number, y: number): void;
};
type KoiLib = {
  createPond(opts: {
    canvas: HTMLCanvasElement;
    lines?: HTMLCanvasElement | null;
    palette: () => Record<string, string | boolean>;
    reduce?: boolean;
    most?: number;
    dim?: () => Rect | null;
    boxes?: () => (Rect & { radius: number })[];
    dpr?: () => number;
    gap?: () => number;
    koi?: (c: { water: Rgb; mixC: (a: Rgb, b: Rgb, k: number) => Rgb }) => Record<string, { red: Rgb; white: Rgb; black: Rgb; fin: Rgb }>;
  }): Pond;
};

declare global {
  interface Window {
    AsciiKoi?: KoiLib;
  }
}

export type KoiAction = "paw" | "feed";
export const KOI_EVENT = "arcaven:koi";
export type KoiEventDetail = { action: KoiAction; x: number; y: number };

function loadKoi(): Promise<KoiLib> {
  if (window.AsciiKoi) return Promise.resolve(window.AsciiKoi);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "/vendor/ascii-koi/pond.js";
    s.async = true;
    s.onload = () => (window.AsciiKoi ? resolve(window.AsciiKoi) : reject(new Error("ASCII Koi did not load")));
    s.onerror = () => reject(new Error("ASCII Koi did not load"));
    document.head.appendChild(s);
  });
}

/* Colours as RGB triples for the pond's canvas; they mirror the tokens in globals.css. */
const NAVY: Rgb = [15, 27, 51];
const BLUE: Rgb = [10, 122, 185];
const SKY: Rgb = [71, 202, 254];
const WHITE: Rgb = [255, 255, 255];

/* The text boxes (glass panels) on screen, in the pond canvas's own coordinates. The canvas is
   stretched a little past the viewport (.pond's inset), so rects are mapped through its box. */
const radii = new WeakMap<Element, number>();
function panelBoxes(canvas: HTMLCanvasElement) {
  const cr = canvas.getBoundingClientRect();
  if (!cr.width || !cr.height) return [];
  const sx = window.innerWidth / cr.width, sy = window.innerHeight / cr.height;
  const out: (Rect & { radius: number })[] = [];
  document.querySelectorAll(".panel").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < cr.top || r.top > cr.bottom || !r.width) return;
    let radius = radii.get(el);
    if (radius === undefined) {
      radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
      radii.set(el, radius);
    }
    const left = (r.left - cr.left) * sx, top = (r.top - cr.top) * sy, width = r.width * sx, height = r.height * sy;
    out.push({ left, top, right: left + width, bottom: top + height, width, height, radius: radius * Math.min(sx, sy) });
  });
  return out;
}

const PALETTE = { water: "#e8f1f8", ink: "#0f1b33", accent: "#0a7ab9", koiLight: "#ffffff", koiDark: "#0f1b33", dark: false };

const koiColours: NonNullable<Parameters<KoiLib["createPond"]>[0]["koi"]> = ({ water, mixC }) => {
  const fin = mixC(water, NAVY, 0.3);
  return {
    course: { red: BLUE, white: WHITE, black: NAVY, fin },
    vermilion: { red: SKY, white: WHITE, black: NAVY, fin },
    gold: { red: [30, 58, 110], white: WHITE, black: NAVY, fin },
    sakura: { red: [120, 170, 214], white: WHITE, black: [40, 52, 80], fin },
  };
};

export default function KoiPond() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const linesRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pond: Pond | null = null;
    let cancelled = false;
    let started = false;

    const fit = () => {
      /* a resize can change a panel's corner radius (phones use a smaller one) */
      document.querySelectorAll(".panel").forEach((el) => radii.delete(el));
      pond?.size(window.innerWidth, window.innerHeight);
    };
    const sync = () => {
      if (!pond) return;
      if (document.hidden) pond.stop();
      else if (!started) {
        pond.start();
        started = true;
      } else pond.resume();
    };
    const onKoi = (e: Event) => {
      const { action, x, y } = (e as CustomEvent<KoiEventDetail>).detail;
      if (action === "paw") pond?.paw(x, y);
      else pond?.feed(x, y);
    };

    loadKoi()
      .then((lib) => {
        if (cancelled) return;
        pond = lib.createPond({
          canvas,
          /* the koi's black outlines, on their own layer at full strength */
          lines: linesRef.current,
          reduce,
          most: 9,
          /* Sharp enough at 2x; lite quality draws at 1x and about 30 fps. */
          dpr: () => (isLite() ? 1 : Math.min(2, window.devicePixelRatio || 1)),
          gap: () => (isLite() ? 32 : 12),
          palette: () => PALETTE,
          koi: koiColours,
          /* The canvas fills the viewport, so viewport coordinates are canvas coordinates. */
          boxes: () => panelBoxes(canvas),
          dim: () => document.querySelector(".hero__text")?.getBoundingClientRect() ?? null,
        });
        fit();
        sync();
        setReady(true);
      })
      .catch(() => {
        /* The pond is decoration; the page works without it. */
      });

    window.addEventListener("resize", fit);
    window.addEventListener(QUALITY_EVENT, fit);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener(KOI_EVENT, onKoi);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", fit);
      window.removeEventListener(QUALITY_EVENT, fit);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener(KOI_EVENT, onKoi);
      pond?.stop();
    };
  }, []);

  return (
    <>
      <div className="pond" data-ready={ready} aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
      <div className="pond pond--lines" data-ready={ready} aria-hidden="true">
        <canvas ref={linesRef} />
      </div>
    </>
  );
}
