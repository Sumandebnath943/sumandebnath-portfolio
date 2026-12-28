# Project Bible — Suman Debnath Portfolio

The complete architectural reference for this codebase. If you are an agent or
developer picking this project up cold, **read this first**.

There are three documents and they do not overlap:

| Document | Answers |
|---|---|
| **PROJECT_BIBLE.md** (this file) | How the system is built. Stack, routes, subsystems, conventions, traps. |
| **HANDOFF.md** | Where things stand right now, what changed last, what to do next. |
| **PORTFOLIO_HANDOFF.md** | How the site talks. Voice, page inventory, the pattern for building a new product page. |

Two older files — `project_memory.md` and `analysis_results.md` — are historical
snapshots from early 2026 and are **superseded by this document**. They describe
file paths and a design system that no longer match the codebase. Do not treat
them as current.

---

## 1. What this is

A personal portfolio for Suman Debnath, an AI-native product marketer and
builder. It is not a template site. Almost every page is a bespoke landing page
for something he built — an agent fleet, a language model, an Android app, a
game, an encrypted notepad — each with its own palette, its own visual language
and its own argument.

Live at **https://sumandebnath.houseofnamus.com**, deployed on Vercel from
`main` on `github.com/Sumandebnath943/sumandebnath-portfolio`.

The house rule that explains most of the code: **a page is allowed to be
expensive.** Bespoke components per page are normal here. Shared abstraction is
the exception, not the goal.

---

## 2. Stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 16.3** (App Router, Turbopack) |
| React | **19.2** |
| Styling | **Tailwind CSS 3.4** via `@tailwindcss/postcss` 4 |
| Motion | **framer-motion 12** — always through `LazyMotion` |
| 3D | **three 0.184** + `@react-three/fiber` 9 + `@react-three/drei` 10 |
| Database | **Neon serverless Postgres** (`@neondatabase/serverless`) |
| LLM | **Groq** (`groq-sdk`) |
| Product tour | **driver.js** |
| Icons | **lucide-react** |
| Hosting | **Vercel** |

`npm run dev` · `npm run build` · `npm run start` · `npm run lint`

There is a `.claude/launch.json` with a `dev` entry on **port 3201** and a `prod`
entry on 3200. Prefer those over running servers by hand.

### AGENTS.md is not decoration

`AGENTS.md` (loaded via `CLAUDE.md`) says this is not the Next.js you know, and
it is right. Next 16 has real breaking changes. Read
`node_modules/next/dist/docs/` before assuming an API. One that has already
bitten this project: **`next/image` rejects any `quality` value not listed in
`images.qualities`**, which is unset here, so **only the default 75 is legal.**
Passing `quality={90}` builds a warning in dev and is not honoured.

---

## 3. Route map

Every route is statically prerendered unless noted.

**Core**
- `/` — home
- `/about`, `/philosophy`, `/faq`, `/contact`, `/privacy`
- `/profile` — **the light page with the paper system.** Ruled cream paper, amber
  corner brackets, a 280vh pinned hero you fall into. It is a second answer to
  "who is this": `/about` argues the *transition* in gold on near-black,
  `/profile` states the profile itself. Its layout is modelled on
  pleurat.com/about at the user's request — see §4.1.
- `/resume` — the résumé as a page, not a PDF
- `/experience` — the marketing operation in numbers: dark hero, a cream paper
  employer timeline, seven accent-coloured "scale wall" rows, a solid amber
  postscript. Fully server-rendered; content and the deliberate decisions live
  in the header of `lib/experience.ts` (HANDOFF §1.35)
- `/journey` — interactive life story
- `/learnings` — certificates and coursework
- `/projects`, `/projects/[slug]` (SSG), `/projects/aegis-vault`

**The notebook** — six routes, and the largest subsystem on the site. Full
architecture in §6.8; writing rules in `BLOG_GUIDELINES.md`.

| Route | What it is |
|---|---|
| `/notebook` | The Spotlight index, composed by `magazine()` |
| `/notebook/[slug]` | The reading page (SSG, `dynamicParams = false`) |
| `/notebook/all` | The whole archive, filterable client-side; accepts `?tag=` |
| `/notebook/category/[slug]` | One archive per category, eight of them |
| `/notebook/page/[n]` | Older posts from the index, 12 per page |
| `/notebook/rss.xml` | The feed |

**Products** — each is a full bespoke landing page with its own accent system

| Route | Product | Dominant accents |
|---|---|---|
| `/agents/migi` | The MIGI agent fleet | Lime `#C6F24E` on cream `#F4F3ED` + ink |
| `/apps/migi-app` | **MIGI Android App** (V2 native + V1 archive) | Lime `#C6F24E` + aqua `#35E0FF` on graphite |
| `/agents/milo` | **Milo** (voice-first agent maker, 24-character cast) | Tangerine `#FF6F3C` + moon `#FFD6C2` on night `#0b0b0d`, moon-paper `#FFF5EE` bands, one sunset gradient |
| `/agents/nanami` | **Nanami by HoN** (Windows voice and vision desktop assistant) | Frosted white, sky blue `#38BDF8` and slate ink, with the product’s original sky backdrop and cloud mascot |
| `/agents/pact-agent` | PACT agent | Terracotta `#CF5C36` |
| `/agents/pentashell` | Pentashell CLI | Cyan `#2FE2F0`, magenta `#F25FD0`, violet `#9B6BF2` |
| `/slms/pentacmd` | PentaCMD model | Green `#34D399` + violet `#A78BFA` |
| `/llms/qdex-1.5b` | Qdex-1.5B model | Green `#34D399` |
| `/apps/forget-anything` | Forget Anything? | Gold `#D4AF37` + emerald `#50C878` |
| `/games/pixelville` | PixelVille | Gold `#F5B94A` / warm `#ffe6b0` on night blue `#20304a` |
| `/games/nuno` | **NUNO** (browser card game, peer-to-peer) | Yellow `#FFC21A` + card red/green/blue on night `#17143d` |
| `/crawlers/that-one-crawler` | **That One Crawler** (Crawl Daddy V2, SEO audit) | **Light**: lime `#d6ff3d` + violet `#7148e8` + teal `#0b7f86` on cream `#f6f1e6`, ink `#1a1712` |
| `/ar/video-resume` | **AR Video Resume** (poster → film, WebAR on GitHub Pages) | Kite orange `#FF7E5F` + cyan `#00D4FF` on night indigo `#0f0c29` |
| `/projects/aegis-vault` | AEGIS VAULT | Deep vault green `#07120A`, teal `#2DD4BF` |
| `/banking/rm-copilot` | **Banking Co-pilot** (AI RM copilot) | Petrol `#4FA3D8` + brass `#D9A961` on `#070E14` |
| `/fun-apps` | The lighter shelf | Near-black `#1a1a1a` |

> **Crawl Daddy has no page here.** Portfolio → Crawlers lists it, but the entry
> opens `crawldaddy.houseofnamus.com` in a new tab — `Navigation.tsx` has an
> `isExternal()` branch for exactly this. That One Crawler is its successor, and
> is the only product page that copies its app's **light** design rather than
> the dark site: 2px ink borders, hard offset shadows, and Bricolage Grotesque
> loaded in the page file so no other route pays for the face.

> **Naming trap:** **PentaCMD is the model; Pentashell is the CLI.** They are
> different products with different pages and different palettes. Do not merge
> or cross-reference them casually.

> **Naming trap:** the Banking Co-pilot's source folder is called
> `IDBI Sarthi`. **That name appears nowhere on the site and must not.** Naming
> a real bank implies a client engagement; the product's own docs and its UI
> both call it Banking Co-pilot. Its palette inverts the product's own petrol
> blue and brass for a black ground, and it carries the product's rule with it —
> brand hues stay clear of the red/amber/green band, because there those three
> mean risk band, health score and KYC state.

**Private**
- `/desk-4f7a` — the visitor analytics dashboard, plus `/login`, `/insights`, `/v/[id]`

**API**
- `app/api/track` — visitor notifier relay (dynamic)
- `app/api/contact` — contact form
- `app/api/crawl` — crawler alert: verifies the claimed identity, then messages and records
- `app/api/cron/purge` — retention purge, daily at 03:20 UTC (`vercel.json`)
- `pages/api/chat.js` — the AI assistant (Pages Router, deliberately)

Adding a page means touching **eight** wire-in points, not one — see §8.

### 3.1 Global chrome — what `app/layout.tsx` mounts on every page

Beyond fonts and analytics, the root layout mounts a surprising amount:

```
RobotChatProvider                 ← context for the mascot ↔ chat handoff
  └ SiteOnly                      ← renders children everywhere EXCEPT /desk-4f7a
      ├ RobotMascot               ← the 3D robot
      ├ EasterEggs                ← lightweight listener shell; lazy-loads EasterEggsOverlays (m.*) on trigger
      ├ ChatTakeover              ← full-screen chat mode
      ├ CommandPalette            ← lightweight listener shell; lazy-loads CommandPaletteDialog on ⌘K / menu search
      ├ SiteTour                  ← crosses routes; dynamically imports driver.js + driver.css on tour start
      └ PrivacyNotice
  └ VisitorPing                   ← outside SiteOnly; tracks everywhere
```

Two of these carry non-obvious reasoning already written into their source, and
both are worth reading before you touch them:

- **`SiteOnly`** filters on the client on purpose. A nested layout cannot
  un-render what a parent placed, and reading the pathname on the *server* to
  hide a robot on one route would make **every page dynamic**. Client-side
  filtering keeps the whole site statically prerendered.
- **`LoaderGate`** (mounted by `/` only, not the layout) shows the cinematic
  loader once per session. "Has it been seen" lives in `sessionStorage`, read
  through `useSyncExternalStore` rather than copied into state in an effect —
  the old shape was the cascading-render pattern React now warns about. Its
  server snapshot is `false` so the loader never flashes for everyone.

### 3.2 The homepage

`/` is a composition of fourteen section components, in this order:

`Hero` → `Announcement` → **`Film`** → `ExperienceNarrative` → `NowBuilding` →
`Experience` → `SystemsStack` → `Projects` → `AIPhilosophy` → `PhilosophyFAQ` →
`OperationalHistory` → `AcademicFoundations` → `RelatedPages` →
**`SignatureStrip`** → `Contact`

All of them live in `components/sections/`. Reordering the homepage means
reordering this list in `app/page.tsx` — the sections do not know about each
other.

`Hero` (`components/sections/Hero.tsx`) renders two distinct responsive layouts
off the same two-slide carousel (portrait + logged-out ChatGPT citation proof):
desktop (`lg+`) keeps the full-bleed right portrait column and 12-column meta
grid untouched; mobile (`< lg`) uses an asymmetric editorial split with a
full-bleed `top-0` pure `radial-gradient` ember glow running behind the mobile
nav pill, `[001.2]` seated in a `max-w-[152px]` left column (collapsing cleanly
on mobile Slide 02 so the ChatGPT bezel keeps full height), and a diffused
CSS-gradient `SUMAN` wordmark directly above the main hook.

`SignatureStrip` (added 28 Aug 2026) is the orange marquee band that closes the
page, and it is **homepage-only** — it is not part of the footer and must not be
mounted from the layout. Its speed tracks the reader's own scroll speed, so it
carries a frame loop rather than a keyframe; the budget and the gating are in
`PAGE_OPTIMIZATION.md` §3.6, and what it was modelled on is in HANDOFF §1.19.

`AIPhilosophy` ("05 / Operating Principles") is a **hover accordion**: moving
across a row opens it, and nothing closes one, so exactly one is always open.
All six panels stay in the server-rendered HTML — collapsed with
`grid-template-rows: 0fr` and made `inert`, never conditionally rendered — so the
copy survives for readers and extractors that never fire a pointer event.

