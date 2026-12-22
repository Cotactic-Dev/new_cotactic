"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

let instance: Lenis | null = null;
const blockedKeys = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Space", "Home", "End"]);
const blockKeys = (event: KeyboardEvent) => {
  if (blockedKeys.has(event.code) && !(event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)) {
    event.preventDefault();
  }
};

/** Briefly hold the page still (e.g. while a quote finishes writing itself). Wheel via Lenis, keys natively. */
export function holdScroll(hold: boolean) {
  if (hold) {
    instance?.stop();
    window.addEventListener("keydown", blockKeys);
  } else {
    instance?.start();
    window.removeEventListener("keydown", blockKeys);
  }
}

let holdTimer: number | undefined;
/** Hold the page for `ms` (default 500), then let it scroll again. Re-calling restarts the hold. */
export function holdScrollFor(ms = 500) {
  window.clearTimeout(holdTimer);
  holdScroll(true);
  holdTimer = window.setTimeout(() => holdScroll(false), ms);
}

/**
 * Weighted wheel/trackpad scrolling (Lenis). The window still scrolls natively underneath,
 * so `position: sticky` and Motion's `useScroll` keep working unchanged.
 *
 * - Touch keeps the platform's own scrolling (syncTouch off).
 * - Disabled entirely for prefers-reduced-motion.
 * - Anchor links are smoothed and honour each target's `scroll-margin-top`.
 * - autoToggle pauses Lenis while the page sets `overflow: hidden` (e.g. the mobile menu).
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const start = () => {
      lenis?.destroy();
      lenis = reduce.matches
        ? null
        : new Lenis({
            lerp: 0.085, // lower = heavier glide (default 0.1)
            wheelMultiplier: 0.9,
            syncTouch: false,
            anchors: true,
            autoToggle: true,
            autoRaf: true,
          });
      instance = lenis;
    };

    start();
    reduce.addEventListener("change", start);
    return () => {
      reduce.removeEventListener("change", start);
      lenis?.destroy();
      instance = null;
    };
  }, []);

  return null;
}
