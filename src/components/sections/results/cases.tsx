"use client";

import Image from "next/image";
import { motion, useInView, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState, useSyncExternalStore } from "react";
import { NumberRoll } from "@/components/text-fx/number-roll";
import type { Home, Metric } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import styles from "./cases.module.css";

const desktopQuery = "(min-width: 64rem)";
function subscribe(update: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function useReelMotion() {
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(desktopQuery).matches, () => false);
  const reduced = usePrefersReducedMotion();
  return desktop && !reduced;
}

type Props = Pick<Home["results"], "cases" | "tag" | "objectiveLabel" | "channelLabel">;

function Figure({ metric, active, gold }: { metric: Metric; active?: boolean; gold?: boolean }) {
  return (
    <>
      <div className="font-display leading-none tabular-nums">
        {metric.text ? (
          <span className={active ? styles.reveal : undefined}>{metric.text}</span>
        ) : (
          <NumberRoll {...metric} active={active} suffixClassName={gold ? "text-ink" : "text-gold"} />
        )}
      </div>
      <p className="mt-3 text-base font-medium text-balance uppercase lg:text-lg">{metric.label}</p>
      <p className={cn("mt-1 text-sm sm:text-base", gold ? "text-ink" : "text-fog")}>{metric.note}</p>
    </>
  );
}

export function Stats({ metrics }: { metrics: Metric[] }) {
  const animate = useReelMotion();
  return (
    <ul className="mt-20 grid divide-y divide-line-dark sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-32">
      {metrics.map((metric) => (
        <li key={metric.label} className="px-3 py-8 text-[clamp(4rem,9vw,8.5rem)] sm:py-0">
          <Figure metric={metric} active={animate ? undefined : false} />
        </li>
      ))}
    </ul>
  );
}

type SlideProps = Pick<Props, "objectiveLabel" | "channelLabel"> & {
  item: Props["cases"][number];
  position: MotionValue<number>;
  index: number;
  active: boolean;
  pinned: boolean;
};

function Slide({ item, position, index, active, pinned, objectiveLabel, channelLabel }: SlideProps) {
  const { brand, logo, objective, channels, metrics } = item;
  const clipPath = useTransform(position, [index - 0.65, index, index + 0.65], [
    "inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 100%)",
  ]);

  return (
    <article className={cn("rounded-3xl border border-line-dark bg-navy-2", styles.slide)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <Image {...logo} alt={logo.alt} sizes="72px" className="size-16 shrink-0 rounded-2xl bg-paper object-contain sm:size-18" />
        <h3 className="relative w-fit text-[clamp(1.625rem,7vw,7.5rem)] uppercase sm:text-[min(5vw,11svh)]">
          <span className={pinned ? "text-outline" : undefined}>{brand}</span>
          {pinned && <motion.span aria-hidden className="absolute inset-0" style={{ clipPath }}>{brand}</motion.span>}
        </h3>
      </div>
      <dl className="flex flex-wrap gap-3">
        {[[objectiveLabel, objective], [channelLabel, channels]].map(([label, value]) => (
          <div key={label} className="flex flex-wrap items-baseline gap-x-3 rounded-3xl border border-line-dark px-4 py-2">
            <dt className="text-sm text-fog">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <ul className={cn("grid gap-3 text-center sm:grid-cols-2", metrics.length === 3 && "lg:grid-cols-3", metrics.length === 4 && "lg:grid-cols-4")}>
        {metrics.map((metric, i) => (
          <li key={metric.label} className={cn(
            "flex flex-col justify-center rounded-2xl px-2 py-6 text-6xl lg:py-[4svh]",
            metrics.length === 4 ? "lg:text-[min(5vw,10svh)]" : "lg:text-[min(7vw,13svh)]",
            i === 0 ? "bg-gold text-ink" : "border border-line-dark",
            metrics.length === 3 && i === 0 && "sm:col-span-2 lg:col-span-1",
          )}>
            <Figure metric={metric} active={active} gold={i === 0} />
          </li>
        ))}
      </ul>
    </article>
  );
}

function counter(value: number) {
  return String(value).padStart(2, "0");
}

export function Cases({ cases, tag, ...labels }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const pinned = useReelMotion();
  const visible = useInView(stage, { amount: 0.55 });
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  const count = cases.length;
  const position = useTransform(scrollYProgress, [0, 1], [0, count - 1]);
  const x = useTransform(position, (value) => `${-100 * value}%`);
  const scaleX = useTransform(scrollYProgress, [0, 1], [1 / count, 1]);
  const current = useTransform(position, Math.round);
  const [active, setActive] = useState(0);
  useMotionValueEvent(current, "change", setActive);

  return (
    <div ref={root} className="relative" style={pinned ? { height: `${count * 100}svh` } : undefined}>
      <div ref={stage} className={pinned ? "sticky top-0 flex h-svh flex-col justify-center" : "container-page mt-14"}>
        {!pinned && <p className="eyebrow mb-6">{tag}</p>}
        <motion.div className={pinned ? "mx-auto flex w-[84vw]" : "grid gap-8"} style={{ x: pinned ? x : 0 }}>
          {cases.map((item, index) => (
            <div key={item.brand} className={pinned ? "w-full shrink-0 px-[2vw]" : "min-w-0"}>
              <Slide {...labels} item={item} index={index} position={position} pinned={pinned}
                active={pinned && visible && active === index} />
            </div>
          ))}
        </motion.div>
        {pinned && (
          <div className="absolute bottom-[4svh] left-[10vw] flex items-center gap-5 motion-reduce:hidden">
            <p className="eyebrow">{tag}</p>
            <span className="font-display text-lg tabular-nums">
              <span className="text-gold">{counter(active + 1)}</span>/{counter(count)}
            </span>
            <div className="h-px w-[16vw] bg-line-dark">
              <motion.div className="h-full origin-left bg-gold" style={{ scaleX }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
