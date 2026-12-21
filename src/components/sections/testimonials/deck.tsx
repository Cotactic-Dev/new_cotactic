"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useInView, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { holdScroll } from "@/components/shared/smooth-scroll";
import type { SectionProps } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { Testimonial } from "./testimonial";

type Props = SectionProps<"testimonials">;
const desktop = "(min-width: 64rem)";

function subscribe(update: () => void) {
  const media = window.matchMedia(desktop);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function TestimonialDeck(props: Props) {
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(desktop).matches, () => false);
  const reduced = usePrefersReducedMotion();
  return wide && !reduced ? <Stack {...props} /> : <Carousel {...props} />;
}

function Position({ current, count }: { current: number; count: number }) {
  return (
    <div className="flex items-center gap-5">
      <span className="font-display text-xl text-paper tabular-nums">
        {String(current + 1).padStart(2, "0")}
        <span className="mx-2 text-fog">/</span>
        {String(count).padStart(2, "0")}
      </span>
      <div aria-hidden className="flex gap-2">
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className={cn("size-2 rounded-full", i === current ? "bg-gold" : "bg-fog/50")} />
        ))}
      </div>
    </div>
  );
}

function Layer({ index, position, children }: { index: number; position: MotionValue<number>; children: ReactNode }) {
  // Each step holds the top card still before handing it off to the next.
  const depth = useTransform(position, value => index - value);
  const side = index % 2 ? -1 : 1;
  const stops = [-1, -0.5, -0.05, 0, 1, 2, 3, 4];
  const x = useTransform(depth, stops, [-84, -56, 0, 0, 2 * side, 4 * side, 5 * side, 6 * side].map(n => n + "%"));
  const y = useTransform(depth, stops, [-105, -72, 0, 0, 4, 7, 9, 11].map(n => n + "%"));
  const rotate = useTransform(depth, stops, [-24, -17, 0, 0, 4 * side, 3 * side, 2 * side, side]);
  const scale = useTransform(depth, [-1, 0, 4], [1, 1, 0.91]);
  const opacity = useTransform(depth, [-0.4, -0.1], [0, 1]);

  return (
    <motion.div className="relative col-start-1 row-start-1" style={{ x, y, rotate, scale, opacity, zIndex: -index }}>
      {children}
    </motion.div>
  );
}

function Stack({ t: { items } }: Props) {
  const target = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, { once: true, amount: 0.4 });
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
  const position = useTransform(scrollYProgress, [0, 0.92], [0, items.length - 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const top = useTransform(position, value => Math.floor(value + 0.6));
  const [current, setCurrent] = useState(0);
  useMotionValueEvent(top, "change", setCurrent);

  // Hold the page while each quote writes itself in, so a quick scroll can't skip past half a sentence.
  // Once per card, only scrolling down, released when the text finishes (or after a safety timeout).
  const done = useRef(new Set<number>());
  const held = useRef(new Set<number>());
  const holding = useRef<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const release = useCallback(() => {
    if (holding.current === null) return;
    holding.current = null;
    window.clearTimeout(timer.current);
    holdScroll(false);
  }, []);
  useEffect(() => release, [release]);
  useMotionValueEvent(position, "change", (value) => {
    const previous = position.getPrevious() ?? value;
    if (value <= previous || holding.current !== null) return;
    const index = Math.min(items.length - 1, Math.max(0, Math.round(value)));
    if (value < index - 0.05 || done.current.has(index) || held.current.has(index)) return;
    held.current.add(index);
    holding.current = index;
    holdScroll(true);
    timer.current = window.setTimeout(release, 4000);
  });
  const finish = (index: number) => {
    done.current.add(index);
    if (holding.current === index) window.setTimeout(release, 250);
  };

  return (
    <div ref={target} className="relative" style={{ height: `${100 + (items.length - 1) * 85}svh` }}>
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-clip">
        <motion.span
          aria-hidden
          style={{ y }}
          className="text-outline absolute -left-[10vw] top-0 font-display text-[85vw] leading-none text-paper/15 pointer-events-none"
        >“</motion.span>
        <div ref={stage} className="relative isolate grid w-[76%] max-w-[58rem]">
          {items.map((item, index) => (
            <Layer key={item.name} position={position} index={index}>
              <Testimonial item={item} gold={index === 2} active={visible && current === index} onDone={() => finish(index)} />
            </Layer>
          ))}
        </div>
        <div className="mt-[10svh]">
          <Position current={current} count={items.length} />
        </div>
      </div>
    </div>
  );
}

function Carousel({ t: { items, heading } }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  function move(index: number) {
    const row = track.current;
    if (row) row.scrollTo({ left: index * row.clientWidth });
  }

  return (
    <div className="mx-auto mt-12 max-w-[58rem]">
      <div
        ref={track}
        role="group"
        aria-label={heading}
        tabIndex={0}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth motion-reduce:scroll-auto [scrollbar-width:none]"
        onScroll={({ currentTarget: row }) => {
          const index = Math.round(row.scrollLeft / row.clientWidth);
          if (index !== current && items[index]) setCurrent(index);
        }}
        onKeyDown={event => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          move(current + (event.key === "ArrowLeft" ? -1 : 1));
        }}
      >
        {items.map((item, index) => (
          <div key={item.name} className="w-full shrink-0 snap-center px-1">
            <Testimonial item={item} gold={index === 2} />
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between">
        <div aria-live="polite" aria-atomic="true">
          <Position current={current} count={items.length} />
          <span className="sr-only">{items[current]?.name}</span>
        </div>
        <div className="flex gap-2">
          {[-1, 1].map(direction => {
            const index = current + direction;
            const Icon = direction < 0 ? ArrowLeft : ArrowRight;
            return (
              <button
                key={direction}
                type="button"
                disabled={!items[index]}
                aria-label={items[index]?.name ?? heading}
                onClick={() => move(index)}
                className="grid size-11 place-items-center rounded-full border border-line-dark text-paper enabled:hover:border-gold disabled:opacity-40"
              >
                <Icon aria-hidden className="size-5" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
