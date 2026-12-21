"use client";

import Image from "next/image";
import { useAnimationFrame } from "motion/react";
import { useEffect, useRef, type CSSProperties } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import styles from "./review-tunnel.module.css";

type Card = { src: string; width: number; height: number };

const EDGE = 0.9; // t at the screen edge (rad) → edge scale sec²(0.9) ≈ 2.6
const GAP = 0.14; // gap between cards, in centre-card heights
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
      const w = entry.contentRect.width;
      const a = w / 2 / Math.tan(EDGE);
      const h0 = Math.min(112, Math.max(64, w * 0.07));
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
      if (off > EDGE + 0.3) {
        card.toggleAttribute("data-off", true);
        return;
      }
      card.toggleAttribute("data-off", false);
      const sec = 1 / Math.cos(Math.min(off, 1.3));
      card.style.setProperty("--x", `${a * Math.tan(t)}px`);
      card.style.setProperty("--s", `${sec * sec}`);
      card.style.setProperty("--ry", `${-t * 34}deg`);
      card.style.setProperty("--blur", `${Math.max(0, off - 0.55) * 14}px`);
      // Soft fade into the page at the far edges instead of a hard cut.
      const fade = Math.min(1, Math.max(0, (off - 0.72) / 0.4));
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
