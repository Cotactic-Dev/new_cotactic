"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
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

let holdTimer: number | undefined;
/** Hold the page for `ms` (default 500), then let it scroll again. Re-calling restarts the hold. */
export function holdScrollFor(ms = 500) {
  if (performance.now() < navigatingUntil) return;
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
  const pathname = usePathname();

  // Client-side page change (e.g. the nav logo): Lenis keeps animating towards the old page's scroll target,
  // so the new page could open halfway down. Jump to the top (or to the hash target) at once.
  useEffect(() => {
    if (window.location.hash) return;
    instance?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  // A link to the page already open (no hash), such as the logo on the home page: glide back to the top.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      const here = (p: string) => p.replace(/\/$/, "");
      if (url.origin !== window.location.origin || url.hash || here(url.pathname) !== here(window.location.pathname)) return;
      event.preventDefault();
      if (instance) instance.scrollTo(0, { force: true });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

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
