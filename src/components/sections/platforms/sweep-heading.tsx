"use client";

import { motion, type MotionStyle, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import styles from "./services.module.css";

/** Two-line heading whose gold→white gradient sweeps in left to right as it scrolls into view. */
export function SweepHeading({ lead, rest }: { lead: string; rest: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.4"] });
  const leadP = useTransform(scrollYProgress, [0, 0.65], [-10, 115]);
  const restP = useTransform(scrollYProgress, [0.3, 1], [-10, 115]);
  const leadVar = useMotionTemplate`${leadP}%`;
  const restVar = useMotionTemplate`${restP}%`;

  return (
    <h3 ref={ref} className="font-display text-[clamp(2rem,3.6vw,3.25rem)] text-balance text-white">
      <motion.span className={styles.sweep} style={reduced ? undefined : ({ "--p": leadVar } as MotionStyle)}>
        {lead}
      </motion.span>{" "}
      <motion.span className={`${styles.sweep} ${styles.sweepRest}`} style={reduced ? undefined : ({ "--p": restVar } as MotionStyle)}>
        {rest}
      </motion.span>
    </h3>
  );
}
