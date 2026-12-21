"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

type Item = { title: string; body: string };

/** Single-open accordion. Panel height springs open (Motion `height: auto`), the answer blurs up into place, the gold bar grows. */
export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(0);
  const base = useId();
  const reduce = usePrefersReducedMotion();

  return (
    <ol className="border-t border-line-dark">
      {items.map((item, i) => {
        const expanded = open === i;
        const button = `${base}-b${i}`;
        const panel = `${base}-p${i}`;
        return (
          <li key={item.title} className="relative border-b border-line-dark">
            <motion.span
              aria-hidden
              className="absolute bottom-[-1px] left-0 h-px w-full origin-left bg-gold"
              initial={false}
              animate={{ scaleX: expanded ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.9, ease }}
            />
            <h3>
              <button
                id={button}
                type="button"
                aria-expanded={expanded}
                aria-controls={panel}
                onClick={() => setOpen(expanded ? -1 : i)}
                className="group flex w-full items-start gap-5 py-6 text-left lg:gap-8 lg:py-8"
              >
                <span aria-hidden className={cn(
                  "pt-1 font-display text-sm text-gold tabular-nums transition-transform duration-500 ease-[var(--ease-expo)] lg:text-base",
                  !expanded && "motion-safe:group-hover:translate-x-1",
                )}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "flex-1 font-sans text-lg leading-snug font-semibold transition-[color,translate] duration-500 ease-[var(--ease-expo)] lg:text-2xl",
                    expanded ? "text-white" : "text-white/75 group-hover:text-white motion-safe:group-hover:translate-x-1.5",
                  )}
                >
                  {item.title}
                </span>
                <motion.span
                  aria-hidden
                  initial={false}
                  animate={{ rotate: expanded ? 135 : 0, scale: expanded ? 1.08 : 1 }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 18 }}
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color] duration-500",
                    expanded ? "border-gold bg-gold text-navy" : "border-line-dark text-white group-hover:border-gold group-hover:text-gold",
                  )}
                >
                  <Plus className="size-5" />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id={panel}
                  role="region"
                  aria-labelledby={button}
                  key="panel"
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.7, ease }}
                  className="overflow-hidden"
                >
                  <motion.p
                    initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={reduce ? undefined : { opacity: 0, y: -6, filter: "blur(4px)", transition: { duration: 0.25 } }}
                    transition={{ duration: 0.7, delay: 0.12, ease }}
                    className="max-w-[68ch] pb-8 pl-10 leading-relaxed text-fog lg:pl-14 lg:text-[1.0625rem]"
                  >
                    {item.body}
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}
