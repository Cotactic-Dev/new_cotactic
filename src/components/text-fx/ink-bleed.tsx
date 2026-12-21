"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { countWords, splitWords } from "@/lib/split-text";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Props = { text: string; active?: boolean; className?: string; onFinish?: () => void };

export function InkBleed({ text, active = true, className, onFinish }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const visible = active && inView;
  const reduced = usePrefersReducedMotion();
  const words = splitWords(text);
  const total = countWords(words);
  let index = 0;

  return (
    <span ref={ref} className={className}>
      {reduced ? text : (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">
            {words.map(({ text: word, space }, key) => {
              if (space) return word;
              const order = index++;
              return (
                <motion.span
                  key={key}
                  className="inline-block whitespace-nowrap"
                  initial={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                  animate={visible ? {
                    opacity: 1, filter: "blur(0px)", scale: 1,
                  } : { opacity: 0, filter: "blur(10px)", scale: 1.04 }}
                  transition={!visible ? { duration: 0 } : { duration: 0.8, delay: order * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  onAnimationComplete={visible && order === total - 1 ? onFinish : undefined}
                >
                  {word}
                </motion.span>
              );
            })}
          </span>
        </>
      )}
    </span>
  );
}
