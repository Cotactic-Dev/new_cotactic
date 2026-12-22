"use client";

import { motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * Service groups as a stack of sticky cards (lg+, motion allowed): each card rises from below tilted back
 * (rotateX → it reads as a trapezoid), flattens as it lands, and covers the one before, which shrinks and dims.
 *
 * Sticky elements report their stuck position, so progress is computed from the list's own (non-sticky) top
 * plus each card's slot: slot k lands when the page has scrolled k × (card height + gap) past the list top.
 */
type Stack = { scrollY: MotionValue<number>; metrics: { current: { top: number; step: number; vh: number; stick: number } }; on: boolean };

const StackContext = createContext<Stack | null>(null);

const STICK_REM = 0; // sticky top (rem), keep in sync with lg:top-0

function useDesktop() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 64rem)");
    const update = () => setOn(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return on;
}

export function ServiceStack({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);
  const metrics = useRef({ top: 0, step: 1, vh: 1, stick: 96 });
  const { scrollY } = useScroll();
  const desktop = useDesktop();
  const reduced = usePrefersReducedMotion();
  const on = desktop && !reduced;

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const measure = () => {
      const first = el.firstElementChild as HTMLElement | null;
      if (!first) return;
      const gap = parseFloat(getComputedStyle(first).marginBottom) || 0;
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      metrics.current = {
        top: el.getBoundingClientRect().top + window.scrollY,
        step: first.offsetHeight + gap,
        vh: window.innerHeight,
        stick: STICK_REM * rem,
      };
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <StackContext.Provider value={{ scrollY, metrics, on }}>
      <ol ref={list} className="container-page mt-16 space-y-24 lg:mt-24 lg:max-w-none lg:space-y-0 lg:px-0">
        {children}
      </ol>
    </StackContext.Provider>
  );
}

/** 0 while card `k` is still below the viewport, 1 once it has landed at the sticky top. */
function useLanding(k: number) {
  const stack = useContext(StackContext)!;
  return useTransform(stack.scrollY, (y) => {
    const { top, step, vh, stick } = stack.metrics.current;
    const screenTop = top + k * step - y;
    return Math.min(1, Math.max(0, (vh - screenTop) / (vh - stick)));
  });
}

// Each panel a step lighter (navy → the home hero's #163E71), so a rising panel reads clearly over the last.
const panelTones = ["lg:bg-[#0A2349]", "lg:bg-[#0F2D59]", "lg:bg-[#133766]", "lg:bg-[#163E71]"];

export function ServiceRow({ index, children }: { index: number; children: ReactNode }) {
  const stack = useContext(StackContext)!;
  const landing = useLanding(index);
  const covered = useLanding(index + 1);

  const rotateX = useTransform(landing, [0, 1], [32, 0]);
  const y = useTransform(landing, [0, 1], [80, 0]);
  const scale = useTransform(covered, [0, 1], [1, 0.92]);
  const shade = useTransform(covered, [0, 1], [0, 0.55]);

  return (
    <li
      className="lg:sticky lg:top-0 lg:h-svh"
      style={{ zIndex: index + 1, perspective: stack.on ? 1600 : undefined }}
    >
      <motion.div style={stack.on ? { scale, transformOrigin: "50% 0%" } : undefined} className="h-full">
        <motion.div
          style={stack.on ? { rotateX, y, transformOrigin: "50% 100%" } : undefined}
          className={cn("relative h-full lg:overflow-hidden", panelTones[index % panelTones.length])}
        >
          {/* Full-bleed panel, content in the page container, clear of the fixed nav. */}
          <div className="grid h-full items-center gap-9 lg:mx-auto lg:max-w-[82.5rem] lg:grid-cols-2 lg:gap-16 lg:px-10 lg:pt-24 lg:pb-10">
            {children}
          </div>
          {stack.on && <motion.div aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-navy" />}
        </motion.div>
      </motion.div>
    </li>
  );
}

export function HeadingUnderline() {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.4 });
  const reduced = usePrefersReducedMotion();

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 320 18"
      preserveAspectRatio="none"
      className="absolute inset-x-0 top-full h-[0.4em] w-full text-gold"
    >
      <motion.path
        d="M3 13 Q126 -3 315 7 Q220 6 151 15"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: visible || reduced ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.95, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}