`Film` (added 18 Aug 2026) is the one **light** section on an otherwise black
page — a daylight band carrying the six-minute film. It is deliberately the
exception, and §6.7 covers what that costs.

> The page is known to read as **structurally ambiguous** — thirteen separate
> claims with no spine. That is an open piece of work, not an oversight; see
> HANDOFF §3.

`Experience` is the one **scroll-pinned** section: above 1024×640 and without
`prefers-reduced-motion`, it holds still for one viewport while the page scroll
drives four era cards sideways. Everything about that is documented in the file's
own header comment, including why the pin is gated on viewport *height* and why
the row is clipped by its flex cell rather than by the sticky pane.

---

## 4. Design system

### Fonts

Loaded in `app/layout.tsx` via `next/font/google`, exposed as CSS variables and
mapped in `tailwind.config.ts`:

| Class | Family | Used for |
|---|---|---|
| `font-manrope` | Manrope | Everything structural — headings, body |
| `font-serif` | Instrument Serif | *Italic* accent words inside headlines |
| `font-dmmono` | DM Mono | Kickers, labels, figures, terminal surfaces |
| `font-anton` | Anton | Oversized display numerals |

`font-sans`, `font-inter` and `font-grotesk` are all aliased to Manrope for
backward compatibility. Prefer `font-manrope` in new code.

### The headline pattern

Nearly every section headline is two registers in one line: a bold sans phrase
plus a serif italic phrase, often gradient-filled.

```tsx
<h2 className="font-manrope font-bold tracking-[-0.035em]">
  <span style={gWhite}>Not a wrapper.</span><br/>
  <span className="font-serif italic font-normal" style={gLime}>A control room.</span>
</h2>
```

Gradient text is done with `WebkitBackgroundClip: "text"` +
`WebkitTextFillColor: "transparent"`, declared as a local `gWhite` / `gLime`
style object at the top of the page file. This repeats per page on purpose —
each page owns its own gradients.

### Per-product palettes

There is no single site accent. Each product carries its own and the page is
built around it — the full table is in §3, with exact hex values taken from the
pages themselves.

The one thing that *is* shared: against cream, the ink is `#12161A`, and the
cream ramp is `#F4F3ED` → `#ECEAE2` → `#DAD8CE`.

Homepage dossiers carry their own accents too — see §7.2.

### 4.1 `/profile` — the paper system

`/profile` does not use any of the above. It is the one route that opts out of
the dark site entirely, and it carries a self-contained token set scoped under
`.pf-root` in `app/profile/profile.css`. Its layout was built to match the
profile page at **pleurat.com/about**, which the user supplied as the reference:
the spacing scale, the corner brackets, the 280vh pinned hero, the word-by-word
reveal and the marquee along the bottom all come from there.

| Token | Value | What it is |
|---|---|---|
| `--pf-page` / `--pf-sheet` | `#FFFCF0` / `#FFFDF3` | the viewport, then the panel on it |
| `--pf-ink` / `-2` / `-3` | `#16140E` / `#57534A` / `#7D776A` | body, secondary, 10px labels |
| `--pf-amber` / `--pf-amber-2` | `#F3B44A` / `#A86A08` | marker fill; amber **text** |
| `--pf-serif` | Instrument Serif | the italic half of a headline |
| `--pf-rule-x` | `max(gutter, 50% - max/2 + gutter)` | the sheet's hairline, and the one number everything aligns to |

#### What makes it a sibling rather than a guest

The page is bright and the rest of the site is not, so the continuity has to be
carried by everything *except* the background. Five things do it, and none of
them are decoration — removing any one of them measurably loosens the page from
the site:

1. **Type is the site's.** Manrope, DM Mono and Instrument Serif, straight from
   `app/layout.tsx`; nothing is loaded specially for this route. Headlines use
   the house pattern from §4 — a bold sans phrase, then a serif italic one —
   through `.pf-em`.
2. **Section labels are `components/ui/SectionKicker`**, the same pill the
   homepage sections use, with a paper palette passed in. The reference's filled
   amber corner tabs are gone; both corner brackets stay open.
3. **The work board carries per-card accents** taken from each product's real
   palette in §3 and darkened to clear 4.5:1 on cream. A lime that reads
   beautifully on near-black is invisible here.
4. **Buttons and chips are rounded**, like every other button on the site,
   rather than the reference's square ones.
5. **It closes on `<Contact variant="light" />`** — the site's own ending, in
   its existing light variant.

What deliberately stays foreign is the **sheet**: the ruled paper, and the
hairline border down each side. That is the page's spine, and it is the reason
the route exists as something other than a light-mode `/about`.

#### The statement wall (added 28 Aug 2026)

Between "How I work" and "The decade, counted" sits `components/profile/
AsciiWall.tsx` — a photograph of the user dissolved into 128×82 ASCII
characters, ~175vh tall, with three lines of display type rising off it. It is
modelled on a panel at `benjamincreative.me`; HANDOFF §1.19 has the measurements
and `PAGE_OPTIMIZATION.md` §3.6 has the frame budget.

Four things about it are structural, not stylistic:

- **The picture is baked.** `scripts/build-ascii-portrait.mjs` converts
  `public/profile/portrait.webp` and commits `lib/ascii-portrait.ts` (2.5 KB
  gzipped). Re-run it after changing the source image, the grid or the ramp; the
  site never runs it.
- **It is shipped once.** The server renders the characters into a `<pre>`;
  `AsciiField.tsx` reads its data **back out of that `<pre>`** instead of
  importing the string, so the client bundle carries none of it. The `<pre>` is
  also the reduced-motion, no-JavaScript and crawler version, and the canvas only
  replaces it after a successful first frame.
- **The band spans the sheet, not the viewport.** `--pf-rule-x` on both sides
  puts its edges exactly on the two hairlines. Bleeding past them paints over the
  page's spine.
- **Its height comes from `aspect-ratio`, matching the character grid's display
  aspect (0.9366).** A `vh` height crops the portrait — see
  `PAGE_OPTIMIZATION.md` §4.10 for the trap that pairs with this.

#### Five things that will break if you touch them without reading the file

> **`--pf-amber` is a fill colour and never a text colour.** At 3.1:1 on paper
> it fails AA. Amber text is `--pf-amber-2` at 5.2:1. The reference's own amber
> text colour was too light and was darkened for this reason.

> **`.pf-root` uses `overflow-x: clip`, not `hidden`.** `clip` still permits
> `position: sticky` in descendants. `hidden` kills it silently and the pinned
> hero would simply scroll past — AGENTS.md trap 3.

> **Nothing in the drawing that has to be read may sit above y=178 or below
> y=231.** The hero's final viewBox is `571 173.5 250 59.1`, which trims 7.5
> units off the top and bottom of the monitor's screen. The screen rect
> (`566,166 260×74`) and `FOCUS` (`696,203`) are a matched pair — move one and
> the zoom stops landing on the screen.

> **The hero drawing's width cap is a budget, not a taste call.** The pin is
> `overflow: hidden`, so the drawing may be at most `(100svh − 360px) × 4.233`
> wide — nav clearance, plus the lead paragraph, plus bottom padding, with
> 4.233 being the scene's aspect ratio. Raise `--sd-nav-clear` or the lead's
> size and the 360 has to move with it, or short windows cut the screen off at
> the exact moment the zoom lands on it.

> **`VIEW_W` / `VIEW_H` in `ProfileVisuals.tsx` and the `aspect-ratio` on
> `.pf-kit-view` are the same numbers twice.** They are the street's window,
> not its world. Change one without the other and the street is letterboxed
> inside its own frame.

#### The four sections borrowed from the reference's *homepage*

Added 24 Aug. The reference carries four devices on its homepage that the user
wanted on `/profile` rather than on ours, so all four live here:

| Section | Component | Mechanism |
|---|---|---|
| **Where the hours go** | `Tracks` | Four disciplines; an isometric drawing swaps with the arrows |
| **The decade, counted** | `Counted` | Nine **horizontal** bars on a log scale, filling and counting up as the section crosses the viewport |
| **The software** | `ToolWall` | Two rows of brand marks drifting in opposite directions on scroll |
| **Everything shipped** | `Mosaic` | 300vh pin; opens full-bleed on one screenshot and pulls back to all twenty |

They live in `components/profile/ProfileSections.tsx` and
`app/profile/profile-sections.css`, split out because `profile.css` already
owns the tokens and the first seven sections. **Every custom property the new
stylesheet uses is defined in `profile.css`**; it declares none of its own.

> **The bar chart is logarithmic and has to be.** The four figures run 9 → 500.
> On a linear scale the first three are slivers under one tall bar and the
> section says nothing. `barFraction()` maps `log10` onto a 0.18–1.0 band.

> **The mosaic window is 20:9, not 16:9.** The grid inside is 5 × 4 and the
> screenshots are 16:9, so the window has to be (5/4) × (16/9) for a tile to
> come out 16:9. At 16:9 the tiles were 3:1 and `object-fit: cover` cropped a
> band out of the middle of every screenshot. Its height is capped through
> `max-width`, because a `max-height` fighting an `aspect-ratio` just changes
> the ratio again.

> **`.pf-wrap` needs `width: 100%` inside a column flex pin.** It carries
> `margin: 0 auto`, and in a *column* flex container an auto margin on the
> cross axis switches off `align-items: stretch` — so the wrap sized itself to
> its content, 569px instead of the sheet's 1229, and dragged the mosaic
> window down with it through the aspect ratio. It presents as "the section
> is mysteriously narrow", not as a margin problem. Only the mosaic's pin
> is affected now that the chart has none.

> **The mosaic measures its focus tile off the DOM.** Once the grid grew gaps
> and padding, a cell's centre stopped being `(col + 0.5) / 5` of the width,
> and a computed focus drifted by tens of pixels at 5×. `offsetLeft` /
> `offsetWidth` are exact. The opening scale is measured the same way, times
> `OPEN_OVERFILL`, so the gaps either side of the opening tile stay outside
> the frame. The tile it opens on is the `focus` prop — currently 7, IMPRINT,
> which is row 1 column 2 and therefore dead centre horizontally.

> **The chart is horizontal, and that is not a style choice.** It was nine
> vertical bars first. Nine columns across the sheet is 116px each, which
> forced the numerals down to 25px and the labels to 9px wrapping over three
> lines — it read as a spreadsheet. Nine *rows* gives every label a full line
> and every numeral room to be one, and comparing lengths along a shared left
> edge beats comparing heights across narrow columns. **If someone adds a
> tenth figure, add a row; do not go back to columns.**

> **`Counted` is not pinned.** The pin existed to buy the count-up running
> time, and nine rows is a tall block on its own. It keys off the section's
> ordinary trip up the viewport instead — which also deleted the branch where
> the pinned and unpinned measures disagreed below 700px, and gave the page
> back ~1,400px of scroll.

> **The isometric scenes animate, and `transform-box: view-box` is what makes
> that work.** Without it a `translateY(-6px)` is six *device* pixels —
> invisible on a small screen, enormous on a large one. With it, six units of
> the 264 × 196 viewBox. The vocabulary is `.lift` / `.bob` / `.tok` /
> `.write` / `.flow` on a shared 4.4s bar with `.l1`–`.l4` and `.k1`/`.k2`
> doing the stagger, modelled on the reference's `sv-lift` / `sv-build` /
> `sv-tok`. **These animate the drawings; they do not change them.**

> **`Counted` needs two progress measures.** Below 700px the CSS drops the pin,
> at which point "how far through the pin are we" is a couple of hundred
> pixels and the chart sits on zeros the whole time it is on screen. Unpinned,
> it reads the bars' own trip up the viewport instead.

> **Isometric corner labels go in screen space, not through `P()`.** An
> isometric point far enough outside a scene to clear it is also far enough
> along the other axis to land back on top of it — "16 PARTS · AA" rendered
> across the token grid. `Note` and `Caption` place in screen space; only the
> stage labels, which have to track their own boxes, use `Tick`.

