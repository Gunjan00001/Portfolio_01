# Architecture

Detailed reference for this repository: how the portfolio is built, how every piece talks to the
next, what the performance and security budgets are, and how to change things safely.

Related docs: [`FLOW.md`](FLOW.md) (flow diagram) · [`../README.md`](../README.md) ·
[`../AGENTS.md`](../AGENTS.md) (rules) · [`../COLORS.md`](../COLORS.md) ·
[`../SECURITY.md`](../SECURITY.md) · [`../DECISIONS.md`](../DECISIONS.md) ·
[`../logs.md`](../logs.md) · [`AUDIT-2026-12-18.md`](AUDIT-2026-12-18.md) (production readiness).

## 1. Principles

| Principle | What it means here |
|---|---|
| Static first | No server code, database, login, cookies or analytics. Every page is plain HTML served by GitHub Pages. |
| Zero dependencies | No framework, bundler, npm or third party runtime request. Fonts are self hosted. |
| Raw browser APIs | Hand written CSS, vanilla JS through one `requestAnimationFrame` scheduler, local WebP hero robot and backdrop driven by CSS transforms. |
| Sharp and light | Native resolution local WebP hero images, compositor only CSS transform animations, one rAF task that sleeps when pointers settle. |
| Honest content | Facts trace to the owner supplied resume (`resume.pdf`) and repo READMEs; no invented experience; resume PDF published at owner request. |
| Readable by people and agents | Real HTML text, JSON-LD on every page, `llms.txt` / `llms-full.txt`, open `robots.txt`, `sitemap.xml`. |
| Logged | Every edit appends an entry to `logs.md`; versions are tagged `major.minor.bugs`. |
| Cached with a limit | A same-origin service worker serves the shell cache-first for at most 48 hours per entry, then refreshes from the network. |

## 2. Repository map

```
.
├─ index.html                 single page portfolio (hero, about, work, bench, why, contact)
├─ 404.html                   branded GitHub Pages not found page (noindex, no JS)
├─ projects/                  four main project pages
│  ├─ asr.html                 P.01 1 Bit Speech Recognition (both approaches)
│  ├─ schluesselbild.html      P.02 Schlüsselbild
│  ├─ scene-change-3d.html     P.03 3D Scene Change Detection
│  └─ rootssecure.html         P.04 RootsSecure (NRI Plot Sentinel)
├─ style.css                  tokens, layout, CSS animations, @font-face, project page styles
├─ main.js                    rAF scheduler, hero robot tilt + thruster glow + tap hop, all interactions, cache registration
├─ resume.pdf                 public resume PDF (185 KB, precached, linked from contact socials)
├─ sw.js                      service worker: cache-first shell + assets, 48 h TTL, auto-refresh
├─ assets/
│  ├─ robot.webp              hero robot cutout with thruster jets (transparent WebP, 908x903)
│  ├─ space-cupola.webp       graded hero backdrop (cupola, bright Earth horizon, warm lights)
│  ├─ og.jpg                  Open Graph / Twitter share card (1200x630 JPEG, graded cupola + thruster robot)
│  └─ fonts/                  5 woff2 latin subsets (Fraunces, IBM Plex Mono)
├─ docs/
│  ├─ ARCHITECTURE.md         this file
│  ├─ FLOW.md                 flow diagram explanation + Mermaid source
│  ├─ flow.svg                the flow diagram (rendered SVG)
│  └─ AUDIT-2026-12-18.md     production readiness report
├─ .well-known/security.txt   RFC 9116 disclosure contact
├─ .nojekyll                  serve dotfiles and folders raw on GitHub Pages
├─ robots.txt                 crawlers + AI bots allowed, sitemap reference
├─ sitemap.xml                5 page URLs
├─ llms.txt · llms-full.txt   compact + complete site text for AI agents
├─ README.md                  visitor facing overview
├─ AGENTS.md                  hard rules for contributors and agents
├─ DECISIONS.md               why things are the way they are (newest first)
├─ COLORS.md                  palette tokens, role accents, hero robot and backdrop notes
├─ SECURITY.md                threat model, controls, checks run, residual risks
└─ logs.md                    append only change log (required on every edit)
```

