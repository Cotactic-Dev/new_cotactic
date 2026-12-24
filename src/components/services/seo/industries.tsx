"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useId, useState } from "react";
import type { Img, SeoContent } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type Copy = SeoContent["industries"];

/** Nine industries as tabs (vertical list on desktop, scrolling chips on phones) with one result panel. */
export function SeoIndustries({ t, icons }: { t: Copy; icons: Img[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const reduced = usePrefersReducedMotion();
  const item = t.items[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = t.items.length;
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i - 1 + n) % n : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div role="tablist" aria-orientation="vertical" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
        {t.items.map((it, i) => (
          <button
            key={it.name}
            id={`${base}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`${base}-panel`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "flex shrink-0 cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2.5 text-left whitespace-nowrap transition-colors lg:px-4 lg:py-3",
              active === i ? "border-navy bg-navy text-white" : "border-line bg-white text-ink hover:border-navy/40",
            )}
          >
            <Image {...icons[i]} alt="" sizes="36px" className="size-8 shrink-0 rounded-lg lg:size-9" />
            <span className="text-sm font-semibold lg:text-base">{it.name}</span>
          </button>
        ))}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="relative grid overflow-hidden rounded-[28px] bg-navy text-white lg:col-span-8">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={active}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="col-start-1 row-start-1 flex flex-col p-6 sm:p-10"
          >
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="max-w-md">
                <h3 className="text-2xl font-semibold text-white sm:text-3xl">{item.name}</h3>
                <p className="mt-4 leading-relaxed text-fog">{item.body}</p>
              </div>
              <div className="rounded-2xl bg-gold px-6 py-5 text-navy">
                <p className="text-sm font-semibold">{item.highlight.label}</p>
                <p className="mt-1 font-display text-[clamp(2.75rem,5vw,4rem)] leading-none tabular-nums">{item.highlight.value}</p>
              </div>
            </div>
            <p className="eyebrow mt-10 border-t border-line-dark pt-8">{t.result}</p>
            <dl className={cn("mt-4 grid gap-3", item.stats.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
              {item.stats.map((s) => (
                <div key={s.value + s.label} className="rounded-2xl border border-line-dark bg-white/[0.03] p-5">
                  <dt className="font-display text-3xl text-gold tabular-nums">{s.value}</dt>
                  <dd className="mt-2 text-sm leading-snug text-white/85">{s.label}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
