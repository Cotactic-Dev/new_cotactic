"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type LineProps = {
  line: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
};

function FillLine({ line, index, count, progress }: LineProps) {
  const fill = useTransform(progress, [index / count, (index + 1) / count], [0, 1]);
  const reduced = usePrefersReducedMotion();
  return (
    <span className="relative block w-fit whitespace-nowrap">
      <span className="[-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor]">
        {line}
      </span>
      <motion.span
        aria-hidden
        className="absolute inset-0 lg:motion-safe:[clip-path:inset(-0.2em_calc(100%_-_var(--p)*100%)_-0.2em_0)]"
        style={{ "--p": reduced ? 1 : fill } as MotionStyle}
      >
        {line}
      </motion.span>
    </span>
  );
}

export function OutlineFill({ lines, className }: { lines: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });

  return (
    <p ref={ref} className={cn("font-display", className)}>
      {lines.map((line, index) => (
        <FillLine key={index} line={line} index={index} count={lines.length} progress={scrollYProgress} />
      ))}
    </p>
  );
}
