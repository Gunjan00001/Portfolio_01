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
| Raw browser APIs | Hand written CSS, vanilla JS through one `requestAnimationFrame` scheduler, raw WebGL + GLSL for the hero robot. |
| Sharp and fast | Native resolution baseline for the hero, adaptive between 0.82x and 1.12x, then ~32 fps throttle; compositor only CSS transitions. |
| Honest content | Third year student facts only, no invented experience; `<!-- TODO: resume -->` marks anything awaiting the resume. |
| Readable by people and agents | Real HTML text, JSON-LD on every page, `llms.txt` / `llms-full.txt`, open `robots.txt`, `sitemap.xml`. |
| Logged | Every edit appends an entry to `logs.md`; versions are tagged `major.minor.bugs`. |
| Cached with a limit | A same-origin service worker serves the shell cache-first for at most 48 hours per entry, then refreshes from the network. |

## 2. Repository map

```
.
├─ index.html                 single page portfolio (hero, about, work, bench, why, contact)
├─ projects/                  six featured project pages
│  ├─ asr.html                 P.01 1 Bit Speech Recognition (both approaches)
│  ├─ schluesselbild.html      P.02 Schlüsselbild
│  ├─ scene-change-3d.html     P.03 3D Scene Change Detection
│  ├─ mini-os-kernel.html      P.04 Mini OS Kernel Simulator
│  ├─ cicr-inventory.html      P.05 CICR Inventory Hub
│  └─ amazon-ml-challenge.html P.06 Amazon ML Challenge 2026
├─ style.css                  tokens, layout, CSS animations, @font-face, project page styles
├─ main.js                    rAF scheduler, hero WebGL robot, all interactions, cache registration
├─ sw.js                      service worker: cache-first shell + assets, 48 h TTL, auto-refresh
├─ assets/
│  ├─ room.svg                landing backdrop (hand drawn sunset studio)
│  └─ fonts/                  5 woff2 latin subsets (Fraunces, IBM Plex Mono)
├─ docs/
│  ├─ ARCHITECTURE.md         this file
│  ├─ FLOW.md                 flow diagram explanation + Mermaid source
│  ├─ flow.svg                the flow diagram (rendered SVG)
│  └─ AUDIT-2026-12-18.md     production readiness report
├─ .well-known/security.txt   RFC 9116 disclosure contact
├─ .nojekyll                  serve dotfiles and folders raw on GitHub Pages
├─ robots.txt                 crawlers + AI bots allowed, sitemap reference
├─ sitemap.xml                6 page URLs
├─ llms.txt · llms-full.txt   compact + complete site text for AI agents
├─ README.md                  visitor facing overview
├─ AGENTS.md                  hard rules for contributors and agents
├─ DECISIONS.md               why things are the way they are (newest first)
├─ COLORS.md                  palette tokens, role accents, shader materials, scrim colours
├─ SECURITY.md                threat model, controls, checks run, residual risks
└─ logs.md                    append only change log (required on every edit)
```

Runtime dependency graph: `index.html` and `projects/*.html` → `style.css?v=…` + `main.js?v=…` →
`assets/room.svg` + `assets/fonts/*.woff2`. Nothing else is requested at runtime. On HTTPS (or
localhost) `main.js` also registers the same-origin service worker `sw.js` (optional cache layer,
see section 7).

## 3. Page anatomy

### 3.1 Main page (`index.html`)

```
body[data-accent="ochre"]
├─ .skip                      skip to #work link (first focusable)
├─ .progress                  fixed 2px scroll progress hairline (scaleX)
├─ .cursor                    custom cursor dot + ring (fine pointers only)
├─ nav.rail                   6 links: top, about, work, bench, why, contact (side rail → bottom pill ≤900px)
├─ header.hero#top            canvas#scope, .hero-inner (kicker + status, split h1, scrambled roles,
│                             lede, CTAs, .hero-spin hint), .hero-foot (scroll cue, HUD, drag hint)
├─ .ticker-wrap > .ticker     two identical groups, CSS marquee, skews on scroll velocity
├─ main
│  ├─ section#about           02 Bench notes: bio, typewriter line (#nowText), doodle, stats 04 / 05 / 03
│  ├─ section#work            03 Things I've built: 5 .project-cell cards (.project[data-tilt])
│  ├─ section#bench           04 Bench: 4 skill groups + full width .bench-soft Human skills (12 rows)
│  ├─ section#why             05 Why you should hire me: lede, 4 .why-card, .why-roles leadership strip
│  └─ section#contact         06 Contact: heading, magnetic copy button (#copyEmail), mailto, socials
├─ footer.foot                copyright, status text, live local clock (#clock)
├─ .toast                     aria-live status for copy feedback
└─ script[src="main.js?v=…" defer]
```

