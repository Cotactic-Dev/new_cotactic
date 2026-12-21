"use client";

import { motion, useInView } from "motion/react";
import Image from "next/image";
import { Fragment, useRef } from "react";
import type { RichPart } from "@/content/types";
import { splitWords } from "@/lib/split-text";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Props = { parts: RichPart[]; as?: "p" | "div"; className?: string };

const fallback = "motion-reduce:opacity-100! motion-reduce:transform-none! [@media(scripting:none)]:opacity-100! [@media(scripting:none)]:transform-none!";
const ease = [0.16, 1, 0.3, 1] as const;

export function InlinePhotos({ parts, as: Tag = "p", className }: Props) {
  const target = useRef<HTMLSpanElement>(null);
  const visible = useInView(target, { once: true, amount: 0.4 });
  const reduced = usePrefersReducedMotion();
  const open = visible || reduced;
  let order = 0;

  return (
    <Tag className={className}>
      <span className="sr-only">{parts.flatMap((part) => "text" in part ? [part.text] : []).join(" ")}</span>
      <span ref={target} aria-hidden className="block">
        {parts.map((part, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            {"platform" in part ? (
              <motion.span
                className={cn("inline-block h-[0.85em] w-[2.2em] origin-left overflow-hidden rounded-full align-middle", fallback)}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: open ? 1 : 0 }}
                transition={{ duration: 0.8, ease, delay: order++ * 0.06 }}
              >
                <span className="grid size-full place-items-center bg-gold text-[0.35em] font-semibold text-navy uppercase">{part.platform}</span>
              </motion.span>
            ) : splitWords(part.text).map(({ text, space }, j) => space ? text : (
              <motion.span
                key={j}
                className={cn("inline-block whitespace-nowrap", fallback,
                  part.tone === "gold" && "text-gold", part.tone === "muted" && "text-fog")}
                initial={{ y: "0.4em", opacity: 0 }}
                animate={{ y: open ? "0em" : "0.4em", opacity: open ? 1 : 0 }}
                transition={{ duration: 0.65, ease, delay: order++ * 0.06 }}
              >
                {text}
              </motion.span>
            ))}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
