# Flow diagram — the whole system at a glance

![Gunjan portfolio system flow diagram](flow.svg)

> Rendered diagram: [`flow.svg`](flow.svg) (open it directly or view it above). The Mermaid source
> below mirrors the same picture for quick edits and GitHub rendering. When you change the
> architecture, update **both** the SVG and this Mermaid block, then append a `logs.md` entry.

## Mermaid source

```mermaid
flowchart TD
  subgraph CLIENTS["Visitors and agents"]
    P["People: phone / tablet / desktop"]
    A["AI recruiter agents: llms.txt, llms-full.txt, JSON-LD"]
    C["Search and AI crawlers: robots.txt, sitemap.xml"]
  end

  subgraph PAGES["GitHub Pages · static CDN · HTTPS + HSTS"]
    H["index.html"]
    PR["projects/*.html · 4 main project pages"]
    CSS["style.css + assets/room.svg"]
    JS["main.js"]
    F["assets/fonts/*.woff2 · self hosted"]
    D["docs/ + README + AGENTS + DECISIONS + COLORS + SECURITY + logs"]
    AG["robots.txt · sitemap.xml · llms.txt · llms-full.txt · .well-known/security.txt"]
  end

  subgraph RUNTIME["Browser runtime"]
    direction TB
    subgraph HTMLCSS["HTML + CSS layer"]
      T1["Semantic DOM · skip link · aria"]
      T2["CSP + referrer meta · self hosted fonts"]
      T3["Tokens + @property accent morph"]
      T4["Hero backdrop: room.svg + ::before scrim"]
      T5["Responsive breakpoints · reduced motion"]
    end
    subgraph SCHED["main.js · one rAF scheduler"]
      S1["wake() → frame(dt) → tasks[] → sleeps when idle"]
      S2["VisibilityObservers: reveal, counters, nav, hero"]
      S3["Pointer events: look, drag > 6px, tap < 6px"]
      S4["Scroll effects: progress, ticker skew, ghost numbers"]
      S5["Copy email → toast · live clock · typewriter"]
    end
    subgraph HERO["Hero C-01 · raw WebGL + GLSL"]
      U["Uniforms: u_look, u_orbit, u_click, u_wave, u_time, u_view"]
      M["map(p): SDF robot, materials 1-8"]
      R["raymarch 64 → normal → shadow 8 + AO 3"]
      L["key + fill + rim lights → tone map → premultiplied alpha"]
      Q["Native baseline res · adaptive 0.82x-1.12x · 32 fps throttle"]
    end
    subgraph CACHE["Cache limiter · sw.js · 48 h"]
      C1["install: precache 14 shell files, stamp x-sw-stored, skipWaiting"]
      C2["fetch: cache-first while < 48 h · expired → network refresh"]
      C3["offline: stale copy · new release: bump CACHE + ?v= → old cache deleted"]
    end

  subgraph UI["Interaction map"]
      I1["pointermove → head yaw / pitch / roll, body, pupils"]
      I2["drag > 6px → 360° orbit + inertia"]
      I3["tap / click → nod + wave right arm"]
      I4["anchors + buttons native · project toggle aria-expanded"]
    end
  end

  subgraph JOURNEY["Page flow · index.html"]
    J1["01 Signal: C-01 + CTAs"] --> J2["Ticker"] --> J3["02 Bench notes"] --> J4["03 Things I've built"] --> J5["04 Bench"] --> J6["05 Why hire me"] --> J7["06 Contact + footer"]
  end

  subgraph AGENT["Agent and SEO layer"]
    SEO1["JSON-LD ProfilePage + Person + ItemList · SoftwareSourceCode per project"]
    SEO2["Canonical + OG + author + robots meta"]
    SEO3["robots.txt open to AI crawlers · sitemap.xml 5 URLs"]
    SEO4["llms.txt compact · llms-full.txt full site text"]
  end

  subgraph SEC["Security and quality gates"]
    SEC1["CSP default-src 'none'; script-src 'self'"]
    SEC2["rel=noopener noreferrer on every new-tab link"]
    SEC3["No eval / innerHTML / fetch / cookies / storage"]
    SEC4["Zero third party runtime requests · secret scan clean"]
    SEC5["HTTPS + HSTS enforced by Pages · security.txt + SECURITY.md"]
  end

  subgraph RELEASE["Release pipeline"]
    R1["Edit content or code"] --> R2["Append logs.md"] --> R3["Sync docs / llms / JSON-LD · bump ?v="] --> R4["node --check + audit checks"] --> R5["Commit · tag major.minor.bugs"] --> R6["Push main + tag"] --> R7["Pages builds → verify live"]
  end

  CLIENTS --> PAGES
  JS --> SCHED
  SCHED --> HERO
  SCHED -. registers .-> CACHE
  CACHE --> HTMLCSS
  UI --> SCHED
  HERO --> JOURNEY
  PAGES --> AGENT
  PAGES --> SEC
  PAGES -. published by .-> RELEASE
  AGENT --> A
```