Intro copy markers: `data-split` splits the h1 into letter spans; `data-scramble` holds the final
role string; `#nowText` is the typewriter target; `.count[data-to][data-pad]` drive stat counters.

### 3.2 Project page template (`projects/*.html`)

All five pages share the same structure and load `../style.css?v=…` and `../main.js?v=…`:

1. `.proj-top` — back link to the home page + `P.0x / 05 · tags`.
2. `.proj-hero` — kicker, `h1.proj-title`, `.proj-lede` ("In plain words: …"), repo + all projects links.
3. `.proj-sec` blocks (`01 The idea`, `02 Method`, `03 Stack`, `04 Results`, `05 Reading`) — a
   two-column grid (15rem label column + content), one column ≤820px. Reused components:
   `.steps` numbered list, `.bench-list` stack rows, `.facts` bullets, `.papers` link list.
4. `nav.proj-next` — all projects link + next project (loops through the five).
5. `footer.foot` with clock.

`main.js` is defensive: modules whose elements are absent simply return, so the same script runs
on project pages (progress, reveals, cursor, clock, placeholder guard, CSP-safe behaviour) without
a hero canvas, rail, counters or copy button.

## 4. CSS architecture (`style.css`)

Order: `@font-face` (self hosted) → `@property --accent` → `:root` tokens → accent channels (reset
base → tokens → utilities → layer backgrounds → cursor → rail → hero → ticker → sections → about →
work → bench → why → contact → footer/toast → project pages → responsive → reduced motion).

* **Tokens:** base `--bg #0a0b0d`, `--bg2 #101319`, `--ink #e9e8e4`, `--muted #8b9199`, `--line
  #1a1e25`, `--line2 #282e38`; accents `--ochre #d4a15f`, `--sage #9cbd9f`, `--heather #b1a3c6`,
  `--clay #cd8a72`; type `--serif` Fraunces, `--mono` IBM Plex Mono; layout `--pad`, `--maxw`,
  `--ease`. See `COLORS.md`.
* **Accent morph:** each section has `data-accent="ochre|sage|heather|clay"` → `--sec-accent`.
  JS mirrors the visible section onto `body[data-accent]` → `--accent`, animated because
  `--accent` is registered with `@property` (`syntax: '<color>'`, `inherits: true`).
* **Hero backdrop:** `.hero` paints `assets/room.svg` (cover, center 58%, bottom on portrait) and
  `.hero::before` adds the readability scrim (dark horizontal gradient + vertical fade). The
  WebGL canvas `#scope` sits at z-index 1 on top, content at z-index 2. `.hero.no-gl::after` is
  the fallback glow. Layers: rail 20, toast 90, cursor 80, progress 70, hero/canvas 1–2.
* **Only transform and opacity animate** in CSS: ticker marquee, letter rise, caret blink, ping
  rings removed, cover scanner band, reveal rise, hero name parallax vars, accent/colour
  transitions on hover. `will-change` only on the few long lived layers.