#### Where the brand marks come from

`scripts/build-tool-logos.mjs` fetches them; `lib/tool-logos.ts` is generated
and records every source URL in its header. Three tiers, in order:

1. **svgl.app** — full-colour official marks, 21 of the 33.
2. **A direct URL from the product's own site** — 4 more, for brands no library
   carries. The most brittle entries here: a redesign moves the file.
3. **simple-icons** (a devDependency) — 3, monochrome. Adobe, OpenAI, Canva and
   others had their marks *removed* from that package over trademark policy,
   which is why it is the fallback and not the primary.

Anything none of the three covers renders as a monogram tile — currently Adobe
Firefly, Seedream, Nano Banana, Kling AI and Wan. To promote one, drop the file
into `public/tool-logos/` and give it a `direct` or `svgl` entry.

> **Validate the bytes, not the status.** Kling's logo path returns a 200
> carrying its SPA's HTML shell, which sailed through as a 122 KB "PNG" and
> rendered as a broken-image icon. An unchecked binary download is the one
> failure here that looks exactly like success.

> **The tool list is the user's, exactly.** An earlier pass added Figma,
> Photoshop, Illustrator, Canva, Codex, Grok and Next.js because they appear
> elsewhere on the site. They were not asked for. Do not add to that list.

#### Departures from the reference, all deliberate

- **No entry transition.** The reference opens on an eight-column curtain wipe.
  It was built here and then removed: no other route has one, and a single page
  that does reads as a glitch. If one is ever wanted it belongs in
  `app/layout.tsx`, applied everywhere, and carrying the site logo rather than
  a name.
- **The bottom marquee is a street, not a circuit board.** The reference walks
  its robot along a PCB whose chips carry tool names. This one walks a drawn
  cousin of the site's 3D mascot down a street of houses, offices, cafés,
  kiosks and parks, every one of them carrying a name board. Same mechanic —
  constant-speed conveyor, whatever the robot passes lights up and names itself
  — different world.
- **Light only.** No dark variant and no theme toggle.
- **The site's dark nav** floats over the paper, rather than the reference's
  own paper nav bar.
- **The figure and the dog are not in the drawing.** Both were drawn, judged
  not good enough, and pulled rather than shipped half-right. The two insertion
  points are commented in `SceneDesk` and `SceneFore`; the constraint to
  remember is that limbs must be *stroked* paths, because a filled limb pinches
  at the outside of every curve.

### Accessibility

The site has been through **three full WCAG AA contrast passes** (`38029b6`,
`00a90a9`, and `eafc88d` + `c328ee7` on 16 Aug). Small labels are the usual
offender, and the 9–10px mono label system is deliberate art direction — 118 of
120 on the homepage carry wide tracking and 88 are uppercase. **Fix contrast,
not size.** Colour changes cost no layout; size changes break tight badges and
rows.

> **`text-white/45` is not a safe floor — use `/50`.** Earlier guidance here
> said `/45`. Measured against the real surfaces it computes to *exactly* 4.5:1
> with nothing spare, so every `/45` label was failing. The floor on dark
> grounds is **`/50`**; on cream (`#FDF6EE`) nothing lighter than **`#6E6E6E`**
> passes, which is slightly stricter than pure white.

**Measure with alpha compositing over the full ancestor stack, including
gradient stops.** A naive `color` vs `backgroundColor` comparison reports false
1.0 ratios for text on translucent same-hue backgrounds (e.g. `text-[#8C7B60]`
on `bg-[#8C7B60]/[0.08]`) and cannot see `background-image` gradients at all —
both patterns are common here.

**Low contrast usually traces to one shared value, not scattered one-offs.**
`#5A6286` accounted for 19 of 21 failures on PentaCMD *and* 16 of 17 on Qdex;
migi's `muted` token carried 21 nodes by itself. Group failures by computed
colour before editing anything.

> **Tailwind's opacity modifier only accepts values on its scale — steps of
> five.** `border-[#1A1A1A]/12` compiles to *nothing*, and the element silently
> falls back to the preflight border grey `#E5E7EB`. It looks close enough to a
> hairline to survive a visual check; it was caught only by reading
> `getComputedStyle().borderColor`. Use a bracketed value — `/[0.12]` — for
> anything off the scale, and **verify new colour work by computed style, not by
> looking at it.** `/45`, `/15` and the rest of the multiples of five are fine.
>
> **This recurred on 19 Aug**, in a session where this very paragraph was in the
> repo. `bg-white/12` on the loader's progress track compiled to nothing and the
> track was invisible; it was found by reading `backgroundColor` and seeing
> `rgba(0, 0, 0, 0)`. Knowing the rule is not enough — **grep your diff for
> `/\d` opacity modifiers before you ship.**

**Brand-coloured ordinals are deliberately left failing.** The golds, greens,
oranges and violets used as decorative section numbers score 2.1–4.2 on white.
Darkening them enough to pass would visibly shift the palette for text that
carries no information. That is a standing decision, not an oversight.

---

## 5. Motion

**All animation goes through `MotionProvider`**, which wraps the tree in
`LazyMotion` with `domAnimation`. Consequences you must respect:

- Import `m`, not `motion`. `motion` drags in the full bundle and defeats it.
- `domAnimation` has **no layout animations**. `layout` / `layoutId` will not work.
- `useInView`, `useScroll`, `AnimatePresence` are all fine.

Every page wraps its own content:

```tsx
<MotionProvider>
  <Navigation />
  <main>…</main>
  <PageFaq href="/your/path" />
  <RelatedPages href="/your/path" />
  <Contact variant="dark" />
</MotionProvider>
```

`<Contact />` closes the page — it **is** the footer, sitemap and legal strip
included. There is no separate `<Footer />`; the component that used to sit
there returned `null` and has been deleted. See §8.

### Six motion traps that have already cost real debugging time

**Traps 4–6 were all found on 19 Aug 2026 while building the mascot's entrance
and the chat launcher. Each of them fails silently.**

**4. `animation-fill-mode: both` outranks your `:hover`.**
An animated value beats a normal declaration in the cascade, so a forwards fill
leaves the animation's final frame in force forever. A `to { transform: none }`
entrance on the chat pill would have permanently killed its `:hover` lift and
`:active` press — with nothing in the code to point at. **Use `backwards`**
unless you genuinely need the end state pinned.

**5. A transition and its target set in the same React commit do not animate.**
The browser sees both in one style recalculation and has nothing to animate
*from*, so the element snaps. The mascot's entrance did this **intermittently**,
because whether it worked depended on commit timing — it would run correctly for
a dozen reloads and then slide with no movement at all. **One-shot entrances
belong in CSS keyframes**, which start on mount and cannot race.

**6. A CSS animation restarts every time its element mounts.**
`RobotMascot` returns `null` while the chat is open, so *closing* the chat
re-mounts the subtree and replayed the entrance every single time. Guarding the
effect is not enough — **guard the class** with one-shot state, or the animation
comes back whenever React re-creates the node.

---

**The original three:**

**1. `overflow-hidden` silently kills `position: sticky`.**
An ancestor with `overflow: hidden` becomes the sticky element's scroll
container, and since it never scrolls, the sticky child just scrolls away with
the page. This broke the sticky showcase on `/apps/migi-app`. If a sticky
column is not pinning, check every ancestor for `overflow-hidden` before
touching the sticky code.

> **The same rule eats a straddling legend.** Both PACT signature panels label
> themselves with a `-top-[10px]` legend that crosses the card's own border, and
> both cards carried `overflow-hidden` for a decorative sweep beam — so 9px of a
> 17px label was clipped and neither legend had ever rendered (fixed 22 Aug).
> When a card must clip something decorative *and* let a child escape its
> bounds, **put `overflow-hidden` on a wrapper around the decoration**, not on
> the card. To measure rather than squint: put the rule back temporarily and
> compare `getBoundingClientRect().top` against the clipping ancestor's.

**2. The body is the scroll container — but window scroll events do still fire.**
`document.body` computes to `overflow: hidden auto`, which is why
`document.body.scrollTop` reads 0 and scrolling it does nothing.
`IntersectionObserver` remains the right default for reveal-on-scroll work.

> **Measured 19 Aug 2026, and the older wording here was too absolute.**
> `document.scrollingElement` is `<html>`, `window.scrollY` tracks correctly, and
> a `window` scroll listener fired 19 times across a single programmatic scroll.
> That is what makes framer-motion's `useScroll` work, and the pinned era rail in
> `components/sections/Experience.tsx` depends on it. **Do not rule out a
> scroll-driven design on the strength of this trap without measuring first** —
> but do keep writing to `window`/`document.scrollingElement`, never
> `document.body.scrollTop`.

**3. three.js colour management silently re-tints anything written before r152.**
`ColorManagement.enabled` defaults to `true` since three **r152**, so
`new THREE.Color(0xadc1de)` no longer hands a shader the raw sRGB triple — it
converts to linear first. `(0.678, 0.757, 0.871)` becomes `(0.418, 0.533, 0.731)`.
Red loses far more than blue, so **anything expecting the old behaviour drifts
violet.** This is what made the Vanta clouds purple on `Film` while Vanta's own
demo page, running identical hex values on r134, looked white.

Nothing errors. It just looks subtly wrong, which is why it is worth knowing
before you reach for any WebGL library that predates r152.

The obvious fix — `THREE.ColorManagement.enabled = false` — is **not available
here.** The flag is global, and `RobotMascot` in `app/layout.tsx` puts a GLTF
scene on every page sharing the same `three` instance; disabling colour
management site-wide to correct a background would change how the robot renders.

Compensate locally instead: pass each colour through linear→sRGB first, which
three's sRGB→linear then undoes, landing the shader on the intended value. See
`CLOUD_OPTIONS` in `components/sections/Film.tsx`, where the pre-compensated hex
and the original are both recorded.

> **Verify by sampling the canvas, not by eye.** `drawImage` the WebGL canvas
> into a 2D canvas and read pixels. Warm white cloud reads **R ≥ G > B**; a
> violet cast is blue over green with red suppressed. That check is the only
> reason the fix could be confirmed at all — see §11.

---

## 6. Subsystems

### 6.1 Visitor notifier (`app/api/track` + `components/analytics/VisitorPing.tsx`)

Self-hosted analytics. No third-party SaaS. The browser holds a session and
sends beacons; the server enriches each with geo/IP from Vercel headers, device
from User-Agent and ISP via reverse DNS, then relays to a Telegram bot.

Rules baked into the code:
- **It must never affect the visitor.** Every failure path returns harmless and is swallowed.
- The Postgres write is strictly secondary and runs in `after()`.
- A browser can be muted with `?notrack=1`.
- Crawlers are caught in `proxy.ts`, because a link-preview fetch never runs JS.

#### The journey card — read this before touching the message flow

A visit produces **one card**: a single Telegram message, opened at arrival and
**rewritten** as the visit unfolds. Telegram does not re-notify on an edit, so
updates are silent.

This exists because **a reload and a departure are identical at unload.** There
is no signal separating them. Earlier attempts to guess produced two
contradictory "Visitor left" messages for one visitor. Editing one message means
a wrong guess costs nothing — the next update corrects it.

> **The card id (`smid`) must round-trip through the browser.** At unload a page
> can fire a beacon and nothing else — it can never *learn* an id at that moment,
> so it has to already hold one. That is why the card is created during the
> **arrival** request, whose response the browser can still read. Do not
> "simplify" this by having the server remember card ids: serverless instances
> are not shared.

> **Never add an at-most-one-summary guard.** One was tried and removed the same
> day: it blocked the *second* summary, which is precisely the one carrying the
> complete journey. With edits, a repeat send is the correction, not damage.

#### Traffic categories

