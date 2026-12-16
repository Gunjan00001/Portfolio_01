# DECISIONS.md

Running record of what was decided and why. Newest on top. Full history in `logs.md`.

## 2026-12-16 — v1.3.0: "Why you should hire me" section

* Added section `05 / Why hire me` between Bench and Contact (Contact back to 06, rail gains
  "Why me", nav observer list updated). Structure: serif lede plus a 2x2 grid of four cards
  (collapses to one column at ≤760px), each with an accent number, serif title, short body and
  a mono link to proof on the site.
* Four reasons: (01) covers the whole stack, links to Work; (02) measures honestly, links to
  the P.04 honest negative result; (03) makes hard ideas easy to use, links to the P.01 plain
  words page; (04) owns outcomes and brings people along, links to Contact. Reason 02 reuses
  real numbers from the project READMEs (about 20× slower packed inference, 0.0000 SceneDiff
  AP), so the section stays evidence backed instead of fluff.
* **Leadership strip** below the cards (`.why-roles` / `.role-list`, two columns, one column at
  ≤760px): Head of CICR (Creative and Innovation Cell in Robotics); Management Head, Dronotics
  Club (the drones club); Student Council; JYC · JP Youth Club (Jaypee Youth Club, the college
  management club). Card 04 also names the CICR and Dronotics roles. Bench Human skills gains
  Leadership and Event management rows. JSON-LD Person gains `memberOf` entries for all four
  organisations and extra `knowsAbout` terms.
* Synced `llms.txt` and `llms-full.txt` (new "Why hire me" content, sections renumbered, leadership
  roles added to profile, skills and Why sections) per AGENTS.md rule 14. JSON-LD on the home
  page already covers the whole page semantically.

## 2026-12-16 — v1.2.0: robot arm hero, no grid, no timeline, human skills, agent friendly

* **Removed the background grid**: `.grid-bg` element, CSS and JS parallax are gone (looked
  generic). Project cover grid pattern replaced with a soft radial tint. Flat `--bg` background.
* **New hero: the sine wave is replaced by a robotics instrument.** JS solves two link inverse
  kinematics (elbow up, clamped to the reach annulus) toward the pointer or a slow idle patrol;
  uniforms carry 6 segments, 3 joints, reach radius, an 8 point end effector trail and 9 network
  nodes. GLSL draws the arm, joints, flowing conduit dashes, gripper, trail, target reticle,
  dashed reach arcs with ticks, a 3-4-2 policy network firing pulses (wide layout only) and
  click pulse rings. Region fade keeps the copy column clear; portrait layout shrinks the arm
  into the low band and hides the network. A mono HUD in the hero foot shows live joint angles.
  Still raw WebGL GLSL, still renders only while onscreen, still one static frame under
  reduced motion, CSS glow fallback kept.
* **Removed Signal history / timeline**: section, rail link, CSS, JS scroll draw and observer
  entry removed; Contact is now section 05. Reason: user said the timeline content was wrong.
* **Bench**: added `n8n automation` row (Forward Deployed) and a full width `05 Human skills`
  group: accountability, responsibility, taking ownership, public speaking, technical
  communication, mentoring, collaboration, customer empathy, adaptability, time management.
* **Agent friendly**: JSON-LD on every page (`ProfilePage` + `Person` + `WebSite` + `ItemList`
  on index; `SoftwareSourceCode` on project pages), canonical URLs, author and robots meta,
  `robots.txt` explicitly allowing AI crawlers, `sitemap.xml`, `llms.txt` and `llms-full.txt`
  (complete readable site text). All facts remain real HTML text. `llms.txt` intentionally
  omits the still unverified placeholder stats so agents never repeat them as fact.

## 2026-12-16 — v1.1.1: responsive pass (phone, tablet, desktop)

* Fluid type: hero name min 3.6rem (3.45rem at ≤360px) so 320px phones never clip; section and
  contact titles lowered at the small end. Hero uses `100vh` then `100svh`.
* Touch: `(hover: none)` or ≤640px turns the hover spec sheet into a static block inside the
  cover, so Problem / Approach / Stack are readable without hover. Hover only effects (cover
  dim, scanner) are gated behind `@media (hover: hover)`.
* Rail on ≤900px: tighter pill with padded links (≈ 30px tap targets) and 8px dots.
* Short landscape (≤600px height): compressed hero paddings, name sized by `min(15vw, 23vh)`,
  scroll cue hidden. Big monitors (≥1700px): `--maxw: 96rem`, body 16px.
* Coarse pointer tap targets enlarged (toggles, magnet, footer links, papers).
* Project pages: `.proj-sec > * { min-width: 0 }` and `.papers .pm` no longer `nowrap`; this
  fixes a 10px overflow at 320px caused by the paper meta line forcing the grid track wide.
* Added `<meta name="color-scheme" content="dark">` to all pages.
* Verified: 35 page × width checks (320, 375, 768, 1024, 1440) zero horizontal overflow, plus
  1920 / 2560 / 844x390 checks; zero console errors.

## 2026-12-16 — v1.1.0: muted palette, new motion, real projects, project pages

* **Palette (no neon):** replaced bright accents with muted earth tones: `--ochre #d4a15f` (was amber),
  `--sage #9cbd9f` (was green), `--heather #b1a3c6` (was violet), `--clay #cd8a72` (was coral).
  Removed accent coloured glows (`box-shadow` on active rail dot, `drop-shadow` on timeline trace),
  softened shader brightness/bloom. `data-accent` values are now `ochre / sage / heather / clay`.