* **Responsive contract:**
  | Range | Behaviour |
  |---|---|
  | ≥1700px | `--maxw: 96rem`, body 16px |
  | 1025–1699 | desktop layout; hero fills viewport (100svh); left rail |
  | ≤900px or portrait ≤1024px | rail becomes bottom pill; hero `min-height: 0`, content starts at 2.3rem; grids collapse to one column; background anchors bottom |
  | ≤640px portrait | hero reserves a 13.75rem band for the robot under the buttons (`.hero-spin` hint shown) |
  | ≤600px height (landscape phones) | compressed hero paddings, name sized by `min(15vw, 23vh)`, foot hidden |
  | ≤520 / ≤360px | stacked bench notes, tighter paddings, smaller hero name |
  | `(hover: none)` or ≤640px | project spec sheet becomes a static block inside the cover, hover-only effects disabled |
  | `(pointer: coarse)` | larger tap targets |
  | `prefers-reduced-motion: reduce` | all CSS animation/transition durations ≈ 0; reveals visible; cursor hidden; cover scanner hidden; progress hidden |
* **Hero backdrop swap:** replace `assets/room.svg` (or change the `url(...)` in `.hero`) and keep
  the `.hero::before` scrim.

## 5. JavaScript architecture (`main.js`)

One IIFE, strict mode, no globals, no network or storage access. Sections in file order:
constants/helpers → scheduler → `splitName` → `initScramble` → WebGL (`VERT`, `FRAG`,
`initScope`, `initHeroScope`) → reveals → counters → nav → cursor → tilt → magnet → scroll fx →
typist → projects → copy → clock → placeholders → cache (`initCache`) → boot sequence.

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
| Hero scope | hero on screen (and tab visible) | renders the robot; draws nothing when offscreen |
| Hero parallax | hero name easing toward pointer offset | `--hx/--hy` |
| Cursor | dot / ring / scale still catching up | desktop fine pointers only |
| Tilt | any project card easing to target rotation | targets set in pointer events, smoothing here |
| Magnet | copy email button easing to offset | clamped ±14 / ±10 px |
| Counters | count-up tween running | started once by IntersectionObserver |
| Scramble | role letters still locking in | stops and removes itself |
| Typist | About section visible | types, holds, deletes, loops, pauses offscreen |
| Orbit inertia | release velocity decaying | yaw spin after drag |
| Ticker skew / scroll fx / resize | dirty flag set | one shot |

### 5.2 Observers and events

* Reveal IO (`threshold 0.1`, `rootMargin -6%`): adds `.in` once, unobserves.
* Counter IO (`threshold 0.5` on each `.count`): starts tween once.
* Nav IO (`rootMargin -45% 0px -50% 0px`): active rail link + `body[data-accent]` from
  `section.dataset.accent`.
* Hero IO (`threshold 0`): sets `visible`; the scope task returns `false` while hidden.
* Typist IO on `#about`: toggles `visible`.
* `scroll` (passive): `scrollDirty = true`, computes ticker skew target from delta, `wake()`.
* `resize` (passive): resize dirty + scroll dirty, `wake()`.
* `pointermove` on `window` (passive): client coordinates stored for look tracking; drag logic
  after press.
* `pointerdown` on hero: records press (id, start coords, moved = 0), never captures yet.
* `pointermove` while pressed: when cumulative movement > 6px, enters orbit mode, calls
  `hero.setPointerCapture`, updates `orbit.yaw/pitch/vyaw` and `scope.setOrbit`.
* `pointerup`: drag end → release capture, inertia continues; otherwise (< 6px) → `scope.pulse()`
  (nod + wave). Native click therefore reaches anchors and buttons inside the hero unchanged.
* `pointercancel`: cancels press or drag without pulsing.
* `pointerleave` on `documentElement`: resets press and pointer so the robot returns to idle scan.
* Copy button: `navigator.clipboard.writeText` with a hidden textarea fallback; toast text via
  `textContent`; `aria-live="polite"`.

## 6. Hero robot: C-01 (WebGL + GLSL)

### 6.1 Canvas and context

`canvas#scope` gets a `webgl` context: `alpha: true`, `premultipliedAlpha: true`, no depth, no
stencil, `antialias: false`, `powerPreference: 'high-performance'`. Full screen quad (two
triangles as a strip). Blend and depth test are disabled; the shader outputs premultiplied colour
with alpha 1 on hits and `vec4(0)` on misses, so the CSS backdrop shows through.

### 6.2 Uniforms

