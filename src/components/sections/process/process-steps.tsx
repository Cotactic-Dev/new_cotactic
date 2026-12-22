"use client";

import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { holdScrollFor } from "@/components/shared/smooth-scroll";
import { FlipLetters } from "@/components/text-fx/flip-letters";
import type { Home, Locale } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Props = { steps: Home["process"]["steps"]; children: ReactNode; locale: Locale };

const query = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";
function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const number = (value: number) => String(value).padStart(2, "0");

function StepCopy({ step }: { step: Props["steps"][number] }) {
  return (
    <>
      <h3 className="text-2xl lg:text-3xl">{step.title}</h3>
      <p className="mt-3 max-w-[52ch] font-light text-ink/75 lg:text-[1.0625rem]">{step.body}</p>
    </>
  );
}

function PinnedSteps({ children, steps, locale }: Props) {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
  const [index, setIndex] = useState(0);
  const current = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = Math.min(steps.length - 1, Math.floor(progress * steps.length));
    if (next !== current.current) {
      // Moving down to a new step holds the page for 500ms before it can scroll on.
      if (next > current.current) holdScrollFor(500);
      current.current = next;
      setIndex(next);
    }
  });

  return (
    <div ref={target} className="relative h-[420svh]">
      <div className="sticky top-0 grid h-svh grid-cols-12 items-center gap-6">
        <div className="relative col-span-4 pr-10">
          {children}
          <p aria-hidden className="mt-10 font-display text-3xl text-stone tabular-nums">
            <span className="text-5xl text-navy">{number(index + 1)}</span> / {number(steps.length)}
          </p>
          <div aria-hidden className="absolute inset-y-0 right-0 w-px bg-line">
            <motion.div className="h-full origin-top bg-gold" style={{ scaleY: scrollYProgress }} />
          </div>
        </div>
        <div className="col-span-8 min-w-0 pl-[3vw]">
          <div aria-hidden lang="en" className="font-display text-[clamp(4rem,10vw,10rem)] leading-none uppercase">
            <FlipLetters trigger="manual" text={steps[index].latin} />
          </div>
          <ol className="mt-8 grid">
            {steps.map((step, i) => (
              <li
                key={step.latin}
                className="col-start-1 row-start-1 data-[inactive=true]:pointer-events-none data-[inactive=true]:opacity-0 data-[inactive=true]:select-none"
                data-inactive={i !== index}
              >
                {locale === "th" && <span className="sr-only" lang="en">{step.latin}</span>}
                <StepCopy step={step} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export function ProcessSteps(props: Props) {
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  const reduced = usePrefersReducedMotion();
  if (desktop && !reduced) return <PinnedSteps {...props} />;

  return (
    <div className="pt-18 lg:pt-24">
      {props.children}
      <ol className="mt-12 divide-y divide-line border-t border-line">
        {props.steps.map((step, i) => (
          <li key={step.latin} className="py-10">
            <p className="font-display text-xl text-navy tabular-nums">{number(i + 1)}</p>
            <div lang="en" aria-hidden={props.locale === "en"} className="my-5 font-display text-[clamp(3rem,16vw,7rem)] leading-none uppercase">
              <FlipLetters text={step.latin} />
            </div>
            <StepCopy step={step} />
          </li>
        ))}
      </ol>
    </div>
  );
}
