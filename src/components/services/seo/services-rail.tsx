"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Img, SeoContent } from "@/content/types";

type Copy = SeoContent["services"];

/** Nine SEO services on a horizontal, snap-scrolling rail (drag / swipe / arrows), with a 01 / 09 counter. */
export function SeoServicesRail({ t, images, labels }: { t: Copy; images: Img[]; labels: { prev: string; next: string } }) {
  const rail = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const total = t.items.length;

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
      setCurrent(Math.min(total - 1, Math.round(el.scrollLeft / step)));
    };
    el.addEventListener("scroll", update, { passive: true });
    return () => el.removeEventListener("scroll", update);
  }, [total]);

  const move = (dir: number) => {
    const el = rail.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0")), behavior: "smooth" });
  };
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div>
      <div className="container-page mb-8 flex items-center justify-end gap-4">
        <p className="font-display text-sm text-fog tabular-nums"><span className="text-white">{pad(current + 1)}</span> / {pad(total)}</p>
        <button type="button" onClick={() => move(-1)} aria-label={labels.prev} className="grid size-11 cursor-pointer place-items-center rounded-full border border-line-dark text-white transition-colors hover:border-gold hover:text-gold">
          <ArrowLeft aria-hidden className="size-5" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label={labels.next} className="grid size-11 cursor-pointer place-items-center rounded-full bg-gold text-navy transition-transform hover:scale-105">
          <ArrowRight aria-hidden className="size-5" />
        </button>
      </div>
      <ul
        ref={rail}
        // Inset = the page container's left edge, so the first card lines up with the heading; scroll-padding
        // makes snapping respect it. pt/-mt give the hover lift room (the rail clips vertically).
        style={{ "--inset": "max(var(--pad), calc((100vw - 1320px) / 2 + var(--pad)))" } as React.CSSProperties}
        className="-mt-3 flex snap-x snap-mandatory scroll-px-(--inset) gap-5 overflow-x-auto scroll-smooth px-(--inset) pt-3 pb-6 [scrollbar-width:none] [--pad:1.25rem] lg:[--pad:2.5rem] [&::-webkit-scrollbar]:hidden"
      >
        {t.items.map((s, i) => (
          <li key={s.title} className="w-[78vw] max-w-[22rem] shrink-0 snap-start sm:w-[22rem]">
            <a href={s.href} target="_blank" rel="noopener" className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-paper text-ink transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-1.5">
              <div className="relative aspect-[4/3] overflow-hidden bg-[linear-gradient(160deg,#F6F8FB_0%,#C7D2DB_100%)]">
                <Image {...images[i]} alt={images[i].alt || s.title} sizes="(min-width: 640px) 352px, 78vw" className="absolute inset-0 size-full object-contain p-4 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105" />
                <span className="absolute top-4 left-4 font-display text-sm text-navy/60 tabular-nums">{pad(i + 1)}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-ink">{s.title}</h3>
                <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-stone">{s.body}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy">
                  {t.more}
                  <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