| Uniform | Meaning |
|---|---|
| `u_res` | drawing buffer size in pixels |
| `u_time` | seconds, drives idle animations, glows, wave envelope timing |
| `u_look` | smoothed pointer direction, -1..1 (idle scan when no pointer) |
| `u_click` | seconds since last tap (≥ 9 idle), drives nod dip |
| `u_wave` | right arm rotation in radians (tap wave 1.5 s) |
| `u_orbit` | user drag: x = yaw radians (unbounded), y = pitch radians (clamped ±0.5) |
| `u_view` | x/y uv offset + zoom scale from layout (wide / medium / portrait) |

JS state from `initHeroScope`: pointer (client coordinates), press/drag state, orbit
`{yaw,pitch,vyaw}`, click timer, parallax. `initScope` owns: `look`, quality multiplier, throttle,
EMA frame time, last angles for the HUD.

### 6.3 Robot model (signed distance field, `map(p)`)

* **Transform order:** idle bob → user orbit (`oq.xz`, `oq.yz` around robot centre y 0.05) → body
  group (`bq`: torso, panels, arms, neck, waist; yawed by `-look.x * 0.24` plus gentle idle sway)
  → head group (pivot at y 0.16: yaw `-look.x * 0.78`, pitch `look.y * 0.38` plus nod; roll
  `look.x * 0.10`) → mirrored groups `abs(x)` for ears, lenses, legs, boots and bolts.
* **Parts:** sphere head r 0.40 with 3 carved groove rings (X/Y/Z tori), ear cylinders, antenna
  (swaying stem + tip), two lens eyes (housing cylinder, bezel torus, glass sphere, iris torus,
  pupil sphere), smile capsules, torso roundbox with shoulder pads smin, chest panel, chest core
  sphere + ring, chest vents, collar trim, neck capsule + collar ring, waist roundbox + studs,
  back plate + back module + vents + 3 LEDs, arms in `armSD` (upper arm, forearm, 3 claw
  capsules, elbow/wrist/palm spheres, 2 heather bands; rotates about the shoulder), legs (thigh,
  shin, hip/knee/ankle joints, knee pad + bolt, thigh + hip + ankle rings, boot, sole, toe cap,
  heel guard, side bolt), rear head hatch (cap cylinder, rim ring, dot), brows, cheek vents,
  forehead sensor ring + dot.
* **Material ids:** 1 white shell, 2 pearl, 3 black glass, 4 sage glow (iris, pupil, chest light,
  forehead dot, back LED), 5 ochre glow (antenna tip, bolts, chest ring, waist studs, back LED),
  6 soft sage (smile), 7 heather (bezels, collar, vents, badges, bands, rings, hatch rim), 8 clay
  (ear rings, waist, soles, knee pads, toe caps, heel guards, back hatch dot, back LED).
  Colour values are in `COLORS.md`.

### 6.4 Rendering pipeline

1. `raymarch(ro, rd)`: bounding sphere (centre 0,0.06,0 radius 1.75) early out; sphere trace up to
   64 steps, step factor 0.88, hit when distance < 0.0012 → `vec2(t, 1.0)`; miss `(-1, 0)`.
2. Miss → `vec4(0)` (transparent).
3. Hit → `calcNormal` (4 taps, eps 0.0022), `calcAO` (3 taps), `softShadow` toward key light
   (8 steps, k 7.0).
4. Shading per material: key `vec3(1.0,0.90,0.78)*1.48`, fill `vec3(0.50,0.60,0.56)*0.58`, rim
   `vec3(0.82,0.56,0.32)*1.10`, floor bounce, hemisphere ambient × AO, Blinn specular, fresnel +
   procedural environment reflection (sky gradient, key + rim lobes, a sage window lobe). Shell
   albedo `vec3(0.86,0.855,0.835)`; pearl `vec3(0.66,0.685,0.72)`; glass `vec3(0.004,0.005,
   0.005)`; heather `vec3(0.44,0.37,0.56)`; clay `vec3(0.60,0.26,0.18)`. Emissives pulse softly
   with `u_time`.
5. Tone map `c / (1 + c * 0.50)`, gamma 2.2, premultiplied alpha output.

