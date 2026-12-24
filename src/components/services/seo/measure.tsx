"use client";

import { BarChart3, LineChart, ShoppingCart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import type { SeoContent } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type Copy = SeoContent["measure"];
const ICONS = [BarChart3, LineChart, ShoppingCart];

/**
 * The three measurement pillars as tabs beside a report-style panel. The panel shows only the metric names the
 * live page lists (as report tiles with placeholder bars): no figures, so nothing reads as real data.
 */
export function SeoMeasure({ t }: { t: Copy }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const reduced = usePrefersReducedMotion();
  const item = t.items[active];

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div role="tablist" aria-orientation="vertical" className="grid gap-3 lg:col-span-5">
        {t.items.map((it, i) => {
          const Icon = ICONS[i] ?? BarChart3;
          const on = active === i;
          return (
            <button
              key={it.title}
              id={`${base}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${base}-panel`}
              onClick={() => setActive(i)}
              className={cn(
                "flex cursor-pointer items-start gap-4 rounded-2xl border p-5 text-left transition-colors",
                on ? "border-gold bg-white/[0.06]" : "border-line-dark hover:border-white/30",
              )}
            >
              <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl transition-colors", on ? "bg-gold text-navy" : "bg-white/10 text-gold")}>
                <Icon aria-hidden className="size-5" />
              </span>
              <span>
                <span className="block text-lg font-semibold text-white">{i + 1}. {it.title}</span>
                <span className={cn("mt-2 block text-sm leading-relaxed text-fog", !on && "line-clamp-2 lg:line-clamp-none")}>{it.body}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="relative overflow-hidden rounded-[28px] border border-line-dark bg-[#0B2446] p-4 shadow-2xl shadow-black/30 sm:p-6 lg:col-span-7">
        {/* Window chrome so the panel reads as a report screen. */}
        <div aria-hidden className="mb-5 flex items-center gap-2">
          <span className="size-3 rounded-full bg-white/20" /><span className="size-3 rounded-full bg-white/20" /><span className="size-3 rounded-full bg-gold/70" />
          <span className="ml-3 h-6 flex-1 rounded-full bg-white/[0.06]" />
        </div>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.ul
            key={active}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={cn("grid gap-3", item.metrics.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-3")}
          >
            {item.metrics.map((m, i) => (
              <li key={m} className="flex min-h-36 flex-col rounded-2xl bg-white/[0.05] p-4">
                <span className="text-sm font-semibold text-white">{m}</span>
                <span aria-hidden className="mt-auto flex h-16 items-end gap-1.5 pt-4">
                  {[38, 62, 48, 74, 58, 86, 70].map((h, k) => (
                    <motion.span
                      key={k}
                      className={cn("flex-1 rounded-t-sm", k === 5 ? "bg-gold" : "bg-white/15")}
                      initial={reduced ? false : { height: 0 }}
                      animate={{ height: `${(h + i * 7) % 100}%` }}
                      transition={{ duration: 0.7, delay: reduced ? 0 : 0.15 + k * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ))}
                </span>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
