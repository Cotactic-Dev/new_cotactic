import snapshot from "@/content/blog/snapshot.json";
import type { Locale } from "@/content/types";
import { formatDate, type PostSummary } from "./blog-format";

/**
 * Blog data from WordPress (the CMS that stays at cotactic.com).
 *
 * - Mockup: reads src/content/blog/snapshot.json (refresh with `node scripts/wp-snapshot.mjs`).
 * - Production: set WP_API_URL (e.g. https://cotactic.com) and the same functions call the
 *   WP REST API (Polylang `lang` param), cached and revalidated every 5 minutes.
 * Both paths use the REST response shape, so normalising is shared.
 */

export type Category = { id: number; slug: string; name: string; count: number };

export type Post = {
  id: number;
  slug: string;
  date: string; // ISO
  title: string;
  excerpt: string; // plain text
  description: string; // SEO description (Yoast), falls back to the excerpt
  html: string; // article body, cleaned (see clean())
  toc: { id: string; text: string }[];
  readMinutes: number;
  author: string;
  category: Category | null;
  cover: { src: string; width: number; height: number; alt: string } | null;
};

type RawPost = (typeof snapshot)["th"]["posts"][number];

export type { PostSummary };

const API = process.env.WP_API_URL?.replace(/\/$/, "");
const REVALIDATE = 300;

async function wp<T>(path: string): Promise<T> {
  const res = await fetch(`${API}/wp-json/wp/v2/${path}`, { next: { revalidate: REVALIDATE, tags: ["wp"] } });
  if (!res.ok) throw new Error(`WordPress ${res.status}: ${path}`);
  return res.json() as Promise<T>;
}

const entities: Record<string, string> = { "&amp;": "&", "&#038;": "&", "&#8217;": "’", "&#8216;": "‘", "&#8220;": "“", "&#8221;": "”", "&#8211;": "–", "&#8212;": "—", "&hellip;": "…", "&#8230;": "…", "&nbsp;": " ", "&quot;": '"', "&#039;": "'" };
const decode = (s: string) => s.replace(/&[#\w]+;/g, (e) => entities[e] ?? e);
const text = (html: string) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

/** Link back into this site: cotactic.com/blog/x → /blog/x/ (or /en/blog/x/). */
function localiseLinks(html: string, locale: Locale) {
  const prefix = locale === "th" ? "" : "/en";
  return html.replace(/href="https?:\/\/(?:www\.)?cotactic\.com(?:\/en)?\/blog\/([^"#?]*)/g, (_, rest: string) => {
    const path = rest.replace(/\/?$/, rest ? "/" : "");
    return `href="${prefix}/blog/${path}`;
  });
}

/** Drop plugin markers, give every h2 an id for the table of contents, lazy-load images. */
function clean(html: string, locale: Locale) {
  const toc: Post["toc"] = [];
  let body = html.replace(/<div id="bsf_rt_marker"><\/div>/g, "");
  body = body.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (_, attrs: string, inner: string) => {
    const id = `s-${toc.length + 1}`;
    toc.push({ id, text: text(inner) });
    return `<h2${attrs.replace(/\sid="[^"]*"/, "")} id="${id}">${inner}</h2>`;
  });
  body = body.replace(/<img(?![^>]*loading=)/g, '<img loading="lazy" decoding="async"');
  return { html: localiseLinks(body, locale), toc };
}

function normalise(raw: RawPost, categories: Category[], locale: Locale): Post {
  const media = raw._embedded?.["wp:featuredmedia"]?.[0];
  const { html, toc } = clean(raw.content.rendered, locale);
  const plain = text(raw.content.rendered);
  // Thai has no spaces between words: count characters (~1,400 per minute) instead of words (~220).
  const readMinutes = Math.max(1, Math.round(locale === "th" ? plain.length / 1400 : plain.split(" ").length / 220));
  const excerpt = text(raw.excerpt.rendered).replace(/\s*\[…\]$/, "…");
  return {
    id: raw.id,
    slug: decodeURIComponent(raw.slug),
    date: raw.date,
    title: text(raw.title.rendered),
    excerpt,
    description: raw.yoast_head_json?.description || excerpt,
    html,
    toc,
    readMinutes,
    author: (raw._embedded?.author?.[0] as { name?: string } | undefined)?.name ?? "Cotactic Media",
    category: categories.find((c) => raw.categories.includes(c.id)) ?? null,
    cover: media?.source_url
      ? { src: media.source_url, width: media.media_details?.width ?? 1200, height: media.media_details?.height ?? 630, alt: media.alt_text || text(raw.title.rendered) }
      : null,
  };
}

export async function getCategories(locale: Locale): Promise<Category[]> {
  if (!API) return snapshot[locale].categories;
  const list = await wp<Category[]>(`categories?per_page=50&hide_empty=true&lang=${locale}`);
  return list.filter((c) => !c.slug.startsWith("uncategorized")).map(({ id, slug, name, count }) => ({ id, slug, name: decode(name), count }));
}

export async function getPosts(locale: Locale, opts: { category?: string } = {}): Promise<Post[]> {
  const categories = await getCategories(locale);
  const category = opts.category ? categories.find((c) => c.slug === opts.category) : undefined;
  if (opts.category && !category) return [];
  let raw: RawPost[];
  if (!API) {
    raw = snapshot[locale].posts.filter((p) => !category || p.categories.includes(category.id));
  } else {
    const filter = category ? `&categories=${category.id}` : "";
    raw = await wp<RawPost[]>(`posts?per_page=24&lang=${locale}${filter}&_embed=wp:featuredmedia,author`);
  }
  return raw.map((p) => normalise(p, categories, locale));
}

export async function getPost(locale: Locale, slug: string): Promise<Post | null> {
  const categories = await getCategories(locale);
  const raw = API
    ? (await wp<RawPost[]>(`posts?slug=${encodeURIComponent(slug)}&lang=${locale}&_embed=wp:featuredmedia,author`))[0]
    : snapshot[locale].posts.find((p) => decodeURIComponent(p.slug) === slug);
  return raw ? normalise(raw, categories, locale) : null;
}

/** Card data for client lists (no article HTML). */
export function summarise(post: Post, locale: Locale): PostSummary {
  return {
    id: post.id,
    href: `${locale === "th" ? "" : "/en"}/blog/${post.slug}/`,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    dateLabel: formatDate(post.date, locale),
    readMinutes: post.readMinutes,
    category: post.category && { slug: post.category.slug, name: post.category.name },
    cover: post.cover,
  };
}
