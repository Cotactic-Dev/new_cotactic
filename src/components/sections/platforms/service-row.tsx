"use client";

import { motion, useInView } from "motion/react";
import { useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export function ServiceRow({ index, children }: { index: number; children: ReactNode }) {
  const ref = useRef<HTMLLIElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.4 });
  const reduced = usePrefersReducedMotion();

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 1, y: 0 }}
      animate={visible || reduced ? { opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } } : { opacity: 0, y: 24, filter: "blur(12px)" }}
      transition={visible && !reduced
        ? { duration: 0.65, delay: Math.min(index, 4) * 0.06, ease: [0.16, 1, 0.3, 1] }
        : { duration: 0 }}
      className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16 focus-within:opacity-100! focus-within:transform-none! motion-reduce:opacity-100! motion-reduce:transform-none!"
    >
      {children}
    </motion.li>
  );
}

export function HeadingUnderline() {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.4 });
  const reduced = usePrefersReducedMotion();

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 320 18"
      preserveAspectRatio="none"
      className="absolute inset-x-0 top-full h-[0.4em] w-full text-gold"
    >
      <motion.path
        d="M3 13 Q126 -3 315 7 Q220 6 151 15"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: visible || reduced ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.95, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}
