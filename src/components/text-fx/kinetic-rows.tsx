"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";
import { splitWords } from "@/lib/split-text";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Row = { items: ReactNode[]; direction: 1 | -1; outlineIndex?: number };

function Track({ items, direction, outlineIndex, progress }: Row & { progress: MotionValue<number> }) {
  const reduced = usePrefersReducedMotion();
  const x = useTransform(progress, [0, 1], [`${-18 * direction}vw`, `${18 * direction}vw`]);
  const content = items.map((item, index) => (
    <span key={index} className="inline-flex shrink-0 items-center gap-[0.22em] px-[0.11em]">
      <span className={cn(index === outlineIndex && "text-outline [-webkit-text-stroke-color:var(--color-white)]")}>
        {typeof item === "string" ? splitWords(item).map(({ space, text }, i) =>
          space ? text : <span key={i} className="inline-block whitespace-nowrap">{text}</span>
        ) : item}
      </span>
      <span className="size-[0.075em] rounded-full bg-gold" />
    </span>
  ));

  return (
    <motion.div style={{ x: reduced ? 0 : x }}
      className="flex justify-center motion-reduce:transform-none! motion-reduce:flex-wrap">
      {[0, 1, 2].map((copy) => (
        <div key={copy} className={cn("flex min-w-screen shrink-0 items-center justify-around whitespace-nowrap",
          copy === 1 ? "motion-reduce:min-w-0 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3" : "motion-reduce:hidden")}>
          {content}
        </div>
      ))}
    </motion.div>
  );
}

export function KineticRows({ rows, className }: { rows: Row[]; className?: string }) {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  return (
    <div ref={target} aria-hidden className={cn(
      "flex flex-col gap-[0.14em] font-display leading-none uppercase motion-reduce:gap-6 motion-reduce:px-5 motion-reduce:text-[min(7vw,4rem)]!",
      className,
    )}>
      {rows.map((row, i) => <Track key={i} {...row} progress={scrollYProgress} />)}
    </div>
  );
}
