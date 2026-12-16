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

