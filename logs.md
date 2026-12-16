# logs.md — append-only change log

Rule: every edit to this project appends an entry here (newest at the bottom). Never delete or
rewrite old entries. Format: `## YYYY-MM-DD HH:MM — <summary>` then Files / What / Why.

## 2026-12-16 — Project initialized: docs

- **Files:** `AGENTS.md`, `DECISIONS.md`, `COLORS.md`, `logs.md` created.
- **What:** Set project rules (3-file static site, dependency-free, animation performance
  contract, mandatory logging), recorded design/stack decisions, defined palette tokens.
- **Why:** User requested persistent rules/decisions/colors docs and that every change be logged.

## 2026-12-16 — Site built (v1)

- **Files:** `index.html`, `style.css`, `main.js` created.
- **What:**
  - `index.html`: hero (canvas + split name + scramble roles + CTAs), keyword ticker, About
    (bio, doodle arrow, 3 count-up stats), Work (6 project cards with inline blueprint SVG
    motifs, spec overlay, Details expander, chips, links), Bench (4 skill groups: Robotics /
    Machine Learning / Applied AI / Forward-Deployed), Trace (timeline + SVG signal path drawn
    on scroll), Contact (magnetic copy-email button, mailto link, socials), footer (clock +
    status), toast, skip link, rail nav. All personal data placeholders marked
    `<!-- TODO: resume -->`.
  - `style.css`: design tokens in `:root` per `COLORS.md`, `@property --accent` + body
    `data-accent` morphing, blueprint grid background, editorial serif/mono type scale,
    reveal transitions, ticker marquee, hover spec overlay, grid-rows expander, timeline
    styles, magnetic button, toast, rail (side → bottom pill at ≤900px), reduced-motion
    block.
  - `main.js`: single rAF scheduler (`wake`/`tasks[]`, sleeps when idle, pauses on hidden
    tab); raw WebGL GLSL hero shader (3 additive traces pulled toward pointer, hotspot bloom,
    scanline, DPR cap 2, renders only while hero visible, static single frame under reduced
    motion, `no-gl` CSS fallback); hero name splitter; role text-scramble; scroll reveal
    observer; count-up tweens (easeOutExpo); nav + accent observer; custom cursor (dot +
    lerped ring, grows on interactive hover, fine pointers only); project tilt (targets in
    events, smoothing in rAF); magnetic button; scroll-dirty fx (grid parallax, timeline
    `strokeDashoffset`); project Details toggle with `aria-expanded`; copy email with
    clipboard fallback + toast; local clock; `aria-disabled` placeholder-link guard.
