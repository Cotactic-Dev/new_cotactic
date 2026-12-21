"use client";

import Image from "next/image";
import { useAnimationFrame } from "motion/react";
import { useRef } from "react";
import type { Home } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import styles from "./review-tunnel.module.css";

type Review = Home["testimonials"]["items"][number];

const COUNT = 28;
const STEP = 360 / COUNT;
const SPEED = 4; // degrees per second

/** Client reviews on a slowly turning concave cylinder. Decorative copy of the testimonials (aria-hidden). */
export function ReviewTunnel({ reviews }: { reviews: Review[] }) {
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const angle = useRef(0);
  const paused = useRef(false);
  const reduced = usePrefersReducedMotion();

  useAnimationFrame((_, delta) => {
    if (!reduced && !paused.current) angle.current = (angle.current - (SPEED * delta) / 1000) % 360;
    cards.current.forEach((card, i) => {
      if (!card) return;
      let a = (i * STEP + angle.current) % 360;
      if (a > 180) a -= 360;
      if (a < -180) a += 360;
      card.style.setProperty("--a", `${a}deg`);
      card.toggleAttribute("data-off", Math.abs(a) > 62);
    });
  });

  const slots = Array.from({ length: COUNT }, (_, i) => reviews[i % reviews.length]);

  return (
    <div
      aria-hidden
      className={styles.stage}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <div className={styles.ring}>
        {slots.map((review, i) => {
          const gold = i % 4 === 1;
          return (
            <div
              key={i}
              ref={(node) => { cards.current[i] = node; }}
              data-off=""
              className={cn(
                styles.card,
                "flex flex-col rounded-2xl p-4 shadow-[0_18px_50px_rgb(0_0_0/.35)] ring-1 lg:p-5",
                gold ? "bg-gold text-navy ring-navy/10" : "bg-paper text-ink ring-white/40",
              )}
            >
              <p className={cn("text-xs tracking-[0.2em]", gold ? "text-navy" : "text-gold")}>★★★★★</p>
              <p className="mt-2 line-clamp-3 text-[0.8rem] leading-relaxed lg:text-sm">“{review.quote}”</p>
              <div className="mt-auto flex items-center gap-2.5 border-t border-current/10 pt-3">
                <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-white ring-1 ring-black/5">
                  <Image src={review.logo.src} width={review.logo.width} height={review.logo.height} alt="" sizes="32px" className="size-6 object-contain" />
                </span>
                <span className="truncate text-xs font-semibold uppercase">{review.name}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
