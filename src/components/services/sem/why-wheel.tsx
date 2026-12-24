"use client";

import { useState, useSyncExternalStore } from "react";
import { SeoHeading } from "@/components/services/seo/parts";
import type { SemContent } from "@/content/types";
import { cn } from "@/lib/utils";
import { WHEEL_PANELS } from "./wheel-panels";

type Props = { t: SemContent["why"]; counter: string };

const query = "(min-width: 64rem)";
function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "ทำไมต้อง COTACTIC" (lg+): four cards in a row; the one under the pointer / focused / tapped widens to show its
 * body and an abstract UI panel, the others narrow to number + title. Scrolling is never touched. Below lg: stacked
 * cards with everything visible. Reduced motion: the widening is instant.
 */
export function SemWhyWheel(props: Props) {
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  return wide ? <Expanding {...props} /> : <Stacked {...props} />;
}

function Expanding({ t }: Props) {
  const [active, setActive] = useState(0);
  const Panels = WHEEL_PANELS;
  return (
    <div className="container-page py-20 lg:py-28">
      <SeoHeading id="sem-why-title" heading={t.heading} />
      <div className="mt-12 flex h-[clamp(26rem,64svh,32rem)] gap-4">
        {t.items.map((item, i) => {
          const on = i === active;
          const Panel = Panels[i];
          return (
            <div
              key={item.title}
              onPointerEnter={() => setActive(i)}
              className={cn(
                "relative flex min-w-0 flex-col overflow-hidden rounded-[28px] border p-7 transition-[flex-grow,background-color,border-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                on ? "grow-[3.4] border-gold/40 bg-white/[0.07]" : "grow border-line-dark bg-white/[0.03] hover:bg-white/[0.05]",
              )}
              style={{ flexBasis: 0 }}
            >
              <h3 className="min-w-0">
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`sem-why-${i}`}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="flex w-full cursor-pointer flex-col items-start gap-4 text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none [&:focus-visible]:after:rounded-[28px] [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-gold"
                >
                  <span aria-hidden className={cn("font-display text-5xl tabular-nums transition-colors duration-500", on ? "text-gold" : "text-white/30")}>{pad(i + 1)}</span>
                  <span className={cn("leading-tight text-balance text-white transition-[font-size] duration-500", on ? "text-[clamp(1.5rem,2.2vw,2rem)]" : "text-lg")}>{item.title}</span>
                </button>
              </h3>
              <div
                id={`sem-why-${i}`}
                aria-hidden={!on}
                className={cn(
                  "mt-auto grid grid-cols-[minmax(0,1fr)_minmax(0,17rem)] items-end gap-6 transition-[opacity,translate] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                  on ? "translate-y-0 opacity-100 delay-200 duration-500" : "pointer-events-none translate-y-4 opacity-0 duration-200",
                )}
              >
                <p className="w-[min(32ch,100%)] min-w-[24ch] leading-relaxed text-pretty text-fog">{item.body}</p>
                <div aria-hidden className="w-68 [&>div]:aspect-[4/3.6]"><Panel /></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Stacked({ t }: Props) {
  const Panels = WHEEL_PANELS;
  return (
    <div className="container-page py-20 lg:py-28">
      <SeoHeading id="sem-why-title" heading={t.heading} />
      <ol className="mt-12 grid gap-6 sm:grid-cols-2">
        {t.items.map((item, i) => {
          const Panel = Panels[i];
          return (
            <li key={item.title} className="rounded-[28px] border border-line-dark bg-white/[0.03] p-6 sm:p-8">
              <span aria-hidden className="font-display text-3xl text-gold tabular-nums">{pad(i + 1)}</span>
              <h3 className="mt-3 text-2xl leading-tight text-balance text-white">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-pretty text-fog">{item.body}</p>
              <div aria-hidden className="mx-auto mt-6 max-w-sm"><Panel /></div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
