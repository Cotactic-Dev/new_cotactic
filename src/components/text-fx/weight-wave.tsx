"use client";

import { useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { splitWords } from "@/lib/split-text";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Props = { text: string; className?: string; displayFace?: boolean };

export function WeightWave(props: Props) {
  return <VariableLetters {...props} pressure={false} />;
}

export function VariableLetters({ text, className, pressure, displayFace }: Props & { pressure: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  const visible = useInView(root);
  const reduced = usePrefersReducedMotion();
  const resting = pressure ? 500 : 600;

  useEffect(() => {
    const node = root.current;
    if (!node || !visible || reduced) return;

    const letters = Array.from(node.querySelectorAll<HTMLElement>("[data-letter]"));
    const weights = letters.map(() => resting);
    const hover = window.matchMedia("(hover: hover)");
    let pointer: PointerEvent | null = null;
    function move(event: PointerEvent) {
      pointer = hover.matches && event.pointerType !== "touch" ? event : null;
    }
    function leave() {
      pointer = null;
    }
    if (pressure) {
      node.addEventListener("pointermove", move);
      node.addEventListener("pointerleave", leave);
      node.addEventListener("pointercancel", leave);
    }

    let frame: number;
    let previous = performance.now();
    function animate(time: number) {
      const blend = 1 - Math.exp(-Math.max(0, time - previous) / 90);
      previous = time;
      // Read all centers before changing any glyph metrics.
      const cursor = pointer;
      const boxes = cursor ? letters.map((letter) => letter.getBoundingClientRect()) : [];
      letters.forEach((letter, index) => {
        let weight = 500 + 200 * Math.sin(index * 0.8 - time * (pressure ? 0.001 : 0.0016));
        if (cursor) {
          const box = boxes[index];
          const distance = Math.hypot(cursor.clientX - box.x - box.width / 2, cursor.clientY - box.y - box.height / 2);
          weight = 200 + 500 * Math.max(0, 1 - distance / (box.height * 1.8));
        }
        weights[index] += (weight - weights[index]) * blend;
        // Cotactic has one weight. Thicken its outlines using the same pressure curve.
        if (displayFace) {
          const strength = Math.round((weights[index] - 200) / 5);
          letter.style.webkitTextStrokeColor = `color-mix(in srgb, currentColor ${strength}%, transparent)`;
        } else {
          letter.style.fontVariationSettings = `'wght' ${Math.round(weights[index])}`;
        }
        if (pressure) letter.style.transform = `scaleX(${1 + 0.08 * (weights[index] - 200) / 500})`;
      });
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
      node.removeEventListener("pointercancel", leave);
      for (const letter of letters) {
        letter.style.fontVariationSettings = "";
        letter.style.webkitTextStrokeColor = "";
        letter.style.transform = "";
      }
    };
  }, [visible, reduced, pressure, resting, text, displayFace]);

  return (
    <span ref={root} aria-label={text} className={cn("block font-sans", className)}
      style={{ fontVariationSettings: `'wght' ${resting}` }}>
      <span aria-hidden>
        {splitWords(text).map((word, i) => word.space ? word.text : (
          <span key={i} className="inline-block whitespace-nowrap">
            {word.chars.map((char, j) => (
              <span key={j} data-letter className="inline-block"
                style={displayFace ? { WebkitTextStroke: "0.025em transparent" } : undefined}>
                {char}
              </span>
            ))}
          </span>
        ))}
      </span>
    </span>
  );
}
