"use client";

import { House, LayoutGrid, Menu, MessagesSquare, Newspaper } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ComponentType } from "react";
import { cn } from "@/lib/utils";

/** Event the "more" tab fires; MobileMenu listens and opens its drawer. */
export const OPEN_MENU_EVENT = "cotactic:open-menu";

type Tab = { label: string; href: string; icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>; match: (path: string) => boolean };

/**
 * Mobile/tablet bottom tab bar (below lg): home, services, a raised gold CTA in the middle, blog and "more"
 * (opens the menu drawer). Full width, navy glass, safe-area aware; slides away while scrolling down and
 * comes back on scroll up. The page reserves room for it with body padding (globals.css).
 */
export function TabBar({
  homeHref,
  homeLabel,
  services,
  blog,
  cta,
  moreLabel,
  label,
}: {
  homeHref: string;
  homeLabel: string;
  services: { label: string; href: string };
  blog: { label: string; href: string };
  cta: { label: string; href: string };
  moreLabel: string;
  label: string;
}) {
  const path = usePathname() ?? "/";
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      bar.current?.toggleAttribute("data-away", y > 120 && y > last + 2);
      if (y < last - 2) bar.current?.removeAttribute("data-away");
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const left: Tab[] = [
    { label: homeLabel, href: homeHref, icon: House, match: (p) => p === homeHref || p === homeHref.replace(/\/$/, "") },
    { label: services.label, href: services.href, icon: LayoutGrid, match: (p) => p.includes("/our-services") },
  ];
  const right: Tab[] = [{ label: blog.label, href: blog.href, icon: Newspaper, match: (p) => p.includes("/blog") }];

  const item = (t: Tab) => {
    const active = t.match(path);
    return (
      <a
        key={t.href}
        href={t.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex flex-col items-center justify-center gap-1 text-[0.6875rem] leading-none transition-colors",
          active ? "text-gold" : "text-white/65 hover:text-white",
        )}
      >
        <t.icon aria-hidden className="size-5" />
        <span className="max-w-full truncate px-1">{t.label}</span>
      </a>
    );
  };

  return (
    <nav
      ref={bar}
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy/85 pb-[env(safe-area-inset-bottom)] text-white shadow-[0_-10px_40px_rgb(0_0_0/.25)] backdrop-blur-[18px] backdrop-saturate-150 motion-safe:transition-transform motion-safe:duration-300 data-away:translate-y-full lg:hidden"
    >
      <div className="relative mx-auto grid h-16 max-w-xl grid-cols-5">
        {left.map(item)}
        <div className="relative flex flex-col items-center justify-end pb-2">
          <a
            href={cta.href}
            aria-label={cta.label}
            className="absolute -top-5 grid size-14 place-items-center rounded-full bg-gold text-navy shadow-[0_10px_24px_rgb(254_211_18/.35),0_0_0_5px_var(--navy)] transition-transform active:scale-95"
          >
            <MessagesSquare aria-hidden className="size-6" />
          </a>
          <span aria-hidden className="text-[0.6875rem] leading-none text-gold">{cta.label}</span>
        </div>
        {right.map(item)}
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(OPEN_MENU_EVENT))}
          className="flex flex-col items-center justify-center gap-1 text-[0.6875rem] leading-none text-white/65 transition-colors hover:text-white"
        >
          <Menu aria-hidden className="size-5" />
          <span>{moreLabel}</span>
        </button>
      </div>
    </nav>
  );
}
