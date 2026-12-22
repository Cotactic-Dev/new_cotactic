"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { splitWords } from "@/lib/split-text";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Props = {
  text: string;
  active?: boolean;
  trigger?: "inView" | "manual";
  className?: string;
};

const ease = [0.16, 1, 0.3, 1] as const;
const start = { rotateX: -90, y: "0.3em", opacity: 0 };

export function FlipLetters({ text, active = true, trigger = "inView", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = usePrefersReducedMotion();
  const show = active && (trigger === "manual" || inView);
  const words = splitWords(text);
  // Manual swaps (step changers) run tighter: the old word clears fast, the new one follows close behind.
  const swap = trigger === "manual";
  const step = swap ? 0.022 : 0.035;

  return (
    <span ref={ref} className={cn("relative inline-block", className)}>
      <span className="sr-only">{text}</span>
      <AnimatePresence mode="popLayout">
        <motion.span key={text} aria-hidden className="block whitespace-pre-wrap">
          {words.map(({ space, text: word, chars }, i) => {
            if (space) return word;
            const offset = words.slice(0, i).reduce((sum, part) => sum + part.chars.length, 0);
            return (
              <span key={i} className="inline-block whitespace-nowrap [perspective:600px]">
                {chars.map((char, j) => (
                  <motion.span
                    key={j}
                    className="inline-block origin-bottom backface-hidden motion-reduce:transform-none! motion-reduce:opacity-100! [@media(scripting:none)]:opacity-100! [@media(scripting:none)]:transform-none!"
                    initial={reduced ? false : start}
                    animate={reduced || show ? { rotateX: 0, y: "0em", opacity: 1 } : start}
                    transition={{ duration: swap ? 0.5 : 0.65, ease, delay: (swap ? 0.12 : 0) + (offset + j) * step }}
                    exit={reduced ? undefined : {
                      rotateX: 90, y: "-0.3em", opacity: 0,
                      transition: { duration: swap ? 0.28 : 0.5, ease, delay: swap ? (offset + j) * 0.01 : 0 },
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            );
          })}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
