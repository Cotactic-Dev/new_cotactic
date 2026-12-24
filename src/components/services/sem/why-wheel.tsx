"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { glideTo, isAnchorGliding } from "@/components/shared/smooth-scroll";
import { SeoHeading } from "@/components/services/seo/parts";
import type { SemContent } from "@/content/types";
import { cn } from "@/lib/utils";
import { WHEEL_PANELS } from "./wheel-panels";

type Props = { t: SemContent["why"]; counter: string };

const query = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";
function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const pad = (n: number) => String(n).padStart(2, "0");
const fill = (counter: string, n: number, total: number) => counter.replace("{n}", pad(n)).replace("{total}", pad(total));

const STEP = 16; // degrees between two numbers on the dial
const R = 620; // dial radius (px)
const X = 150; // where the dial's rim sits, from the content box's left edge (px)
/** Scroll distance per item (svh). */
const PER_ITEM = 45;
/** A wheel gesture counts as finished after this many ms without wheel events. */
const QUIET_MS = 180;
/** Glide time (s) from one item to the next. */
const GLIDE_S = 0.65;

/**
 * "ทำไมต้อง COTACTIC" as a dial (lg+, motion allowed): a tall track with a sticky stage. Scrolling turns a large arc
 * at the left; the numbers 01-04 ride along it past a fixed gold marker, while the copy and the panel on the right
 * swap to the item at the marker. Motion values drive the dial (transform/opacity only); React state changes only
 * when the active item changes. One wheel gesture = one item (see "Stepping"); at the ends the wheel passes through,
 * and anchor jumps (e.g. "#contact") are never intercepted.
 * Below lg or with reduced motion: a plain stacked list.
 */
export function SemWhyWheel(props: Props) {
  const dial = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  return dial ? <Dial {...props} /> : <Stacked {...props} />;
}

