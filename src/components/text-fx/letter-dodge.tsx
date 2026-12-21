"use client";

import { motion, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, type RefObject } from "react";
import { splitWords } from "@/lib/split-text";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Offset = (x: number, y: number, reset?: boolean) => void;
type Registry = Map<HTMLSpanElement, Offset>;
const spring = { stiffness: 210, damping: 24, mass: 0.65 };

function Letter({ char, registry }: { char: string; registry: RefObject<Registry> }) {
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const rotate = useTransform(x, [-14, 14], [-6, 6]);

  return (
    <span
      className="inline-block"
      ref={(node) => {
        if (!node) return;
        const letters = registry.current;
        letters.set(node, (dx, dy, reset) => {
          if (reset) {
            x.jump(0);
            y.jump(0);
          } else {
            x.set(dx);
            y.set(dy);
          }
        });
        return () => { letters.delete(node); };
      }}
    >
      <motion.span className="inline-block" style={{ x, y, rotate }}>{char}</motion.span>
    </span>
  );
}

type Props = { text: string; className?: string; radius?: number };

export function LetterDodge({ text, className, radius = 120 }: Props) {
  const root = useRef<HTMLSpanElement>(null);
  const registry = useRef<Registry>(new Map());
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const container = root.current;
    if (!container || reduced) return;
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const letters = registry.current;
    let centers: { x: number; y: number; move: Offset }[] = [];
    let frame = 0;
    let pointer: PointerEvent | undefined;
    let dirty = true;

    function update() {
      frame = 0;
      if (!pointer) return;
      if (dirty) {
        centers = Array.from(letters, ([node, move]) => {
          const box = node.getBoundingClientRect();
          return { x: box.left + box.width / 2, y: box.top + box.height / 2, move };
        });
        dirty = false;
      }
      for (const { x, y, move } of centers) {
        const dx = x - pointer.clientX;
        const dy = y - pointer.clientY;
        const distance = Math.hypot(dx, dy);
        const force = distance < radius ? 14 * (1 - distance / radius) : 0;
        const angle = Math.atan2(dy, dx);
        move(force * Math.cos(angle), force * Math.sin(angle));
      }
    }

    function invalidate() {
      dirty = true;
      if (pointer && !frame) frame = requestAnimationFrame(update);
    }

    function track(event: PointerEvent) {
      if (!media.matches || event.pointerType === "touch") return;
      pointer = event;
      if (!frame) frame = requestAnimationFrame(update);
    }

    function clear() {
      pointer = undefined;
      letters.forEach((move) => move(0, 0, !media.matches));
      invalidate();
    }

    const observer = new ResizeObserver(invalidate);
    observer.observe(container);
    container.addEventListener("pointermove", track);
    container.addEventListener("pointerleave", clear);
    container.addEventListener("pointercancel", clear);
    media.addEventListener("change", clear);
    window.addEventListener("resize", invalidate);
    window.addEventListener("scroll", invalidate, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      container.removeEventListener("pointermove", track);
      container.removeEventListener("pointerleave", clear);
      container.removeEventListener("pointercancel", clear);
      media.removeEventListener("change", clear);
      window.removeEventListener("resize", invalidate);
      window.removeEventListener("scroll", invalidate);
      letters.forEach((move) => move(0, 0, true));
    };
  }, [radius, reduced, text]);

  return (
    <span ref={root} className={cn("block", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {splitWords(text).map(({ space, text: word, chars }, i) => space ? word : (
          <span key={i} className="inline-block whitespace-nowrap">
            {chars.map((char, j) => <Letter key={j} char={char} registry={registry} />)}
          </span>
        ))}
      </span>
    </span>
  );
}