The repository is the GitHub user site `gunjan00001.github.io`, so the site is served from the host
root `https://gunjan00001.github.io/` and `robots.txt`, `llms.txt`, `sitemap.xml`,
`.well-known/security.txt` resolve at the root. `404.html` is served by GitHub Pages for bad URLs.

Runtime dependency graph: `index.html` and `projects/*.html` → `style.css?v=…` + `main.js?v=…` →
`assets/robot.webp`, `assets/space-cupola.webp` + `assets/fonts/*.woff2`. Nothing else is requested at runtime. On HTTPS (or
localhost) `main.js` also registers the same-origin service worker `sw.js` (optional cache layer,
see section 7).

## 3. Page anatomy

### 3.1 Main page (`index.html`)

```
body[data-accent="ochre"]
├─ .skip                      skip to #work link (first focusable)
├─ .cursor                    custom cursor dot + ring (fine pointers only)
├─ nav.rail                   6 links: top, about, work, bench, why, contact (side rail → bottom pill ≤900px)
├─ header.hero#top            .hero-bot (.hero-bot-glow + img.hero-bot-img thruster robot webp),
│                             .hero-inner (kicker + divider + status, split h1 with data-full="Gunjan Pal",
│                             scrambled roles, lede, 3 pill CTAs Projects / Resume / Contact),
│                             .hero-foot (centered Scroll to explore + line + arrow only)
├─ main
│  ├─ section#about           02 Bench notes: one resume bio paragraph, typewriter line (#nowText),
│  │                            doodle, stats 04 / 15+ / 03 (B.Tech ECM · 2024 to 2028); no secondary paragraph
│  ├─ section#work            03 Things I've built: 4 main .project-cell cards (.project[data-tilt]) +
│  │                           6 expandable .side-item weekend builds
│  ├─ section#bench           04 Bench: 4 resume skill groups (skill names only, right notes removed) +
│  │                            4 Coursera certificate links in Machine Learning + .bench-soft Human skills (6 rows)
│  ├─ section#why             05 Why you should hire me: 4 .why-card (no lede), .why-roles leadership strip
│  │                            (one-line role names only) + achievements strip (one-line, no notes)
│  └─ section#contact         06 Contact: heading, magnetic copy button (#copyEmail), mailto, socials
│                              GitHub, LinkedIn + (7,500+ connections) bracket, Resume PDF, X; no standalone note
├─ footer.foot                copyright, status text, live local clock (#clock)
├─ .toast                     aria-live status for copy feedback
└─ script[src="main.js?v=…" defer]
```

Intro copy markers: `data-split` splits the h1 into letter spans; `data-scramble` holds the final
role string; `#nowText` is the typewriter target; `.count[data-to][data-pad]` drive stat counters.

### 3.2 Project page template (`projects/*.html`)

All four main project pages share the same structure and load `../style.css?v=…` and `../main.js?v=…`:

1. `.proj-top` — back link to the home page + `P.0x / 04 · tags`.
2. `.proj-hero` — kicker, `h1.proj-title`, `.proj-lede` ("In plain words: …"), repo + all projects links.
3. `.proj-sec` blocks in order: `01 The idea`, `02 System design & data flow`, `03 Method`,
   `04 Stack`, `05 Results / status`, `06 Reading` — a two-column grid (15rem label column +
   content), one column ≤820px. Reused components: `.flow-chain` stage cards (`01 Stage` label,
   title, what happens and how data moves) and `.design-map` rows (Inputs, Components, Artifacts /
   Trust boundary, Outputs, Boundaries / Failure gates), `.steps` numbered list, `.bench-list`
   stack rows (`.leader` dotted leader + `.note` right note), `.facts` bullets, `.papers` links.
4. `nav.proj-next` — all projects link + next project (loops through the four main projects).
5. `footer.foot` with clock.

`main.js` is defensive: modules whose elements are absent simply return, so the same script runs
on project pages (cursor, clock, placeholder guard, CSP-safe behaviour) without
the hero bot, rail, counters or copy button.

### 3.3 Not found page (`404.html`)

