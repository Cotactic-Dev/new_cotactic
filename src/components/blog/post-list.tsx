"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import type { BlogCopy } from "@/content/types";
import type { PostSummary } from "@/lib/blog-format";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { FeaturedPost, PostCard, SidePost } from "./cards";

const PER_PAGE = 9; // 1 lead + 2 side stories + 6 cards
const SIDE = 2;

/**
 * Filter by category and page through the list in place (no navigation, like the old site's AJAX filter).
 * Every page opens magazine-style: its first article as the lead story, the next two stacked beside it.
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
        <h2 className="font-sans text-[clamp(1.75rem,3.4vw,3rem)] leading-tight font-semibold normal-case text-ink">{t.latest}</h2>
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
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                <div className={side.length ? "lg:col-span-7" : "lg:col-span-12"}>
                  <FeaturedPost post={first} t={t} />
                </div>
                {side.length > 0 && (
                  <ul className="grid content-start gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-y-8">
                    {side.map((post, i) => (
                      <motion.li
                        key={post.id}
                        initial={reduce ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.08 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <SidePost post={post} t={t} />
                      </motion.li>
                    ))}
                  </ul>
                )}
              </div>
              {rest.length > 0 && (
                <ul className="mt-16 grid gap-x-6 gap-y-12 border-t border-line pt-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:pt-16">
                  {rest.map((post, i) => (
                    <motion.li
                      key={post.id}
                      initial={reduce ? false : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.05 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <PostCard post={post} t={t} />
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
