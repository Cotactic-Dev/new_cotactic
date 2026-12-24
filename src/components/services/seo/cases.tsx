"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import type { Img, SeoContent } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Copy = SeoContent["cases"];

/** One case at a time (counter + arrows): story and results left, the client's Average Position chart right. */
export function SeoCases({ t, images }: { t: Copy; images: { logo: Img; chart: Img }[] }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const reduced = usePrefersReducedMotion();
  const total = t.items.length;
  const go = (step: number) => {
    setDir(step);
    setIndex((i) => (i + step + total) % total);
  };
  const item = t.items[index];
  const img = images[index];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div>
      <div className="mb-8 flex items-center justify-end gap-4">
        <p className="font-display text-sm text-fog tabular-nums" aria-live="polite">
          <span className="text-white">{pad(index + 1)}</span> / {pad(total)}
        </p>
        <button type="button" onClick={() => go(-1)} aria-label={t.prev} className="grid size-11 cursor-pointer place-items-center rounded-full border border-line-dark text-white transition-colors hover:border-gold hover:text-gold">
          <ArrowLeft aria-hidden className="size-5" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={t.next} className="grid size-11 cursor-pointer place-items-center rounded-full bg-gold text-navy transition-transform hover:scale-105">
          <ArrowRight aria-hidden className="size-5" />
        </button>
      </div>

      <div className="grid overflow-hidden rounded-[28px] border border-line-dark bg-navy-2">
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.article
            key={index}
            custom={dir}
            initial={reduced ? { opacity: 0 } : { opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="col-start-1 row-start-1 grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12"
          >
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4">
                <Image {...img.logo} alt={img.logo.alt} sizes="64px" className="size-16 shrink-0 rounded-full bg-white object-contain p-1" />
                <div>
                  <h3 className="font-display text-2xl text-white">{item.name}</h3>
                  {item.tagline && <p className="mt-1 text-sm text-fog">{item.tagline}</p>}
                </div>
              </div>
              <p className="mt-6 leading-relaxed text-fog">{item.body}</p>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                {item.metrics.map((m) => (
                  <div key={m.value + m.label} className="rounded-2xl border border-line-dark p-5">
                    <dt className="font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-none text-gold tabular-nums">{m.value}</dt>
                    <dd className="mt-3 text-sm leading-snug text-white/85">{m.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl bg-white p-3 shadow-2xl shadow-black/30 sm:p-4">
                <Image {...img.chart} alt={t.chart.replace("{name}", item.name)} sizes="(min-width: 1024px) 640px, 92vw" className="h-auto w-full" />
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