Standalone, no JS, `noindex`; reuses `.proj-top`, `.proj-wrap`, `.proj-hero`, `.proj-link` and
`.foot` with root absolute `/style.css?v=…`, links back to `/` and `/#work`, the same CSP and
referrer meta as content pages. GitHub Pages serves it automatically for unknown paths.

## 4. CSS architecture (`style.css`)

Order: `@font-face` (self hosted) → `@property --accent` → `:root` tokens → accent channels (reset
base → tokens → utilities → layer backgrounds → cursor → rail → hero → sections → about →
work → bench → why → contact → footer/toast → project pages (including `.flow-chain` and
`.design-map`) → responsive → reduced motion). Native
scrollbar is hidden with CSS while scrolling stays functional; selection uses a translucent accent.

* **Tokens:** base `--bg #0a0b0d`, `--bg2 #101319`, `--ink #e9e8e4`, `--muted #8b9199`, `--line
  #1a1e25`, `--line2 #282e38`; accents `--ochre #d4a15f`, `--sage #9cbd9f`, `--heather #b1a3c6`,
  `--clay #cd8a72`; type `--serif` Fraunces, `--mono` IBM Plex Mono; layout `--pad`, `--maxw`,
  `--ease`. See `COLORS.md`.
* **Accent morph:** each section has `data-accent="ochre|sage|heather|clay"` → `--sec-accent`.
  JS mirrors the visible section onto `body[data-accent]` → `--accent`, animated because
  `--accent` is registered with `@property` (`syntax: '<color>'`, `inherits: true`).
* **Hero backdrop:** `.hero` paints the graded `assets/space-cupola.webp` (cover, centre 44%,
  bottom in portrait) and `.hero::before` adds the lighter readability scrim. `.hero-bot` holds
  `.hero-bot-glow` (soft `--thruster` radial glow, blur 18px, pulse) and the transparent
  `assets/robot.webp` thruster cutout at z-index 1; content sits at z-index 2. Hero CTA buttons:
  filled ink Projects pill with play SVG, outlined Resume pill with document SVG (opens
  `resume.pdf`), outlined Contact pill with chat SVG. `.hero-foot` is a centered Scroll to explore
  cue + line + arrow only (no location/HUD). Layers: rail 20, toast 90, cursor 80, hero bot 1,
  hero inner 2.
* **No scroll-reveal animation:** there is no `.reveal` CSS or JS; every section renders
  immediately for no-JS visitors, full-page screenshots and crawlers. No ticker, progress hairline,
  ghost-number scroll drift or HUD exists. Section labels are plain (no small number) and each
  `data-num` ghost number (02–05) is anchored at the same offset under its header hairline.
* **Only transform and opacity animate** in CSS: letter rise, caret blink, cover scanner band,
  hero name parallax vars, `bot-float`, `thruster-pulse` (opacity + transform), `bot-hop`, accent/
  colour transitions on hover. `will-change` only on the few long lived layers.
* **Responsive contract:**
  | Range | Behaviour |
  |---|---|
  | ≥1700px | `--maxw: 96rem`, body 16px |
  | 1025–1699 | desktop layout; hero fills viewport (100svh); left rail; robot on the right |
  | portrait ≤1024px | rail becomes bottom pill; hero `min-height: 0`, content starts at 2.3rem; grids collapse to one column; background anchors bottom; robot sits in a reserved band (`padding-bottom: clamp(11rem, 26vw, 14.5rem)`) |
  | ≤640px portrait | hero reserves a 13.75rem band for the robot under the buttons, robot width 11.5rem (`.hero-spin` hint shown) |
  | ≤600px height landscape | tighter hero paddings, name sized by `min(14vw, 21vh)`, narrow copy column, compact pill buttons so CTA clears the bottom rail, robot shrinks on the right, foot hidden |
  | ≤520 / ≤360px | stacked bench notes, tighter paddings, smaller hero name |
  | `(hover: none)` or ≤640px | project spec sheet becomes a static block inside the cover, hover-only effects disabled |
  | `(pointer: coarse)` | larger tap targets |
  | `prefers-reduced-motion: reduce` | all CSS animation/transition durations ≈ 0; content visible; cursor hidden; cover scanner hidden; bot float/glow disabled |
