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

/** "pinned": desktop scroll-scrubbed reel. "swipe": touch reel with scroll-snap. "static": reduced motion. */
function useReelMode(): "pinned" | "swipe" | "static" {
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(desktopQuery).matches, () => false);
  const reduced = usePrefersReducedMotion();
  if (reduced) return "static";
  return desktop ? "pinned" : "swipe";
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
  const animate = useReelMode() !== "static";
  return (
    <ul className="mt-16 grid grid-cols-3 divide-x divide-line-dark lg:mt-32">
      {metrics.map((metric) => (
        <li key={metric.label} className="px-1.5 text-[clamp(2rem,9vw,8.5rem)] whitespace-nowrap sm:px-3 [&_p]:text-[0.6875rem] [&_p]:whitespace-normal sm:[&_p]:text-sm lg:[&_p:first-of-type]:text-lg">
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
  /** Brand draws as an outline that fills as the slide arrives. */
  outline: boolean;
  compact: boolean;
};

function Slide({ item, position, index, active, outline, compact, objectiveLabel, channelLabel }: SlideProps) {
  const { brand, logo, objective, channels, metrics } = item;
  const clipPath = useTransform(position, [index - 0.65, index, index + 0.65], [
    "inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 100%)",
  ]);

  return (
    <article className={cn("relative isolate overflow-hidden rounded-xl bg-paper text-ink shadow-[0_40px_100px_-40px_rgb(0_0_0/.6)]", styles.slide, compact && styles.compact)}>
      <div aria-hidden className="pointer-events-none absolute -top-1/3 -right-[15%] -z-10 size-[70%] rounded-full bg-[radial-gradient(closest-side,rgb(254_211_18/.22),transparent)]" />
      <div className={cn("flex gap-4 sm:flex-row sm:items-center sm:gap-6", compact ? "flex-row items-center" : "flex-col")}>
        <Image {...logo} alt={logo.alt} sizes="72px" className={cn("shrink-0 rounded-full object-contain shadow-[0_0_0_1px_var(--line),0_8px_20px_-8px_rgb(4_25_54/.3)] sm:size-18", compact ? "size-12" : "size-16")} />
        <h3 className="relative w-fit text-[clamp(1.625rem,7vw,7.5rem)] uppercase sm:text-[min(5vw,11svh)]">
          <span className={outline ? "text-outline" : undefined}>{brand}</span>
          {outline && <motion.span aria-hidden className="absolute inset-0" style={{ clipPath }}>{brand}</motion.span>}
        </h3>
      </div>
      <dl className={cn("flex flex-wrap", compact ? "gap-2" : "gap-3")}>
        {[[objectiveLabel, objective], [channelLabel, channels]].map(([label, value]) => (
          <div key={label} className={cn("flex flex-wrap items-baseline gap-x-3 rounded-lg bg-mist", compact ? "px-3 py-1.5 text-sm" : "px-4 py-2")}>
            <dt className="text-sm text-stone">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <ul className={cn("grid gap-3 text-center sm:grid-cols-2", compact && "grid-cols-2", metrics.length === 3 && "lg:grid-cols-3", metrics.length === 4 && "lg:grid-cols-4")}>
        {metrics.map((metric, i) => (
          <li key={metric.label} className={cn(
            "flex flex-col justify-center rounded-lg px-2 py-6 text-6xl lg:py-[4svh]",
            compact && "py-3 text-[clamp(1.75rem,9vw,3rem)] [&_p]:mt-1.5 [&_p]:text-xs sm:[&_p]:text-sm",
            compact && i === 0 && "col-span-2",
            compact && i === metrics.length - 1 && metrics.length % 2 === 0 && "col-span-2",
            metrics.length === 4 ? "lg:text-[min(5vw,10svh)]" : "lg:text-[min(7vw,13svh)]",
            i === 0 ? "bg-gold text-ink" : "bg-navy text-white",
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

function CounterRow({ tag, active, count, scaleX, className, barClassName }: {
  tag: string; active: number; count: number; scaleX: MotionValue<number>; className: string; barClassName: string;
}) {
  return (
    <div className={cn("flex items-center gap-5", className)}>
      <p className="eyebrow">{tag}</p>
      <span className="font-display text-lg tabular-nums">
        <span className="text-gold">{counter(active + 1)}</span>/{counter(count)}
      </span>
      <div className={cn("h-px bg-line-dark", barClassName)}>
        <motion.div className="h-full origin-left bg-gold" style={{ scaleX }} />
      </div>
    </div>
  );
}

/** Shared reel state: position 0…count-1 from a 0→1 progress value. */
function useReel(progress: MotionValue<number>, count: number) {
  const position = useTransform(progress, [0, 1], [0, count - 1]);
  const scaleX = useTransform(progress, [0, 1], [1 / count, 1]);
  const current = useTransform(position, Math.round);
  const [active, setActive] = useState(0);
  useMotionValueEvent(current, "change", setActive);
  return { position, scaleX, active };
}

/** Desktop: vertical scroll scrubs a pinned horizontal reel. */
function PinnedReel({ cases, tag, ...labels }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, { amount: 0.55 });
  const count = cases.length;
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  const { position, scaleX, active } = useReel(scrollYProgress, count);
  const x = useTransform(position, (value) => `${-100 * value}%`);

  return (
    <div ref={root} className="relative" style={{ height: `${count * 100}svh` }}>
      <div ref={stage} className="sticky top-0 flex h-svh flex-col justify-center">
        <motion.div className="mx-auto flex w-[84vw]" style={{ x }}>
          {cases.map((item, index) => (
            <div key={item.brand} className="w-full shrink-0 px-[2vw]">
              <Slide {...labels} item={item} index={index} position={position} outline compact={false}
                active={visible && active === index} />
            </div>
          ))}
        </motion.div>
        <CounterRow tag={tag} active={active} count={count} scaleX={scaleX}
          className="absolute bottom-[4svh] left-[10vw]" barClassName="w-[16vw]" />
      </div>
    </div>
  );
}

/** Touch: native horizontal swipe with scroll-snap; the rail's scroll drives the same reel state. */
function SwipeReel({ cases, tag, ...labels }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, { amount: 0.3 });
  const count = cases.length;
  const { scrollXProgress } = useScroll({ container: rail });
  const { position, scaleX, active } = useReel(scrollXProgress, count);

  return (
    <div ref={stage} className="mt-14">
      <div
        ref={rail}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-[7vw] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cases.map((item, index) => (
          <div key={item.brand} className="w-[86vw] max-w-xl shrink-0 snap-center">
            <Slide {...labels} item={item} index={index} position={position} outline compact
              active={visible && active === index} />
          </div>
        ))}
      </div>
      <CounterRow tag={tag} active={active} count={count} scaleX={scaleX} className="container-page mt-6" barClassName="flex-1" />
    </div>
  );
}

/** Reduced motion: plain stacked cards. */
function StaticCases({ cases, tag, ...labels }: Props) {
  const still = useTransform(() => 0);
  return (
    <div className="container-page mt-14">
      <p className="eyebrow mb-6">{tag}</p>
      <div className="grid gap-8">
        {cases.map((item, index) => (
          <Slide key={item.brand} {...labels} item={item} index={index} position={still} outline={false} compact={false} active={false} />
        ))}
      </div>
    </div>
  );
}

export function Cases(props: Props) {
  const mode = useReelMode();
  if (mode === "pinned") return <PinnedReel {...props} />;
  if (mode === "swipe") return <SwipeReel {...props} />;
  return <StaticCases {...props} />;
}
