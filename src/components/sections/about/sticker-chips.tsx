"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

/** Per-sticker look: colour, resting tilt and a little overlap with its neighbour. */
const LOOK = [
  { className: "bg-gold text-navy", rotate: -6 },
  { className: "bg-navy text-white sm:-ml-3", rotate: 4 },
  { className: "bg-white text-navy ring-2 ring-navy sm:-ml-3", rotate: -3 },
];

/**
 * The about highlights as slapped-on stickers: they pop in one after another with a spring when the row
 * scrolls into view, and straighten and lift on hover. Reduced motion: no pop, tilt kept.
 */
export function StickerChips({ labels, className }: { labels: string[]; className?: string }) {
  const reduce = usePrefersReducedMotion();
  return (
    <ul className={cn("grid grid-cols-2 items-center gap-x-1.5 gap-y-2 sm:flex sm:flex-wrap sm:gap-0", className)}>
      {labels.map((label, i) => {
        const look = LOOK[i % LOOK.length];
        // Phones: the first two split the row, the third sits centred below at its own width.
        const cell = i < 2 ? "text-center" : "col-span-2 w-fit justify-self-center";
        return (
          <motion.li
            key={label}
            initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: look.rotate * 3, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, rotate: look.rotate, y: 0 }}
            whileHover={reduce ? undefined : { rotate: 0, y: -8, scale: 1.06, zIndex: 10 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ type: "spring", stiffness: 380, damping: 18, delay: reduce ? 0 : i * 0.12 }}
            style={{ rotate: look.rotate }}
            className={cn(
              "relative cursor-default rounded-full px-3 py-3 font-display text-sm leading-none whitespace-nowrap uppercase shadow-[0_14px_30px_-12px_rgb(4_25_54/0.5)] sm:px-8 sm:py-4 sm:text-2xl lg:text-[1.75rem]",
              cell,
              look.className,
            )}
          >
            {label}
          </motion.li>
        );
      })}
    </ul>
  );
}