* **Hero art swap:** replace `assets/robot.webp` (keeping width/height/`aspect-ratio` in sync) and/or
  `assets/space-cupola.webp` and keep the `.hero::before` scrim dark enough for copy contrast.
  `--thruster` is the single hero-only cool glow token in `:root` and `COLORS.md`. Hero footer is
  centered `Scroll to explore` only; CTAs are three pills (Projects, Resume, Contact).

## 5. JavaScript architecture (`main.js`)

One IIFE, strict mode, no globals, no network or storage access. Sections in file order:
constants/helpers → scheduler → `splitName` → `initScramble` → `initHeroBot` → counters → nav →
cursor → tilt → magnet → typist → projects → copy → clock → placeholders → cache (`initCache`) →
boot sequence. No reveal observer, scroll fx, ticker or progress code exists.

### 5.1 Scheduler

```js
const tasks = [];           // each task: (dt, tSeconds) => busy boolean
function wake() { if (!rafId && !document.hidden) rafId = requestAnimationFrame(frame); }
function frame(now) {
  const dt = Math.min((now - lastNow) / 1000, 0.05);
  let busy = false;
  for (const task of tasks) if (task(dt, now / 1000)) busy = true;
  if (busy) wake(); else lastNow = 0;   // sleep when nothing reports busy
}
```

`visibilitychange` cancels the pending frame when hidden and wakes on return. One shot work
(scroll fx, resize) sets a dirty flag and calls `wake()`; the task clears the flag and returns
`false` so the loop goes back to sleep.

| Task | Reports busy while | Notes |
|---|---|---|
| Hero bot tilt | pointer targets still easing | CSS `--rx/--ry/--tx/--ty` and name `--hx/--hy`; returns false when settled (no HUD task) |
| Cursor | dot / ring / scale still catching up | desktop fine pointers only |
| Tilt | any project card easing to target rotation | targets set in pointer events, smoothing here |
| Magnet | copy email button easing to offset | clamped ±14 / ±10 px |
| Counters | count-up tween running | started once by IntersectionObserver |
| Scramble | role letters still locking in | stops and removes itself |
| Typist | About section visible | types, holds, deletes, loops, pauses offscreen |

### 5.2 Observers and events

* Counter IO (`threshold 0.5` on each `.count`): starts tween once.
* Nav IO (`rootMargin -45% 0px -50% 0px`): active rail link + `body[data-accent]` from
  `section.dataset.accent`.
* Hero IO (`threshold 0`): toggles `.is-paused` on the hero bot (pauses the CSS float) and
  keeps the `visible` flag used by `initHeroBot` so offscreen pointer moves do not wake the loop.
* Typist IO on `#about`: toggles `visible`.
* `pointermove` on `window` (passive): normalized pointer position relative to the hero drives the
  robot tilt targets and hero name parallax (skipped while the hero is offscreen). Secondary
  pointermove listener tracks cumulative movement for the active press.
* `pointerdown` on hero (outside `a, button`): records press (id, start coordinates, moved = 0).
* `pointerup`: if the press moved under 6px, adds `.is-happy` to the hero for 900ms (CSS hop).
  Native click therefore reaches anchors and buttons inside the hero unchanged.
* `pointercancel`: cancels press without hopping.
* `pointerleave` on `documentElement`: resets tilt and name parallax targets to zero.
* Copy button: `navigator.clipboard.writeText` with a hidden textarea fallback; toast text via
  `textContent`; `aria-live="polite"`.

## 6. Hero robot (image + CSS transform)

### 6.1 Assets and layers

* `assets/space-cupola.webp` (1672x941, ~144 KB, graded) is painted by `.hero`
  (`background-size: cover`, `background-position: center 44%`, bottom in portrait) and darkened
  by the lighter `.hero::before` scrim gradients (.93 left → .82/.46 mid → .08/.05 right plus a
  light vertical vignette and soft left radial shade).
* `assets/robot.webp` (908x903 transparent WebP cutout with blue thruster jets, ~105 KB) is
  rendered by `.hero-bot > img.hero-bot-img`, absolutely positioned at z-index 1 on the right on
  desktop, in a reserved band under the buttons in portrait, and small on the right in short
  landscape. `.hero-bot-glow` behind it draws a soft `--thruster` radial glow (blur 18px, pulse
  opacity .55 to .9 and scale .94 to 1.05). No canvas, no WebGL, no shader, no HUD.

