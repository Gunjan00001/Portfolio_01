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
    H["index.html (served from host root /)"]
    RS["resume.pdf public resume · precached"]
    NF["404.html branded not found · assets/og.jpg share card"]
    PR["projects/*.html · 4 main project pages"]
    CSS["style.css + assets/space-cupola.webp + robot.webp"]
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
      T4["Hero backdrop: space-cupola.webp + ::before scrim"]
      T5["Responsive breakpoints · reduced motion"]
    end
    subgraph SCHED["main.js · one rAF scheduler"]
      S1["wake() → frame(dt) → tasks[] → sleeps when idle"]
      S2["Observers: counters, nav + accent, typist, hero visibility"]
      S3["Pointer events: tilt targets, tap < 6px hop"]
      S4["No scroll fx: no reveal, ticker, progress, ghost drift"]
      S5["Copy email → toast · live clock · typewriter"]
    end
    subgraph HERO["Hero robot · thruster WebP + graded cupola + CSS transform"]
      U["assets/robot.webp cutout with thruster jets over graded space-cupola.webp"]
      M["initHeroBot: pointer tilt --rx / --ry, drift --tx / --ty, name --hx / --hy"]
      R["one rAF task eases targets · sleeps when settled · skipped offscreen"]
      L["thruster glow pulse + bot-float · 3 pills Projects/Resume/Contact · centered scroll foot"]
      Q["tap < 6 px outside links → .is-happy CSS hop · reduced motion static"]
    end
    subgraph CACHE["Cache limiter · sw.js · 48 h"]
      C1["install: precache 16 shell files (incl resume.pdf), stamp x-sw-stored, skipWaiting"]
      C2["fetch: cache-first while < 48 h · expired → network refresh"]
      C3["offline: stale copy · new release: bump CACHE + ?v= → old cache deleted"]
    end

  subgraph UI["Interaction map"]
      I1["pointermove → robot tilt + hero name parallax + thruster glow"]
      I2["rAF eases CSS vars, sleeps when settled"]
      I3["tap < 6px outside links / buttons → CSS hop"]
      I4["anchors + buttons native · project/side toggle aria-expanded"]
  end
  end

  subgraph JOURNEY["Page flow · index.html"]
    J1["01 Signal: thruster robot + 3 pill CTAs"] --> J3["02 Bench notes"] --> J4["03 Things I've built"] --> J5["04 Bench"] --> J6["05 Why hire me"] --> J7["06 Contact + footer"]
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
1. The browser requests `https://gunjan00001.github.io/` (GitHub Pages user site, HTTPS + HSTS);
   `robots.txt`, `llms.txt`, `sitemap.xml` and `.well-known/security.txt` are at the host root.
2. HTML, CSS, JS, the two WebP hero images, resume.pdf and five woff2 fonts come from the same origin. Nothing
   else is fetched — no CDN, no analytics, no API.
3. `style.css` paints the space cupola backdrop and scrim and loads the robot cutout, then the
   document; `main.js` boots from its `<script defer>` tag.

### 2. Runtime boot (main.js)
1. Parse helpers, reduced-motion and fine-pointer checks; grab the hero element.
2. Hero name is split into staggered letters (aria-label from data-full "Gunjan Pal") and
   `initHeroBot` wires the robot tilt, name parallax and tap hop (it returns early under reduced motion; there is no HUD).
3. Observers and modules register: counters, nav + accent, typewriter, role scramble,
   custom cursor, card tilt, magnetic button, project toggles, copy email, clock, placeholder
   links.
4. `wake()` schedules the single `requestAnimationFrame` loop. Every task returns whether it is
   still busy; when nothing is busy the loop stops rescheduling and sleeps. `visibilitychange`
   cancels the frame on hidden tabs and wakes on return.

### 3. One hero frame
1. `pointermove` stores a normalized target for the robot tilt and hero name parallax; the loop
   stays asleep while nothing changes.
2. The single `initHeroBot` rAF task eases the CSS custom properties on `#heroBot` (`--rx`,
   `--ry`, `--tx`, `--ty`) and `.hero-name` (`--hx`, `--hy`) with `1 - exp(-dt * 8)` and returns
   false once settled. No HUD exists.
3. The robot idle float (`bot-float`) and thruster pulse (`thruster-pulse`, opacity + transform on
   `.hero-bot-glow`) are compositor only CSS animations; an IntersectionObserver toggles
   `.is-paused` so both stop while the hero is offscreen.
4. No canvas, WebGL context or shader exists: the thruster robot is `assets/robot.webp` over the
   graded `assets/space-cupola.webp` and the `.hero::before` scrim. Hero CTAs are three pill
   buttons (Projects, Resume PDF, Contact) with inline SVG icons; the centered foot shows only the
   scroll cue + line + arrow.
5. Under `prefers-reduced-motion: reduce` the bot image and thruster glow animations are disabled
   and JS skips tilt and hop entirely, leaving a still robot.

### 4. Pointer and tap (the hero CTA contract)
* `pointerdown` on the hero records a press only when the target is not inside `a, button`; it
  never captures the pointer.
* `pointermove` (window level) drives the tilt and parallax targets while the hero is visible.
  Cumulative press movement is tracked so a drag does not count as a tap.
* `pointerup` under 6 px of movement adds `.is-happy` to the hero for 900 ms; CSS plays
  `bot-hop` (transform keyframes only). Links and buttons inside the hero keep native clicks,
  and touch drags keep vertical page scrolling (`touch-action: pan-y`).
* `pointercancel` drops the press without hopping; `pointerleave` on the document resets tilt
  and parallax targets to neutral.

### 5. Scroll and observer flows
* No scroll-linked effects exist: no ticker, progress hairline, ghost-number drift or scroll
  reveal animation. Every section is visible immediately; the native scrollbar is hidden with CSS.
* IntersectionObservers run count-up stats, set the active rail link plus `body[data-accent]`
  (accent colour morph via `@property`), pause/resume the hero float/thruster pulse offscreen
  and pause the typewriter line when About leaves the viewport.

### 6. Navigation and content flows
* Index pages flow: `01 Signal` (three pill CTAs) → `02 Bench notes` (one bio paragraph) →
  `03 Things I've built` (no lede) → `04 Bench` (skill names only + Coursera cert links + trimmed
  human skills) → `05 Why hire me` (four cards, no lede, one-line leadership + achievements) →
  `06 Contact` (socials with `LinkedIn (7,500+ connections)`, Resume PDF, X; no note line) → footer.
* Project cards: hover/focus shows the spec sheet (Problem / Approach / Stack) and a scanner
  sweep; Details toggles `aria-expanded` and expands outcome, chips and repo link; the title
  opens the project page.
* Work also lists a lighter weekend builds list of six `.side-item` entries with 1 or 2 line summaries and expandable Details (CICR Inventory Hub with LinkedIn post, Amazon ML Challenge 2026, Market Watch, Cloud Student Attendance System, Mini Linux Shell, Mini OS Kernel Simulator) and a 15+ public projects on GitHub line.
* Project pages (4): plain-words lede → The idea → System design & data flow (`.flow-chain`
  stages + `.design-map` inputs, components, artifacts, outputs, boundaries) → How it works
  (numbered steps) → Stack → Results / status → Reading (real papers) → next / all projects.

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
2. `install` fetches the 16 precache entries (home, index.html, resume.pdf, 4 project pages, CSS, JS, robot.webp, space-cupola.webp, 5 fonts)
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
