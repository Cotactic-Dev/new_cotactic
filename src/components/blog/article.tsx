import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { localePath } from "@/content";
import type { BlogCopy, Locale } from "@/content/types";
import type { PostSummary } from "@/lib/blog-format";
import type { Post } from "@/lib/wp";
import { ReadingProgress, Share, Toc } from "./article-tools";
import { PostGrid, PostMeta } from "./cards";

/** One article: navy header, cover overlapping onto paper, sticky contents + share beside the body, related posts. */
export function Article({ post, summary, related, t, locale }: { post: Post; summary: PostSummary; related: PostSummary[]; t: BlogCopy; locale: Locale }) {
  return (
    <>
      <ReadingProgress />
      <header className="relative isolate bg-navy pb-40 text-white lg:pb-56">
        <div className="container-page max-w-5xl pt-36 lg:pt-44">
          <Reveal>
            <Link href={localePath(locale, "/blog/")} className="mb-8 inline-flex items-center gap-2 text-sm text-fog transition-colors hover:text-gold">
              <ArrowLeft aria-hidden className="size-4" />{t.back}
            </Link>
          </Reveal>
          <Reveal delay={0.05}><PostMeta post={summary} t={t} tone="dark" /></Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-5 font-sans text-[clamp(2rem,4.4vw,3.75rem)] normal-case leading-[1.15] font-semibold text-balance">{post.title}</h1>
          </Reveal>
          <Reveal delay={0.15}><p className="mt-5 max-w-3xl text-lg leading-relaxed text-fog">{post.excerpt}</p></Reveal>
          <Reveal delay={0.2}><p className="mt-6 text-sm text-fog">{t.by} {post.author}</p></Reveal>
        </div>
      </header>

      <div className="bg-paper pb-20 lg:pb-28">
        {post.cover && (
          <div className="container-page max-w-5xl">
            <Reveal y={40}>
              <Image
                src={post.cover.src}
                width={post.cover.width}
                height={post.cover.height}
                alt={post.cover.alt}
                priority
                sizes="(min-width: 1024px) 64rem, 92vw"
                className="-mt-32 aspect-[1200/630] w-full rounded-xl object-cover shadow-[0_30px_80px_rgb(4_25_54/.25)] lg:-mt-44"
              />
            </Reveal>
          </div>
        )}

        <div className="container-page mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 space-y-10">
              <Toc items={post.toc} label={t.toc} />
            </div>
          </aside>
          <article className="min-w-0 lg:col-span-8 lg:col-start-5">
            <div className="wp-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
            <div className="mt-14 border-t border-line pt-8">
              <Share label={t.share} copyLabel={t.copy} copiedLabel={t.copied} title={post.title} />
            </div>
          </article>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-mist py-20 lg:py-24">
          <div className="container-page">
            <h2 id="related-title" className="mb-10 font-sans normal-case text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-ink">{t.related}</h2>
            <PostGrid posts={related} t={t} />
          </div>
        </section>
      )}
    </>
  );
}
