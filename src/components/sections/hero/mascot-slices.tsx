"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** Where the artwork sits: its height as a fraction of the box, which image x (0–1) lands on which box x,
 *  and either bottom-aligned or with its top at a fraction of the box height. */
export type SliceFit = { height: number; focusX: number; targetX: number; top?: number };

type Props = {
  src: string;
  width: number;
  height: number;
  desktop: SliceFit;
  mobile: SliceFit;
  className?: string;
};

const STRIP = 5; // css px per horizontal slice
const AMP = 22; // max sideways shift (css px)

/**
 * Slit-scan hero artwork: the picture is redrawn as thin horizontal strips, each nudged sideways by a slow
 * travelling wave. The wave is strongest in a band that follows the pointer (or drifts by itself on touch),
 * and every few seconds a short glitch band jumps. Canvas 2D only; pauses off-screen.
 * Reduced motion: the same placement, drawn once and still. Decorative (aria-hidden).
 * The source is loaded directly (not through next/image) so canvas coordinates match the real pixels.
 */
export function MascotSlices({ src, width, height, desktop, mobile, className }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const im = new window.Image();
    im.decoding = "async";
    im.src = src;

    let w = 0, h = 0, dpr = 1;
    let rect = { x: 0, y: 0, s: 1 };
    let frame = 0, start = 0, visible = true, ready = false;
    let pointerY = -1, bandY = 0.45, lastMove = 0;
    let glitchAt = 2.5, glitchY = 0, glitchUntil = 0, glitchDir = 1;

    const draw = (time: number) => {
      if (!start) start = time;
      const tt = (time - start) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (reduced) {
        ctx.drawImage(im, rect.x, rect.y, width * rect.s, height * rect.s);
        return;
      }
      const idle = time - lastMove > 2500 || pointerY < 0;
      const goal = idle ? 0.45 + Math.sin(tt * 0.35) * 0.3 : pointerY;
      bandY += (goal - bandY) * 0.06;
      if (tt > glitchAt) {
        glitchY = 0.15 + Math.random() * 0.7;
        glitchUntil = tt + 0.14;
        glitchDir = Math.random() < 0.5 ? -1 : 1;
        glitchAt = tt + 2.2 + Math.random() * 2.5;
      }
      const by = bandY * h, gy = glitchY * h;
      const glitching = tt < glitchUntil;
      const k = im.naturalWidth / width;
      const top = Math.max(0, Math.floor(rect.y / STRIP) * STRIP);
      const bottom = Math.min(h, rect.y + height * rect.s);
      for (let y = top; y < bottom; y += STRIP) {
        const d = (y - by) / (h * 0.16);
        const env = 0.12 + 0.88 * Math.exp(-d * d);
        let dx = AMP * env * (Math.sin(y * 0.05 + tt * 1.7) * 0.6 + Math.sin(y * 0.013 - tt * 0.8) * 0.4);
        if (glitching && Math.abs(y - gy) < h * 0.035) dx += glitchDir * AMP * 2.2;
        const sy = Math.max(0, ((y - rect.y) / rect.s) * k);
        const sh = (STRIP / rect.s) * k + 0.5; // slight overlap: no hairline gaps between strips
        ctx.drawImage(im, 0, sy, im.naturalWidth, sh, rect.x + dx, y, width * rect.s, STRIP + 0.5);
      }
    };

    const layout = () => {
      const r = el.getBoundingClientRect();
      w = r.width; h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      const fit = window.innerWidth < 1024 ? mobile : desktop;
      const s = (h * fit.height) / height;
      const dw = width * s, dh = height * s;
      rect = { x: fit.targetX * w - fit.focusX * dw, y: fit.top === undefined ? h - dh : fit.top * h, s };
      if (ready && reduced) draw(0);
    };

    const tick = (time: number) => {
      if (visible && ready) draw(time);
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      pointerY = (e.clientY - r.top) / r.height;
      lastMove = performance.now();
    };

    const ro = new ResizeObserver(layout);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    let alive = true;
    im.decode().then(() => {
      if (!alive) return;
      ready = true;
      layout();
      cv.style.opacity = "1";
      if (reduced) draw(0);
      else frame = requestAnimationFrame(tick);
    }).catch(() => {});
    ro.observe(el);
    io.observe(el);
    if (!reduced) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced, src, width, height, desktop, mobile]);

  return (
    <div ref={box} aria-hidden className={className}>
      <canvas ref={canvas} className="absolute inset-0 size-full opacity-0 transition-opacity duration-700" />
    </div>
  );
}
