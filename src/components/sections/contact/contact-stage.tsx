"use client";

import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const desktop = "(min-width: 64rem)";

function subscribe(update: () => void) {
  const media = window.matchMedia(desktop);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

/**
 * Clip-path "pill → full bleed" reveal (reference: portfolio contact block). As the section scrolls in, the gold
 * panel grows from a rounded pill (`inset(40% 30% round 999px)`, mobile `inset(18% 8% …)`) to the full viewport,
 * while the content inside goes from blurred/faded to sharp. Reduced motion or keyboard focus inside = no clip.
 */
export function ContactStage({ marquee, children }: { marquee: ReactNode; children: ReactNode }) {
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(desktop).matches, () => true);
  const reduced = usePrefersReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: panel, offset: ["start end", "start 0.1"] });

  const startY = wide ? 40 : 18;
  const startX = wide ? 30 : 8;
  const insetY = useTransform(scrollYProgress, [0, 1], [startY, 0]);
  const insetX = useTransform(scrollYProgress, [0, 1], [startX, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.85, 1], [999, 64, 0]);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% round ${radius}px)`;
  const opacity = useTransform(scrollYProgress, [0.45, 0.95], [0, 1]);
  const blur = useTransform(scrollYProgress, [0.45, 0.95], [10, 0]);
  const filter = useMotionTemplate`blur(${blur}px)`;
  const y = useTransform(scrollYProgress, [0.45, 1], [60, 0]);

  return (
    <motion.div
      ref={panel}
      className="group/contact relative flex flex-col overflow-x-clip bg-gold text-navy focus-within:[clip-path:none]! has-[[data-lead-focus=true]]:min-h-svh lg:min-h-svh"
      style={reduced ? undefined : { clipPath }}
    >
      {marquee}
      <motion.div
        className="flex flex-1 items-center group-focus-within/contact:opacity-100! group-focus-within/contact:filter-none!"
        style={reduced ? undefined : { opacity, filter, y }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
