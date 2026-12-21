import { Reveal } from "@/components/shared/reveal";
import type { BlogCopy } from "@/content/types";
import type { PostSummary } from "@/lib/blog-format";
import { PostList } from "./post-list";

/** Blog listing: navy header, then the filterable, paginated list on paper. `active` preselects a category. */
export function BlogIndex({ t, posts, categories, active }: { t: BlogCopy; posts: PostSummary[]; categories: { slug: string; name: string }[]; active?: { slug: string; name: string } | null }) {
  return (
    <>
      <section aria-labelledby="blog-title" className="relative isolate overflow-hidden bg-navy text-white">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.05)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_30%_30%,#000_10%,transparent_65%)]" />
        <div className="container-page pt-40 pb-16 lg:pt-48 lg:pb-20">
          <Reveal><p className="eyebrow mb-5">{t.hero.eyebrow}</p></Reveal>
          <Reveal delay={0.08}>
            <h1 id="blog-title" className="max-w-[20ch] font-sans text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.1] font-semibold text-balance normal-case">
              {active ? active.name : t.hero.heading}
            </h1>
          </Reveal>
          <Reveal delay={0.14}><p className="mt-5 max-w-xl text-lg text-fog">{t.hero.sub}</p></Reveal>
        </div>
      </section>

      <section aria-label={t.all} className="bg-paper py-16 lg:py-24">
        <div className="container-page">
          <PostList posts={posts} categories={categories} t={t} initial={active?.slug ?? ""} />
        </div>
      </section>
    </>
  );
}
