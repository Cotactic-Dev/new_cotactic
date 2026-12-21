"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

type Item = { title: string; body: string };

/** Single-open accordion. Panels animate height with the grid-rows 0fr → 1fr trick (no JS measuring). */
export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <ol className="border-t border-line-dark">
      {items.map((item, i) => {
        const expanded = open === i;
        const button = `${base}-b${i}`;
        const panel = `${base}-p${i}`;
        return (
          <li key={item.title} className="border-b border-line-dark">
            <h3>
              <button
                id={button}
                type="button"
                aria-expanded={expanded}
                aria-controls={panel}
                onClick={() => setOpen(expanded ? -1 : i)}
                className="group flex w-full items-start gap-5 py-6 text-left lg:gap-8 lg:py-8"
              >
                <span aria-hidden className="pt-1 font-display text-sm text-gold tabular-nums lg:text-base">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "flex-1 font-sans text-lg leading-snug font-semibold transition-colors duration-300 lg:text-2xl",
                    expanded ? "text-white" : "text-white/75 group-hover:text-white",
                  )}
                >
                  {item.title}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,rotate] duration-500 ease-[var(--ease-expo)]",
                    expanded ? "rotate-45 border-gold bg-gold text-navy" : "border-line-dark text-white group-hover:border-gold",
                  )}
                >
                  <Plus className="size-5" />
                </span>
              </button>
            </h3>
            <div
              id={panel}
              role="region"
              aria-labelledby={button}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-expo)] motion-reduce:transition-none",
                expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden" inert={!expanded}>
                <p className="max-w-[68ch] pb-8 pl-10 leading-relaxed text-fog lg:pl-14 lg:text-[1.0625rem]">{item.body}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
