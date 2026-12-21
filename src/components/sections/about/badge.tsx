"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useId, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export function AboutBadge({ text }: { text: string }) {
  const path = useId();
  const target = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-45, 135]);

  return (
    <div ref={target} className="size-24 shrink-0 lg:size-40">
      <motion.svg
        role="img"
        aria-label={text}
        viewBox="0 0 160 160"
        className="size-full max-lg:transform-none! motion-reduce:transform-none!"
        style={{ rotate: reduced ? 0 : rotate }}
      >
        <defs>
          <path id={path} d="M80 18a62 62 0 1 1 0 124a62 62 0 1 1 0 -124" />
        </defs>
        <circle cx="80" cy="80" r="24" className="fill-gold" />
        <text className="fill-ink text-[13px] font-medium">
          <textPath href={`#${path}`} textLength="384">{text}</textPath>
        </text>
      </motion.svg>
    </div>
  );
}
