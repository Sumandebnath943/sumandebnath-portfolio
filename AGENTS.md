<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project documentation — read before starting

Three documents carry the full context for this repo. They do not overlap.

- **`PROJECT_BIBLE.md`** — how the system is built. Stack, route map, design
  system, subsystems, conventions, and the traps that have already cost real
  debugging time. **Read this first.**
- **`HANDOFF.md`** — where things stand right now, what changed in the last
  session, and what is worth doing next.
- **`PORTFOLIO_HANDOFF.md`** — how the site writes. Voice, what each page
  argues, and the repeatable pattern for building a new product page.
- **`ROBOT_ROLLBACK.md`** — **read this the moment anything about the 3D robot
  mascot looks or behaves wrong.** It is indexed by symptom — frozen, too dark,
  blurry, sliding in, arriving late — and gives the cause, the check, and the
  exact way to undo that one thing without disturbing the rest.
- **`PAGE_OPTIMIZATION.md`** — **read this before running any performance test
  or proposing any performance work.** How to measure this site without fooling
  yourself, what has already been changed and measured, the standing rules, and
  the list of things that were considered and refused on purpose.
- **`BLOG_GUIDELINES.md`** — **read this before writing or editing anything in
  `/notebook`.** The typed-block format, the title and answer-block rules, the
  closed category list, the capped tag vocabulary, the no-duplicate-question
  constraint, the voice rules, and what may never be published.
- **`WRITING_INFORMATION_GAIN.md` + `WRITING_HUMAN_VOICE.md`** — **mandatory
  before drafting any article, and they outrank `BLOG_GUIDELINES.md` wherever
  they conflict.** The information-gain gate that decides whether a piece is
  worth writing at all, the persona step, the rule that every subheading is a
  complete thought, the vocabulary blacklist and the sentence-rhythm targets.
  `BLOG_GUIDELINES.md` §0 records why they were added and which of its own rules
  they overturned. Skipping them produced one article that was rejected on sight.
- **`TARGET_QUERIES.md`** — the prompts this site is trying to be the answer to,
  the grading scale, and the results log. **A person runs it by hand; an agent
  cannot.** Read `§2` before offering to "run the queries".
- **`AEO_PLAYBOOK.md`** — **read this before proposing any SEO, AEO or "get
  cited by AI" work.** What is already in place, the rules for writing
  extractable answers, the one-question-per-URL constraint, the off-site track
  that carries most of the remaining ceiling, and what was refused.

`project_memory.md` and `analysis_results.md` are early-2026 snapshots, kept for
history only. They are superseded by `PROJECT_BIBLE.md` and their file paths no
longer match the codebase — do not follow them.

Ten things that are true regardless of the task:

1. Commit straight to `main` — no feature branches — but **push only when he
   asks.** Committing is private; pushing publishes, because `main` auto-deploys
   and the only undo is a force-push. Two things make this easy to get wrong:
   `git push` sends the **branch, not your commit**, and a clean `git status`
   means nothing is *uncommitted*, not that nothing is *waiting*. Run
   `git log --oneline @{u}..` and name what is ahead before offering. On 12 Sep
   an agent read this line as standing permission and pushed eleven commits, ten
   of them his, publishing five queued articles at once (§1.27, §1.28).
2. **`next/image` uses a custom static loader (`lib/static-image-loader.ts`) —
   never re-enable Vercel `/_next/image`.** `scripts/build-static-images.mjs`
   runs automatically on `npm run dev` and `npm run build` (including Vercel
   builds), pre-optimizing every raster image in `public/` into content-hashed,
   immutable WebP variants under `public/_opt/` (git-ignored, cached across
   builds in `.next/cache/static-images/`) and updating
   `lib/generated/image-manifest.ts`. `scripts/verify-static-images.mjs` runs
   inside `npm run build` and fails the build if any `/_next/image` URL or
   missing image slips in. For any new image: drop it into `public/` and use
   `<Image src="/..." ... />` with an accurate `sizes` prop (keep pixel art
   under `public/pixelville/` or add its prefix to `isPixelArt()` for lossless
   encoding; keep CSS mask / OG / PWA files untouched).
3. An ancestor with `overflow-hidden` silently disables `position: sticky`.
4. The body is the scroll container, so `window` scroll listeners never fire.
   Use `IntersectionObserver`.
5. `middleware` is gone. This version uses **`proxy.ts`**, exporting
   `proxy(request)` and a statically-read `config.matcher`, on the Node runtime.
6. **Visitor tracking does nothing under `next dev`** — StrictMode's
   mount/cleanup/remount trips an init guard and the listeners never re-attach.
   Any change to `app/api/track`, `components/analytics/VisitorPing.tsx` or
   `proxy.ts` must be verified against a production build (`prod` in
   `.claude/launch.json`, port 3200). For `proxy.ts`, `lib/crawler.ts` or
   `lib/crawler-verify.ts`, also run **`node scripts/crawler-check.mjs`**.
7. **`saveVisit()` returns `false`; it never throws.** Silent partial failure
   looks exactly like success here — check return values, and never read an
   absence of errors as evidence that something worked.
8. **Adding a page? `STATIC_ROUTES` in `lib/crawler.ts` is the eighth wire-in
   point** (Bible §8). Miss it and the crawler notifier reports the new page as
   a 404 on every crawl. Nothing on the site breaks, so it fails silently —
   `scripts/crawler-check.mjs` is what catches it.
9. **If he says the Telegram alerts are noisy** — bots, crawlers, auditors,
   "bombarded", the real visits buried — the answer is `HANDOFF.md` §3 item 9:
   give the crawler alerts their own chat. `/api/crawl` is where the volume
   comes from, not the notifier. He already knows and has parked it, so raise
   it **only** when he describes that symptom, never unprompted.
10. **Keep `lib/generated/image-manifest.ts` committed when adding or changing
    images.** `npm run build` and `npm run optimize:images` refresh it
    automatically; commit the updated manifest alongside any new/edited image
    in `public/` (never commit `public/_opt/`, which is git-ignored and rebuilt
    on Vercel with `.next/cache/static-images/`).
