"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { heroLogoGlass } from "@/content/assets";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/**
 * The glass Cotactic mark beside the "why" statement: turns and rises a little as the block scrolls
 * through the viewport (spring-smoothed), over a soft gold glow and a slowly drawn ring. Still with reduced motion.
 */
export function BeliefsMark() {
  const box = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const rotate = useTransform(p, [0, 1], [-28, 22]);
  const y = useTransform(p, [0, 1], ["14%", "-14%"]);
  const scale = useTransform(p, [0, 0.5, 1], [0.86, 1, 0.94]);
  const ring = useTransform(p, [0.1, 0.6], [0, 1]);

  return (
    <div ref={box} aria-hidden className="relative mx-auto aspect-square w-full max-w-[30rem]">
      <div className="absolute inset-[12%] rounded-full bg-gold/30 blur-[70px]" />
      <svg viewBox="0 0 100 100" className="absolute inset-[4%] size-[92%] -rotate-90">
        <circle cx="50" cy="50" r="48" fill="none" stroke="var(--line)" strokeWidth="0.4" />
        <motion.circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="0.6"
          strokeLinecap="round"
          style={reduce ? undefined : { pathLength: ring }}
        />
      </svg>
      <motion.div className="absolute inset-[14%]" style={reduce ? undefined : { rotate, y, scale }}>
        <Image
          src={heroLogoGlass.src}
          width={heroLogoGlass.width}
          height={heroLogoGlass.height}
          alt=""
          sizes="(min-width: 1024px) 26rem, 70vw"
          className="size-full object-contain drop-shadow-[0_30px_40px_rgb(4_25_54/0.25)]"
        />
      </motion.div>
    </div>
  );
}
