"use client";

import { useInView } from "motion/react";
import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./cases.module.css";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const desktopQuery = "(min-width: 64rem)";
function subscribe(update: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

type Props = { brands: string[]; label: string; children: ReactNode[] };

export function Cases({ brands, label, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { amount: 0.4 });
  const reduced = usePrefersReducedMotion();
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(desktopQuery).matches, () => true);
  const [active, setActive] = useState(0);

  return (
    <div ref={root} className={styles.cases} data-running={desktop && visible && !reduced}>
      <div role="tablist" aria-label={label} className="hidden border-b border-line-dark lg:flex">
        {brands.map((brand, index) => (
          <button
            key={brand}
            type="button"
            role="tab"
            id={`case-tab-${index}`}
            aria-controls={`case-panel-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            className="relative flex-1 cursor-pointer py-5 text-lg text-fog hover:text-white aria-selected:text-white"
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              const targets: Record<string, number> = {
                ArrowLeft: (index + brands.length - 1) % brands.length,
                ArrowRight: (index + 1) % brands.length,
                Home: 0,
                End: brands.length - 1,
              };
              const next = targets[event.key];
              if (next === undefined) return;
              event.preventDefault();
              setActive(next);
              document.getElementById(`case-tab-${next}`)?.focus();
            }}
          >
            {brand}
            {active === index && (
              <span
                aria-hidden
                className={cn(styles.timer, "absolute inset-x-0 bottom-0 h-px origin-left bg-gold")}
                onAnimationEnd={() => setActive((index + 1) % brands.length)}
              />
            )}
          </button>
        ))}
      </div>
      <div className="grid gap-6 pt-6">
        {children.map((panel, index) => (
          <div
            key={brands[index]}
            id={`case-panel-${index}`}
            role={desktop ? "tabpanel" : undefined}
            aria-labelledby={desktop ? `case-tab-${index}` : undefined}
            tabIndex={desktop ? 0 : undefined}
            className={cn("rounded-lg lg:col-start-1 lg:row-start-1 lg:min-h-96", active !== index && "lg:invisible")}
          >
            <div key={desktop && active === index ? "selected" : "rest"}>{panel}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
