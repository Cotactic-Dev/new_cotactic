"use client";

import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef } from "react";
import { countWords, splitWords } from "@/lib/split-text";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Props = { text: string; highlights?: string[]; className?: string };

export function ScrollLit({ text, highlights = [], className }: Props) {
  const target = useRef<HTMLParagraphElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start 85%", "end 55%"] });
  const segments = splitWords(text);
  const progress = useTransform(scrollYProgress, [0, 1], [0, countWords(segments) + 2]);
  const ranges = highlights.flatMap((phrase) => {
    const matches: [number, number][] = [];
    if (phrase) {
      for (let i = text.indexOf(phrase); i !== -1; i = text.indexOf(phrase, i + 1)) {
        matches.push([i, i + phrase.length]);
      }
    }
    return matches;
  });

  return (
    <motion.p ref={target} className={className} style={{ "--lit": reduced ? undefined : progress } as MotionStyle}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {renderWords(segments, ranges)}
      </span>
    </motion.p>
  );
}

function renderWords(segments: ReturnType<typeof splitWords>, ranges: [number, number][]) {
  let offset = 0;
  let index = 0;
  return segments.map(({ text: word, space }) => {
    const start = offset;
    offset += word.length;
    if (space) return word;
    // Attached punctuation (e.g. “Awareness,”) shares its word's tint.
    const end = offset - (word.match(/\p{P}+$/u)?.[0].length ?? 0);
    const gold = ranges.some(([a, b]) => start >= a && end <= b);
    return (
      <span key={start}
        className={cn("inline-block whitespace-nowrap motion-reduce:opacity-100! [@media(scripting:none)]:opacity-100!", gold && "text-gold")}
        style={{ opacity: `clamp(0.18, 0.18 + (var(--lit) - ${index++}) * 0.82 / 3, 1)` }}>
        {word}
      </span>
    );
  });
}
