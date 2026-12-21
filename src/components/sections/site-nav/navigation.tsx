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
    node.toggleAttribute("data-scrolled", y > 80);
    node.toggleAttribute("data-away", y > 80 && y > (scrollY.getPrevious() ?? y));
  });

  return (
    <header
      ref={header}
      className="fixed inset-x-0 top-0 z-50 h-[72px] text-white data-scrolled:border-b data-scrolled:border-line-dark data-scrolled:bg-night/80 data-scrolled:backdrop-blur motion-safe:transition-transform motion-safe:duration-300 motion-safe:data-away:-translate-y-full focus-within:translate-y-0! has-open:translate-y-0!"
    >
      <div className="container-page flex h-full items-center justify-between">{children}</div>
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
        className="grid size-11 place-items-center"
      >
        <Menu aria-hidden />
      </button>
      <dialog
        id="mobile-menu"
        ref={dialog}
        aria-label={t.menuLabel}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-night text-white"
        onClose={() => {
          setOpen(false);
          button.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) dialog.current?.close();
        }}
      >
        <div className="container-page flex min-h-full flex-col pb-10">
          <div className="flex h-[72px] shrink-0 items-center justify-end">
            <button
              type="button"
              aria-label={t.closeLabel}
              className="grid size-11 place-items-center"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden />
            </button>
          </div>
          <nav className="my-auto flex flex-col py-8 font-display text-4xl">
            {open && t.links.map(({ href, label }, index) => (
              <motion.a
                key={href}
                href={href}
                initial={reduce ? false : { y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.05, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-line-dark py-4 leading-snug"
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
