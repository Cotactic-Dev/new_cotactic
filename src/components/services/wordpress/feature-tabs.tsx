"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Img } from "@/content/types";
import { cn } from "@/lib/utils";

type Item = { title: string; body: string };

/**
 * Dark feature panel with tabs (decorear court "ฟีเจอร์จัดการหลังบ้าน" technique): tab chips on top, the active
 * function's icon, title and body below with a counter; arrow keys move between tabs. Click/keyboard only.
 */
export function FeatureTabs({ items, icons, label }: { items: Item[]; icons: Img[]; label: string }) {
  const [index, setIndex] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = items.length;
  const pad = (v: number) => String(v).padStart(2, "0");
  const go = (k: number, focus = false) => {
    const i = (k + n) % n;
    setIndex(i);
    if (focus) tabs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: n - 1 };
    if (e.key in map) { e.preventDefault(); go(map[e.key], true); }
  };

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKey} className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <button
            key={item.title}
            ref={(node) => { tabs.current[i] = node; }}
            id={`${base}-t${i}`}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls={`${base}-p${i}`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => go(i)}
            className={cn(
              "max-w-full cursor-pointer truncate rounded-full px-4 py-2 text-sm transition-colors",
              i === index ? "bg-gold font-semibold text-navy" : "bg-white/[0.06] text-fog hover:bg-white/[0.12] hover:text-white",
            )}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="mt-8 grid">
        {items.map((item, i) => {
          const on = i === index;
          return (
            <div
              key={item.title}
              id={`${base}-p${i}`}
              role="tabpanel"
              aria-labelledby={`${base}-t${i}`}
              aria-hidden={!on}
              inert={!on}
              className={cn(
                "col-start-1 row-start-1 grid gap-8 transition-[opacity,translate] duration-500 ease-[var(--ease-expo)] md:grid-cols-[auto_minmax(0,1fr)] md:items-start",
                on ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0 motion-reduce:translate-y-0",
              )}
            >
              <div className="grid size-28 place-items-center rounded-[28px] bg-white/[0.06] ring-1 ring-white/10">
                <Image {...icons[i]} alt="" sizes="72px" className="size-16 rounded-2xl" />
              </div>
              <div>
                <p className="flex items-center gap-2 font-display text-sm text-fog tabular-nums">
                  <span className="rounded-md bg-gold px-1.5 py-0.5 text-navy">{pad(i + 1)}</span>/ {pad(n)}
                </p>
                <h3 className="mt-4 font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-snug text-white">{item.title}</h3>
                <p className="mt-4 max-w-[60ch] leading-relaxed text-pretty text-fog">{item.body}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div aria-hidden className="mt-10 flex gap-1.5">
        {items.map((item, i) => (
          <span key={item.title} className={cn("h-1 rounded-full transition-all duration-500", i === index ? "w-8 bg-gold" : "w-2 bg-white/20")} />
        ))}
      </div>
    </div>
  );
}