### 6.5 Camera and layout (`view()`)

Origin `ro = (look.x*0.09, 0.14 + look.y*0.04, 3.2)`, target `(0, 0.06, 0)`, focal 1.52.
`u_view = [offsetX, offsetY, scale]` computed from canvas aspect:

| Aspect | Where the robot appears |
|---|---|
| ≥ 1.28 | right half: scale 1.30, centre x 0.375, y 0.02 |
| 1.0 – 1.28 | recentred: scale 1.46, centre x 0.26, y 0.0 |
| < 1.0 (phone portrait) | low band under the buttons: scale 3.45, centre y -0.34 |

### 6.6 Quality policy (sharpness + performance)

* Baseline internal resolution = CSS pixels x `min(devicePixelRatio, 1.5)`, capped by pixel
  budget (1.5M desktop, 0.95M portrait) with a floor of 0.6x. Example: 1440x900 at DPR 1 →
  1425x900 internal.
* EMA of frame time (`ema = ema*0.92 + dt*0.08`), evaluated every 40 frames:
  * `ema > 0.028` and multiplier > 0.82 → multiplier `*= 0.9` (down to 0.82).
  * still slow at 0.82 → enable `throttle` (render at ~32 fps, skip frames < 30 ms apart).
  * `ema < 0.0175` → disable throttle, or raise multiplier up to 1.12 (slight supersample).
* Reduced motion: one static frame at t = 0, redraw only on resize. No GL support: `no-gl` class
  + CSS glow, canvas removed.
* Rendering stops entirely when the hero leaves the viewport or the tab is hidden.

### 6.7 Interaction parameters

| Input | Effect |
|---|---|
| pointermove | `look` smoothing `1 - exp(-dt*7)`; head yaw ±0.78 rad, pitch ±0.38, roll ±0.10, body ±0.24, pupils ±0.058, iris rings ±0.018 (unit-clamped, same direction both eyes), camera sway 0.09 |
| press + move > 6 px | orbit yaw `dx * 0.0095` rad, pitch clamp ±0.5 (`dy * 0.006`), inertia `vyaw = dx * 0.55`, decay `exp(-dt*3.2)`; head looks forward while dragging |
| release after drag | capture released; inertia keeps spinning and decays |
| click / tap < 6 px | nod dip (1.2 s) + right arm wave 1.5 s (`env = sin(π·age/1.5)`, angle `env * (2.05 + 0.36·sin(15·age))`) + idle sway `0.03·sin(1.25 t)` always present |
| idle | slow look scan (`sin(t*0.42)`, `sin(t*0.29)`), breathing bob, antenna sway, soft emissive pulse |

The HUD in `.hero-foot` (`#heroHud`) shows smoothed `OPTICS · YAW ±NN° · PITCH ±NN°` at 10 Hz.

## 7. Service worker cache limiter (sw.js, 48 hour cap)

`sw.js` is an optional same-origin cache layer registered by `initCache()` in `main.js` on
HTTPS or localhost (skipped on `file://` and when service workers are unavailable). Project
pages register `../sw.js`, which resolves to the root script and therefore controls the whole
site scope.

| Setting | Value |
|---|---|
| Cache name | `portfolio-1.14.0` (bump with every release) |
| Maximum age | `MAX_AGE_MS = 48 * 60 * 60 * 1000` (48 hours) per cached entry |
| Entry timestamp | response header `x-sw-stored` = epoch ms when stored |
| Precached shell (16 entries) | `./`, `index.html`, six `projects/*.html`, `style.css?v=…`, `main.js?v=…`, `assets/room.svg`, five `assets/fonts/*.woff2` |
| Handled requests | same-origin GET navigations + static assets (`.css .js .svg .woff2 .png .jpg .webp .ico`); cross-origin and `sw.js` itself are never intercepted |
| CSP | `worker-src 'self'` added alongside `script-src 'self'` on all seven pages |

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

