import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/shared/button-link";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { LetterDodge } from "@/components/text-fx/letter-dodge";
import type { SectionProps } from "@/content/types";
import { cn } from "@/lib/utils";

type Post = SectionProps<"insights">["t"]["posts"][number];

function external(href: string) {
  return href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {};
}

/** Category + date · read time. */
function Meta({ post, locale }: { post: Post; locale: string }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone">
      <span className="rounded-full bg-gold px-2.5 py-1 font-medium text-navy">{post.category}</span>
      <span>
        {post.date} · <span className={locale === "th" ? "tracking-normal" : undefined}>{post.readTime}</span>
      </span>
    </p>
  );
}

/** Round arrow that fills gold when its card is hovered. */
function ReadArrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors duration-300 group-hover:border-gold group-hover:bg-gold",
        className,
      )}
    >
      <ArrowUpRight className="size-4 transition-transform duration-300 ease-[var(--ease-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </span>
  );
}

const card =
  "group relative flex h-full overflow-hidden rounded-xl border border-line bg-white transition-[box-shadow,translate] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10 focus-visible:-translate-y-1";
const zoom =
  "size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-expo)] motion-safe:group-hover:scale-[1.05]";

/** Article card: cover on top, meta, two-line title, arrow. */
function PostCard({ post, locale }: { post: Post; locale: string }) {
  return (
    <a href={post.href} {...external(post.href)} className={cn(card, "flex-col")}>
      <div className="aspect-[1200/630] overflow-hidden bg-mist">
        <Image {...post.image} alt={post.image.alt} sizes="(min-width: 1320px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 82vw" className={zoom} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Meta post={post} locale={locale} />
        <h3 className="mt-3 line-clamp-2 font-sans text-base leading-snug font-semibold normal-case text-ink lg:text-lg">{post.title}</h3>
        <div className="mt-auto flex items-center justify-between pt-5 text-sm text-stone">
          <span>{locale === "th" ? "อ่านบทความ" : "Read article"}</span>
          <ReadArrow />
        </div>
      </div>
    </a>
  );
}

export function Insights({ t, locale }: SectionProps<"insights">) {
  return (
    <Section id="insights" aria-labelledby="insights-title" className="bg-paper text-ink">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Reveal><p className="eyebrow mb-4 text-stone">{t.eyebrow}</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="insights-title" className="max-w-[22ch] text-[clamp(1.875rem,3.4vw,3.25rem)] text-ink">
              <LetterDodge text={t.heading} />
            </h2>
          </Reveal>
          <Reveal delay={0.16}><p className="mt-4 max-w-[60ch] text-stone">{t.sub}</p></Reveal>
        </div>
        <Reveal delay={0.2} className="shrink-0">
          <ButtonLink href={t.more.href} variant="ink">{t.more.label}</ButtonLink>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
      {/* Phones: a horizontal carousel only (y locked, so a vertical swipe scrolls the page, not the cards). */}
      <div className="mt-10 flex gap-4 max-sm:-mx-5 max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:overflow-x-auto max-sm:overflow-y-hidden max-sm:overscroll-x-contain max-sm:px-5 max-sm:pt-2 max-sm:pb-4 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
        {t.posts.map((post) => (
          <div key={post.title} className="h-full min-w-0 max-sm:w-[calc((100vw-2.25rem)/1.5)] max-sm:shrink-0 max-sm:snap-start">
            <PostCard post={post} locale={locale} />
          </div>
        ))}
      </div>
      </Reveal>
    </Section>
  );
}
