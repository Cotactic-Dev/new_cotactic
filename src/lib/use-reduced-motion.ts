"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(query);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/**
 * Hydration-safe reduced-motion flag. Server render and the first client render both return `false`
 * (so SSR markup always matches), then it updates to the real preference. Use this instead of
 * motion's `useReducedMotion`, which reads the media query during the first client render and causes
 * hydration mismatches when reduced motion is on. Pair it with `motion-reduce:` CSS for no-flash fallbacks.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}