* **Copy rule:** no `-`, `–` or `—` in visible text. Rewrote title/meta, hero, cards, bench,
  timeline and footer copy accordingly. Negative numbers use the Unicode minus `−`.
  Status dots (hero + footer) removed; replaced with plain `[ open to work ]` text.
* **Hero shader:** added text safe zone (`u_mode`: wide screens dim the left copy column, portrait
  screens hang the wave in a low band under the controls), click pulse rings (`u_pulse`), and
  hero name pointer parallax (`--hx/--hy`).
* **New motion:** About typewriter line (`#nowText`, phrases in `main.js → initTypist`, pauses
  offscreen), scroll velocity ticker skew (ticker wrapped in `.ticker-wrap` to clip the bleed),
  fixed top scroll progress hairline, ghost section number parallax, project cover scanner
  sweep on hover. All transform/opacity, all inside the existing rAF scheduler.
* **Work section:** replaced placeholder projects with the five real GitHub repos
  (`ASR_1bit`, `ASR-1-bit-qwen-R2T2-approach`, `Schl-sselbild`, `Humanoid`,
  `Mini-OS-Kernel-Simulator`) plus this portfolio. Copy comes from each repo's README,
  including negative results. Card titles link to full breakdown pages.
* **Project pages:** six new pages in `projects/*.html` reusing `style.css` + `main.js`.
  Structure: plain words lede, The idea, How it works (steps), Stack, Results / status,
  Reading (real papers / docs links), next and back nav. No per page JS. `<noscript>` fallback
  keeps reveal content visible. Reason for separate pages (over inline expanders): shareable
  URLs, room for easy language explanations, stack, method and papers per project.
* **Contact:** email set to `gunjanp520@gmail.com`; LinkedIn and X links added.
* **Fix:** mobile horizontal overflow caused by ticker negative margins (wrapped + clipped).

## 2026-12-16 — Site built, verified, published

- Added `index.html`, `style.css`, `main.js` implementing the v1 design (see below).
- Added `README.md` for repo visitors.
- **Repo:** `https://github.com/Gunjan00001/Portfolio_01.git` (was empty). `main` branch.
- **Hosting choice:** GitHub Pages from `main` root. Reason: zero build step, zero cost, same
  three files served as-is. No GitHub Actions workflow needed.
- **Verification:** opened via local HTTP server in Chrome — desktop 1440×900, tablet/mobile
  375×812, reduced-motion emulation, scroll reveals, count-up, project tilt + spec overlay +
  Details expand/collapse (aria-expanded), copy-email toast, nav active + body accent morph,
  timeline stroke-dashoffset progress, zero console errors, no horizontal overflow at 375px.
  (file:// couldn't be driven by the automated browser relay, but the page makes no
  origin-restricted requests, so file:// works the same.)
- **Test-harness note:** occluded/background browser tabs throttle CSS transitions, so the
  Details expand appeared stuck in automation until frames were forced — not a page bug.

## 2026-12-16 — Initial build (v1)

### Stack
- **Plain HTML + CSS + vanilla JS, 3 files, no build step.** Deploy = drag-drop the folder to
  Netlify / GitHub Pages. Skipped: framework, SSR, npm, CMS, light-mode toggle.
- **Fonts:** Fraunces (display serif, variable) + IBM Plex Mono (body/labels), with system
  fallbacks. Only external requests besides files themselves.

### "Not AI-generated" direction
- Look: dark **engineering bench / oscilloscope** — midnight-green-black, blueprint grid, warm
  paper ink, mono lab-notebook voice, oversized editorial serif, section numbers as ghost glyphs.
- Deliberately absent: purple gradients, glassmorphism, emoji, progress bars, centered card
  grids, hero stock photo, "Passionate developer…" copy.
- Projects are illustrated with inline blueprint SVG motifs (arm, sim→real loop, vision boxes,
  RAG graph, gateway racks, telemetry trace) — no stock imagery.

### Animation engine ("low-level", no jank)
- **Raw WebGL + GLSL fragment shader** for hero oscilloscope (amber/violet-free glow, 3 traces
  pulled toward cursor, hotspot bloom, slow scanline). Rendered only while hero is visible.
- **One global rAF scheduler** (`wake()` / `tasks[]`), delta-time based, returns to sleep when
  nothing is busy. Hidden tab cancels rAF.
- CSS animations limited to `transform`/`opacity`. Compat only.
- Exponential-smoothed interpolation (`k = 1 - e^(-dt*rate)`) for cursor, tilt, magnet; no linear
  steps.
- Timeline signal trace: SVG `pathLength=1` + `stroke-dashoffset` updated from scroll-dirty flag
  inside the shared rAF frame (no separate scroll rAF).
- Skipped: WASM/Rust, three.js, GSAP. No payoff for this page; adds a toolchain.

### Behavior choices
- Custom cursor is an accent ring + dot **alongside** the native cursor (native stays for
  usability). Disabled on touch and reduced-motion.
- Project cards: hover reveals spec overlay (problem / approach / stack); "Details +" button
  expands outcome + links inline (grid-rows 0fr→1fr). Keyboard focus reveals overlay too.
- Nav: left rail on desktop (labels on hover/active), bottom pill on ≤900px.
- Scroll-linked accent: body `--accent` morphs per section via `@property` transition;
  sections also color themselves statically via `data-accent` so no-JS still looks right.
- Hero name "Gunjan" inferred from workspace path — **placeholder until resume is uploaded**.
- All project/person details are marked `<!-- TODO: resume -->` in `index.html`.

### Verification
- Tested by opening `index.html` in a browser at 1440 / 768 / 375 widths; console clean.
