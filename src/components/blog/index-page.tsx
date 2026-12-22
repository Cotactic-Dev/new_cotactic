import { BrandHero } from "@/components/shared/brand-hero";
import type { BlogCopy } from "@/content/types";
import type { PostSummary } from "@/lib/blog-format";
import { PostList } from "./post-list";

/** Blog listing: BrandHero header, then the filterable, paginated list on paper. `active` preselects a category. */
export function BlogIndex({ t, posts, categories, active }: { t: BlogCopy; posts: PostSummary[]; categories: { slug: string; name: string }[]; active?: { slug: string; name: string } | null }) {
  return (
    <>
      <BrandHero id="blog-title" eyebrow={t.hero.eyebrow} lead={t.hero.title.lead} box={t.hero.title.box} tail={t.hero.title.tail} plain={active?.name}>
        <p>{t.hero.sub}</p>
      </BrandHero>

      <section aria-label={t.all} className="bg-paper py-16 lg:py-24">
        <div className="container-page">
          <PostList posts={posts} categories={categories} t={t} initial={active?.slug ?? ""} />
        </div>
      </section>
    </>
  );
}
