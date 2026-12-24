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

/**
 * Set while an anchor link is gliding the page to its target (e.g. a "#contact" button). Sections that hold
 * the page on a step change (process, testimonials) must not stop that glide halfway, so holds are skipped.
 * Cleared on arrival, or after a few seconds in case the glide was interrupted by the user.
 */
let navigatingUntil = 0;
const startNavigation = () => { navigatingUntil = performance.now() + 4000; };
const endNavigation = () => { navigatingUntil = 0; };

/** True while an anchor link glide is in progress (stepped sections must let it pass). */
export const isAnchorGliding = () => performance.now() < navigatingUntil;

let holdTimer: number | undefined;
/** Hold the page for `ms` (default 500), then let it scroll again. Re-calling restarts the hold. */
export function holdScrollFor(ms = 500) {
  if (performance.now() < navigatingUntil) return;
  window.clearTimeout(holdTimer);
  holdScroll(true);
  holdTimer = window.setTimeout(() => holdScroll(false), ms);
}

/**
 * Glide the page to `y` (px from the top) — used by stepped sections to settle on a step once the user stops
 * scrolling. Never fights an anchor glide in progress. Returns false when it did nothing.
 */
export function glideTo(y: number, onComplete: () => void, duration = 0.7) {
  if (performance.now() < navigatingUntil) return false;
  if (instance) {
    instance.scrollTo(y, { duration, easing: (t) => 1 - Math.pow(1 - t, 3), onComplete });
  } else {
    window.scrollTo({ top: y, behavior: "smooth" });
    window.setTimeout(onComplete, duration * 1000 + 150);
  }
  return true;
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
            anchors: { onStart: startNavigation, onComplete: endNavigation },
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
