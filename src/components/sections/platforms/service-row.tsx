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
      animate={visible || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={visible && !reduced
        ? { duration: 0.65, delay: Math.min(index, 4) * 0.06, ease: [0.16, 1, 0.3, 1] }
        : { duration: 0 }}
      className="border-t border-line-dark focus-within:opacity-100! focus-within:transform-none! motion-reduce:opacity-100! motion-reduce:transform-none!"
    >
      {children}
    </motion.li>
  );
}