- **Why:** User asked to build the planned interactive portfolio.
- **Verified:** Chrome via local server (see DECISIONS.md 2026-12-16 "Site built, verified,
  published"). Zero console errors; 375px has no horizontal overflow; reduced-motion path OK.

## 2026-12-16 — README + docs for repo visitors

- **Files:** `README.md` created; `AGENTS.md` file map updated with README row; `DECISIONS.md`
  updated with build/verify/hosting entry.
- **What:** visitor-facing README covering features, tech table, run/deploy, content-update
  marker, docs index, performance notes. README uses live URL
  `https://gunjan00001.github.io/Portfolio_01/`.
- **Why:** User asked for proper documentation and a README for anyone visiting the repo.

## 2026-12-16 — Versioning rule + tag `1.0.0`

- **Files:** `AGENTS.md` — added rule 10: tags use `major.minor.bugs` (no `v` prefix); major =
  redesign/breaking, minor = new section/feature/file, bugs = fixes/docs/logging-only. Tag the
  release commit, push the tag, record it in `logs.md`.
- **Tag:** `1.0.0` created on the release commit (the commit that adds this rule) and pushed.
- **Local server note:** the temporary `python -m http.server 8765` used for verification was
  stopped after testing — the site itself needs no server (open `index.html` directly or run
  `python -m http.server 8765` → http://localhost:8765).

## 2026-12-16 — Checked reported 404 on Pages URL

- **Files:** none (investigation only; `logs.md` entry added).
- **What:** User reported GitHub Pages 404. Re-checked: `https://gunjan00001.github.io/Portfolio_01/`
  returns HTTP 200 with the latest build (`0ebf2a3`, status `built`); `style.css` live too.
  `gh api .../pages/builds` shows the middle log-only commit `a01c1f5` had a transient
  "Page build failed", immediately followed by a successful build.
  `https://gunjan00001.github.io/` (root) 404s — no `Gunjan00001.github.io` repo exists — and
  paths are **case-sensitive** (`/portfolio_01/` 404s). No code change needed.
- **Why:** Record outcome of the 404 report; correct URL and known 404 variants documented.

## 2026-12-16 — Inline SVG favicon

- **Files:** `index.html` — added `<link rel="icon">` data-URI SVG (dark tile + amber wave).
- **What:** removes the `/favicon.ico` 404 seen in the local server log and gives the tab a mark.
- **Why:** small polish; keeps zero extra files/requests.
- **Verified:** pushed; Pages will serve it from `index.html`.

## 2026-12-16 — Published to GitHub + GitHub Pages

- **Files:** `.git/` initialized on branch `main`; all 8 files committed (`7c4cbec`) and pushed
  to `https://github.com/Gunjan00001/Portfolio_01.git` (remote was empty).
- **What:** enabled GitHub Pages via API — source `main`, path `/`, HTTPS enforced.
- **Verified live:** `https://gunjan00001.github.io/Portfolio_01/` → HTTP 200, title present;
  `style.css`, `main.js`, `README.md`, `logs.md` all HTTP 200 on the Pages URL.
- **Why:** User asked to upload everything to GitHub with proper documentation.


## 2026-12-16 — v1.1.0: muted palette, new animations, real projects, project pages

- **Files:** `style.css`, `index.html`, `main.js`, `projects/asr-one-bit.html`, `projects/asr-one-bit-qwen.html`, `projects/schluesselbild.html`, `projects/scene-change-3d.html`, `projects/mini-os-kernel.html`, `projects/portfolio.html`, `AGENTS.md`, `COLORS.md`, `DECISIONS.md`, `README.md`, `logs.md`. Tag `1.1.0`.
- **Palette (no neon):** tokens renamed and muted: `--amber #ffb454` → `--ochre #d4a15f`, `--green #7fd1a8` → `--sage #9cbd9f`, `--violet #9d8cff` → `--heather #b1a3c6`, `--coral #ff6b57` → `--clay #cd8a72`. `data-accent` values now `ochre/sage/heather/clay`. Removed glow shadows (rail active dot, timeline trace drop shadow). Shader retuned to muted traces with lower bloom; favicon stroke updated; `@property --accent` initial value updated. COLORS.md rewritten with contrast numbers and the "no neon" rule (AGENTS.md rule 12).
- **Copy rule (no dashes):** rewrote all visible copy in `index.html` and the 6 project pages to remove `-`, `–`, `—` (titles, meta, aria labels, body, benches, timeline dates now `2024 → Now`). `{-1, +1}` became `{−1, +1}` (Unicode minus); clock placeholder is `00:00:00`. Added AGENTS.md rule 11. Verified with a text node scanner: zero dashes in visible copy.
- **Status dots removed:** hero and footer now read `[ open to work ]` as plain mono text; pulsing dot CSS/keyframes deleted.
- **Hero shader:** added `u_mode` text safe zone (wide: copy column dimmed to 8%; portrait: wave hangs in a low band under the controls) and `u_pulse` click rings; added hero name pointer parallax (`--hx/--hy`).
- **New animations:** About typewriter line `#nowText` (phrases in `main.js → initTypist()`, pauses offscreen), ticker scroll velocity skew (`--skew`, wrapped in `.ticker-wrap` to clip the bleed and fix a 9px mobile horizontal overflow), scroll progress hairline `.progress`, ghost section number parallax (`--num-y`), project cover scanner sweep on hover, hero click pulse, card title links to project pages.
- **Real projects:** replaced placeholder work with 5 GitHub repos (`ASR_1bit`, `ASR-1-bit-qwen-R2T2-approach`, `Schl-sselbild`, `Humanoid`, `Mini-OS-Kernel-Simulator`) plus `Portfolio_01`. Copy sourced from each repo README (metrics, status, honest negative results included). New SVG motifs for P.01 (speech bars) and P.05 (scheduler Gantt).
- **Project pages:** 6 new pages under `projects/`, each with plain words lede, The idea, How it works, Stack, Results/status, Reading (real paper and docs links), next/back nav. They share `../style.css` and `../main.js`; `<noscript>` fallback keeps reveals visible. AGENTS.md rule 13 + file map updated.
- **Contact/socials:** email set to `gunjanp520@gmail.com` (button, mailto); LinkedIn `https://www.linkedin.com/in/gunjan-pal-796093284/` and X `https://x.com/Gunjanpaljii` added as real links; GitHub kept; Resume link still placeholder.
- **Docs:** README rewritten (projects table, motion list, docs index, contact), DECISIONS.md v1.1.0 entry added, COLORS.md rewritten, AGENTS.md rules 3, 11, 12, 13 updated.
- **Verified:** Chrome at 1440x900 and 375x812: all 6 project pages load, zero console errors, no horizontal overflow at 375 (sw 360), muted palette and safe zones rendered, socials/emails/title links correct. Temporary local server stopped after testing.

## 2026-12-16 — v1.1.1: phone, tablet and desktop responsive pass

- **Files:** `style.css`, all 7 HTML pages (`<meta name="color-scheme" content="dark">`), `AGENTS.md`, `DECISIONS.md`, `README.md`, `logs.md`. Tag `1.1.1`.
- **What:**
  - Fluid type at the small end: `.hero-name` clamp min 3.6rem (3.45rem at ≤360px); `.sec-title` min 2.2rem; `.contact-title` min 2.35rem. Hero `min-height: 100vh` then `100svh`.
  - Gated hover only effects (cover svg dim, spec overlay reveal) inside `@media (hover: hover)`.
  - New `@media (hover: none), (max-width: 640px)` block: `.project-cover` becomes static flow (no fixed aspect ratio) and `.project-spec` becomes a visible static block, so touch and narrow screens read Problem / Approach / Stack without hover.
  - ≤900px rail pill: tighter gap and padding, `.rail a { padding: .5rem .55rem }` tap targets, 8px dots; footer and toast clearance 5rem.
  - New `@media (pointer: coarse)` tap target bumps (project toggle, magnet, socials, mail and more links, proj-next links, proj-top).
  - New `@media (max-height: 600px)` short landscape rules: compressed hero paddings, name `clamp(3rem, min(15vw, 23vh), 8.5rem)`, scroll cue hidden.
  - New `@media (min-width: 1700px)`: `--maxw: 96rem`, body 16px.
  - ≤520px and ≤360px refinements: kicker and CTA gaps, more-pad margin, proj-top type, next title size, proj-link padding, footer gap, stat padding.
  - Fix: project page 320px overflow (paper `.pm` `white-space: nowrap` widened the grid track), removed nowrap and added `.proj-sec > * { min-width: 0 }`.
  - `a, button { touch-action: manipulation }`; `text-size-adjust: 100%`.
- **Why:** User asked for the site to be phone, tablet and PC friendly across screen ratios.
- **Verified:** 35 checks across 7 pages × 5 widths (320, 375, 768, 1024, 1440): zero horizontal overflow, zero console errors; screenshots reviewed at 320x568, 375x812, 768x1024, 844x390, 1024x768, 1440x900, 1920x1080, 2560x1440. Temporary local server stopped after testing.