**Release invalidation:** bumping `CACHE` (e.g. `portfolio-1.14.0` becomes `portfolio-1.15.0`) and the
`?v=` precache values together with the page links makes the new worker download fresh files and
drop old caches on activate, so a deploy appears on the next visit instead of waiting up to 48 h.
Without a release, every entry still expires and refreshes automatically after 48 hours, and
GitHub Pages' HTTP cache default (`max-age=600` + ETag) revalidates HTML every 10 minutes.

**Tested locally** (127.0.0.1 is a secure context): worker active in root scope, cache
`portfolio-1.14.0` with 16 entries, fresh entries kept their timestamps across a reload (cache
hit), an entry aged to 49 h was refetched and restamped on the next reload, and project pages
were controlled by the same root worker.

## 8. Other runtime modules

| Module | Element contract | Behaviour |
|---|---|---|
| `splitName` | `.hero-name[data-split]` | splits text into `.letter` spans with `--i` delay; adds `aria-label` |
| `initScramble` | `[data-scramble]` | decodes final string from random glyphs over ~1.5 s; skips under reduced motion |
| `initReveal` | `.reveal` | adds `.in` once at 10% visibility |
| `initCounters` | `.count[data-to]` | easeOutExpo count-up (1.5 s), zero padded with `data-pad` |
| `initNav` | `.rail a[data-target]`, sections | active link + body accent from visible section |
| `initTypist` | `#nowText` | types, holds 1.7 s, deletes, cycles phrases; pauses when About offscreen |
| `initCursor` | `.cursor`, `.cursor-dot`, `.cursor-ring` | fine pointers only; dot chase 42, ring 15, scale 1 → 1.7 on links/buttons/cards |
| `initTilt` | `[data-tilt]` | per-card pointer targets `±6/7°`, rAF easing 11, rect cached on enter |
| `initMagnet` | `#copyEmail` | offset toward pointer (0.22x/0.35y clamped ±14/±10), easing 12 |
| `initProjects` | `.project-toggle` | toggles `.open` on `.project`, sets `aria-expanded`; CSS expands grid row |
| `initCopy` | `#copyEmail[data-email]`, `.toast` | clipboard + fallback, toast 2.6 s, label "✓ copied" 2.2 s |
| `initClock` | `#clock` | local `HH:MM:SS`, `setInterval` 1 s |
| `initPlaceholders` | `a[aria-disabled="true"]` | prevents default jump on placeholder links |
| scroll fx | `.progress`, `.sec-head`, `.ticker` | progress scaleX; ghost number `--num-y`; ticker skew `--skew` from scroll delta; timeline removed |
| parallax | `.hero-name` | translate ±14/±8 px opposite pointer (`--hx`, `--hy`) |

## 9. Accessibility

* `lang="en"`, one `h1` per page, ordered `h2`/`h3` sections, semantic `header`/`nav`/`main`/
  `section`/`article`/`footer`.
* Skip link to `#work` on the main page; visible `:focus-visible` outline (accent, offset 3px).
* Split hero name exposes `aria-label` and marks letter spans `aria-hidden`.
* Project toggles are `<button>` elements with `aria-expanded`; hidden details remain in DOM.
* Toast is `role="status" aria-live="polite"`. Decorative canvases/SVGs are `aria-hidden` or have
  `role="img"` + title/desc (`docs/flow.svg`).
* All animation, cursor, tilt, magnet, scatter and typewriter behaviour is disabled or reduced
  under `prefers-reduced-motion: reduce` or coarse pointers. Colour contrast for tokens and
  accents is documented in `COLORS.md`.
* Content is real text; no text is baked into images; nothing depends on JavaScript to be read.

## 10. Content model

* Personal facts live in `index.html`. Anything awaiting the resume is marked
  `<!-- TODO: resume … -->`; search that marker before release. Currently: display name
  confirmation, bio wording, skill list trim, human skills trim, resume PDF link (the "Resume ↓"
  social item is an `aria-disabled` placeholder until a URL is supplied).
* Numbers shown: focus areas 04, public projects 05 (five repos), year of study 03 (B.Tech, 6th
  semester). Status wording: `[ open to product-driven work ]`.
* Project copy must stay traceable to each repo README; papers link to real arXiv/HF/ISO/NIST
  pages.
