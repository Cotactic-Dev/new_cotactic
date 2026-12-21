import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { BlogCopy } from "@/content/types";
import { fill, type PostSummary } from "@/lib/blog-format";
import { cn } from "@/lib/utils";

// Client-safe: no WordPress or i18n imports, so the filterable list can render these in the browser.

export function PostMeta({ post, t, tone = "light" }: { post: PostSummary; t: BlogCopy; tone?: "light" | "dark" }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-xs", tone === "dark" ? "text-fog" : "text-stone")}>
      {post.category && <span className="rounded-full bg-gold px-2.5 py-1 font-medium text-navy">{post.category.name}</span>}
      <time dateTime={post.date}>{post.dateLabel}</time>
      <span aria-hidden>·</span>
      <span>{fill(t.minutes, post.readMinutes)}</span>
    </p>
  );
}

function Cover({ post, sizes, className }: { post: PostSummary; sizes: string; className?: string }) {
  return (
    <div className={cn("relative aspect-[1200/630] overflow-hidden bg-mist", className)}>
      {post.cover && (
        <Image
          src={post.cover.src}
          width={post.cover.width}
          height={post.cover.height}
          alt={post.cover.alt}
          sizes={sizes}
          className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-expo)] motion-safe:group-hover:scale-[1.04]"
        />
      )}
    </div>
  );
}

const card =
  "group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-[box-shadow,translate] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10";

/** Grid card: cover, meta, title, excerpt. */
export function PostCard({ post, t }: { post: PostSummary; t: BlogCopy }) {
  return (
    <Link href={post.href} className={card}>
      <Cover post={post} sizes="(min-width: 1320px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw" />
      <div className="flex flex-1 flex-col p-6">
        <PostMeta post={post} t={t} />
        <h3 className="mt-3 line-clamp-2 font-sans text-lg leading-snug font-semibold normal-case text-ink">{post.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone">{post.excerpt}</p>
        <span className="mt-auto flex items-center justify-between pt-6 text-sm font-medium text-navy">
          {t.read}
          <span aria-hidden className="grid size-9 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-gold group-hover:bg-gold">
            <ArrowUpRight className="size-4" />
          </span>
        </span>
      </div>
    </Link>
  );
}

/** Wide highlight card: cover left, text right. */
export function FeaturedPost({ post, t }: { post: PostSummary; t: BlogCopy }) {
  return (
    <Link href={post.href} className={cn(card, "lg:grid lg:grid-cols-12")}>
      {/* Cover keeps its 1200:630 ratio (no cropping); if the text runs taller, the cell fills with navy like the covers. */}
      <div className="grid place-items-center bg-navy lg:col-span-7">
        <Cover post={post} sizes="(min-width: 1024px) 760px, 92vw" className="w-full" />
      </div>
      <div className="flex flex-col p-6 lg:col-span-5 lg:p-8 xl:p-10">
        <PostMeta post={post} t={t} />
        <h2 className="mt-4 font-sans text-[clamp(1.5rem,2.4vw,2.125rem)] leading-tight font-semibold normal-case text-ink">{post.title}</h2>
        <p className="mt-4 line-clamp-4 leading-relaxed text-stone lg:line-clamp-3">{post.excerpt}</p>
        <span className="btn-ink mt-auto self-start max-lg:mt-8">{t.read}</span>
      </div>
    </Link>
  );
}

export function PostGrid({ posts, t }: { posts: PostSummary[]; t: BlogCopy }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.id}><PostCard post={post} t={t} /></li>
      ))}
    </ul>
  );
}
