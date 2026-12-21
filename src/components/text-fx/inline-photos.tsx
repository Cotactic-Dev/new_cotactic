"use client";

import { SiFacebook, SiGoogle, SiInstagram, SiLine, SiTiktok, SiYoutube } from "@icons-pack/react-simple-icons";
import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { Fragment, useRef } from "react";
import type { PlatformKey, RichPart } from "@/content/types";
import { countWords, splitWords } from "@/lib/split-text";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const icons: Partial<Record<PlatformKey, typeof SiFacebook>> = {
  facebook: SiFacebook,
  google: SiGoogle,
  instagram: SiInstagram,
  line: SiLine,
  tiktok: SiTiktok,
  youtube: SiYoutube,
};

type Props = { parts: RichPart[]; as?: "p" | "div"; className?: string };

export function InlinePlatformPills({ parts, as: Tag = "p", className }: Props) {
  const target = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start 85%", "end 55%"] });
  const chunks = parts.map((part) => "text" in part ? { ...part, words: splitWords(part.text) } : part);
  const count = chunks.reduce((n, part) => n + ("words" in part ? countWords(part.words) : 1), 0);
  const lit = useTransform(scrollYProgress, [0, 1], [0, count + 2]);
  let index = 0;

  // Overlap three adjacent reveals. A missing progress variable leaves the final state visible.
  function nextReveal() {
    return `clamp(0, (var(--lit, ${count + 2}) - ${index++}) / 3, 1)`;
  }

  return (
    <Tag className={className}>
      <span className="sr-only">{parts.map((part) => "text" in part ? part.text : part.platform).join(" ")}</span>
      <motion.span
        ref={target}
        aria-hidden
        className="block max-lg:[--lit:initial]! motion-reduce:[--lit:initial]! [@media(scripting:none)]:[--lit:initial]!"
        style={{ "--lit": reduced ? undefined : lit } as MotionStyle}
      >
        {chunks.map((part, i) => {
          if ("platform" in part) {
            // Consecutive platform pills render as one unbreakable group (rendered at the first pill).
            if (i > 0 && "platform" in chunks[i - 1]) return null;
            const run: PlatformKey[] = [];
            for (let k = i; k < chunks.length; k++) {
              const next = chunks[k];
              if (!("platform" in next)) break;
              run.push(next.platform);
            }
            return (
              <Fragment key={i}>
                {i > 0 && " "}
                <span className="inline-flex items-center gap-[0.22em] whitespace-nowrap align-middle">
                  {run.map((platform) => {
                    const Icon = icons[platform];
                    const reveal = nextReveal();
                    return (
                      <span
                        key={platform}
                        className="inline-flex h-[0.8em] min-w-[1.1em] items-center justify-center rounded-full bg-navy text-white"
                        style={{ transform: `scale(${reveal})`, opacity: `calc(0.2 + 0.8 * ${reveal})` }}
                      >
                        {Icon ? <Icon size="0.48em" /> : (
                          <span className="px-2 font-sans text-[0.32em] uppercase">{platform}</span>
                        )}
                      </span>
                    );
                  })}
                </span>
              </Fragment>
            );
          }

          return (
            <Fragment key={i}>
              {i > 0 && " "}
              {part.words.map(({ text, space }, j) => space ? text : (
                <span
                  key={j}
                  className={cn("inline-block whitespace-nowrap",
                    part.tone === "gold" && "relative isolate px-[0.08em] before:absolute before:inset-x-0 before:inset-y-[0.16em] before:-z-10 before:bg-gold",
                    part.tone === "muted" && "text-stone")}
                  style={{ opacity: `calc(0.2 + 0.8 * ${nextReveal()})` }}
                >
                  {text}
                </span>
              ))}
            </Fragment>
          );
        })}
      </motion.span>
    </Tag>
  );
}
