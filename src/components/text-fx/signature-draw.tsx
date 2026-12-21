"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export function SignatureDraw({ className, play }: { className?: string; play?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.4 });
  const reduced = usePrefersReducedMotion();
  const draw = reduced || (play ?? visible);

  return (
    <svg ref={ref} aria-hidden="true" viewBox="0 0 240 40" className={className} fill="none">
      <motion.path
        d="M4 27 C44 13 130 4 153 10 C170 15 64 29 78 33 C91 37 173 13 236 17"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: draw ? 1 : 0, opacity: draw ? 1 : 0 }}
        transition={{ duration: draw && !reduced ? 1.2 : 0, ease: [0.16, 1, 0.3, 1], opacity: { duration: 0 } }}
      />
    </svg>
  );
}