### 6.2 Motion and interaction

* Base transform on `.hero-bot`: `translate3d(0, -50%, 0) perspective(1100px) rotateX(var(--rx, 0deg))
  rotateY(var(--ry, 0deg)) translate3d(var(--tx), var(--ty), 0)`, origin `50% 55%`.
* Idle float: `.hero-bot-img` runs `bot-float` (translateY 0 → -14px, rotate -1.1deg → 1.2deg,
  5.8s) and `.hero-bot-glow` runs `thruster-pulse` (opacity .55 → .9, scale .94 → 1.05, 3.2s).
  An IntersectionObserver toggles `.is-paused` on the bot when the hero leaves the viewport,
  which sets `animation-play-state: paused` on both.
* `initHeroBot()` in `main.js` runs one rAF task while targets are catching up. `pointermove` sets
  `nx/ny` from the hero rect (clamped -1..1); target tilt is `rx = ny * 6`, `ry = -nx * 11`
  degrees, `tx = nx * 12`, `ty = ny * 9` px, and the hero name drifts opposite (`hx = -nx * 14`,
  `hy = -ny * 8` px). Smoothing is `1 - exp(-dt * 8)`; the task returns false once settled so the
  scheduler sleeps. Pointer leave resets the targets to zero.
* Tap: pointerdown on the hero (outside `a, button`) records the press; if cumulative movement
  stays under 6px, pointerup adds `.is-happy` to the hero for 900ms, which plays `bot-hop` (CSS
  transform keyframes only). Links and buttons keep native clicks. Touch tap resets tilt targets;
  vertical scrolling stays native (`touch-action: pan-y`).
* No HUD exists anymore; `initHeroBot` only updates CSS custom properties and the hop class.
* Reduced motion: `initHeroBot()` returns immediately and CSS sets `.hero-bot-img` and
  `.hero-bot-glow` animations to `none`, so the image sits still with a steady soft glow.

### 6.3 Tuning and swap

* Tilt and translate amplitudes live in `initHeroBot()`; float, thruster pulse and hop duration/
  easing live in `style.css` (`bot-float`, `thruster-pulse`, `bot-hop`).
* To change art, replace `assets/robot.webp` or `assets/space-cupola.webp`, keep the scrim dark
  enough for copy contrast, and log the asset change.
* The old WebGL signed distance field robot (GLSL shader, raymarch, orbit, 360 degree spin, DPR
  and adaptive resolution code) was removed in v1.17.0 along with `assets/room.svg`.

## 7. Service worker cache limiter (sw.js, 48 hour cap)

`sw.js` is an optional same-origin cache layer registered by `initCache()` in `main.js` on
HTTPS or localhost (skipped on `file://` and when service workers are unavailable). Project
pages register `../sw.js`, which resolves to the root script and therefore controls the whole
site scope.

| Setting | Value |
|---|---|
| Cache name | `portfolio-1.20.0` (bump with every release) |
| Maximum age | `MAX_AGE_MS = 48 * 60 * 60 * 1000` (48 hours) per cached entry |
| Entry timestamp | response header `x-sw-stored` = epoch ms when stored |
| Precached shell (16 entries) | `./`, `index.html`, `resume.pdf`, four `projects/*.html`, `style.css?v=…`, `main.js?v=…`, `assets/robot.webp`, `assets/space-cupola.webp`, five `assets/fonts/*.woff2` |
| Handled requests | same-origin GET navigations + static assets (`.css .js .svg .woff2 .png .jpg .webp .ico`); cross-origin and `sw.js` itself are never intercepted |
| CSP | `worker-src 'self'` added alongside `script-src 'self'` on all six HTML pages |

**Lifecycle**
1. `install`: fetch each precache URL with `cache: 'reload'`, stamp `x-sw-stored`, store, then
   `skipWaiting()`.
