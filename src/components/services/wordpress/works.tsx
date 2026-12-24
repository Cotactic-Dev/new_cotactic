"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Img, WordpressContent } from "@/content/types";
import { cn } from "@/lib/utils";

type Copy = WordpressContent["works"];

/**
 * Website showcase (decorear "Showcases" technique): big counter + arrows, one site at a time — company, <h3>,
 * logo left, framed screenshot right — and a logo strip as tabs. Button / keyboard driven only (never scroll).
 * All nine panels stay in the DOM (their <h3>s are crawlable); inactive ones are faded out, aria-hidden and inert.
 */
export function WpWorks({ t, images, cta }: { t: Copy; images: { logo: Img; shot: Img }[]; cta: string }) {
  const [index, setIndex] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = t.items.length;
  const pad = (n: number) => String(n).padStart(2, "0");
  const go = (next: number, focus = false) => {
    const i = (next + total) % total;
    setIndex(i);
    if (focus) tabs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: total - 1 };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key], true);
    }
  };
  const counter = t.counter.replace("{n}", pad(index + 1)).replace("{total}", pad(total));
  const [current, rest] = counter.split(" / ");

  return (
    <div className="lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
      {/* Counter + arrows. */}
      <div className="flex items-end justify-between gap-6">
        <p className="font-display leading-none tabular-nums" aria-live="polite" aria-atomic>
          <span className="text-[clamp(3.5rem,8vw,6.5rem)] text-white/90 lg:text-[clamp(3rem,7svh,5rem)]">{current}</span>
          {rest && <span className="ml-1 text-[clamp(1.25rem,2.4vw,2rem)] text-fog">/{rest}</span>}
        </p>
        <div className="flex gap-3 pb-2">
          <button type="button" onClick={() => go(index - 1)} aria-label={t.prev} className="grid size-11 cursor-pointer place-items-center rounded-full border border-line-dark text-white transition-colors hover:border-gold hover:text-gold">
            <ArrowLeft aria-hidden className="size-5" />
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label={t.next} className="grid size-11 cursor-pointer place-items-center rounded-full bg-gold text-navy transition-transform hover:scale-105">
            <ArrowRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>

      {/* Panels, stacked in one grid cell (fixed screenshot box so the height never jumps). */}
      <div className="mt-8 grid border-t border-line-dark pt-10 lg:mt-5 lg:min-h-0 lg:flex-1 lg:grid-rows-[minmax(0,1fr)] lg:pt-6">
        {t.items.map((item, i) => {
          const active = i === index;
          const img = images[i];
          return (
            <article
              key={item.title}
              id={`${base}-p${i}`}
              role="tabpanel"
              aria-labelledby={`${base}-t${i}`}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                "col-start-1 row-start-1 grid gap-8 transition-[opacity,translate] duration-700 ease-[var(--ease-expo)] lg:min-h-0 lg:grid-cols-12 lg:items-center lg:gap-12",
                active ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0 motion-reduce:translate-y-0",
              )}
            >
              <div className="lg:col-span-4">
                <span className="grid size-16 place-items-center overflow-hidden rounded-2xl bg-white p-2 lg:[@media(max-height:760px)]:hidden">
                  <Image {...img.logo} alt={img.logo.alt} sizes="64px" className="max-h-full w-auto object-contain" />
                </span>
                <p className="mt-6 text-sm text-fog lg:[@media(max-height:760px)]:mt-0">{item.company}</p>
                <h3 className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.3] text-white">{item.title}</h3>
                <a href="#contact" tabIndex={active ? undefined : -1} className="btn-cotactic mt-8 lg:[@media(max-height:760px)]:mt-5">{cta}</a>
              </div>
              <div className="lg:col-span-8 lg:h-full lg:min-h-0">
                <div className="relative aspect-[1756/1280] w-full lg:aspect-auto lg:h-full">
                  <Image
                    {...img.shot}
                    alt=""
                    sizes="(min-width: 1024px) 820px, 92vw"
                    className={cn(
                      "absolute inset-0 size-full object-contain transition-transform duration-1000 ease-[var(--ease-expo)]",
                      active ? "scale-100" : "scale-[0.97] motion-reduce:scale-100",
                    )}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Logo strip = tabs. */}
      <div role="tablist" aria-label={t.heading} onKeyDown={onKey} className="mt-10 flex flex-wrap gap-2.5 lg:mt-6">
        {t.items.map((item, i) => {
          const active = i === index;
          return (
            <button
              key={item.title}
              ref={(node) => { tabs.current[i] = node; }}
              id={`${base}-t${i}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${base}-p${i}`}
              aria-label={item.title}
              tabIndex={active ? 0 : -1}
              onClick={() => go(i)}
              className={cn(
                "grid size-14 cursor-pointer place-items-center rounded-2xl bg-white p-2 transition-[opacity,translate] duration-300",
                active ? "opacity-100 ring-2 ring-gold ring-offset-2 ring-offset-navy-2" : "opacity-45 hover:-translate-y-0.5 hover:opacity-100",
              )}
            >
              <Image {...images[i].logo} alt="" sizes="56px" className="max-h-full w-auto object-contain" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