* Voice rules (see `AGENTS.md`): first person, plain, no hyphens or dashes in visible copy (short
  user approved string "product-driven" excepted), no neon, no marketing fluff.

## 11. Agent and SEO layer

* **JSON-LD** (`application/ld+json`): home graph = `ProfilePage` + `WebSite` + `Person`
  (`name`, `alternateName`, `jobTitle`, `description`, `email`, `knowsAbout`, `memberOf`,
  `seeks`, `sameAs`) + `ItemList` of the six featured projects. Each project page = `SoftwareSourceCode`
  (`name`, `description`, `url`, `codeRepository`, `programmingLanguage`, `keywords`, `author`,
  `isPartOf`).
* **Meta:** title, description, canonical, OG url/title/description/site_name/type, twitter card
  + title, author, robots, theme-color, color-scheme, CSP, referrer, inline SVG favicon.
* **Files:** `robots.txt` (all allowed, explicit AI crawler allows, sitemap), `sitemap.xml`
  (7 URLs), `llms.txt` (compact), `llms-full.txt` (complete text), `.well-known/security.txt`.
* **Sync contract:** AGENTS rule 14 — every content change updates JSON-LD, `llms.txt`,
  `llms-full.txt`, sitemap and robots; covered by the release checklist.

## 12. Security posture

Summary only — details, check results and residual risk live in `SECURITY.md`.

* Static read only site; no input handling, no server code, no cookies/auth/storage.
* CSP meta on all seven pages: `default-src 'none'; script-src 'self'; style-src 'self'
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
2. JSON-LD parses on all seven pages; dash scan clean for visible copy; no `internship` wording.
3. Secret pattern scan (working tree + `git log -p --all`); JS sink scan; inline handler scan;
   `http://` link scan; `noopener noreferrer` coverage.
4. Local browser pass: console clean (ignore extension blob noise); hero renders sharp; head /
   body / pupils follow pointer correctly; drag orbits 360°; click waves; CTA anchors navigate;
   project Details toggles; copy email toast; rail active + accent morph; reduced motion path.
5. Responsive overflow audit: seven pages at 320, 375, 425, 768, 1024, 1440 (plus 1920 / 844x390
   spot checks): `documentElement.scrollWidth <= clientWidth`; portrait phones and tablets show
   hero content from the top with no dead space.
6. Live: Pages status `built`, HTTP 200 for home, assets, docs, llms, robots, sitemap,
   security.txt; version query on assets matches the new tag.
7. Cache: bump `CACHE` and every `?v=` entry in `PRECACHE` inside `sw.js` (16 entries) together with the
   `?v=X.Y.Z` links on all seven pages; confirm the new worker activates and the old cache is
   deleted (DevTools → Application → Cache Storage / Service Workers).
8. Append `logs.md` entry naming files, what changed, why and the tag; prepend `DECISIONS.md` for
   non trivial choices.
9. Commit, tag `major.minor.bugs`, push `main` and the tag.

## 14. Known limitations and troubleshooting

| Symptom | Cause / fix |
|---|---|
| Old robot or colours after a deploy | Browser cache. `?v=` on CSS/JS busts it per release; HTML itself caches up to 10 min on Pages — hard refresh once. |
| Robot looks soft | Check `#scope` canvas width/height vs client size; baseline should equal CSS px × min(DPR, 1.5) (within pixel budget). Adaptive floor is 0.82x, never lower. |
| Very low frame rate on weak GPUs | Expected fallback: resolution eases to 0.82x then rendering throttles to ~32 fps. Further reduction would blur the robot; keep map primitive count in check when adding detail. |
| Hero links not clickable | Drag mode must only start after > 6 px movement (delayed pointer capture). Never capture on `pointerdown` on the hero. |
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
| `COLORS.md` | designers/devs | palette, accents, shader materials, scrim |
| `SECURITY.md` + `.well-known/security.txt` | security reviewers | threat model, controls, checks, disclosure |
| `logs.md` | everyone | append only history of every change |
| `llms.txt` / `llms-full.txt` | AI agents | compact and complete machine readable profile |