| Category | How it is decided | Messages |
|---|---|---|
| `human` / returning | ordinary network, human signals | arrival + card + report |
| `unclear` | mixed signals — still treated as a person | arrival + card + report |
| `scanner` | hosting network (Azure/AWS/GCP) **and no interaction yet**, **or** a crawler whose user agent is forged or whose path is a probe | **one** |
| `crawler` | identified by user agent in `lib/crawler.ts`, **and not caught lying** | **one**, silent |

> **A hosting network alone proves nothing.** Link checkers run a genuine
> headless Chrome on Azure — but so does a recruiter behind a corporate proxy,
> and that recruiter is the point of the whole system. The network only raises
> the question; **interaction answers it.** One scroll or click and the visit
> becomes ordinary, and the journey card opens *late* (its id comes back on the
> live refresh, which is a `fetch` and can read a reply).

> **`interacted` is sticky false → true, and a row that has seen interaction
> cannot hold a `scanner` verdict.** Each write runs in its own `after()`, so an
> arrival can settle *behind* the summary that followed it. Plain `coalesce` let
> a stale "no interaction" overwrite a scroll that had already happened, and
> filed a recruiter who read three pages as a scanner.

`lib/crawler.ts` is deliberately separate from the notifier's own `isBot()`.
That one decides whether a *beacon* deserves a visitor alert; this decides
whether a *page request* deserves a crawler alert. Changing one must not
quietly alter the other.

#### Crawler alerts assert two things they must be able to prove

A crawler alert makes two claims — *who* arrived and *what they got*. Both were
asserted without evidence until 1 Sep 2026, and both were wrong the day two
forged `ChatGPT-User` requests probed `/.env.sample` and `/.git/HEAD`
(`HANDOFF.md` §1.21). Neither was a bug in the notifier; each was something it
could not see.

**Who — `lib/crawler-verify.ts`.** A user agent is a string the client picks,
and "ChatGPT-User" is worth picking because it is waved past filters that stop
`curl`. `verifyCrawler(ua, ip)` checks the client IP against the vendor's own
published prefix list and returns `verified`, `forged` or `unverified`.

> **The one rule: `forged` is an accusation, so it is only ever made from a list
> that loaded *and* parsed.** Network failure, a non-JSON body, an empty array,
> a vendor that publishes nothing, a missing or unparseable IP — every one
> returns `unverified`. A wrong `verified` costs one missed scanner; a wrong
> `forged` teaches him to distrust the alerts, which costs the whole feature.
> `docs.claude.com/claudebot.json` answers **200 with an HTML page**, and a
> parser that shrugged at non-JSON would brand every real Claude fetch a
> forgery. There is a guard; do not remove it.

Lists are fetched at alert time and cached 12 h (failures 10 min), from
`/api/crawl` inside `after()` — **never from `proxy.ts`**, which runs on every
request and must not grow a network dependency. Committing a snapshot instead
was rejected: a stale list starts calling real crawlers forgeries.

**OpenAI, Google, Microsoft and Perplexity publish lists. Anthropic does not**
(`claudebot.json`, `claude-user.json`, `ips.json` all 404 on `anthropic.com`,
checked 1 Sep 2026), so every Claude agent reports `unverified`. That is honest,
not a gap to paper over — without a published range there is no way to separate
a real Claude fetch from a forged one. If Anthropic ever publishes one it is a
three-line addition to `VENDORS`.

**What they got — `classifyPath()` in `lib/crawler.ts`.** `proxy.ts` runs
*before* routes resolve and cannot observe the downstream response, so the alert
used to say "fetched a page" for a 404. The path is classified instead, into two
independent answers that fail in opposite directions: `known` (matches a real
route) errs toward yes, `probe` (a recognised attack target) errs toward no.

> **Trap: `STATIC_ROUTES` in `lib/crawler.ts` is hand-written — add a page, add
> it there.** Resolving real slugs would drag `lib/notebook` and `lib/projects`
> into the proxy's bundle to answer a question worth one word in a Telegram
> message, so the dynamic families are matched as *shapes*. A drifted list makes
> the notifier lie in the opposite direction: reporting a real page as a 404.
> `scripts/crawler-check.mjs` walks `app/` and fails if it drifts.

> **Trap: probe patterns run against his own writing.** The first draft matched
> `secrets` as a bare substring and flagged
> `/notebook/keeping-secrets-out-of-ai-built-apps` — a published article — as an
> attack. Every pattern is segment-anchored, and `classifyPath` returns early
> for any path that resolves to a real route, so the worst a careless pattern
> can do is miss an attack rather than libel an article. Keep both properties.

**Run `node scripts/crawler-check.mjs` after touching `proxy.ts`,
`lib/crawler.ts` or `lib/crawler-verify.ts`** — 91 assertions covering CIDR
matching in both address families, the never-accuse rule, the probe patterns,
and the `STATIC_ROUTES` drift guard. It reaches the network for the identity
block and reports `SKIP` rather than failing when offline.

> **This is an AEO fix as much as a security one.** The crawler feed exists to
> show whether answer engines are actually reading the site (`AEO_PLAYBOOK.md`
> §5.6). A forger inflates the single number the feed is for, which is why forged
> and probe rows file as `bot_verdict = 'scanner'` — an existing value `lib/db.ts`
> already counts as automated, so no migration and no dashboard change.

**A second bot carries the human signal** — visit reports, hot actions and
contact messages only, in its own chat, via `TELEGRAM_HUMAN_BOT_TOKEN` /
`TELEGRAM_HUMAN_CHAT_ID`. Unset means no mirror. It is a *mirror, not a second
opinion*: it never decides anything the main bot did not already decide.
`HANDOFF.md` §1.17 has the design, the refusals, and why bot-to-bot forwarding
is impossible on Telegram.

> **If the volume complaint ever returns, the lever is `/api/crawl`, not the
> notifier.** One message per crawler per page across ~60 recognised agents is
> the bulk of the main chat. `HANDOFF.md` §3 item 9 has the change and its
> trade-offs. **Suman knows and has parked it — produce it when he describes
> the symptom, never unprompted.**

> **Tracking is inert under `next dev`.** StrictMode mounts → cleans up →
> remounts; the cleanup removes the listeners and the `initedRef` guard stops
> them re-attaching. No clicks, scrolls or leave events are recorded locally.
> **Verify any change to this subsystem against a production build**
> (`.claude/launch.json` has a `prod` entry on port 3200). This is why several
> tracking bugs reached production unseen.

### 6.2 Admin dashboard (`/desk-4f7a`)

Password + signed session cookie, gated in `proxy.ts`. Tables: `visits`,
`visit_pages`, `visit_actions`. Retention is enforced by the daily cron purge.

> **Trap:** `lib/admin-path.ts` holds `ADMIN_PATH`, and `proxy.ts` repeats the
> literal in its matcher because matchers are read statically at build time and
> cannot see a constant. **Change one, change both.**

`lib/admin-path.ts` is deliberately import-free — `lib/auth.ts` pulls in
`node:crypto`, and importing the path from there would drag crypto into the
client bundle.

**Pages.** `/desk-4f7a` is the visitor table (filters by date, country, page,
action, source; bots hidden by default). `/desk-4f7a/v/[id]` is the per-visit
detail. `/desk-4f7a/insights` is the charts page.

**Auth.** Password stored as a scrypt hash (`scripts/admin-secret.mjs` generates
it locally and prints only the hash). Session is an HMAC-signed, httpOnly,
SameSite=Strict cookie scoped to the admin path. Vercel's own password
protection was ruled out — it is a **$150/month** Pro add-on.

> **`dbHealth()` must keep checking columns, not just connectivity.** Deploying
> code ahead of its migration makes every insert fail on the missing column; the
> error is swallowed and the dashboard goes on showing older rows as though
> nothing were wrong. `schema-behind` surfaces that as a banner. A status light
> that is green precisely when you need it not to be is worse than none — this
> shape of failure has appeared **four** times in this codebase.

> **`saveVisit()` returns `false` and never throws.** Correct for production,
> where a lost row must never break tracking — but it means **silent partial
> failure looks exactly like success.** Any script that writes visits must check
> the return value. One seed reported 32 writes while landing 4.

**Charts** (`app/desk-4f7a/Charts.tsx`, `theme.ts`) are server-rendered SVG and
CSS — no chart library, no client JS, hover text from `<title>`. Each panel gets
its own hue because each is a separate single-series answer to "how much".

> **The hue order in `theme.ts` is load-bearing.** Colour-blind separation is
> measured between *neighbours*. The first ordering failed outright — green
> beside orange at ΔE 3.2 for protanopia — and reordering is what turned it into
> a pass. Shuffling those four hues silently breaks a check.

There is **no world map**. A bubble map on a bare graticule read as broken, and
drawing coastlines from memory would be confidently wrong. `CountryList` shows
flag, country, share and cities instead — names and flags come from `Intl` and a
codepoint trick, so no data file. Coordinates are still stored, so a real
projection stays possible if proper outline data is ever added.

**Retention** lives in `lib/db.ts` (`IP_RETENTION_DAYS`, `VISIT_RETENTION_DAYS`)
and is enforced by `/api/cron/purge`, scheduled daily in `vercel.json`. The IP
goes at 90 days, the whole visit at a year. The endpoint **fails closed** if
`CRON_SECRET` is unset. `/privacy` imports those same constants, so the page
cannot advertise a period the code does not apply.

### 6.3 AI assistant (`pages/api/chat.js`)

Groq, model `openai/gpt-oss-120b`, `reasoning_effort: 'low'`. It lives in the
**Pages Router on purpose**. Role-injection was closed and cost bounded in
`df067e5` — do not loosen the message construction without reading that commit.

`npm run build` creates the chat's public-content index after prerendering the
site. `scripts/build-portfolio-index.mts` checks the sitemap against the page,
project, and Notebook registries and extracts sections from the public HTML,
including `<PageFaq>` blocks (`section[aria-labelledby="page-faq-heading"]`)
even when a page mounts them outside `<main>`. Section splitting is restricted
to section-level containers (`SECTION_TAGS`) so `id` attributes on inline
elements inside links do not orphan URLs into bare passages, and `<dd>` counts
as a substantive text block alongside `<p>`/`<li>`. Keep inactive states of
interactive `useState` tabs/previews in the prerendered DOM with `hidden` (and
pair with `[hidden] { display: none; }` whenever a class sets `display: grid`
or `display: flex`, as on `/agents/finn` and `/agents/nanami`) so every state
is indexed without custom hooks. The same build adds hosted PDF and text
content, reviewed media transcripts, and HTML from approved linked project
entry points. Reviewed project descriptions cover apps whose HTML has little
readable text. The build tracks the fetch result separately from whether a
reviewed description was indexed, and fails if a linked `*.houseofnamus.com`
product subdomain is missing from `scripts/portfolio-public-sources.mts`. It
writes a coverage manifest to `build/portfolio-chat/coverage.json` with
per-source status and content digests for canonical pages. Add captions for
meaningful content that only exists in interactive media. New external sources
require an explicit public URL in `scripts/portfolio-public-sources.mts`.
The build verifies that the index is in the `/api/chat` deployment trace. The
chat uses that index for retrieval (allowing up to 4 passages from matched
catalog routes and the top-ranked page, 2 from other pages) and validated
source links. Run `npm run check:portfolio-chat` after building to verify
universal `PAGE_FAQS` coverage and representative evidence queries.
`lib/systemPrompt.ts` holds the assistant's behaviour rules. Conversation context
lives in the open page, and the chat sends a bounded set of recent and relevant
earlier turns to Groq. The `/privacy` page describes that data flow. The API
passes visitor turns and source excerpts as quoted user data, validates model
output and citation IDs, and redirects personal-contact requests to the public
hiring address.

