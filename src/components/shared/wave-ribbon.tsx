"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Props = {
  /** Words repeated along the ribbon, e.g. ["COTACTIC", "Digital Marketing"]; joined with the separator. */
  words: string[];
  separator?: string;
  /** Section background (any CSS colour). */
  background?: string;
  /** Ribbon and text colours. */
  ribbon?: string;
  ink?: string;
  /** Pixels (in SVG units) the text travels per second; negative runs right to left. */
  speed?: number;
  className?: string;
};

// Wave drawn in a 1200×520 box, starting and ending off-canvas so the ribbon bleeds past both edges.
const PATH = "M -320 260 Q -160 160 0 260 T 320 260 T 640 260 T 960 260 T 1280 260 T 1600 260";
const FONT = 46;

/**
 * Decorative divider: a thick brand-gold ribbon waving across the section with text sliding along it.
 * Height follows the reference: max(229px, 14.5vw), 180px below lg. Purely visual (aria-hidden).
 */
export function WaveRibbon({
  words,
  separator = "✦",
  background = "var(--paper)",
  ribbon = "var(--gold)",
  ink = "var(--navy)",
  speed = 60,
  className,
}: Props) {
  const id = useId().replace(/:/g, "");
  const reduced = usePrefersReducedMotion();
  // Non-breaking spaces: SVG collapses ordinary trailing spaces, which would glue the runs together.
  const gap = "\u00A0";
  const unit = `${words.join(`${gap}${separator}${gap}`)}${gap}${separator}${gap}`;
  const measure = useRef<SVGTextElement>(null);
  const textPath = useRef<SVGTextPathElement>(null);
  const root = useRef<HTMLElement>(null);
  const [unitLength, setUnitLength] = useState(0);
  const [copies, setCopies] = useState(4);

  // Measure one "word ✦ word ✦" run once the font is in, then repeat it enough to cover the path plus one run.
  useLayoutEffect(() => {
    const run = () => {
      const length = measure.current?.getComputedTextLength() ?? 0;
      if (!length) return;
      const path = document.getElementById(`wave-${id}`) as SVGPathElement | null;
      const total = path?.getTotalLength() ?? 2400;
      setUnitLength(length);
      setCopies(Math.ceil(total / length) + 2);
    };
    run();
    document.fonts?.ready.then(run);
  }, [id, unit]);

  // Slide the text along the path; loops seamlessly by one run; pauses off-screen.
  useEffect(() => {
    if (reduced || !unitLength || !speed) return;
    let frame = 0;
    let last = 0;
    let offset = -unitLength;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    if (root.current) observer.observe(root.current);
    const tick = (time: number) => {
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 0;
      last = time;
      if (visible) {
        offset += speed * dt;
        if (offset > 0) offset -= unitLength;
        if (offset < -unitLength) offset += unitLength;
        textPath.current?.setAttribute("startOffset", String(offset));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [reduced, unitLength, speed]);

  return (
    <section
      ref={root}
      aria-hidden
      style={{ backgroundColor: background }}
      className={cn("relative z-10 h-[max(229px,14.5vw)] overflow-hidden max-lg:h-[180px]", className)}
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 max-lg:w-[780px]">
        <svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid meet" className="block w-full overflow-visible">
          <path id={`wave-${id}`} d={PATH} fill="none" stroke={ribbon} strokeWidth={86} strokeLinecap="round" strokeLinejoin="round" />
          <text ref={measure} className="font-display uppercase" style={{ fontSize: FONT, letterSpacing: 2 }} visibility="hidden">{unit}</text>
          <text className="font-display uppercase" style={{ fontSize: FONT, letterSpacing: 2 }} fill={ink} dominantBaseline="central">
            <textPath ref={textPath} href={`#wave-${id}`} startOffset={unitLength ? -unitLength : 0}>
              {unit.repeat(copies)}
            </textPath>
          </text>
        </svg>
      </div>
    </section>
  );
}