## The flows in words

### 1. Visitor request flow
1. The browser requests `https://gunjan00001.github.io/Portfolio_01/` (GitHub Pages, HTTPS + HSTS).
2. HTML, CSS, JS, the SVG backdrop and five woff2 fonts come from the same origin. Nothing else is
   fetched — no CDN, no analytics, no API.
3. `style.css` paints the room backdrop and scrim, then the document; `main.js` boots from its
   `<script defer>` tag.

### 2. Runtime boot (main.js)
1. Parse helpers, reduced-motion and fine-pointer checks; grab the hero element.
2. Hero name is split into staggered letters, the raymarch scope is initialised (or the `no-gl`
   fallback is applied and the canvas removed).
3. Observers and modules register: reveals, counters, nav + accent, typewriter, role scramble,
   custom cursor, card tilt, magnetic button, project toggles, copy email, clock, placeholder
   links.
4. `wake()` schedules the single `requestAnimationFrame` loop. Every task returns whether it is
   still busy; when nothing is busy the loop stops rescheduling and sleeps. `visibilitychange`
   cancels the frame on hidden tabs and wakes on return.

### 3. One hero frame
1. JS smooths the pointer direction (`look`) unless the user is dragging.
2. Click state yields `u_click` age (for the nod) and `u_wave` angle (right arm wave, 1.5 s);
   orbit yaw/pitch come from the drag state plus release inertia.
3. Adaptive quality: an EMA of frame time adjusts the multiplier between 0.82x and 1.12x of the
   native baseline every 40 frames; at the floor it enables a ~32 fps throttle rather than
   blurring. Resolution is CSS pixels x min(DPR, 1.5), capped by a 1.5M / 0.95M pixel budget.
4. The fragment shader (`FRAG`) raymarches `map(p)` (64 steps, hit epsilon 0.0012): robot rotated
   by `u_orbit`, body yawed by `u_look`, head yawed/pitched/rolled toward the pointer, arms swaying
   at idle and the right arm rotating about the shoulder by `u_wave`. Materials: 1 white shell,
   2 pearl joints, 3 glass lenses, 4 sage glow, 5 ochre glow, 6 soft sage smile, 7 heather,
   8 clay.
5. On a hit: normal (4 taps), 8-step soft shadow, 3-tap AO, key/fill/rim lighting, environment
   reflection, filmic tone map, gamma 2.2, premultiplied alpha. Misses return transparent pixels,
   so the CSS backdrop and scrim show through.
6. The canvas only renders while the hero intersects the viewport and the tab is visible.

### 4. Pointer, drag and tap (the hero CTA contract)
* `pointerdown` on the hero records a press; it does **not** capture the pointer yet.
* `pointermove` (window-level) updates the pointer position for tracking and, once the press has
  moved more than 6 px, starts orbit mode, captures the pointer and rotates the robot.