The chat header displays a RAG badge. Hands-free voice starts with an explicit
toggle. An audio worklet keeps a short local buffer and detects turns after a
pause, with a 24-second cap per utterance. `/api/chat-transcribe` sends each
completed turn to Gemini with the public portfolio vocabulary. The chat submits
the resulting text through the same retrieval and guardrails as typed messages.
The chat API signs the approved reply and streams PCM from Gemini’s Puck voice.
Groq’s Austin voice backs up playback and Whisper Large v3 Turbo backs up
transcription. Both use the existing `GROQ_API_KEY`. Groq receives the recording
or approved text only when its fallback is used. A reply stays with the same
voice once playback begins. The text reveal follows the playback clock and the
microphone pauses while the assistant replies. When speech providers reach their
limits, the chat explains that it can continue in text.

### 6.4 The 3D robot mascot (`components/robot/`)

`three` + R3F, model at `public/robot.glb`, built from FBX by
`scripts/build-robot-glb.mjs` (fbx2gltf → gltf-transform → meshopt). The mascot
has a chat takeover mode with recording (`useVoiceRecorder.ts`) and playback
(`useChatVoice.ts`).

### 6.5 Site tour (`components/ui/SiteTour.tsx` + `lib/tour-steps.ts`)

driver.js, and it **crosses routes** — it has to survive navigation (`8adf5ee`).
Both `driver.js` and `driver.js/dist/driver.css` are dynamically imported inside
`runChapter()` (`9bb91f5`) so neither lands on the initial render-blocking path.

### 6.6 Analytics loaded in `layout.tsx`

Vercel Analytics, Vercel Speed Insights, and **one** GA4 property
(`G-9D3BDPZH49`, linked directly to Google Ads; the redundant second
`G-52W6W0B4W6` config call was removed 28 Dec 2026).

> **Trap:** `/privacy` and the footer disclosure must keep matching what
> `layout.tsx` actually loads. If you add or remove a tracker, update the
> privacy page in the same commit.

A **third party now reaches the site from outside `layout.tsx`**: the YouTube
embed in `Film`. It is disclosed on `/privacy` in the same terms it behaves —
nothing from Google loads until the visitor presses play (§6.7).

---

### 6.7 The film and the facade embed (`components/sections/Film.tsx`)

`Who am I?` — a 5:57 animated documentary — sits on the homepage between
`Announcement` and `ExperienceNarrative`. YouTube ID `4AP2eui9720`. It shipped as
*No Obvious Gift* and was renamed on 19 Aug 2026; the master MP4 in
`_source-film/` keeps the old filename.

**It is a facade, not an embed.** A YouTube iframe pulls well over a megabyte of
Google JavaScript. Paying that on every homepage visit, for the majority who
never press play, lands directly on this page's LCP. So the section renders its
own poster (`public/film-poster.jpg`, cut from the master at 7.5s) and mounts the
player only on click, against `youtube-nocookie.com`.

Three things follow, and all three are load-bearing:

- **Privacy.** Nothing from Google touches a visitor unless they choose to watch,
  which is exactly what `/privacy` claims. Replacing the facade with a plain
  iframe makes that page untrue.
- **The poster is chosen.** YouTube's auto-thumbnails tend to land on a dissolve.
- **It is the one light section on a dark site.** Vanta CLOUDS renders a daylight
  sky; the type is dark ink; the video card stays dark so it reads as a
  deliberate band rather than a section that lost its background.

**Consequences of that inversion, each of which was a bug first:**

| Concern | Resolution |
|---|---|
| Reduced-motion fallback | Must be a **light** gradient. A dark one made the section appear light or dark depending on a visitor's OS setting — a page that looks like two different designs. |
| Small-type contrast | Dark-on-light broke it: eyebrow 4.23:1, caption 3.57:1, both under the 4.5:1 floor. Now `#3A434E` at 7.49:1 against the measured sky. |
| Cloud shadow | `cloudShadowColor` is dark enough to fail contrast under **any** usable veil. Not solved by the veil — solved by geometry: CLOUDS renders clear sky at the top of the frame where all the type sits, and drops shadow lower, where the opaque card covers it. **If you move type down this section, that protection is gone.** |

**Loading.** `three` is already a dependency but is code-split behind the robot
mascot, so it is *not* in the homepage's initial bundle — importing it eagerly
would put it there and undo the point of the facade. Both `three` and
`vanta/dist/vanta.clouds.min` are dynamically imported, and only once the section
intersects the viewport. Reduced-motion and screens under 768px skip the effect
entirely, which is why the gradient underneath is a finished design.

Pointer, touch and gyro controls are all **off** — it is a backdrop, and
capturing those fights scrolling on touch.

> Not a bug: the canvas draws at ~1/3 resolution and upscales
> (`vanta.clouds` sets `scale: 3`, `scaleMobile: 12`). The shader is expensive
> and cloud is soft enough that the upscale is invisible. It is why the effect is
> cheap enough to justify at all.

See §5 trap 3 for why the colours are pre-compensated.

### 6.8 The notebook (`/notebook`)

