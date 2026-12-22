"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import type { BlogCopy } from "@/content/types";
import type { PostSummary } from "@/lib/blog-format";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { CompactPost, FeaturedPost } from "./cards";

const PER_PAGE = 15; // 1 lead + 6 tiles beside it + 8 cards (2 rows of 4)
const SIDE = 6;

/**
 * Filter by category and page through the list in place (no navigation, like the old site's AJAX filter).
 * Every page opens magazine-style: its first article as the lead story, the next six as a 3×2 tile grid beside it (news-portal density), then rows of four.
 */
export function PostList({ posts, categories, t, initial = "" }: { posts: PostSummary[]; categories: { slug: string; name: string }[]; t: BlogCopy; initial?: string }) {
  const [filter, setFilter] = useState(initial);
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  const shown = filter ? posts.filter((p) => p.category?.slug === filter) : posts;
  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  const slice = shown.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const [first, ...others] = slice;
  const side = others.slice(0, SIDE);
  const rest = others.slice(SIDE);

  const go = (next: number) => {
    setPage(next);
    top.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  const choose = (slug: string) => {
    setFilter(slug);
    setPage(1);
  };

  const tabs = [{ slug: "", name: t.all }, ...categories];
  const key = `${filter}-${page}`;

  return (
    <div ref={top} className="scroll-mt-28">
      <div className="mb-8 flex items-end justify-between gap-6 lg:mb-10">
        {/* Section title with a short gold bar under it. */}
        <h2 className="relative pb-3 font-sans text-[clamp(1.75rem,3.4vw,3rem)] leading-tight font-semibold normal-case text-ink after:absolute after:bottom-0 after:left-0 after:h-1 after:w-14 after:rounded-full after:bg-gold">{t.latest}</h2>
        <span className="shrink-0 pb-1.5 text-sm text-stone tabular-nums">{t.count.replace("{n}", String(shown.length))}</span>
      </div>
      <div role="group" aria-label={t.hero.eyebrow} className="mb-12 flex flex-wrap items-center gap-2 border-b border-line pb-6 lg:mb-14">
        {tabs.map((tab) => {
          const on = filter === tab.slug;
          return (
            <button
              key={tab.slug || "all"}
              type="button"
              aria-pressed={on}
              onClick={() => choose(tab.slug)}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm transition-colors duration-300",
                on ? "text-navy" : "text-stone shadow-[inset_0_0_0_1px_var(--line)] hover:text-ink",
              )}
            >
              {on && <motion.span layoutId="blog-filter" className="absolute inset-0 -z-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{tab.name}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={key}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {first ? (
            <>
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                <div className={side.length ? "lg:col-span-5" : "lg:col-span-12"}>
                  <FeaturedPost post={first} t={t} />
                </div>
                {side.length > 0 && (
                  <ul className="grid grid-cols-2 content-start gap-x-4 gap-y-7 sm:grid-cols-3 lg:col-span-7">
                    {side.map((post, i) => (
                      <motion.li
                        key={post.id}
                        initial={reduce ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.08 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <CompactPost post={post} small />
                      </motion.li>
                    ))}
                  </ul>
                )}
              </div>
              {rest.length > 0 && (
                <ul className="mt-14 grid gap-x-5 gap-y-10 border-t border-line pt-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:pt-14">
                  {rest.map((post, i) => (
                    <motion.li
                      key={post.id}
                      initial={reduce ? false : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.05 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <CompactPost post={post} />
                    </motion.li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <p className="py-20 text-center text-stone">{t.empty}</p>
          )}
        </motion.div>
      </AnimatePresence>

      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-14 flex items-center justify-center gap-2">
          <button type="button" aria-label="Previous" disabled={page === 1} onClick={() => go(page - 1)} className="grid size-11 place-items-center rounded-full text-ink shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:bg-white disabled:opacity-30">
            <ChevronLeft aria-hidden className="size-4" />
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-current={n === page ? "page" : undefined}
              onClick={() => go(n)}
              className={cn(
                "grid size-11 place-items-center rounded-full text-sm tabular-nums transition-colors duration-300",
                n === page ? "bg-navy text-white" : "text-ink hover:bg-white",
              )}
            >
              {n}
            </button>
          ))}
          <button type="button" aria-label="Next" disabled={page === pages} onClick={() => go(page + 1)} className="grid size-11 place-items-center rounded-full text-ink shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:bg-white disabled:opacity-30">
            <ChevronRight aria-hidden className="size-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