2. `activate`: delete every `portfolio-*` cache except the current one, then `clients.claim()`.
3. `fetch` → `handle()`:
   * **Hit and younger than 48 h** → serve the cached response directly (no network).
   * **Hit but 48 h old or unstamped** → fetch fresh with `cache: 'no-cache'`; on success stamp
     and replace; on network failure serve the stale copy (offline resilience).
   * **Miss** → fetch from network, store (for navigations and static assets), return; a failed
     navigation falls back to the cached `index.html`.
   * Trailing-slash navigations (e.g. `/`) fall back to the cached `index.html` key.
4. Registration uses `updateViaCache: 'none'` and calls `registration.update()` on each load, so
   a changed `sw.js` is picked up at the next visit.

**Release invalidation:** bumping `CACHE` (e.g. `portfolio-1.20.0` becomes `portfolio-1.21.0`) and the
`?v=` precache values together with the page links makes the new worker download fresh files and
drop old caches on activate, so a deploy appears on the next visit instead of waiting up to 48 h.
Without a release, every entry still expires and refreshes automatically after 48 hours, and
GitHub Pages' HTTP cache default (`max-age=600` + ETag) revalidates HTML every 10 minutes.

**Tested locally** (127.0.0.1 is a secure context): worker active in root scope, cache
`portfolio-1.20.0` with 16 entries, fresh entries kept their timestamps across a reload (cache
hit), an entry aged to 49 h was refetched and restamped on the next reload, and project pages
were controlled by the same root worker.

## 8. Other runtime modules

| Module | Element contract | Behaviour |
|---|---|---|
| `splitName` | `.hero-name[data-split]` | splits text into `.letter` spans with `--i` delay; adds `aria-label` |
| `initScramble` | `[data-scramble]` | decodes final string from random glyphs over ~1.5 s; skips under reduced motion |
| `initCounters` | `.count[data-to]` | easeOutExpo count-up (1.5 s), zero padded with `data-pad` |
| `initNav` | `.rail a[data-target]`, sections | active link + body accent from visible section |
| `initTypist` | `#nowText` | types, holds 1.7 s, deletes, cycles phrases; pauses when About offscreen |
| `initCursor` | `.cursor`, `.cursor-dot`, `.cursor-ring` | fine pointers only; dot chase 42, ring 15, scale 1 → 1.7 on links/buttons/cards |
| `initTilt` | `[data-tilt]` | per-card pointer targets `±6/7°`, rAF easing 11, rect cached on enter |
| `initMagnet` | `#copyEmail` | offset toward pointer (0.22x/0.35y clamped ±14/±10), easing 12 |
| `initHeroBot` | `#heroBot`, `.hero-bot-glow`, `.hero` | pointer tilt + name parallax in one rAF task, tap hop class, pauses float + thruster glow offscreen; skipped under reduced motion; no HUD |
| `initProjects` | `.project-toggle` | toggles `.open` on `.project, .side-item`, sets `aria-expanded`; CSS expands grid row |
| `initCopy` | `#copyEmail[data-email]`, `.toast` | clipboard + fallback, toast 2.6 s, label "✓ copied" 2.2 s |
| `initClock` | `#clock` | local `HH:MM:SS`, `setInterval` 1 s |
| `initPlaceholders` | `a[aria-disabled="true"]` | prevents default jump on placeholder links |
| parallax | `.hero-name` | translate ±14/±8 px opposite pointer (`--hx`, `--hy`) |

## 9. Accessibility

* `lang="en"`, one `h1` per page, ordered `h2`/`h3` sections, semantic `header`/`nav`/`main`/
  `section`/`article`/`footer`.
* Skip link to `#work` on the main page; visible `:focus-visible` outline (accent, offset 3px).
* Split hero name exposes `aria-label` and marks letter spans `aria-hidden`.
* Project toggles are `<button>` elements with `aria-expanded`; hidden details remain in DOM.
* Toast is `role="status" aria-live="polite"`. Decorative images/SVGs are `aria-hidden` or have
  `role="img"` + title/desc (`docs/flow.svg`).
* All animation, cursor, tilt, magnet, scatter and typewriter behaviour is disabled or reduced
  under `prefers-reduced-motion: reduce` or coarse pointers. Colour contrast for tokens and
  accents is documented in `COLORS.md`.
