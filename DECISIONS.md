# DECISIONS.md

Running record of what was decided and why. Newest on top. Full history in `logs.md`.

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
