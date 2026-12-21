import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { localePath } from "@/content";
import type { BlogCopy, Locale } from "@/content/types";
import { cn } from "@/lib/utils";
import type { Category, Post } from "@/lib/wp";
import { FeaturedPost, PostGrid } from "./cards";

/** Blog listing (all articles or one category): navy header with category tabs, featured + grid on paper. */
export function BlogIndex({ t, locale, posts, categories, active }: { t: BlogCopy; locale: Locale; posts: Post[]; categories: Category[]; active: Category | null }) {
  const [first, ...rest] = posts;
  const tabs = [{ slug: "", name: t.all, href: localePath(locale, "/blog/") }, ...categories.map((c) => ({ slug: c.slug, name: c.name, href: localePath(locale, `/blog/category/${c.slug}/`) }))];

  return (
    <>
      <section aria-labelledby="blog-title" className="relative isolate overflow-hidden bg-navy text-white">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.05)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_30%_30%,#000_10%,transparent_65%)]" />
        <div className="container-page pt-40 pb-14 lg:pt-48 lg:pb-16">
          <Reveal><p className="eyebrow mb-5">{active ? t.hero.eyebrow : t.hero.eyebrow}</p></Reveal>
          <Reveal delay={0.08}>
            <h1 id="blog-title" className="max-w-[20ch] font-sans normal-case text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.1] font-semibold text-balance">
              {active ? active.name : t.hero.heading}
            </h1>
          </Reveal>
          <Reveal delay={0.14}><p className="mt-5 max-w-xl text-lg text-fog">{t.hero.sub}</p></Reveal>
          <Reveal delay={0.2}>
            <nav aria-label={t.hero.eyebrow} className="mt-12 flex flex-wrap gap-2">
              {tabs.map((tab) => {
                const on = (active?.slug ?? "") === tab.slug;
                return (
                  <Link
                    key={tab.slug || "all"}
                    href={tab.href}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm transition-colors duration-300",
                      on ? "bg-gold text-navy" : "text-white/80 shadow-[inset_0_0_0_1px_var(--line-dark)] hover:bg-white/10",
                    )}
                  >
                    {tab.name}
                  </Link>
                );
              })}
            </nav>
          </Reveal>
        </div>
      </section>

      <section aria-label={active?.name ?? t.all} className="bg-paper py-16 lg:py-24">
        <div className="container-page">
          {first ? (
            <>
              <Reveal><FeaturedPost post={first} t={t} locale={locale} /></Reveal>
              {rest.length > 0 && <div className="mt-5"><PostGrid posts={rest} t={t} locale={locale} /></div>}
            </>
          ) : (
            <p className="py-20 text-center text-stone">{t.empty}</p>
          )}
        </div>
      </section>
    </>
  );
}