function Dial({ t, counter }: Props) {
  const n = t.items.length;
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  // Continuous position 0..n-1; item k is at the marker for the k-th quarter of the track.
  const raw = useTransform(scrollYProgress, (p) => Math.min(n - 1, Math.max(0, p * n - 0.5)));
  const pos = useSpring(raw, { stiffness: 260, damping: 30, mass: 0.5 });
  const turn = useTransform(pos, (v) => -v * STEP);
  const [index, setIndex] = useState(0);
  const current = useRef(0);
  useMotionValueEvent(raw, "change", (v) => {
    const next = Math.round(v);
    if (next !== current.current) {
      current.current = next;
      setIndex(next);
    }
  });

  // Stepping (decorear-style "scroll to rotate"): while the stage is pinned, ONE wheel/trackpad gesture moves exactly
  // one item, gliding the page to that item's spot in the track. The rest of the gesture (trackpad inertia) is
  // absorbed until the wheel goes quiet. At 01 scrolling up, and at 04 scrolling down, the wheel passes through
  // natively, so the page never gets stuck; anchor glides (e.g. "#contact") and keyboard/scrollbar are untouched.
  const enter = useRef<(k: number) => void>(() => {});
  const prevP = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const before = prevP.current;
    prevP.current = p;
    // Scrolled into the pinned range (momentum included): settle on the first item coming down, the last going up.
    if (before <= 0 && p > 0 && p < 1) enter.current(0);
    else if (before >= 1 && p < 1 && p > 0) enter.current(n - 1);
  });

  useEffect(() => {
    let busy = false; // a step is gliding, or the gesture that caused it is still sending events
    let glideDone = true;
    let lastWheel = 0;
    let wasPinned = false;
    let quietTimer: number | undefined;
    let releaseTimer: number | undefined;

    const spot = (k: number) => {
      const el = track.current!;
      const range = el.offsetHeight - window.innerHeight;
      return el.getBoundingClientRect().top + window.scrollY + ((k + 0.5) / n) * range;
    };
    const armQuiet = () => {
      window.clearTimeout(quietTimer);
      quietTimer = window.setTimeout(() => { if (glideDone) busy = false; }, QUIET_MS);
    };
    const step = (k: number) => {
      busy = true;
      glideDone = false;
      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        glideDone = true;
        if (performance.now() - lastWheel >= QUIET_MS) busy = false;
        else armQuiet();
      };
      window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(done, GLIDE_S * 1000 + 200); // Lenis skips onComplete if interrupted
      if (!glideTo(spot(k), done, GLIDE_S)) { busy = false; glideDone = true; }
    };

    enter.current = (k) => {
      if (isAnchorGliding()) return;
      wasPinned = true;
      step(k);
    };

    const onWheel = (event: WheelEvent) => {
      const el = track.current;
      if (!el || event.ctrlKey || event.deltaY === 0 || isAnchorGliding()) return;
      const rect = el.getBoundingClientRect();
      const pinned = rect.top <= 2 && rect.bottom >= window.innerHeight - 2;
      if (!pinned) { wasPinned = false; return; }
      const now = performance.now();
      const quiet = now - lastWheel >= QUIET_MS;
      lastWheel = now;
      const dir = Math.sign(event.deltaY);
      const block = () => { event.preventDefault(); event.stopPropagation(); };

      if (!wasPinned) {
        wasPinned = true;
        if (!quiet) { block(); step(current.current); return; }
      }
      if (busy) { block(); armQuiet(); return; }
      const next = current.current + dir;
      if (next < 0 || next > n - 1) return; // first/last item: let the page leave the section
      block();
      step(next);
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    return () => {
      enter.current = () => {};
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.clearTimeout(quietTimer);
      window.clearTimeout(releaseTimer);
    };
  }, [n]);
  const Panels = WHEEL_PANELS;

  return (
    <div ref={track} className="relative" style={{ height: `${100 + n * PER_ITEM}svh` }}>
      <div className="sticky top-0 flex h-svh flex-col overflow-clip">
        <div className="container-page flex h-full flex-col pt-28 pb-8 xl:pt-32">
          <SeoHeading id="sem-why-title" heading={t.heading} />

          <div className="relative grid min-h-0 flex-1 grid-cols-12 items-center gap-8">
            {/* Dial: arc + ticks turn with the scroll; numbers ride the rim; the marker stays put. */}
            <div aria-hidden className="pointer-events-none absolute top-1/2 left-0 size-0">
              <motion.div className="absolute -translate-1/2" style={{ left: X - R, width: R * 2, height: R * 2, rotate: turn }}>
                <svg viewBox={`0 0 ${R * 2} ${R * 2}`} className="size-full overflow-visible">
                  <circle cx={R} cy={R} r={R} fill="none" stroke="currentColor" className="text-white/15" />
                  {Array.from({ length: 61 }, (_, k) => {
                    const a = ((k - 30) * 3 * Math.PI) / 180;
                    const long = k % 4 === 2;
                    const r1 = R - (long ? 18 : 9);
                    return (
                      <line
                        key={k}
                        x1={R + r1 * Math.cos(a)} y1={R + r1 * Math.sin(a)}
                        x2={R + R * Math.cos(a)} y2={R + R * Math.sin(a)}
                        stroke="currentColor"
                        className={long ? "text-white/35" : "text-white/15"}
                      />
                    );
                  })}
                </svg>
              </motion.div>
              <div className="absolute" style={{ left: X - R, top: 0 }}>
                {t.items.map((item, i) => <DialNumber key={item.title} i={i} pos={pos} active={i === index} />)}
              </div>
              <span className="absolute size-7 -translate-1/2 rounded-full border border-gold/70" style={{ left: X, top: 0 }} />
              <span className="absolute size-3 -translate-1/2 rounded-full bg-gold shadow-[0_0_18px_rgba(254,211,18,0.7)]" style={{ left: X, top: 0 }} />
            </div>

            {/* Copy for the item at the marker. */}
            <ol className="col-span-4 col-start-4 grid">
              {t.items.map((item, i) => (
                <li
                  key={item.title}
                  aria-hidden={i !== index}
                  className="col-start-1 row-start-1 transition-[opacity,translate] delay-75 duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] data-[inactive=true]:pointer-events-none data-[inactive=true]:opacity-0 data-[inactive=true]:delay-0 data-[inactive=true]:duration-200 data-[pos=after]:translate-y-6 data-[pos=before]:-translate-y-6"
                  data-inactive={i !== index}
                  data-pos={i < index ? "before" : i > index ? "after" : undefined}
                >
                  <h3 className="text-[clamp(1.5rem,2.3vw,2.25rem)] leading-tight text-balance text-white">{item.title}</h3>
                  <p className="mt-4 max-w-[46ch] leading-relaxed text-pretty text-fog">{item.body}</p>
                </li>
              ))}
            </ol>

            {/* Panel for the item at the marker. */}
            <div aria-hidden className="col-span-5 col-start-8 grid xl:col-span-5 xl:col-start-8">
              {Panels.map((Panel, i) => (
                <div
                  key={i}
                  className={cn(
                    "col-start-1 row-start-1 mx-auto w-full max-w-[30rem] transition-[opacity,scale,translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    i === index ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0",
                    i < index && "-translate-y-6",
                    i > index && "translate-y-6",
                  )}
                >
                  <Panel />
                </div>
              ))}
            </div>
          </div>

          <div aria-hidden className="flex items-center gap-5 text-sm text-fog">
            <span className="font-display text-white tabular-nums">{fill(counter, index + 1, n)}</span>
            <span className="relative h-px w-40 bg-white/15">
              <motion.span className="absolute inset-0 origin-left bg-gold" style={{ scaleX: scrollYProgress }} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DialNumber({ i, pos, active }: { i: number; pos: MotionValue<number>; active: boolean }) {
  const transform = useTransform(pos, (v) => {
    const a = (i - v) * STEP;
    const s = Math.max(0.55, 1 - (Math.abs(a) / STEP) * 0.4);
    return `rotate(${a}deg) translateX(${R}px) rotate(${-a}deg) translate(22px, -50%) scale(${s})`;
  });
  const opacity = useTransform(pos, (v) => Math.max(0, 1 - Math.abs(i - v) / 1.6));
  return (
    <motion.span
      style={{ transform, opacity }}
      className={cn("absolute top-0 left-0 origin-left font-display text-4xl tabular-nums transition-colors duration-300", active ? "text-gold" : "text-white")}
    >
      {pad(i + 1)}
    </motion.span>
  );
}

function Stacked({ t }: Props) {
  const Panels = WHEEL_PANELS;
  return (
    <div className="container-page py-20 lg:py-28">
      <SeoHeading id="sem-why-title" heading={t.heading} />
      <ol className="mt-12 grid gap-6 lg:grid-cols-2">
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