* `pointerup`: if a drag happened, capture is released and inertia continues the spin; if not
  (press < 6 px), the robot nods and waves. Because nothing is captured before the threshold, a
  normal click on "See the work", "Get in touch" or any inner link stays a native anchor click.
* Touch drags keep vertical page scrolling (`touch-action: pan-y`); horizontal drags orbit.
* Leaving the window resets to the slow idle scan.

### 5. Scroll and observer flows
* `scroll` sets `scrollDirty` and wakes the loop: the progress hairline updates `scaleX`, section
  ghost numbers get `--num-y`, and the ticker gets a velocity skew target that decays back to 0.
* IntersectionObservers reveal elements once (`.in`), run count-up stats, set the active rail
  link plus `body[data-accent]` (accent colour morph via `@property`), pause/resume hero
  rendering and the typewriter line when About leaves the viewport.

### 6. Navigation and content flows
* Index sections: `01 Signal` → ticker → `02 Bench notes` → `03 Things I've built` → `04 Bench`
  → `05 Why hire me` (four cards + leadership strip) → `06 Contact` → footer.
* Project cards: hover/focus shows the spec sheet (Problem / Approach / Stack) and a scanner
  sweep; Details toggles `aria-expanded` and expands outcome, chips and repo link; the title
  opens the project page.
* Work also lists a lighter weekend builds list of six `.side-item` entries with 1 or 2 line summaries and expandable Details (CICR Inventory Hub with LinkedIn post, Amazon ML Challenge 2026, Market Watch, Cloud Student Attendance System, Mini Linux Shell, Mini OS Kernel Simulator) and a 15+ public projects on GitHub line.
* Project pages (4): plain-words lede → The idea → How it works (numbered steps) → Stack →
  Results / status → Reading (real papers) → next / all projects.

### 7. Agent and crawler flow
Crawlers and AI agents hit `robots.txt` (all allowed, explicit AI bot entries) and `sitemap.xml`,
then read the HTML (real text, JSON-LD `ProfilePage` + `Person` + `ItemList` on the home page,
`SoftwareSourceCode` on each project page). LLM agents can skip the HTML and read `llms.txt` for
a compact index or `llms-full.txt` for the entire profile and every project write-up. All of
these stay in sync with visible copy by rule (`AGENTS.md` rule 14).

### 8. Release flow
Edit → append `logs.md` → sync docs/llms/JSON-LD → bump the `?v=X.Y.Z` query on `style.css` and
`main.js` links → run checks (`node --check main.js`, JSON-LD parse, dash scan, secret + sink
scan, overflow audit, live checks) → commit → tag `major.minor.bugs` → push `main` and the tag →
GitHub Pages builds → verify the live site returns 200 with the new assets.

### 9. Cache limiter flow (sw.js, 48 hours)
1. On HTTPS or localhost `main.js → initCache()` registers `sw.js` at root scope
   (`../sw.js` from project pages), with `updateViaCache: 'none'` and an immediate
   `registration.update()`.
2. `install` fetches the 14 precache entries (home, 4 project pages, CSS, JS, room.svg, 5 fonts)
   with `cache: 'reload'`, stamps each with `x-sw-stored`, and calls `skipWaiting()`.
   `activate` deletes old `portfolio-*` caches and claims clients.
3. Each same-origin GET navigation or static asset is served **cache-first** while its
   `x-sw-stored` age is under 48 hours.
4. Once an entry is 48 hours old it is fetched fresh with `cache: 'no-cache'`, re-stamped and
   replaced; if the network fails the stale copy is returned. A navigation miss falls back to
   the cached `index.html`.
5. Each release bumps `CACHE` and the `?v=` precache list in `sw.js` together with the page
   links, so the new worker swaps caches on the next visit (updates do not have to wait 48 h).
6. Cross-origin requests and `sw.js` itself are never cached; CSP `worker-src 'self'` allows the
   worker.