* Content is real text; no text is baked into images; nothing depends on JavaScript to be read.
* Each main project page carries a System design & data flow section between The idea and Method:
  `.flow-chain` ordered stages plus `.design-map` rows for inputs, components, artifacts, outputs,
  boundaries and reported results, all factual to the repo README.

## 10. Content model

* Personal facts live in `index.html` and are synced to the owner supplied resume at
  `resume.pdf`: full name Gunjan Pal (brand display `Gunjan.`, `aria-label="Gunjan Pal"`), third
  year B.Tech in Electronics and Computer Engineering at Jaypee Institute of Information
  Technology, Noida (2024 to 2028), resume skill groups, trimmed human skills, leadership roles,
  achievements and the Resume social link. Zero `<!-- TODO: resume … -->` markers remain; the
  marker convention stays for future changes.
* Numbers shown: focus areas 04, public projects 15+, year of study 03 (third year B.Tech ECM,
  2024 to 2028), 7,500+ LinkedIn connections. Status wording: `[ open to product-driven work ]`.
* Project copy must stay traceable to each repo README; papers link to real arXiv/HF/ISO/NIST
  pages.
* Voice rules (see `AGENTS.md`): first person, plain, no hyphens or dashes in visible copy (short
  user approved string "product-driven" excepted), no neon, no marketing fluff.

## 11. Agent and SEO layer

* **JSON-LD** (`application/ld+json`): home graph = `ProfilePage` + `WebSite` + `Person`
  (`name`, `alternateName`, `jobTitle`, `description`, `email`, `knowsAbout`, `memberOf`,
  `seeks`, `sameAs`) + `ItemList` of the four main projects. Each project page = `SoftwareSourceCode`
  (`name`, `description`, `url`, `codeRepository`, `programmingLanguage`, `keywords`, `author`,
  `isPartOf`).
* **Meta:** title, description, canonical, OG url/title/description/site_name/type/image
  (1200x630 `assets/og.jpg` + width/height/alt, regenerated with graded cupola and thruster robot),
  twitter card `summary_large_image` + title + image,
  author, robots, theme-color, color-scheme, CSP, referrer, inline SVG favicon. The 404 page is
  `noindex` and has no JS.
* **Files:** `robots.txt` (all allowed, explicit AI crawler allows, sitemap), `sitemap.xml`
  (5 URLs), `llms.txt` (compact), `llms-full.txt` (complete text), `.well-known/security.txt`.
* **Sync contract:** AGENTS rule 14 — every content change updates JSON-LD, `llms.txt`,
  `llms-full.txt`, sitemap and robots; covered by the release checklist.

## 12. Security posture

Summary only — details, check results and residual risk live in `SECURITY.md`.

* Static read only site; no input handling, no server code, no cookies/auth/storage.
* CSP meta on all six HTML pages (home, four project pages, 404), plus `resume.pdf` as an
  intentionally public owner supplied document: `default-src 'none'; script-src 'self'; style-src 'self'
  'unsafe-inline'; img-src 'self' data:; font-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none';
  upgrade-insecure-requests`; referrer `strict-origin-when-cross-origin`.
* Zero third party runtime requests; fonts self hosted.
* Every new-tab link uses `rel="noopener noreferrer"`, HTTPS only.
* JS never uses `eval`, `Function`, `innerHTML`, `document.write`, `fetch`, XHR, storage, cookies,
  `window.open`; dynamic text uses `textContent`. No inline `on*` attributes.
* Repo and history contain no secrets; `.nojekyll`; disclosure contact in
  `.well-known/security.txt`.
* Platform: GitHub Pages enforces HTTPS + HSTS and redirects HTTP → HTTPS; custom response
  headers are not available on Pages (meta CSP/referrer cover the browser enforced parts).

## 13. Quality checks and release runbook

Checklist for every change (also in `AGENTS.md`):

1. `node --check main.js`.
2. JSON-LD parses on all five content pages; dash scan clean for visible copy; no `internship` wording.
3. Secret pattern scan (working tree + `git log -p --all`); JS sink scan; inline handler scan;
   `http://` link scan; `noopener noreferrer` coverage.
