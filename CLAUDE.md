@AGENTS.md

Project: premium motion concept of the **Cotactic Media** home page (digital marketing agency, Bangkok). TH (default, `/th`) + EN (`/en`).
Source material: `docs/scrape/HOME.md` (live WP site in container `cotactic_app`, http://localhost:8045). Motion reference: "18 text animations" video → `docs/reference/*.jpg`.
Read `DESIGN.md`, `docs/engineering/PLAN.md`, `docs/engineering/MOTION.md` before changing UI.
Dev server: `docker compose up -d` → http://localhost:3600
Workflow: Claude leads (plan, tickets, review, QA), Codex builds (see global CLAUDE.md).
Copy / translations: `src/i18n/messages/{th,en}.json` (all text; images referenced as `{"$img": "group.key"}` from `src/content/assets.ts`). Types in `src/content/types.ts`. Thai is the source; anything missing or "" in en.json falls back to Thai. `npm run i18n:check` lists untranslated keys and fails on structural mismatches. URLs: Thai at root, English under /en/ (build links with `localePath`).
Blog: articles come from WordPress via `src/lib/wp.ts` (snapshot JSON for the mockup, `WP_API_URL` for live). See `docs/engineering/BLOG-CMS.md`.
