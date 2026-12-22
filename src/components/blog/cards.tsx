import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { BlogCopy } from "@/content/types";
import { fill, type PostSummary } from "@/lib/blog-format";
import { cn } from "@/lib/utils";

// Client-safe: no WordPress or i18n imports, so the filterable list can render these in the browser.
// Editorial look: borderless cards on paper; the branded navy covers carry the colour.

function DateLine({ post, t }: { post: PostSummary; t: BlogCopy }) {
  return (
    <>
      <time dateTime={post.date}>{post.dateLabel}</time>
      <span aria-hidden>·</span>
      <span>{fill(t.minutes, post.readMinutes)}</span>
    </>
  );
}

export function PostMeta({ post, t, tone = "light" }: { post: PostSummary; t: BlogCopy; tone?: "light" | "dark" }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-xs", tone === "dark" ? "text-fog" : "text-stone")}>
      {post.category && <span className="rounded-full bg-gold px-2.5 py-1 font-medium text-navy">{post.category.name}</span>}
      <DateLine post={post} t={t} />
    </p>
  );
}

function Cover({ post, sizes, className, chip = true }: { post: PostSummary; sizes: string; className?: string; chip?: boolean }) {
  return (
    <div className={cn("relative isolate aspect-[1200/630] overflow-hidden rounded-2xl bg-navy shadow-[0_14px_34px_-20px_rgb(4_25_54/.55)]", className)}>
      {post.cover && (
        <Image
          src={post.cover.src}
          width={post.cover.width}
          height={post.cover.height}
          alt={post.cover.alt}
          sizes={sizes}
          className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-expo)] motion-safe:group-hover:scale-[1.05]"
        />
      )}
      {chip && post.category && (
        <span className="absolute top-3 left-3 rounded-full bg-gold px-2.5 py-1 text-xs font-medium text-navy shadow-sm">{post.category.name}</span>
      )}
      {/* Arrow badge rises in on hover / keyboard focus. */}
      <span
        aria-hidden
        className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-gold text-navy opacity-0 shadow-sm transition-[opacity,translate] duration-500 ease-[var(--ease-expo)] motion-safe:translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        <ArrowUpRight className="size-4" />
      </span>
    </div>
  );
}

/** Title text with a gold underline that draws in on hover / focus. */
const underline =
  "bg-[linear-gradient(var(--color-gold),var(--color-gold))] bg-size-[0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-[var(--ease-expo)] group-hover:bg-size-[100%_2px] group-focus-visible:bg-size-[100%_2px]";

/** Grid card: cover (category chip on it), date line, title, excerpt. */
export function PostCard({ post, t }: { post: PostSummary; t: BlogCopy }) {
  return (
    <Link href={post.href} className="group flex h-full flex-col rounded-2xl outline-offset-4">
      <Cover post={post} sizes="(min-width: 1320px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw" />
      <div className="flex flex-1 flex-col px-1 pt-5">
        <p className="flex flex-wrap items-center gap-x-2 text-xs text-stone"><DateLine post={post} t={t} /></p>
        <h3 className="mt-2 line-clamp-2 font-sans text-lg leading-snug font-semibold normal-case text-ink">
          <span className={underline}>{post.title}</span>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone">{post.excerpt}</p>
      </div>
    </Link>
  );
}

/** Lead story: big cover, then meta, large title, excerpt. */
export function FeaturedPost({ post, t }: { post: PostSummary; t: BlogCopy }) {
  return (
    <Link href={post.href} className="group block rounded-3xl outline-offset-4">
      <Cover post={post} sizes="(min-width: 1024px) 540px, 92vw" chip={false} className="rounded-3xl" />
      <div className="mt-6 px-1">
        <PostMeta post={post} t={t} />
        <h3 className="mt-4 font-sans text-[clamp(1.5rem,2.1vw,2rem)] leading-tight font-semibold normal-case text-ink">
          <span className={underline}>{post.title}</span>
        </h3>
        <p className="mt-3 line-clamp-2 max-w-[62ch] leading-relaxed text-stone">{post.excerpt}</p>
      </div>
    </Link>
  );
}

/** Dense news-style card: cover, title, then date · category. `small` for the tiles beside the lead. */
export function CompactPost({ post, small = false }: { post: PostSummary; small?: boolean }) {
  return (
    <Link href={post.href} className="group flex h-full flex-col rounded-xl outline-offset-4">
      <Cover
        post={post}
        chip={false}
        sizes={small ? "(min-width: 1024px) 260px, (min-width: 640px) 30vw, 46vw" : "(min-width: 1320px) 300px, (min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"}
        className={small ? "rounded-xl [&>span:last-child]:size-8" : "rounded-xl"}
      />
      <h3 className={cn("mt-3 font-sans leading-snug font-semibold normal-case text-ink", small ? "line-clamp-3 text-sm" : "line-clamp-2 text-base lg:text-[1.0625rem]")}>
        <span className={underline}>{post.title}</span>
      </h3>
      <p className="mt-auto flex flex-wrap items-center gap-x-2 pt-2.5 text-xs text-stone">
        <time dateTime={post.date}>{post.dateLabel}</time>
        {post.category && (
          <>
            <span aria-hidden>·</span>
            <span className="font-medium text-navy">{post.category.name}</span>
          </>
        )}
      </p>
    </Link>
  );
}

export function PostGrid({ posts, t }: { posts: PostSummary[]; t: BlogCopy }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.id}><PostCard post={post} t={t} /></li>
      ))}
    </ul>
  );
}
