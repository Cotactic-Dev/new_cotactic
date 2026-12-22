"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { splitWords } from "@/lib/split-text";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Copy = { eyebrow: string; line: string };
type Props = { kicker: string; intro: Copy; reveal: Copy; locale: string };

/**
 * Brand scene after the hero (every width, motion allowed). A sticky 100svh frame:
 *  1. a small rounded gold card sits on navy and grows until it fills the screen,
 *  2. the intro line lights up word by word on the gold,
 *  3. the intro lifts away and the closing line rises in.
 * Reduced motion: a plain gold band with both lines.
 */
export function BrandScene({ kicker, intro, reveal, locale }: Props) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <StaticScene kicker={kicker} intro={intro} reveal={reveal} />;
  return <ScrollScene kicker={kicker} intro={intro} reveal={reveal} locale={locale} />;
}

function StaticScene({ kicker, intro, reveal }: Omit<Props, "locale">) {
  return (
    <div className="bg-gold px-5 py-24 text-center text-navy lg:py-36">
      <p className="eyebrow text-navy/70">{intro.eyebrow}</p>
      <p className="mx-auto mt-5 max-w-[20ch] font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.15] text-balance">{intro.line}</p>
      <p className="eyebrow mt-16 text-navy/70">{reveal.eyebrow}</p>
      <p className="mx-auto mt-3 max-w-[24ch] font-display text-[clamp(1.75rem,4vw,3.5rem)] leading-tight text-balance">{reveal.line}</p>
      <p className="eyebrow mt-10 text-navy/60">{kicker}</p>
    </div>
  );
}

function Word({ text, progress, range }: { text: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }} className="inline-block whitespace-nowrap">{text}</motion.span>;
}

function ScrollScene({ kicker, intro, reveal, locale }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: track, offset: ["start start", "end end"] });

  // 1. card grows to full bleed (inset % per side, corner radius shrinks with it)
  const grow = useTransform(p, [0, 0.3], [1, 0]);
  const clipPath = useTransform(grow, (g) => `inset(${22 * g}% ${28 * g}% round ${2.5 * g}rem)`);
  const cardScale = useTransform(p, [0, 0.3], [0.96, 1]);
  // 2. intro words light up
  const words = splitWords(intro.line, locale);
  const wordCount = words.filter((w) => !w.space).length;
  // Position of each segment among the real words (spaces get -1).
  const order = words.reduce<number[]>((acc, w) => [...acc, w.space ? -1 : acc.filter((n) => n >= 0).length], []);
  const lit = useTransform(p, [0.28, 0.62], [0, 1]);
  // 3. intro lifts away, closing line rises in
  const introY = useTransform(p, [0.68, 0.82], ["0%", "-40%"]);
  const introOpacity = useTransform(p, [0.68, 0.8], [1, 0]);
  const revealY = useTransform(p, [0.76, 0.92], [60, 0]);
  const revealOpacity = useTransform(p, [0.76, 0.9], [0, 1]);
  const kickerOpacity = useTransform(p, [0, 0.12, 0.24], [1, 1, 0]);

  return (
    <div ref={track} className="relative h-[300svh] bg-navy lg:h-[340svh]">
      <div className="sticky top-0 grid h-svh place-items-center overflow-hidden">
        {/* Before the card opens: a small label on navy. */}
        <motion.p style={{ opacity: kickerOpacity }} className="eyebrow absolute top-[14svh] text-white/70">{kicker}</motion.p>

        <motion.div style={{ clipPath, scale: cardScale }} className="absolute inset-0 grid place-items-center bg-[linear-gradient(115deg,var(--gold)_0%,var(--gold)_45%,var(--paper)_130%)] px-5 text-center text-navy">
          <motion.div style={{ y: introY, opacity: introOpacity }} className="col-start-1 row-start-1">
            <p className="eyebrow text-navy/70">{intro.eyebrow}</p>
            <p aria-label={intro.line} className="mx-auto mt-5 max-w-[20ch] font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.15] text-balance">
              {words.map((w, i) => {
                if (w.space) return <span key={i}>{w.text}</span>;
                const start = order[i] / wordCount;
                return <Word key={i} text={w.text} progress={lit} range={[start, Math.min(1, start + 1.5 / wordCount)]} />;
              })}
            </p>
          </motion.div>

          <motion.div style={{ y: revealY, opacity: revealOpacity }} className="col-start-1 row-start-1">
            <p className="eyebrow text-navy/70">{reveal.eyebrow}</p>
            <p className="mx-auto mt-4 max-w-[22ch] font-display text-[clamp(2rem,4.5vw,4.25rem)] leading-tight text-balance">{reveal.line}</p>
          </motion.div>
        </motion.div>

        <motion.div aria-hidden style={{ scaleX: p }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-navy/40" />
      </div>
    </div>
  );
}