4. Local browser pass: console clean (ignore extension blob noise); thruster robot + graded cupola
   render with soft thruster glow; pointer tilts robot and drifts hero name; tap hops robot; three
   pills Projects/Resume/Contact work; resume opens PDF; no HUD, ticker, progress or reveal animation;
   section numbers aligned; one-line roles; Coursera links; contact bracket; project/side Details toggles; copy email toast; rail active + accent morph;
   reduced motion path (still robot, no animations).
5. Responsive overflow audit: all pages at 320, 375, 425, 768, 1024, 1440 (plus 1920 / 844x390
   spot checks): `documentElement.scrollWidth <= clientWidth`; portrait phones and tablets show
   hero content from the top with the robot in its reserved band and no horizontal overflow.
6. Live: Pages status `built`, HTTP 200 for home, assets, docs, llms, robots, sitemap,
   security.txt; version query on assets matches the new tag.
7. Cache: bump `CACHE` and every `?v=` entry in `PRECACHE` inside `sw.js` (16 entries, including `resume.pdf`) together with the
   `?v=X.Y.Z` links on all six HTML pages (including 404.html stylesheet); root agent files respond 200; 404.html renders on a bad URL; confirm the new worker activates and the old cache is
   deleted (DevTools → Application → Cache Storage / Service Workers).
8. Append `logs.md` entry naming files, what changed, why and the tag; prepend `DECISIONS.md` for
   non trivial choices.
9. Commit, tag `major.minor.bugs`, push `main` and the tag.

## 14. Known limitations and troubleshooting

| Symptom | Cause / fix |
|---|---|
| Old robot, colours or backdrop after a deploy | Browser cache. `?v=` on CSS/JS busts it per release and `sw.js` cache name changes; HTML itself caches up to 10 min on Pages — hard refresh once. |
| Hero robot missing or cropped | Check `assets/robot.webp` (908x903) and `assets/space-cupola.webp` exist in precache and load; layout rules live in `.hero-bot`, `.hero-bot-glow` and the portrait / short landscape media blocks. |
| Resume link fails or shows blank | Confirm `resume.pdf` is in the repo root and precache; navigation requests for it are cached like pages. Print stylesheet not needed. |
| Hero links not clickable | Tap handler must skip presses starting on `a, button` and only add `.is-happy` on pointerup under 6px; never capture the pointer on hero pointerdown. |
| Smooth scroll seems slow in automated tests | Headless/occluded tabs throttle rAF; verify in a normal focused window. |
| JSON-LD / CSP issues | Run the parse check; CSP `style-src` needs `'unsafe-inline'` for inline style attributes; scripts stay `'self'`. |
| Recruiter sees old files after a deploy | GitHub Pages caches HTML up to 10 min; the SW cache is replaced as soon as the new `sw.js` (bumped `CACHE`) activates on the next visit. A hard refresh forces it immediately. Check DevTools → Application → Cache Storage shows the new `portfolio-X.Y.Z` cache. |
| Service worker not registered | Expected on `file://`, plain HTTP non-localhost, private mode or when the browser blocks storage. The site still works via normal HTTP caching. Verify `worker-src 'self'` is still in the CSP meta. |
| Flow diagram out of date | Update `docs/flow.svg` and the Mermaid block in `docs/FLOW.md`, log the change, bump the version chip in the SVG. |

## 15. Documentation index

| Doc | Audience | Content |
|---|---|---|
| `README.md` | visitors, recruiters, agents | overview, features, project table, run/deploy, docs index |
| `AGENTS.md` | contributors, AI agents | hard rules: logging, no deps, no neon, no dashes, perf contract, agent friendly, security baseline |
| `docs/ARCHITECTURE.md` | maintainers | this document |
| `docs/FLOW.md` + `docs/flow.svg` | maintainers | whole-system flow diagram and explanations |
| `docs/AUDIT-2026-12-18.md` | owner | production readiness report and raw check results |
| `DECISIONS.md` | maintainers | decision log newest first |
| `COLORS.md` | designers/devs | palette, accents, hero robot and backdrop notes |
| `SECURITY.md` + `.well-known/security.txt` | security reviewers | threat model, controls, checks, disclosure |
| `logs.md` | everyone | append only history of every change |
| `llms.txt` / `llms-full.txt` | AI agents | compact and complete machine readable profile |
