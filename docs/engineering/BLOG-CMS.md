# Blog: WordPress as headless CMS

Articles stay in the existing WordPress (cotactic.com). This site renders them; editors keep writing in WP.

## Data flow
- `src/lib/wp.ts` is the only place that talks to WordPress: `getPosts(locale, {category})`, `getPost(locale, slug)`, `getCategories(locale)`.
- **Mockup (now):** no `WP_API_URL` → reads `src/content/blog/snapshot.json` (real posts, REST shape). Refresh: `node scripts/wp-snapshot.mjs`.
- **Production:** set `WP_API_URL=https://cotactic.com` (Vercel env) → same functions fetch the REST API (`/wp-json/wp/v2/posts?lang=th|en&_embed`, Polylang), cached 5 min (`revalidate = 300`, fetch tag `wp`).
  - Optional instant updates: a WP "on publish" webhook → a Next route that calls `revalidateTag("wp")`.
- Images: covers and inline images stay on `cotactic.com/wp-content/uploads` (allowed in `next.config.ts` `images.remotePatterns`). If WP moves to another host, update that pattern and `localiseLinks()` in wp.ts.

## URLs (same as the old site)
`/blog/`, `/blog/{slug}/`, `/blog/category/{slug}/`, English under `/en/`.

## Body HTML
`clean()` in wp.ts: drops plugin markers, gives each `<h2>` an id (table of contents), lazy-loads images, rewrites `cotactic.com/blog/...` links to this site. Styling: `.wp-prose` in `globals.css` (incl. the CMS "cta-banner" block and tables).

## Still to decide for production
- Which WP stays public (the CMS host) once cotactic.com points at this site: e.g. move WP to `cms.cotactic.com`.
- Pagination (currently the latest 24 per list) and search.
- TH ↔ EN switch on an article: WP `translations` field maps to the other language's post (not wired; the switch goes to the blog index).
