// Refreshes src/content/blog/snapshot.json from the WordPress REST API (the mockup's offline data).
// Usage: node scripts/wp-snapshot.mjs [https://cotactic.com]
// Keeps the REST response shape (only unused fields dropped) so src/lib/wp.ts reads both the same way.
import { writeFileSync } from "node:fs";

const base = (process.argv[2] ?? process.env.WP_API_URL ?? "https://cotactic.com").replace(/\/$/, "");
const get = async (path) => {
  const res = await fetch(`${base}/wp-json/wp/v2/${path}`);
  if (!res.ok) throw new Error(`${res.status} ${path}`);
  return res.json();
};

const trimPost = (p) => ({
  id: p.id,
  slug: p.slug,
  date: p.date,
  modified: p.modified,
  lang: p.lang,
  title: { rendered: p.title.rendered },
  excerpt: { rendered: p.excerpt.rendered },
  content: { rendered: p.content.rendered },
  categories: p.categories,
  yoast_head_json: { description: p.yoast_head_json?.description ?? "" },
  _embedded: {
    author: (p._embedded?.author ?? []).map((a) => ({ name: a.name })),
    "wp:featuredmedia": (p._embedded?.["wp:featuredmedia"] ?? []).map((m) => ({
      source_url: m.source_url,
      alt_text: m.alt_text,
      media_details: { width: m.media_details?.width, height: m.media_details?.height },
    })),
  },
});

const out = {};
for (const lang of ["th", "en"]) {
  const categories = await get(`categories?per_page=50&hide_empty=true&lang=${lang}`);
  // Latest 12, plus the latest 6 of every category so each category page has something to show.
  const posts = await get(`posts?per_page=12&lang=${lang}&_embed=wp:featuredmedia,author`);
  for (const c of categories) {
    for (const p of await get(`posts?per_page=6&lang=${lang}&categories=${c.id}&_embed=wp:featuredmedia,author`)) {
      if (!posts.some((q) => q.id === p.id)) posts.push(p);
    }
  }
  posts.sort((a, b) => b.date.localeCompare(a.date));
  out[lang] = {
    posts: posts.map(trimPost),
    categories: categories
      .filter((c) => !c.slug.startsWith("uncategorized"))
      .map((c) => ({ id: c.id, slug: c.slug, name: c.name, count: c.count })),
  };
  console.log(lang, out[lang].posts.length, "posts,", out[lang].categories.length, "categories");
}
writeFileSync("src/content/blog/snapshot.json", JSON.stringify(out));
