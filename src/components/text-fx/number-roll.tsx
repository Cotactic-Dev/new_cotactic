"use client";

import { useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { graphemes } from "@/lib/split-text";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Props = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  active?: boolean;
  suffixClassName?: string;
  className?: string;
};

export function NumberRoll({ value, decimals = 0, prefix = "", suffix = "", active, suffixClassName = "text-gold", className }: Props) {
  const root = useRef<HTMLSpanElement>(null);
  const inView = useInView(root, { once: true, amount: 0.4 });
  const visible = active ?? inView;
  const reduced = usePrefersReducedMotion();
  const formatted = value.toFixed(decimals);

  // The underlying transform always holds the final digit, including before hydration.
  useEffect(() => {
    if (!visible || reduced || !root.current) return;
    const strips = root.current.querySelectorAll<HTMLElement>("[data-digit]");
    const animations = Array.from(strips, (strip, index) =>
      strip.animate([{ transform: "translateY(0)" }, { transform: strip.style.transform }], {
        duration: 1150,
        delay: (strips.length - index - 1) * 55,
        easing: "cubic-bezier(0.16,1,0.3,1)",
        fill: "backwards",
      }),
    );
    return () => animations.forEach((animation) => animation.cancel());
  }, [visible, reduced, formatted]);

  return (
    <span ref={root} className={cn("inline-block align-top tabular-nums", className)}>
      <span className="sr-only">{prefix}{formatted}{suffix}</span>
      <span aria-hidden className="flex leading-none">
        {prefix}
        {graphemes(formatted).map((char, index) =>
          /[0-9]/.test(char) ? (
            <span key={index} className="h-[1em] overflow-hidden text-center">
              <span data-digit className="block" style={{ transform: `translateY(-${char}em)` }}>
                {Array.from({ length: 10 }, (_, digit) => (
                  <span key={digit} className="block h-[1em]">{digit}</span>
                ))}
              </span>
            </span>
          ) : char,
        )}
        <span className={suffixClassName}>{suffix}</span>
      </span>
    </span>
  );
}
