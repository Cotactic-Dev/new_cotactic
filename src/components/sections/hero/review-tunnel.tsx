"use client";

import Image from "next/image";
import { useAnimationFrame } from "motion/react";
import { useEffect, useRef, type CSSProperties } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import styles from "./review-tunnel.module.css";

type Card = { src: string; width: number; height: number };

const EDGE = 1.08; // t at the screen edge (rad) → edge scale sec²(1.08) ≈ 4.4
const GAP = 0.06; // gap between cards, in centre-card heights
const SPEED = 0.05; // t units per second

/** Cotactic creatives on a curved, slowly drifting strip (decorative, aria-hidden). */
export function ReviewTunnel({ images }: { images: Card[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const geometry = useRef({ a: 571, h0: 130 });
  const offset = useRef(0);
  const paused = useRef(false);
  const reduced = usePrefersReducedMotion();

  const widths = images.map((img) => img.width / img.height);

  useEffect(() => {
    const node = stage.current!;
    const observer = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      const a = w / 2 / Math.tan(EDGE);
      // Reference (horizonx tunnel-fold-slider): small centre cards, edge cards ≈4× and as tall as the stage.
      const h0 = Math.max(48, Math.min(w * 0.065, h / 4));
      geometry.current = { a, h0 };
      node.style.setProperty("--h0", `${h0}px`);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    const { a, h0 } = geometry.current;
    // Strip layout in t-space: a card of aspect k spans k·h0/a radians.
    const spans = widths.map((k) => (k * h0) / a);
    const gap = (GAP * h0) / a;
    const total = spans.reduce((sum, s) => sum + s + gap, 0);
    if (!reduced && !paused.current) offset.current = (offset.current - (SPEED * delta) / 1000) % total;
    let run = 0;
    cards.current.forEach((card, i) => {
      const centre = run + spans[i] / 2;
      run += spans[i] + gap;
      if (!card) return;
      let t = (centre + offset.current) % total;
      if (t > total / 2) t -= total;
      if (t < -total / 2) t += total;
      const off = Math.abs(t);
      if (off > EDGE * 1.25) {
        card.toggleAttribute("data-off", true);
        return;
      }
      card.toggleAttribute("data-off", false);
      const sec = 1 / Math.cos(Math.min(off, 1.25));
      card.style.setProperty("--x", `${a * Math.tan(t)}px`);
      card.style.setProperty("--s", `${sec * sec}`);
      const u = Math.min(1.3, off / EDGE); // 0 centre → 1 screen edge
      // Door fold: cards turn toward the lens, gently at first, hard near the edge.
      card.style.setProperty("--ry", `${-Math.sign(t) * Math.min(72, 70 * u ** 1.6)}deg`);
      // Exit stretch + spectral fringe once a card is on its way out.
      const exit = Math.max(0, (u - 0.7) / 0.5);
      card.style.setProperty("--sx", `${1 + exit * exit * 1.6}`);
      card.style.setProperty("--fr", `${exit * 10}px`);
      card.style.setProperty("--fa", `${Math.min(0.75, exit * 1.2)}`);
      card.style.setProperty("--blur", `${exit * 6}px`);
      // Soft fade into the page at the far edges instead of a hard cut.
      const fade = Math.min(1, Math.max(0, (u - 0.95) / 0.25));
      card.style.setProperty("--o", `${1 - fade * fade * (3 - 2 * fade)}`);
    });
  });

  return (
    <div
      ref={stage}
      aria-hidden
      className={styles.stage}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      {images.map((image, i) => (
        <div
          key={image.src}
          ref={(node) => { cards.current[i] = node; }}
          data-off=""
          style={{ "--k": widths[i] } as CSSProperties}
          className={cn(styles.card, "overflow-hidden rounded-[3px] bg-navy-2 shadow-[0_16px_40px_rgb(0_0_0/.45)]")}
        >
          <Image {...image} alt="" sizes="(min-width: 64rem) 640px, 300px" className="size-full object-cover" />
        </div>
      ))}
    </div>
  );
}
