import { ArrowUpRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { localePath } from "@/content";
import type { BlogCopy, Locale } from "@/content/types";
import { fill, type PostSummary } from "@/lib/blog-format";
import type { Post } from "@/lib/wp";
import { ReadingProgress, Share, Toc } from "./article-tools";

/**
 * One article, laid out like the live cotactic.com post: navy header with the cover beside the title,
 * then three columns: sticky contents | body | sticky sidebar (consult CTA + related posts).
 */
export function Article({ post, summary, related, t, locale }: { post: Post; summary: PostSummary; related: PostSummary[]; t: BlogCopy; locale: Locale }) {
  return (
    <>
      <ReadingProgress />
      <header className="bg-[linear-gradient(180deg,#041936_0%,#163E71_100%)] text-white">
        <div className="container-page grid items-center gap-10 pt-32 pb-14 lg:grid-cols-12 lg:gap-12 lg:pt-40 lg:pb-20">
          {post.cover && (
            <Reveal className="lg:order-1 lg:col-span-5">
              <Image
                src={post.cover.src}
                width={post.cover.width}
                height={post.cover.height}
                alt={post.cover.alt}
                priority
                sizes="(min-width: 1024px) 34rem, 92vw"
                className="aspect-[1200/630] w-full rounded-2xl object-cover shadow-[0_24px_60px_-20px_rgb(0_0_0/.6)] ring-1 ring-white/10"
              />
            </Reveal>
          )}
          <div className="lg:order-2 lg:col-span-7">
            <Reveal delay={0.05}>
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-fog">
                <Link href={localePath(locale, "/blog/")} className="transition-colors hover:text-gold">{t.back}</Link>
                {post.category && (
                  <>
                    <ChevronRight aria-hidden className="size-3.5 opacity-60" />
                    <Link href={localePath(locale, `/blog/category/${post.category.slug}/`)} className="transition-colors hover:text-gold">{post.category.name}</Link>
                  </>
                )}
              </nav>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-5 font-sans text-[clamp(1.875rem,3.4vw,3rem)] leading-[1.2] font-semibold normal-case text-balance">{post.title}</h1>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-7 flex flex-wrap items-center gap-2 text-xs text-fog">
                {summary.category && <li className="rounded-full bg-gold px-3 py-1.5 font-medium text-navy">{summary.category.name}</li>}
                <li className="rounded-full bg-white/8 px-3 py-1.5 ring-1 ring-white/10">{t.by} {post.author}</li>
                <li className="rounded-full bg-white/8 px-3 py-1.5 ring-1 ring-white/10">{fill(t.minutes, summary.readMinutes)}</li>
                <li className="rounded-full bg-white/8 px-3 py-1.5 ring-1 ring-white/10"><time dateTime={summary.date}>{summary.dateLabel}</time></li>
              </ul>
            </Reveal>
          </div>
        </div>
      </header>

      <div className="bg-paper py-14 lg:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              <Toc items={post.toc} label={t.toc} />
            </div>
          </aside>

          <article className="min-w-0 lg:col-span-6">
            <div className="wp-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
            <div className="mt-14 border-t border-line pt-8">
              <Share label={t.share} copyLabel={t.copy} copiedLabel={t.copied} title={post.title} />
            </div>
          </article>

          <aside className="lg:col-span-3">
            <div className="space-y-10 lg:sticky lg:top-28">
              <ConsultCard t={t.cta} />
              {related.length > 0 && (
                <section aria-labelledby="related-title">
                  <h2 id="related-title" className="mb-5 font-sans text-lg font-semibold normal-case text-ink">{t.related}</h2>
                  <ul className="divide-y divide-line">
                    {related.map((p) => (
                      <li key={p.id} className="py-4 first:pt-0 last:pb-0"><RelatedPost post={p} /></li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

/** Navy consult card: question, promise, gold button to the contact form at the bottom of the page. */
function ConsultCard({ t }: { t: BlogCopy["cta"] }) {
  return (
    <div className="relative isolate overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#041936_0%,#163E71_100%)] p-6 text-white shadow-[0_20px_44px_-24px_rgb(4_25_54/.8)]">
      <div aria-hidden className="absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-gold/25 blur-3xl" />
      <p className="font-sans text-[1.375rem] leading-snug font-semibold text-balance text-gold">{t.title}</p>
      <p className="mt-2 text-white/80">{t.sub}</p>
      <a href="#contact" className="btn-cotactic mt-6 w-full justify-center">{t.button}</a>
    </div>
  );
}

/** Sidebar related post: small cover beside a three-line title. */
function RelatedPost({ post }: { post: PostSummary }) {
  return (
    <Link href={post.href} className="group grid grid-cols-[7.5rem_1fr] items-start gap-3.5">
      <div className="relative aspect-[1200/630] overflow-hidden rounded-lg bg-navy">
        {post.cover && (
          <Image src={post.cover.src} width={post.cover.width} height={post.cover.height} alt={post.cover.alt} sizes="120px"
            className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.06]" />
        )}
      </div>
      <div className="min-w-0">
        <p className="line-clamp-3 text-sm leading-snug font-medium text-ink transition-colors group-hover:text-navy-2">{post.title}</p>
        <p className="mt-1.5 flex items-center gap-1 text-xs text-stone">
          {post.dateLabel}
          <ArrowUpRight aria-hidden className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
        </p>
      </div>
    </Link>
  );
}
