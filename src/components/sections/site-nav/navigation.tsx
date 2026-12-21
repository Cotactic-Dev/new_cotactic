"use client";

import { Menu, X } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Home } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export function NavHeader({ children }: { children: ReactNode }) {
  const header = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const node = header.current;
    if (!node) return;
    node.toggleAttribute("data-away", y > 80 && y > (scrollY.getPrevious() ?? y));
  });

  return (
    <header
      ref={header}
      className="fixed inset-x-2 top-3 z-50 mx-auto max-w-[1200px] overflow-hidden rounded-full border border-white/15 text-white shadow-[0_4px_24px_rgb(0_0_0/.08),0_0_1px_rgb(0_0_0/.12)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:data-away:-translate-y-[calc(100%+2rem)] focus-within:translate-y-0! has-open:translate-y-0! md:inset-x-4"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-full bg-navy/40 backdrop-blur-xl backdrop-brightness-65" />
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_-1px_1px_rgb(255_255_255/.25),inset_0_1px_1px_rgb(255_255_255/.25)]" />
      <div className="relative flex items-center justify-between px-4 py-2.5 md:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {children}
      </div>
    </header>
  );
}

export function MobileMenu({ t, children }: { t: Home["nav"]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => dialog.current?.close();
    desktop.addEventListener("change", close);
    return () => {
      desktop.removeEventListener("change", close);
      root.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-label={t.menuLabel}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="grid size-11 place-items-center rounded-full border border-white/15 bg-navy/40"
      >
        <Menu aria-hidden />
      </button>
      <dialog
        id="mobile-menu"
        ref={dialog}
        aria-label={t.menuLabel}
        className="fixed inset-x-2 top-22 bottom-auto mx-auto mt-0 max-h-[calc(100dvh-6.5rem)] w-auto max-w-none overflow-y-auto overscroll-contain rounded-[2rem] border border-white/15 bg-navy/80 text-white shadow-[inset_0_1px_1px_rgb(255_255_255/.25)] backdrop-blur-xl backdrop:bg-navy/25 md:inset-x-4"
        onClose={() => {
          setOpen(false);
          button.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) dialog.current?.close();
        }}
      >
        <div className="flex flex-col gap-4 px-5 pt-4 pb-7 md:px-7">
          <div className="flex justify-end">
            <button
              type="button"
              aria-label={t.closeLabel}
              className="grid size-11 place-items-center rounded-full border border-white/15 bg-navy/40"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden />
            </button>
          </div>
          <nav className="flex flex-col font-display text-3xl">
            {open && t.links.map(({ href, label }, index) => (
              <motion.a
                key={href}
                href={href}
                initial={reduce ? false : { y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.05, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-line-dark py-3 leading-snug motion-reduce:transform-none! motion-reduce:opacity-100!"
              >
                {label}
              </motion.a>
            ))}
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-4">{children}</div>
        </div>
      </dialog>
    </div>
  );
}