Spotlight is the notebook UI shipped in December 2026. The release and audit are
recorded in [HANDOFF.md §1.40](HANDOFF.md#140-spotlight-ships-on-the-notebook-december-2026).

**Read `BLOG_GUIDELINES.md` before writing a post and `NOTEBOOK_COVERS.md`
before making an image.** This section is the architecture only.

#### Routes

| Route | Rendering | What it is |
|---|---|---|
| `/notebook` | static | The Spotlight index |
| `/notebook/[slug]` | SSG, `dynamicParams = false` | The reading page |
| `/notebook/all` | static | The whole archive, filterable client-side. Accepts `?tag=` |
| `/notebook/category/[slug]` | SSG | One archive per category, eight of them |
| `/notebook/page/[n]` | SSG | Older posts from the index, 12 per page |
| `/notebook/rss.xml` | route handler | The feed |

#### Data — `lib/notebook/`

| File | Role |
|---|---|
| `types.ts` | `Post`, the `Block` union, `CATEGORIES`, `CATEGORY_ACCENT`, `CATEGORY_BANNER` |
| `index.ts` | The `POSTS` registry and every selector: `allPosts`, `magazine`, `furtherReading`, `archivePage`, `postsInCategory`, `popularPosts` |
| `card.ts` | `CardPost` — the eleven fields a card may depend on — and `toCardPost` |
| `posts/*.ts` | One typed module per article |

**Content is typed TypeScript, not MDX.** A malformed post fails `tsc` rather
than rendering wrong in production; `types.ts` argues it at length. There is no
globbing — the explicit `POSTS` array is what keeps the index, the sitemap, RSS,
`/llms.txt` and the category archives from disagreeing.

> **There is no publication gate. A post in `POSTS` is live the moment the build
> deploys.** `allPosts()` sorts on `published` and returns everything — a date in
> the future changes the ordering and the displayed date, nothing else. So the
> registry entry *is* the publish action, and the only thing holding an article
> back is that the commit has not been pushed. Recorded 13 Sep 2026 after a push
> put five articles live at once, two of them stamped with dates that had not yet
> happened (`HANDOFF.md` §1.27). Nothing was broken by it — but if a scheduled
> cadence is ever wanted for real, it has to be built here, not assumed.

#### Composition — two functions decide what appears where

`magazine()` composes the front page and `furtherReading(post)` composes the
related-reading lists on an article. Both functions draw from a pool of
posts and track occupied slots to avoid duplicates.

The 19 curated slots include one lead, three starter picks, five in Latest,
four in More recent, two feature tiles, and four in Editor's ranking. The
remaining articles are paginated in batches of 12. The first batch lives
on the index.

The **By section** directory has its own selection. It lists the newest
articles in each category with at least three posts and links to smaller
categories as chips. Directory entries can repeat an article shown earlier.
`magazineUsedSlugs()` excludes directory entries when it calculates the archive.

#### Spotlight layout

| Surface | Layout |
|---|---|
| Notebook index | A dark masthead with the existing headline, introduction, counts, updated date, and RSS link. The featured article is a single link with its full 3:2 cover, title, answer summary, and Read the article label in the light section below. |
| Start here and Latest | Three illustrated, numbered picks and a category strip on paper. The dark Latest band gives its first item a large cover and lists the remaining headlines with thumbnails. More recent and the editor's selection follow in the same band. |
| By section and Everything else | A light category directory, followed by dark article rows and pagination. |
| Category and numbered archives | Light, breadcrumb-led headers above a dark grid. The first card pairs a large cover with its summary. Category archives link to the other categories. |
| All articles | A light masthead and dark list. Desktop sidebar filters and mobile selects share `BrowseAll` state for categories, tags, sorting, and reset. `?tag=` seeds the filter on the client. The complete list is present in the server-rendered HTML. |

Use the portfolio's hero pattern on the index. The existing H1 starts in bold
Manrope and ends in italic Instrument Serif. Keep the breadcrumbs and headline
in the masthead and keep the article image inside the featured story. The
palette uses approximately 70% dark and 30% light as a visual target. The
balance varies with article length and screen size. Warm accents replace purple
in the notebook UI, and the masthead uses typography in place of decorative
arches or book artwork.

#### The reading page

Four numbers on `.nb` govern it and the tracks sum exactly to the band:

```
--nb-measure: 38rem   --nb-rail: 17rem   --nb-gutter: 3.5rem   --nb-band: 58.5rem
```

The paper opening holds the H1, the teal answer block, and the byline.
Keep `.nb-answer` immediately after the H1. The article's `speakable`
structured data points to it. The cover spans the full band and bridges into
the dark reading area. FAQs, See also, and the article footer return to paper.

The prose aligns with the masthead and cover at the same left edge. Below
64rem the layout narrows to the 38rem reading measure and moves the table of
contents above the prose. The other rail modules follow the body, with the
author portrait retained in the article footer on phones. The rail scrolls
with the article. The existing progress bar, section fragments, share controls,
tag links, and related reading remain available.

#### Colour and typography

`app/notebook/layout.tsx` provides the `.nb-site` scope and the `#nb-amber`
cover filter. `notebook.css` defines the paper, ink, and clay tokens.
`.nb-dark` switches the palette for dark sections. Category accents still
identify categories. The article answer uses a fixed teal gradient across
categories. The `#nb-amber` filter changes cover colours only in the notebook
UI. Original files, alt text, and social previews retain their source values.

Spotlight reuses Manrope for body text and controls, Instrument Serif at
weight 400 for editorial headlines, and DM Mono for labels and metadata.
The index headline combines the two headline styles. The existing font
loading settings are shared with the rest of the portfolio.

#### Motion and rendering

`blog.css` defines CSS scroll-linked reveals for groups of cards and section
rules in supporting browsers. The opening covers stay still on load.
`prefers-reduced-motion` disables those reveals and cover zooms. Lower
sections use CSS `content-visibility: auto` with estimated heights to defer
offscreen rendering while retaining their content in the HTML. Article
text lays out in full when a fragment is targeted so direct links and the
table of contents land accurately.

#### Components — `components/notebook/`

`magazine.tsx` exports the front-page furniture (`LeadStory`, `HeadlineList`,
`CardRow`, `FeatureTile`, `SectionsZone`, `CategoryStrip`, `ArticleRow`,
`BrowseChips`, `Pagination`). `ArticleCard` renders the numbered archive grid.
Category pages render their own cards with tags. `CompactCard` renders the rail
thumbnails and the larger cards in More recent and Keep reading. `PostBody`
renders the typed blocks. `PostCover` serves responsive images through the
static loader or draws deterministic art. `ArticleRail` renders contents,
author, related reading, editor's picks, and sharing.

`BrowseAll`, `ReadingProgress`, and `ShareRow` are the notebook's client
components. Article text and links render on the server so crawlers can read
them without JavaScript.

#### Five traps that have already cost time here

1. **`notebook.css` is imported by five routes.** `.nb-shell`, `.nb-cover`,
   `.nb-toc`, `.nb-answer`, and `.nb-read*` belong to the reader.
   `.nb-mast` and `.nb-title` are shared. `blog.css` uses `.nb-grid` and
   `.nb-card*` across the indexes. Use a modifier for changes limited to
   one route or section.
2. **A bare minimum in `minmax()` is a hard floor.** `minmax(24rem, 1fr)` on
   `.nb-rows` stayed 384px inside a 327px container and ran off the side of a
   phone. Write `minmax(min(24rem, 100%), 1fr)`.
3. **`sizes` must be a prop, never a constant.** `CompactCard` makes it
   *required with no default* for this reason — see `PAGE_OPTIMIZATION.md` §4.2b,
   which records the same failure twice.
4. **`.nb-mast` carries `overflow: hidden`** to clip `BannerArt`, which is
   `100vw` and therefore wider than the page whenever a scrollbar exists. Do not
   move that clip onto `.sd-banner-host` — `globals.css` explains why.
5. **A `promote` block with an href not in `lib/pages.ts` throws at build.**
   Deliberately loud. `seeAlso` filters unknown pages away silently and that has
   always been the worse trade.

### 6.9 Desktop Liquid Glass navigation (`components/layout/`)

Added 28 Dec 2026 (`d14f6c2`, hardened to V8 in `79558f4`). Desktop (`>= 768px`)
uses a floating **Apple Liquid Glass** top pill and hover-activated mega-panel
for **Home** (7 anchors + live Pune/NYC clocks), **Portfolio** (21 shipped
products across 6 categories + right `WHAT'S INSIDE` spotlight), and **About
Me** (6 dossiers). **Mobile (`< 768px`) and `MobileMenu.tsx` ("the slab") are
strictly untouched.**

| File | Role |
|---|---|
| `components/layout/Navigation.tsx` | Shared bar shell (mobile dark slab below `md`, Liquid Glass pill at `>= md`), `navLinks` for `MobileMenu.tsx`, hover-open & `140 ms` hover-out retraction, outside click / `Escape` dismissal, and separate pill/panel `<svg>` filter hosts (`pillSvgRef`, `panelSvgRef`). |
| `components/layout/top-nav-config.ts` | Tiny (~1 KB) top-bar links, jewel accents, and `isLightNavRoute()` polarity map (`/profile`, `/resume`, `/notebook`, `/notebook/*`, `/agents/migi`, `/agents/nanami`, `/agents/finn`, `/crawlers/that-one-crawler`). Split out so mobile downloads zero bytes of mega-menu data. |
| `components/layout/DesktopMegaPanel.tsx` | Lazy desktop-only mega-panel loaded via a module-cached dynamic import triggered on first desktop `pointermove` (0 bytes on mobile and synthetic PSI; synchronous Frame-0 render on human hover). Binds panel Snell filters synchronously in `useLayoutEffect`. |
| `components/layout/desktop-nav-data.ts` | All 21 Portfolio products, 7 Home sections, and 6 About Me dossiers with `proof[]` (3 concrete bullets), `chips[]`, jewel palette (`color`/`color2`/`color3`/`ink`), and preserved `nativeLink` / `external` flags. Imported only by `DesktopMegaPanel.tsx`. |
| `components/layout/liquid-glass-engine.ts` | Ultra-fast quarter-res (`0.5×` pill / `0.25×` panel) 1-PNG, 3-node Snell convex-squircle displacement map generator (`feGaussianBlur` → `feImage preserveAspectRatio="none"` → `feDisplacementMap` → `feColorMatrix`), ~140 KB texture RAM, ~1.2 ms build, cached per dimension. Dynamically imported on desktop Chromium only (`>= 768px`). |
| `components/layout/desktop-nav.css` | Scoped strictly inside `@media (min-width: 768px)`. User-locked dark/split translucency (`0.50` pill / `0.40` panel), light-route polarity, pure CSS `-60°` directional `.sd-lg-bevel-rim`, compact `1366×640` fit (`440px` tall for all 21 items, zero scrollbar), auto-hugging height (`395px` on smaller categories), and zero panel entrance or card motion animations. |

#### Three traps that cost real debugging time here

1. **LightningCSS strips unprefixed `backdrop-filter: url(#...)` if `-webkit-backdrop-filter` follows it.**
   In Next 16 Turbopack builds, writing `backdrop-filter: url(#...)` followed by
   `-webkit-backdrop-filter: url(#...)` leaves only the prefixed rule in the
   compiled chunk, which Chromium evaluates as `none`. Put `-webkit-backdrop-filter`
   **first** and unprefixed `backdrop-filter` **second** on CSS blur fallbacks,
   and write **only** unprefixed `backdrop-filter: url(#...)` on
   `[data-lg-*-svg="ready"]` rules. Verify `.next/static/chunks/*.css` after edits.
2. **Animating `opacity` or `scale` on an ancestor of `backdrop-filter` makes Chromium defer glass compositing until the animation finishes.**
   Both an entrance animation on `.sd-lg-panel` and `<m.header initial={{ opacity: 0 }}>`
   on the top bar caused a 180–600 ms unblurred snap-in. `.sd-lg-panel` carries
   zero entrance animation, and `#tour-nav` is a plain `<header>` keeping
   `transition-all duration-500` solely for the first-visit `.sd-intro-nav` reveal.
3. **`next/dynamic()` adds a first-hover Suspense pause even after `import()` prefetch.**
   Switching from `next/dynamic()` to a module-cached desktop-only dynamic import
   (`cachedDesktopPanel` warmed on first desktop `pointermove`) eliminated a
   531 ms first-hover blank delay while keeping 0 bytes on mobile and synthetic
   Lighthouse/PSI runs. Separate `pillSvgRef` and `panelSvgRef` hosts also ensure
   opening or resizing the panel never invalidates or flickers the top pill's
   live SVG filter.

---

## 7. Data layer — `lib/`

| File | Role |
|---|---|
| `resume.ts` | **Single source of truth for career facts.** Feeds `/resume`, the AI system prompt, `/contact`, and the KRA bullets in `components/sections/OperationalHistory.tsx` (homepage + `/about`). Also owns the **ORCID** (`identity.orcid` / `identity.orcidHref`), which `app/layout.tsx` reads for its `sameAs` array — anything that belongs on a business card lives here and nowhere else. Edit this, never the consumers. |
| `projects.ts`, `archive-projects.ts` | Project cards and the archive |
| `journey.ts` | `/journey` content |
| `experience.ts` | `/experience` content, metadata and JSON-LD. Its figures must agree with `resume.ts` and `journey.ts`; the header records which facts were squared and why PIBM is named only once |
| `learnings-data.ts` | Certificates |
| `faqs.ts` | `/faq` and FAQ schema |
| `systemPrompt.ts` | Assembles the assistant's context from `resume.ts` |
| `contact.ts`, `contact-intents.ts` | Contact routing |
| `db.ts` | All Neon queries |
| `auth.ts`, `admin-path.ts` | Dashboard auth |
| `crawler.ts` | Crawler identification and path classification for `proxy.ts` |
| `crawler-verify.ts` | Checks a claimed crawler identity against the vendor's published IPs |
| `tour-steps.ts` | driver.js steps |
| `useDeferredReveal.ts`, `utils.ts` | Shared helpers |

Per-product content sits beside its components as `*-data.ts` —
`components/migi/migi-data.ts`, `components/penta/penta-data.ts`, and so on.

### 7.1 The two project datasets

These are different things and are easy to confuse:

| File | Drives | Key exports |
|---|---|---|
| `lib/projects.ts` | The **flagship** set. `/projects/[slug]` is SSG'd from it via `generateStaticParams`. | `projects`, `getProject`, `ProjectMeta`, `softwareApplicationJsonLd`, `SITE_URL` |
| `lib/archive-projects.ts` | The **archive** shelf — everything else shipped. | `archiveProjects`, `getArchiveBySlug`, `ArchiveProject`, `ArchiveKind` |

`SITE_URL` lives in `lib/projects.ts` and is imported widely; that is its home.
`softwareApplicationJsonLd` generates per-project structured data.

A product big enough for its own bespoke page gets one (`/projects/aegis-vault`,
`/agents/migi`, …) **in addition to** its entry in the dataset — the dataset
entry is the card that links to it.

### 7.2 `components/sections/` — the homepage and dossier library

Fourteen of these compose `/` (§3.2). The rest are **dossiers** — long-form
product panels used on the homepage and archive: `ImprintDossier`,
`LegatusDossier`, `CiteDossier`, `RoasmindDossier`, `GeekCollectiblesDossier`,
`EmberDossier`, `DPeDossier`, with `DossierMeta` and `ArchiveCard` as shared
scaffolding. `Loader`, `Hero`, `Contact` and `ContactForm` round it out.

Dossier accents, which the design system inherits from these:
IMPRINT ember orange · LEGATUS muted gold · CITE electric violet ·
ROASmind silver · Geek Collectibles neon crimson · EMBER warm orange.

### 7.3 `components/ui/` — shared primitives

`Button`, `GlassCard`, `GradientText`, `SectionWrapper`, `SectionKicker`,
`AnimatedBento`, `PrivacyNotice`, `EasterEggs`, `SiteTour`, `HeroLock`. This is
the only genuinely shared component layer; everything else is per-product by
design.

`HeroLock` is shared because it is site furniture, not page identity: it clears
the chat launcher and the mascot out of a hero's CTAs on phones. It exports a
`useHeroLock(ref)` hook for client components that already ref their own hero
(`Hero.tsx`) and a default `<HeroLock />` component for the product pages, which
are server components and cannot hold a ref. The component **observes its parent
element**, so it belongs directly inside the hero `<section>` and nowhere
deeper; it renders a `hidden` span, so it has no box and no layout effect.

`SectionKicker` is the numbered pill above each long-form homepage heading —
`02 / The Evolution`, `05 / Operating Principles`, `06 / Experience`,
`07 / Academic Foundations`. It is shared precisely because the point is that all
four are the same shape; **colour is not shared**, and each caller passes its own
chip, dot and text classes, because the four sit on white, pale blue and cream
and one hard-coded ink fails contrast on at least one of them.

---

## 8. Adding a product page — the nine wire-in points

Missing one of these is the most common defect in this repo. A new page needs:

1. **The route** — `app/<section>/<slug>/page.tsx`, plus a
   `components/<slug>/<Slug>Visuals.tsx` for its client pieces and optionally
   `<slug>-data.ts`.
2. **`components/layout/Navigation.tsx` + `components/layout/desktop-nav-data.ts`** —
   add the entry in **both** places: under the right submenu in `navLinks`
   inside `Navigation.tsx` (which drives `MobileMenu.tsx`, "the slab"; fold a
   desktop category into another on phones via `MERGE` in `MobileMenu.tsx`, as
   SLMs + LLMs → *Models*), **and** in `PORTFOLIO_CATEGORIES` inside
   `desktop-nav-data.ts` (which drives the desktop Liquid Glass mega-panel,
   including `proof` bullets, `chips`, jewel palette, and `nativeLink`/`external`
   flags). If the new page uses a light/paper background, also register its path
   in `isLightNavRoute()` inside `components/layout/top-nav-config.ts`.
3. **`components/layout/CommandPalette.tsx`** — add id, `/command`, label,
   description, href, icon.
4. **`app/sitemap.ts`** — add the URL with `changeFrequency` and `priority`.
5. **`<HeroLock />`** — mount `components/ui/HeroLock.tsx` as a **direct child
   of the hero `<section>`**. Without it the chat launcher and the mascot cover
   the hero's own CTAs on a phone. See PORTFOLIO_HANDOFF.md §4 for the measured
   overlap on every page.
6. **The closing sequence** — every page ends with the same three blocks, in
   this order, and a page missing them is link-orphaned no matter how good its
   content is:

   ```tsx
   <Breadcrumbs trail={[{ label: "Agents", href: null },
                        { label: "Your Page", href: "/your/path" }]} />
   <PageFaq href="/your/path" variant="dark" />        // or "paper"
   <RelatedPages href="/your/path" variant="dark" />   // must match PageFaq
   <Contact closingBg="…" glowColor="…" hazeColor="…" />
   ```

   `<Breadcrumbs>` emits the visible trail *and* the `BreadcrumbList` JSON-LD —
   do not also hand-roll one. Pass `href: null` for a section with no route:
   `/agents`, `/apps`, `/slms`, `/llms`, `/games`, `/banking`, `/crawlers` and `/ar` all 404. Such a
   crumb shows in the visible trail and is omitted from the JSON-LD — a middle
   `ListItem` with no `item` is invalid and voids the whole list. See
   `AEO_PLAYBOOK.md` §5.4.

   `<Contact />` **is the footer** — the closing panel, the four-column sitemap
   and the white legal strip. It is mounted per page, never from the layout,
   because it is themed per page; pass a `closingBg` built from the page's own
   accent, or `variant="light"` on the paper pages. Do not add a second footer
   below it. See `AEO_PLAYBOOK.md` §5.1.

   Add the page to **`lib/pages.ts`** (a `PageEntry` plus an entry in the
   `RELATED` graph) so the Related block has something to show. Adding it to
   `FOOTER_GROUPS` in `Contact.tsx` is a **separate, deliberate** decision —
   that list is sixteen hand-picked links, not an index.
7. **`lib/page-faqs.ts`** — two to four questions somebody would actually type,
   with self-contained answers. Read the rules at the top of that file first, and
   **do not duplicate a question that already exists in `lib/faqs.ts`**. See
   `AEO_PLAYBOOK.md` §3.
8. **`STATIC_ROUTES` in `lib/crawler.ts`** — one line, the route's path. Miss it
   and the crawler notifier starts reporting the new page as *"requested a page
   that does not exist — 404, no such route"* on every crawl, which is the
   notifier lying in the one direction it was rebuilt to stop (§ the crawler
   subsystem above). Nothing visible on the site breaks, so this fails silently.
   **`node scripts/crawler-check.mjs` catches it** — it walks `app/` and refuses
   to let the list drift. Run it; do not rely on remembering step 8.

9. **`dossier: true` on its `lib/pages.ts` entry** — the flag that lists the page
   on `/projects` under **Documented in depth**, via `dossierPages()`. Miss it
   and the new product is absent from the one page whose job is to enumerate
   what has been built, while `/projects` quietly keeps claiming a total that no
   longer matches its own grid. Nine pages sat in exactly that state until
   8 Sep 2026 — see `AEO_PLAYBOOK.md` §5.5a.

   Set it on a product with a real write-up here. Do **not** set it on a product
   that `lib/archive-projects.ts` already carries with a `detailUrl` (AEGIS VAULT
   is the standing example) — that renders the same product twice on one page.

Also set page-level `metadata` with `alternates.canonical` and an `openGraph`
image, and put screenshots under `public/<slug>/`.

Then run **`node scripts/build-route-dates.mjs`** so the sitemap carries a real
`lastModified` for the new route.

`/llms.txt` needs no action — it is generated from `lib/pages`, `lib/projects`
and the notebook registry by `lib/llms-txt.ts`, so adding the page above
adds it there too. **`public/llms-full.txt` is still hand-written** and does
need an entry.

> **Adding a notebook article is a completely different workflow** and none of
> the seven points above apply to it. Posts are typed data in
> `lib/notebook/posts/`, registered in `lib/notebook/index.ts`, and every surface
> derives from that registry. **`BLOG_GUIDELINES.md` is the reference** — the
> block format, the title and answer-block rules, the closed category list, the
> capped tag vocabulary, the no-duplicate-question constraint, the voice rules,
> and what may never be published. Read it before touching a post.

### Page skeleton conventions

- `page.tsx` is a **server component** holding metadata, content arrays and layout.
- Anything interactive or animated goes in a `"use client"` visuals file.
- Content lives in `const` arrays at the top of `page.tsx`, not inline in JSX.
- A `<style dangerouslySetInnerHTML>` block at the top of `main` carries
  page-scoped keyframes and hover classes, prefixed per page (`mg-`, `fa-`, …).

---

## 9. Environment variables

| Variable | Used by |
|---|---|
| `DATABASE_URL` | Neon Postgres |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Visitor notifier |
| `TELEGRAM_HUMAN_BOT_TOKEN`, `TELEGRAM_HUMAN_CHAT_ID` | Second bot — human-only feed. Optional; unset means no mirror |
| `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET` | `/desk-4f7a` auth |
| `CRON_SECRET` | Guards `/api/cron/purge` |
| `GROQ_API_KEY` | AI assistant |

Helper scripts: `scripts/admin-secret.mjs`, `scripts/auth-check.mjs`,
`scripts/db-migrate.mjs`.

> **`DATABASE_URL` is not the same in both places.** Vercel injects the
> production branch, marked *Sensitive* — which also means it cannot be pulled
> down, and cannot be attached to the Development environment at all. Local dev
> uses a **separate Neon branch**, pasted into `.env.local` by hand, so testing
> can never write into real visitor data. That branch carries a 7-day expiry;
> when it lapses, make a new one in the Neon dashboard and swap the string.

> **Migrating production:** `node scripts/db-migrate.mjs --sql` prints the DDL
> without connecting to anything, for pasting into Vercel's Storage → Query
> editor. Turn **Read-only off** first, and wrap the statements in
> `do $$ … $$` — that editor sends everything as one prepared statement and
> rejects multiple commands.

---

### 9.1 Source assets — the `_source-*` folders

Four folders at the repo root hold **originals that are not shipped**, and all
four are git-ignored. They exist because the served asset is a processed
derivative and the pipeline needs its input kept:

| Folder | Holds | Becomes |
|---|---|---|
| `_source-fbx/` | Mixamo FBX animations (`Idle.fbx`, `Jumping.fbx`, `Running.fbx`, …) | `public/robot.glb`, via `scripts/build-robot-glb.mjs` |
| `_source-journey-art/` | Full-size journey illustrations (`01-prologue.png` …) | Cropped/optimised art under `public/journey/` |
| `_source-journey-assets/` | Real personal artefacts — old screenshots, logos, photos | The evidence shown on `/journey` |
| `_source-film/` | The whole film production: 30 Veo clips, 3 stills, 23 narration files, 3 music beds, and a Remotion studio | `No-Obvious-Gift-master.mp4` → YouTube; `public/film-poster.jpg` |

**The film pipeline** (`_source-film/studio/`) is a Remotion project, 24fps to
match the source footage — rendering 24fps material into a 30fps timeline judders
on every camera move in all 30 clips. Its shape is worth knowing before touching
it:

| File | Role |
|---|---|
| `src/film/timeline.ts` | The clock. 23 chapters, each with a **measured** narration duration and a trailing gap. Everything else derives from these. |
| `src/film/edit.ts` | The cut. Shots declared per chapter as **weights**, not seconds, so re-recording a line re-flows the pictures instead of leaving the edit permanently offset. |
| `src/film/Sequences.tsx` | The 13 coded sequences — anything with a number, UI or type in it. |
| `src/film/Film.tsx` | Draws each shot; owns the grade, the scene joints and the audio mix. |
| `scripts/normalize-vo.py` | Matches every narration file to −16 dB speech RMS. |
| `scripts/build-beds.py` | Loops the music with crossfades (see trap below). |
| `scripts/render-chunks.py` | Renders in 1000-frame chunks against a pre-built bundle, then joins with `-c copy`. |

> **Render in chunks.** A single 8,576-frame 1080p pass exceeded the free space on
> this machine and died with a native crash that reported exit code 0. Chunking
> caps peak scratch usage and is resumable — finished parts are reused, so a
> failure part-way through does not discard an hour. Bundle once
> (`npx remotion bundle`) and render every chunk against it.

> **Trap: `<Audio>` does not loop — it stops.** The music tracks are 111–144s and
> the first bed has to cover 248s, so the film ran in **silence from 1:54 to
> 4:06** — nine chapters — and it presented as "the music is inconsistent"
> rather than as an outright fault. `scripts/build-beds.py` now builds
> `*-bed.mp3` long enough for their spans, joined with 6s crossfades because a
> hard loop point is audible as a click. **Check bed length against span before
> trusting a mix.**

> **Trap: pace reveals to the CHAPTER, not the shot.** Sequences receive two
> clocks, `p` (their own shot) and `cp` (the whole chapter). A reveal paced to
> `p` finishes when its shot ends — which is why the tool list raced ahead of the
> narration and then got cut away from mid-sentence. Anything timed to speech
> uses `cp`.

> **Cut to measured phrase boundaries, not by eye.** Weights set by feel put the
> budget card 2.2s late, the traffic card 4.1s and the delivery card 3.9s — the
> error accumulated because each shot pushed the next along. `ffmpeg`
> `silencedetect=noise=-34dB:d=0.22` gives real sentence boundaries.

> **Trap:** journey art is **cropped before serving**, not with CSS. If an
> illustration looks wrongly framed, fix the derivative in `public/`, do not add
> `object-position` hacks — the horizon alignment on that page depends on the
> crop being right.

Because these are ignored, a fresh clone cannot rebuild `robot.glb`, reframe
journey art, or **re-render the film**. The source folders live on Suman's
machine at `D:\project\sumandebnath\_source-*`.

> **`scripts/build-ascii-portrait.mjs` is the exception that a fresh clone *can*
> run.** Its input is `public/profile/portrait.webp`, which is committed, not a
> `_source-*` folder. It writes `lib/ascii-portrait.ts`, which is also committed
> — the site imports the result and never runs the script. Re-run it after
> changing the source image, the grid or the character ramp, and commit the
> output with the change.

> `_source-film/` is the only copy of the film's inputs and of the studio that
> assembles them. The published MP4 and the YouTube upload are outputs; they
> cannot be edited back into a new cut. **If that folder is lost, the film can be
> replayed but never revised.** It is worth a backup somewhere other than this
> disk.

`/journey` itself is content-heavy rather than code-heavy: `lib/journey.ts` is
~525 lines of story data against a ~119-line page. Edit the data, not the page.
Its interactions are **gesture-gated** — controls are deliberately kept clear of
the mascot and the art (see commits `9c6696e`, `3182b22`).

---

## 10. Working conventions

**Git.** Commit straight to `main`; this project does not use feature branches.
Deploys follow `main` automatically. Commit subjects are lowercase
`type(scope): sentence` and the body explains *why*, in prose.

**Verification.** `npm run build` and `npx eslint <changed files>` before
calling anything done. The npm build also generates the portfolio chat index.

> **`next build` does not run eslint.** Next 16 moved it out, so a green build
> says nothing about lint and the two commands are not interchangeable. Ten
> `react-hooks` errors sat in the tree unnoticed on exactly this — every build
> returned exit 0 with them present.

The **ten** pre-existing errors, as of 27 Aug 2026: nine across
`components/robot/` — `ChatTakeover` ×3, `RobotMascot` ×3, `RobotModel` ×2,
`useWebSpeech` ×1 — and one in `components/analytics/VisitorPing.tsx`. Rules are
`react-hooks/set-state-in-effect`, `immutability` and `purity`, and they are
errors only because `eslint-plugin-react-hooks` 7.1.1 ships the React Compiler
rules at that severity. **React Compiler is not enabled**, so they optimise
nothing and block nothing.

**They are not yours; do not "fix" them incidentally.** Count them before and
after your change and confirm the number is unchanged — that is the check, not
zero. `HANDOFF.md` §1.14 has the per-error reasoning, including which are false
positives in spirit (`RobotModel`'s two are mutations of three.js
`AnimationAction` objects) and which are load-bearing (`VisitorPing`'s is the
arrival-sent guard).

`Navigation.tsx` used to be on that list and is clean now.

**Resetting child state when a prop changes — use `key`, not an effect.** An
effect that calls several `setState`s to put a component back to its initial
values is the pattern `react-hooks/set-state-in-effect` exists to catch, and it
costs an extra render every time. Give the child a `key` derived from the thing
that changed and let React remount it; the state resets for free and the refs
reset with it. `<ExperienceModal key={modalExp?.id}>` in
`app/learnings/LearningsClient.tsx` is the worked example.

> Only safe when nothing depends on the instance outliving the value — check for
> an exit animation or an `AnimatePresence` first. It is safe there because the
> modal returns `null` when closed.

**Performance.** Before running any test or proposing any performance work, read
**`PAGE_OPTIMIZATION.md`**. This page has properties that break the usual
assumptions — a single PageSpeed run is noise, and a trace frequently ends
before the mascot has even loaded.

**Browser verification.** Use the Browser pane tools, never `npm run dev` in a
shell.

> **Trap:** if a screenshot fails with *"the Browser pane is not displayed"*,
> the tab is not compositing — and **rAF, IntersectionObserver and scroll events
> are all suspended.** Scroll-driven UI will look permanently broken when it is
> fine. Verify with `getBoundingClientRect` maths, `read_page` and the build
> instead, and say plainly that scroll behaviour is unverified.
>
> **It is worse than that, learned 19 Aug.** In this state R3F canvases stay
> frozen at their default `300×150`, framer-motion never advances a single
> frame, and **layout reads return `0` for elements with explicit pixel
> widths** — an impossibility in a working engine, and the tell that the
> measurements rather than the CSS are broken. Hours went into chasing a
> "progress bar stuck at 0" that was rendering correctly the whole time.
>
> **Prove rAF is alive before diagnosing anything animated:**
> `let t=0;const f=()=>{t++;requestAnimationFrame(f)};f();setTimeout(()=>console.log('rAF/sec',t/2),2000)`
> — expect ~60. If it prints 0, every animation observation from that session is
> void; fall back to DOM state (inline styles, class lists), which needs no rAF.

**Read-only territory.** The Android sources at `D:\project\migi agent app`
(V1) and `D:\project\migi agent native android app` (V2) are reference material
for `/apps/migi-app`. **Never write to them.**

### 10.0 The first-visit intro sequence

`lib/intro.ts` owns the order things appear in on a first landing on `/`. Read it
before touching `LoaderGate`, the loader's z-index, or when the mascot reveals.

Measured against a production build:

| | First visit | Reload / other route | Driven by |
|---|---|---|---|
| Black cover | ~150 ms, before first paint | — | inline script in `app/layout.tsx` |
| Loader | on hydration, ~3.8 s | — | `LoaderGate` |
| Cover fades out | loader ends, over 600 ms | — | `.sd-intro-out` |
| Navigation | +1.0 s | immediate | `.sd-intro-nav` in `globals.css` |
| Mascot (runs in from the right) | +2.5 s | +0.8 s | `useReveal` |
| Chat launcher | +3.5 s | +1.4 s | `useReveal` |

> **All three are on one clock, and that is the point.** Chat briefly ran on a
> flat timer from page load while the other two keyed off the loader, so a first
> visit showed chat five seconds *before* the robot and a reload showed the
> robot first — same code, opposite order. If you change one delay, keep the
> ordering intact.

> The reload delays are short rather than zero on purpose: the mascot pulls
> ~2.4 MB and starts WebGL, and firing that during first paint is what costs
> LCP. Under a second is imperceptible and keeps it off the critical path.

Four things here are load-bearing, and each was a bug first:

> **The loader was `z-200` — below the chat launcher (1000), the mascot (9999)
> and the nav (10000).** All three drew straight over the loading screen. It is
> now `z-99999`. Raising anything above that puts it back on top of the intro.

> **`LoaderGate` must not key off `!visible`.** During hydration
> `useSyncExternalStore` returns the *server* snapshot first — "already seen" —
> so `visible` is false for one render. Keying off it lifted the cover the
> instant React booted and started the mascot's clock so early it revealed
> *during* the loader. Key off `dismissed` and `introRunsThisLoad()`.

> **The inline script's 8 s failsafe must stay cancellable.** It exists for
> "React never arrived", but slow hydration plus a ~6 s loader can exceed any
> fixed deadline — and a failsafe firing mid-loader frees the nav early and
> lifts the cover under a running intro. `LoaderGate` clears it once the loader
> is on screen.

> **The mascot's entrance effect returns no cleanup, deliberately.** It did
> once, and a re-run cancelled the arrival timer of an entrance already in
> flight — leaving `busyRef` true forever, so the robot reached its corner and
> then ignored every hover and tap, its whole chase dead. `enteredRef` makes it
> run once; teardown is unmount-only.

> **The entrance travel is a CSS keyframe, not a transition on `x`.** The
> transition version set the transition and the target in the same React commit,
> so the browser saw both in one style recalculation, had nothing to animate
> from, and snapped the robot home while the Running clip played on the spot.
> It was *intermittent*, because it depended on commit timing. A keyframe
> starts on mount and cannot race. It rides its own wrapper so it never contends
> with the inline `translateX` the chase writes.

> **Fill mode is `backwards`, never `both`,** on the entrance, the chat
> launcher and the loader's signature wipe. An animated value outranks a normal
> declaration, so a forwards fill would leave the animation's end state in force
> — killing the chat pill's `:hover` lift, and pinning the mascot under a
> transform the chase is trying to drive.

#### The mascot renders on demand, not on every frame

> If the robot looks or behaves wrong, go to **`ROBOT_ROLLBACK.md`** — it is
> indexed by symptom and carries the per-item undo for everything below.

Both canvases run `frameloop="demand"` with a `FrameLimiter` (in
`RobotCanvas.tsx`) calling `invalidate()` on a rAF clock — **30fps while the
robot is idling, 60 while it is running or jumping**, and 60 in the chat
takeover while the rig is flying between corner and panel. Measured: **119 →
59 draw calls per second at rest**, which is the largest single saving
available on this page.

- rAF, never `setInterval` — rAF stops in a background tab; a timer would go on
  redrawing a robot nobody is looking at.
- `RobotMascot` derives the rate from `anim`, so it is state-driven and the
  escalation happens on the same render that starts the run.
- **If the robot ever appears frozen, look here first.** Under `demand`,
  nothing renders unless something asks; a broken limiter shows a single
  static frame rather than an error.
- `dpr` is capped at **1.5**, not 2 — 56% of the pixels on a 2× display, 25% on
  a 3× phone. Antialiasing stays **on** deliberately: the robot is a dark
  silhouette on a transparent background, which is exactly where jagged edges
  show, and pixel count is the cheaper lever.

#### WebGL context loss — why the robot came back black

Browsers discard the WebGL context of a backgrounded tab. three re-uploads
image-backed textures on restore, but the environment map ends up as a GPU-side
PMREM cubemap that nothing regenerates — and with both robot materials at
`metalness: 1.0`, losing it removes nearly all of their light. Alt-tab away,
come back, and the robot is near-black with no reflections on its skin.

drei guards this **only for gainmap formats** (`webp`/`jpg`) and returns early
for `.hdr`, which is what this project uses, so nothing upstream handles it.
Both canvases now listen for `webglcontextrestored` and remount themselves via a
`key`. Blunt, and correct: it is a certain rebuild of a state that is already
broken, and it costs nothing until a context is actually lost.

The nav is held by **CSS, not React state**, because it is server-rendered:
gating it on a client value would hide it in the HTML from crawlers and from
anyone without JavaScript. No script means no class means no change.

Repeat visits and every other route are untouched — no cover, no nav hold, and
the mascot keeps its old `useDeferredReveal` timing with no entrance.

### 10.1 Immutable static assets — a standing rule

`next.config.ts` serves two paths with
`Cache-Control: public, max-age=31536000, immutable`:

| URL | What it is | Rebuilt by |
|---|---|---|
| `/hdri/city-256.hdr` | The environment map both robot canvases light from (Poly Haven, CC0) | `scripts/shrink-hdri.mjs` from `city.hdr` |
| `/robot-v2.glb` | The mascot model | `scripts/build-robot-glb.mjs` → `scripts/shrink-robot-textures.mjs` |

Two full-size masters sit beside them and are **not served**: `hdri/city.hdr`
(1.5 MB) and `robot.glb` (1.07 MB). They are the inputs to the two shrink
scripts, so keep them.

Everything else under `public/` keeps Next's default
`public, max-age=0`, which revalidates on every visit. These two are exempt
because the mascot is mounted in the **root layout**, so both files are fetched
on *every page*, and together they are ~2.4 MB.

> **The rule: `immutable` means a browser will not revalidate for a year.
> Replacing either file in place ships the change to nobody who has already
> visited the site.** There is no cache-bust, no 304, no "hard refresh will fix
> it" for real visitors. If either asset is ever regenerated it **must get a new
> filename** — `robot-v2.glb`, `city-v2.hdr` — and every reference updated with
> it. For `robot.glb` those references are `components/robot/RobotModel.tsx`
> (both `useGLTF("/robot.glb")` and its `useGLTF.preload`); for the HDR they are
> `components/robot/RobotCanvas.tsx` and `TakeoverRobotCanvas.tsx`, which must
> always stay in step with each other.

`scripts/build-robot-glb.mjs` prints this reminder when it finishes, because
that is the moment it becomes relevant.

Adding a new long-cached asset means adding it to the table above as well as to
`next.config.ts`. If an asset's content changes on a schedule you do not
control, it does not belong here — give it `max-age` in days instead.

---

## 11. How much of this is verified

Written 12 August 2026. Being straight about confidence, because a document that
hides its own gaps is worse than one that admits them.

**Read directly from the codebase and safe to rely on:** the stack and versions,
the full route map, every accent hex in §3, the global chrome and homepage
composition, the `lib/` inventory, both project datasets, env vars, the
`_source-*` folders, `next.config.ts` / `vercel.json`, and all four traps in
§5 and §10 — each of those was hit and diagnosed in practice.

**Summarised from source comments and commit history rather than a full read:**
the internals of the visitor notifier, the admin dashboard, the AI assistant and
the site tour. Their *contracts* and constraints here are accurate; their
line-level behaviour is not exhaustively documented.

**Not documented in depth:** the interiors of the individual product pages other
than `/apps/migi-app`, and the section/dossier components beyond their names and
accents. They follow the pattern in `PORTFOLIO_HANDOFF.md` §4, but each has its
own bespoke layout that has not been catalogued here.

If you go deep in one of those areas, extend this file while you are in there.

### Added 18 August 2026 — and how it was checked

§6.7, §9.1's film pipeline and §5 trap 3 were all written from work done that
day. Everything in them was verified by **measurement rather than by eye**, which
matters because it had to be: the browser pane would not composite for that whole
session, so no screenshot was ever possible.

What that meant in practice, and what to reuse:

- **DOM assertions instead of screenshots.** Section order was confirmed with
  `compareDocumentPosition`, not by looking. The facade was proven by checking
  that no `iframe` exists before the click and that its `src` is
  `youtube-nocookie.com` after.
- **Canvas pixel sampling** for the colour fix — `drawImage` into a 2D canvas,
  then read points. This is the only reason "the clouds are white now" is a fact
  rather than a hope.
- **Computed contrast ratios**, blending each foreground against the background
  *after* the veil's alpha. The accessibility notes in §4 warn that naive
  `color` vs `backgroundColor` checks report false ratios and cannot see
  gradients at all; that warning is what caught the 4.23:1 and 3.57:1 failures.

**Still unverified: how any of it actually looks.** The band against the black
sections above and below, the sun glare's position behind the card, and the
mobile fallback have been reasoned about and never seen. If something looks
wrong there, the documentation is not lying to you — it simply never covered
appearance.
