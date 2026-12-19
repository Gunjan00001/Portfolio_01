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
## 2026-12-16 — v1.2.0: robot arm IK hero, grid removed, timeline removed, human skills, n8n, agent friendly

- **Files:** `main.js`, `style.css`, `index.html`, all 6 `projects/*.html`, `README.md`, `AGENTS.md`, `COLORS.md`, `DECISIONS.md`, `logs.md`; new `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`. Tag `1.2.0`.
- **Background grid removed:** deleted `.grid-bg` div from all 7 pages, removed its CSS and the grid parallax in `updateScrollFx`. Project covers lost their grid pattern and use a soft radial tint. COLORS.md queued the change: flat `--bg`, no grid.
- **Hero replced with a robotics instrument** (sine wave shader replaced): `main.js` now solves two link inverse kinematics (elbow up) in JS, clamps to the reachable annulus, packs 6 arm segments, 3 joints, reach radius, 8 point end effector trail and 9 policy network nodes into uniforms, and draws them with a new GLSL fragment shader: arm links, glowing joints, dashed conduit flow along the links, gripper fingers, fading trail, target reticle with ticks, dashed reach arcs and degree ticks, a 3-4-2 policy network with traveling pulses on its edges (wide layout only) and click pulse rings. Text safe regions via shader `region` fade; portrait layout (aspect < 1) shrinks the arm into the low band under the controls and hides the network. New idle patrol path replaces pointer aim when the pointer leaves. HUD readout `#heroHud` in the hero foot shows live `q1` and `q2` joint angles (`writeHud`, throttled to 10 Hz). Reduced motion draws one static frame; `no-gl` CSS fallback kept.
- **Signal history / timeline removed** (user said it was wrong): deleted section markup from `index.html`, rail link, nav observer `'trace'` entry, timeline draw code in `updateScrollFx`, all `.timeline` / `.event` CSS and the reduced motion trace rule. Contact renumbered from 06 to 05.
- **Bench additions:** `n8n automation` row (workflow orchestration, integrations) in Forward Deployed; new full width `05 Human skills` group (`.bench-soft`, `.bench-list.cols`) with 10 rows: Accountability, Responsibility, Taking ownership, Public speaking, Technical communication, Mentoring, Collaboration, Customer empathy, Adaptability, Time management.
- **Agent friendly:** JSON-LD injected into all 7 pages (`index.html`: `ProfilePage` + `WebSite` + `Person` graph with `knowsAbout`, `sameAs`, `seeks`, and project `ItemList`; project pages: `SoftwareSourceCode` with repo, language, keywords, author). Added canonical URL, `og:url`, `og:site_name`, `twitter:card`, `author` and `robots` meta to every page. New `robots.txt` (all crawlers allowed, explicit allows for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, Bingbot, DuckAssistBot, cohere-ai, sitemap reference). New `sitemap.xml` with 7 URLs. New `llms.txt` (compact profile, skills incl human skills and n8n, projects, links; avoids unverified placeholder stats). New `llms-full.txt` (complete readable text of profile, skills and all six project write ups plus papers). AGENTS.md rule 14 added to keep them in sync; file map updated.
- **Docs:** README rewritten (agent section, new hero, human skills, n8n, new files, no grid/timeline), COLORS.md rewritten (flat background, hero instrument palette, region fades), AGENTS.md verify block updated.
- **Verified:** JSON-LD parses on all 7 pages and canonical URLs present (`checkld.js`); dash scanner clean for visible copy (only URL attributes contain hyphens, allowed by rule 11); node syntax check passes; Chrome 1440x900: hero idle, pointer follow, click pulse and text side reach checked via screenshots, zero console errors; mobile 375x812 compact instrument renders in low band with no horizontal overflow; project page loads with no grid and no console errors.
## 2026-12-16 — v1.3.0: "Why you should hire me" section

- **Files:** `index.html`, `style.css`, `main.js`, `llms.txt`, `llms-full.txt`, `README.md`, `DECISIONS.md`, `logs.md`. Tag `1.3.0`.
- **What:** new section `<section class="section why" id="why" data-accent="ochre">` between Bench and Contact. Header `05 / Why hire me` + ghost number `05`, title "Why you should hire me" (italic accent on "hire me"), serif lede, `.why-grid` of four `.why-card` items in a 2x2 grid (one column at ≤760px): 01 I cover the whole stack (links #work); 02 I measure honestly (links projects/scene-change-3d.html); 03 I make hard ideas easy to use (links projects/asr-one-bit.html); 04 I own outcomes and bring people along (links #contact). Cards use top accent borders in ochre, sage, heather, clay with a small lift on hover (transform only).
- **Nav:** rail gets a "Why me" link; `main.js` nav observer list is now `top, about, work, bench, why, contact`; Contact renumbered to `06 / Contact`.
- **Sync (rule 14):** `llms.txt` gains a "Why hire me" bullet list; `llms-full.txt` gains section 3 with the full text (projects and site map renumbered to 4 and 5); README feature list mentions the new section; DECISIONS.md v1.3.0 entry added.
- **Why:** User asked to add a "Why you should hire me" section.
## 2026-12-16 — v1.3.0 addendum: leadership roles and clubs

- **Files:** `index.html`, `style.css`, `llms.txt`, `llms-full.txt`, `README.md`, `DECISIONS.md`, `logs.md` (same release, tag `1.3.0`).
- **What:** user shared leadership facts, added to the site: Head of CICR (Creative and Innovation Cell in Robotics); Management Head of the Dronotics Club (drones club); Student Council; JYC · JP Youth Club (Jaypee Youth Club, the management club of the college). Added a "Leadership and clubs" strip (`.why-roles`, `.role-list`) at the bottom of the Why hire me section with four rows coloured ochre / sage / heather / clay, responsive two columns then one column at ≤760px, stacked notes at ≤520px. Updated card 04 copy to name the CICR and Dronotics roles. Added two Bench Human skills rows: Leadership (heads CICR and the Dronotics Club team) and Event management (plans and runs events with Student Council and JYC), now 12 human skill rows. Updated home page JSON-LD Person: `memberOf` array for the four organisations + `knowsAbout` additions. Synced `llms.txt`, `llms-full.txt` (profile, skills, Why section and leadership list) and README.
- **Why:** User supplied the real club names and roles to include on the portfolio for recruiters and agents.
## 2026-12-16 — v1.4.0: raymarched robot hero (C-01), honest student numbers, security hardening

- **Files:** `main.js`, `style.css`, `index.html`, all 6 `projects/*.html`, `assets/fonts/*.woff2` (new), `.well-known/security.txt` (new), `.nojekyll` (new), `SECURITY.md` (new), `AGENTS.md`, `COLORS.md`, `DECISIONS.md`, `README.md`, `llms.txt`, `llms-full.txt`, `logs.md`. Tag `1.4.0`.
- **Hero replaced (user feedback: previous wire arm looked cheap and forced):** new GLSL fragment shader "C-01": raymarched SDF 3D robot (rounded head, glossy visor, emissive sage eyes that track pointer and blink on two timers, smile, antenna with sway, ear discs, collar ring, chest core), studio key/fill/rim lights, soft shadows, AO, fresnel env reflection, filmic tone map + gamma, linear `#0b0d0c` backdrop. Pointer changes optics + head yaw/pitch + small camera parallax; click = nod, flare, pulse ring; idle float and slow scan. Views: right half on wide, recentered for medium aspect, low band peek on portrait. JS simplified to look smoothing, click age, HUD (yaw/pitch). Removed arm IK code, network uniforms and stale header comments. DPR capped 1.25 (0.82 portrait). HUD text now `OPTICS · YAW ±NN° · PITCH ±NN°`, moved next to the scroll cue.
- **Honest student profile (user: third year, 6th semester, no industry experience):** hero lede, about bio, page title/meta, JSON-LD (jobTitle Engineering Student, seeks internships, description with education), status `[ open to internships ]` (hero + footer), stats now Focus areas 04 / Public projects 06 / Year of study 03 (B.Tech, 6th semester); Work heading "Things I've built"; Why lede and card 01 reworded; typist phrases changed (last = n8n workflow automation, also removed hyphens from JS strings); P.06 card + portfolio project page + its JSON-LD updated for C-01; README and llms files updated with education, "student projects only, no industry experience yet" and seeking internships; llms.txt "Numbers shown on the site" section added.
- **Security and privacy hardening:** self hosted fonts (5 woff2 latin subsets in `assets/fonts/`, `@font-face` at top of `style.css`, all Google Fonts links/preconnects removed from 7 pages); strict CSP meta + referrer meta added to all 7 pages; all 38 `target="_blank"` links now `rel="noopener noreferrer"`; added `.well-known/security.txt`, `.nojekyll`, `SECURITY.md`; AGENTS rule 15 added; COLORS.md rewritten for the C-01 shader palette; README security row + fonts notes updated.
- **Checks run:** secret pattern scan over working tree and full git history (clean); JS sink scan for eval/Function/innerHTML/document.write/fetch/XHR/storage/cookies/window.open (none); inline `on*` handler scan (none); `http://` href/src scan (none); `rel=noopener` without `noreferrer` (none); JSON-LD parses on all 7 pages; local Chrome test under CSP: 5 self hosted fonts load, zero site CSP violations (only the automation extension blob scripts were blocked), zero third party resources, hero renders, click/pulse/HUD work, mobile 375x812 no overflow (360); live headers: HSTS max-age=31556952, HTTP to HTTPS 301, TLS verify 0. Strix CLI 1.7.0 attempted (`strix -t . -m quick -n`): Docker daemon not available and no LLM key configured, so it could not run; documented in SECURITY.md.
- **Why:** User asked for a better, interactive robot style hero, true numbers without claiming fake experience, repo maintenance, full website cybersecurity checks using installed skills/tools, and stopping any local server.
## 2026-12-16 — v1.5.0: white/black robot matching the sketch, cool studio backdrop, mobile/tablet headspace fixed, content trims

- **Files:** `main.js`, `style.css`, `index.html`, `projects/*.html` (5 remain, `portfolio.html` deleted), `sitemap.xml`, `AGENTS.md`, `COLORS.md`, `DECISIONS.md`, `README.md`, `SECURITY.md`, `llms.txt`, `llms-full.txt`, `logs.md`. Tag `1.5.0`.
- **Robot C-01 redesigned (user reference sketch, white and black):** new raymarched SDF: big sphere head with carved grooves, ear discs with ochre bolts, antenna, large camera lens eye (housing, bezel, glass, sage iris ring, moving pupil), round speaker port with sage ring, white armoured torso with dark chest panel and sage core, dark neck/pelvis, jointed arms with claw fingers, chunky legs and boots with dark soles. Off-white shell, black gunmetal, black glass, sage + ochre accents. Head, body, lens pupils and camera now follow the cursor strongly; click waves the right arm (`u_wave`), flares accents and expands a pulse ring. HUD yaw/pitch gains updated for the new head gains.
- **Backdrop / palette change (user disliked warm robot/landing background):** hero shader background is now a cool graphite studio (BGL linear `#0a0b0d`, cool light pool, quiet floor gradient, faint sage). CSS tokens moved to cool graphite (`--bg #0a0b0d`, `--bg2 #101319`, `--ink #e9e8e4`, `--muted #8b9199`, `--line #1a1e25`, `--line2 #282e38`). theme-color and favicon tile updated; `no-gl` fallback glow changed to cool ink + sage.
- **Mobile/tablet headspace removed:** portrait phones/tablets get `min-height: 0` hero with 2.3rem top padding and start content at the top; portrait phones reserve a 13.75rem band for the robot between CTA and ticker (compact view scale 3.45, cy -0.34). Tablet 768x944 verified: hero 491px tall, content from top, robot on the right, no dead space. Fixes the large top gap from the v1.4.0 screenshots.
- **Portfolio removed from Things I've Built:** P.06 card deleted from `index.html`; `projects/portfolio.html` deleted; sitemap entry removed; mini-os-kernel next link now goes to P.01; stats Public projects 5; why link "five projects"; JSON-LD ItemList 5 items. `llms.txt` (5 project bullets + separate "Hero animation" note), `llms-full.txt` (P.06 section removed, numbers 5, site map updated) and README table updated.
- **Leadership edits:** Student Council removed; JYC / JP Youth Club replaced by Jaypee Youth Club (management club of the college) in the Why section strip, bench Event management note, JSON-LD memberOf (3 orgs), `llms.txt`, `llms-full.txt`, README.
- **Checks:** visible copy dash scan clean (CSP meta attributes are policy values, not copy); JSON-LD parses on all 6 pages; 6 pages with CSP; 33 target=_blank links all noopener noreferrer; hero screenshots at 1440x900 (idle, pointer right, pointer left, wave override frame), 425x944 (no headspace, robot between CTA and ticker) and 768x944 (content from top, robot right). Wave, follow and looks verified; self hosted fonts and zero external requests kept.
- **Why:** User feedback round: robot should follow cursor and resemble the sketch, be white/black, remove mobile/tablet headspace, remove portfolio project, remove Student Council and JYC (use Jaypee Youth Club), change robot/landing background.
## 2026-12-16 — v1.5.1: cache busting for style.css and main.js

- **Files:** all 6 HTML pages (`style.css?v=1.5.0`, `main.js?v=1.5.0`), `AGENTS.md` rule 10 note, `logs.md`. Tag `1.5.1`.
- **What:** GitHub Pages serves assets with `Cache-Control: max-age=600`, so returning visitors could keep the old v1.4.0 `main.js` (dark robot) and `style.css` for up to ten minutes even after the new HTML was live. Added a release query string to every stylesheet and script link and documented the bump rule in AGENTS.md rule 10.
- **Why:** User reported the live site still showing the previous robot; server side checks confirmed the live files were v1.5.0, so the cause was browser cache.
## 2026-12-16 — v1.6.0: sunset studio background, lag fixed, symmetric robot eyes, drag to orbit 360°, bloom burst removed

- **Files:** `main.js`, `style.css`, `index.html`, `assets/room.svg` (new), `README.md`, `AGENTS.md`, `COLORS.md`, `DECISIONS.md`, `logs.md`. Tag `1.6.0`.
- **Background:** new hand drawn vector landing backdrop `assets/room.svg` (sunset studio: skyline windows, desk with red lamp, red chair, teal sofa, rug, plants, bookshelf, lantern, floor light). `.hero` uses it as cover background (center 58%) with a `.hero::before` dark gradient scrim for copy readability; portrait layout aligns it bottom with a vertical scrim. Note: the chat attachment was not available as a file on disk, so this is an original illustration of the same scene; swap `assets/room.svg` for the real photo to use the exact image.
- **Performance fix:** canvas now transparent and rendered at reduced internal resolution (base 0.62x desktop / 0.95x portrait, device pixel ratio independent) with adaptive scaling every 45 frames from a frame time EMA (desktop 0.36x–0.8x, portrait 0.5x–1.15x), 60 march steps, 12 soft shadow steps, 4 AO taps. Test canvas on 1440x900 was 884x558 (~0.49M px) instead of 1781x1125 (~2M px).
- **Robot changes:** removed the click pulse/bloom ring, click flare multipliers and speaker port; click/tap now only nods and raises the right arm to wave. Face is now symmetric: two identical camera lens eyes (bezel, glass dome, sage iris ring, moving pupil), centred smile, centred antenna; added dark back plate on torso for the rear view.
- **360° orbit:** drag anywhere on the hero rotates the robot (yaw, with release inertia) and tilts pitch ±0.5 rad; pointer capture keeps drags outside the hero; robot faces forward while dragging. Hints added in hero foot ("Drag the robot to rotate") and on phones ("drag the robot to spin it, tap it to make it wave").
- **Verified:** desktop 1440x900 front view with room backdrop screenshot, simulated pointer drag (~330 px) rotates to the back view screenshot showing head back grooves, torso back, legs and boots; mobile 425x944 screenshot with room in the robot band, hint visible, no overflow (410 = 410); HUD updates; console clean apart from injected extension blob noise; JSON-LD parses; dash scan clean for visible copy.
## 2026-12-16 — v1.6.1: remove accidentally committed stray file "in"

- **Files:** deleted `in` (a 39 KB duplicate of style.css accidentally created by a shell redirect during testing and swept in by `git add -A` in v1.6.0). Tag `1.6.1`.
- **Why:** repository hygiene; no site behaviour changes.
## 2026-12-16 — v1.6.2: fix blurry robot (native sharp resolution baseline, throttle instead of blur)

- **Files:** `main.js`, all 6 HTML pages (`?v=1.6.2`), `README.md`, `AGENTS.md`, `DECISIONS.md`, `logs.md`. Tag `1.6.2`.
- **What:** replaced the 0.62x–0.36x internal render scale with a native sharp baseline: canvas = CSS px × min(DPR, 1.5) capped by pixel budget (1.5M desktop, 0.95M portrait) → 1425x900 on a 1440x900 DPR 1 screen (previous was 884x558). Adaptive resolution now only flexes 0.82x–1.12x around that baseline; further slowness enables a ~32 fps frame throttle instead of dropping below 0.82x. Paid for the pixels by halving SDF work: mirrored legs and ears via abs(x), 3 head groove tori instead of 5, 64 march steps, 8 shadow steps, 3 AO taps. Removed the brief soft-alpha silhouette experiment (partial coverage on an early hit made interior pixels translucent and ghosted in screenshots; hits are opaque again with tight epsilon 0.0012).
- **Verified:** canvas 1425x900 on 1440x900 desktop, crisp robot screenshot with room backdrop, no ghosting, no console errors; syntax and JSON-LD checks pass.
- **Why:** user said the robot was blurry.
## 2026-12-17 — v1.7.0: robot follows cursor properly + better face; status now "open to product-driven work"

- **Files:** `main.js`, `index.html`, `llms.txt`, `llms-full.txt`, `README.md`, `DECISIONS.md`, `logs.md`, all 6 HTML pages (`?v=1.7.0`). Tag `1.7.0`.
- **Cursor tracking:** window-level `pointermove` with raw client coordinates converted against the canvas rect in draw (works over the whole page while the hero is visible, resets to idle scan only when the pointer leaves the document); full ±1 mapping across canvas width/height; smoothing gain 7; head yaw ±0.74 rad, pitch ±0.36 rad, body yaw ±0.22 rad, camera parallax reduced to 0.09; HUD multipliers updated; pupils/iris rings shift more (0.058 / 0.018, clamped unit vector) in the same screen direction on both eyes.
- **Robot polish:** lens eyes more forward facing (0.22 rad tilt) and larger (housing 0.134, bezel 0.132, glass 0.106, iris 0.060, pupil 0.026); dark torus ring around the chest core; ochre shoulder bolts. Back plate, grooves, smile, antenna, orbit and wave kept.
- **Status wording:** replaced every current "open to internships / seeking internships / internships" with "open to product-driven work" (hero status, footer status, og description, JSON-LD descriptions and seeks, about bio line, llms.txt, llms-full.txt, README). Verified zero "intern" matches left in current copy files.
- **Verified:** 1180x760 local screenshot with pointer at right shows head/body turned (+34° yaw, -07° pitch on HUD), both pupils looking right, forward-facing lenses, chest ring & shoulder bolts visible; canvas 1456x950 (1.25x DPR baseline) sharp; shader compiles (no no-gl); status text shows `[ open to product-driven work ]` in hero and footer.
## 2026-12-17 — v1.7.1: fix robot head and body turning away from the cursor (inverted signs)

- **Files:** `main.js`, all 6 HTML pages (`?v=1.7.1`), `DECISIONS.md`, `logs.md`. Tag `1.7.1`.
- **What:** flipped the look rotation signs in the hero shader: head yaw `-u_look.x * 0.78`, head pitch `u_look.y * 0.38`, body yaw `-u_look.x * 0.24` (v1.7.0 had the sample rotation inverted, so pointer left/up turned the face screen right/down while the HUD showed the opposite). HUD yaw/pitch now match the visible direction; pupil offsets were already correct.
- **Verified:** 900x620 screenshots: pointer top-left → HUD `YAW −39° · PITCH +13°` with face and pupils pointing left and up; pointer bottom-right → HUD `YAW +41° · PITCH −22°` with face and pupils pointing right and down.
- **Why:** user reported the robot was still not following the cursor and shared a screenshot showing cursor top-left with the robot facing right.
## 2026-12-17 — v1.8.0: all white robot, agent docs refreshed

- **Files:** `main.js`, all 6 HTML pages (`?v=1.8.0`), `COLORS.md`, `README.md`, `AGENTS.md`, `llms.txt`, `llms-full.txt`, `DECISIONS.md`, `logs.md`. Tag `1.8.0`.
- **What:** shell albedo raised to bright warm white `vec3(0.86,0.855,0.835)`; all previously black parts (lens housings, bezels, neck, pelvis, chest/back panels, core ring, joints, soles, antenna, bolts) changed to pearl grey `vec3(0.66,0.685,0.72)`; removed the ochre emissive material and dots so the only colour on the robot is sage glow (eyes, chest light, smile) with black glass lenses; lights retuned (key 1.48, fill 0.58, rim 1.10). Docs and agent files synced to the all white description, including llms.txt hero note now describing two lens eyes, 360 orbit and tap wave.
- **Verified:** local 1180x760 screenshot with pointer top-left shows white/pearl robot facing left-up (HUD YAW -30 / PITCH +08 at capture), crisp at 1456x950 canvas, no shader errors. Agent files re-checked below.
- **Why:** user asked whether the site is agent friendly and to give the robot a fully white colour.
## 2026-12-17 — v1.9.0: coloured robot accents; fixed "Get in touch" and "See the work" links

- **Files:** `main.js`, all 6 HTML pages (`?v=1.9.0`), `COLORS.md`, `README.md`, `AGENTS.md`, `llms.txt`, `llms-full.txt`, `DECISIONS.md`, `logs.md`. Tag `1.9.0`.
- **CTA bug fix:** hero pointerdown used to call `hero.setPointerCapture()` immediately, so pointerup retargeted to the hero and clicks on the CTA links fired on the hero instead of the anchor. Drag-rotate now only begins after the pointer moves more than 6 px (capture happens then); a press under the threshold stays a native click plus the robot wave. Added pointercancel handling and press reset on window leave. Verified with real clicks: "See the work" sets hash #work and scrolls; "Get in touch" sets hash #contact and scrolls to the contact section.
- **Robot colours:** heather (violet) lens bezel rings + collar ring; clay (coral) ear rings, waist band, boot soles; ochre emissive antenna tip, ear/shoulder/knee bolts, chest core ring; sage emissive lens irises, pupils, chest light, smile; white shell + pearl joints + black glass kept. New shader ids 7 (heather vec3(0.44,0.37,0.56)) and 8 (clay vec3(0.60,0.26,0.18)), id 5 ochre glow restored (OCH * 1.45). Docs and llms hero notes synced.
- **Verified:** 1180x760 screenshot shows white robot with violet eye bezels, coral ear rings/waist/soles, ochre bolts/antenna/chest ring and sage glowing eyes; no shader errors.
- **Why:** user asked for more colours on the robot and reported the two hero CTA buttons not working.
## 2026-12-17 — v1.10.0: robot surface details (vents, sensor, badges, knee pads, ankle rings, toe caps)

- **Files:** `main.js`, all 6 HTML pages (`?v=1.10.0`), `COLORS.md`, `README.md`, `llms.txt`, `DECISIONS.md`, `logs.md`. Tag `1.10.0`.
- **What:** added heather chest vent slots (two capsules under the core ring), heather back vent slots on the back plate, heather shoulder badge rings with ochre centre bolts (replacing the plain shoulder bolt dots), clay knee pads with raised ochre bolts, heather ankle rings, clay toe caps on the boots, heather forehead sensor ring with a sage dot, and a heather antenna base collar. All mirrored; reuses existing material ids 5/7/8/4.
- **Verified:** local 1180x760 screenshot shows the new vents, shoulder badges, knee pads, ankle rings, toe caps and forehead sensor on the coloured white robot; shader compiles (noGl false), canvas 1456x950 crisp.
- **Why:** user asked to add more details to the robot.
## 2026-12-17 — v1.11.0: second robot detail pass (brows, cheek vents, back module LEDs, arm/thigh bands, heel guards, rear hatch)

- **Files:** `main.js`, all 6 HTML pages (`?v=1.11.0`), `COLORS.md`, `README.md`, `llms.txt`, `DECISIONS.md`, `logs.md`. Tag `1.11.0`.
- **What:** added pearl brow ridges over both lenses; two heather cheek vent slots per side; rear head hatch (pearl cylinder, heather rim ring, clay dot); heather collar trim band on the upper chest; ochre studs on the waist band; pearl back module with three tiny LEDs (ochre, sage, clay) and back vents moved below it; heather upper arm and forearm bands inside `armSD` (rotate and wave with the arm); heather thigh bands; clay heel guards; ochre boot side bolts.
- **Verified:** 1180x760 screenshots front and rotated back (~150° via dispatched drag): new brows, cheek vents, collar trim, arm/thigh bands, waist studs, heel guards, back module LEDs and side bolts all visible; canvas 1456x950; no shader errors.
- **Why:** user asked for more details on the robot.
## 2026-12-18 — v1.12.0: production readiness audit, detailed docs + flow diagram, robot life pass

- **Files:** `docs/ARCHITECTURE.md` (new), `docs/FLOW.md` (new), `docs/flow.svg` (new), `docs/AUDIT-2026-12-18.md` (new), `main.js`, `projects/*.html` (og:title / og:description added), all 6 HTML pages (`?v=1.12.0`), `README.md`, `AGENTS.md`, `COLORS.md`, `DECISIONS.md`, `logs.md`. Tag `1.12.0`.
- **Production audit results:** 6 pages audited — metadata/CSP/referrer/JSON-LD complete (og:title + og:description were missing on the 5 project pages and were added); 36/36 overflow checks clean (320–1440 px); interactions verified (See the work → #work y 1750, Get in touch → #contact y 6625, Details toggle aria-expanded true, copy toast shown, pointer right → HUD +25/+07 with head/body/pupil follow); zero third party runtime requests; secret/sink/inline-handler/http-link scans clean; 33 new-tab links hardened; sitemap 6 URLs; llms files synced; docs links resolve.
- **Robot life pass:** curious head roll toward the pointer (roll = look.x * 0.10); idle torso sway (±0.018 rad) and both arms breathing (±0.03 rad, added to the right arm wave); deeper idle bob 0.012; heather hip rings at the hip joints; gentle time pulsing on sage (2.08 ± 0.12) and ochre (1.40 ± 0.20) emissive accents.
- **Docs:** ARCHITECTURE.md covers repository map, page anatomy, CSS tokens/layers/breakpoints, JS scheduler and task table, pointer/drag/tap contract, WebGL robot pipeline (uniforms, SDF parts, materials, quality policy, parameters), accessibility, content model, agent layer, security, runbook and troubleshooting. FLOW.md embeds flow.svg and mirrors it in Mermaid with written flow explanations. AUDIT-2026-12-18.md records the verdict (ready for production, one non-blocking Resume-link placeholder) and raw check results.
- **Verified:** local server checks + screenshot of robot (head tilted toward pointer, hip rings visible); after push: Pages built, live index links ?v=1.12.0, docs and flow.svg return HTTP 200, project pages include og:title.
## 2026-12-19 — v1.13.0: 48 hour cache limiter via service worker (sw.js)

- **Files:** `sw.js` (new), `main.js` (`initCache()` + boot), all 6 HTML pages (`?v=1.13.0`, CSP `worker-src 'self'`), `AGENTS.md` (rule 15 CSP, new rule 16 cache limiter, file map, verify), `README.md` (feature, tech table, performance note), `SECURITY.md` (CSP, service worker control, checks), `docs/ARCHITECTURE.md` (repo map, new section 7 + renumbered 8–15, runbook, troubleshooting), `docs/FLOW.md` (Mermaid + section 9), `docs/flow.svg` (v1.13.0, cache chip), `docs/AUDIT-2026-12-18.md` (addendum), `DECISIONS.md`, `logs.md`. Tag `1.13.0`.
- **What:** service worker cache `portfolio-1.13.0`; 15 precache entries; `MAX_AGE_MS` 48 h; `x-sw-stored` stamp; cache-first while fresh, network refresh after 48 h, stale fallback offline; old `portfolio-*` caches deleted on activate; `skipWaiting` + `clients.claim`; registration in `main.js` on HTTPS/localhost with `../sw.js` for project pages; `updateViaCache: 'none'` + `registration.update()`; CSP `worker-src 'self'`; cross-origin and sw.js never cached.
- **Verified local:** SW active root scope, cache has all 15 entries; reload kept fresh stamps (hit); manually aged style.css to 49 h → refetched, age 2 s after reload; project page controlled by same worker. Live after push: sw.js HTTP 200, pages reference ?v=1.13.0 and worker-src.
- **Why:** user asked for a 48 hour cache limiter so the browser cache refreshes itself and recruiters never see an old portfolio for days.
## 2026-12-19 — v1.13.1: visible surface / API exposure audit (docs only)

- **Files:** `docs/AUDIT-2026-12-18.md` (Addendum 2), `logs.md`. Tag `1.13.1` (bugs/docs only, no site code changed).
- **Result:** no visible API, endpoint, key, secret or private path. Site code makes zero network calls (only sw.js same-origin fetch for cache); runtime resources 8 same-origin files + extension blob; no site cookies/localStorage/sessionStorage/IndexedDB; cache storage only `portfolio-1.13.0` (15 public files); no globals/debug hooks on window; 0 forms/inputs; no meta refresh; sensitive live paths (`*.map`, `.git/*`, `.env`, `package.json`) all 404; headers standard GitHub Pages (HSTS, max-age=600, ACAO * on public static); no private paths/secrets in docs. Public by design: contact/social links, JSON-LD, llms files, repo docs, 5 visible TODO resume comments in source. Test-browser cookie/localStorage came from the automation extension, not the site.
- **Why:** user asked to check for visible API and things.
## 2026-12-19 — v1.14.0: 16 public projects catalogue, ASR merged into one project with two approaches, refreshed repo numbers

- **Files:** `index.html` (new Work section: 6 featured cards + `More public projects` grid of 10 `.more-card` entries, stat 16, why link, JSON-LD ItemList 6 & knowsAbout), `style.css` (work-lede, approach-h, more-grid/card styles), `projects/asr.html` (new, merges ASR_1bit and ASR-1-bit-qwen approaches), `projects/cicr-inventory.html` (new), `projects/amazon-ml-challenge.html` (new), `projects/schluesselbild.html` / `scene-change-3d.html` / `mini-os-kernel.html` (P numbers, next link, `?v=1.14.0`), removed `projects/asr-one-bit.html` and `projects/asr-one-bit-qwen.html`, `sw.js` (`portfolio-1.14.0`, precache 16 entries, `?v=1.14.0`), `sitemap.xml` (7 URLs), `README.md`, `AGENTS.md`, `SECURITY.md`, `COLORS.md` unchanged, `docs/ARCHITECTURE.md`, `docs/FLOW.md`, `docs/flow.svg` (v1.14.0), `docs/AUDIT-2026-12-18.md` (Addendum 3), `llms.txt`, `llms-full.txt`, `DECISIONS.md`, `logs.md`. Tag `1.14.0`.
- **Number updates from current repo READMEs:** ASR Approach A v2.0.0 (six packs, 2.58% / 1.13 GB, 2.74% / 989 MB, robust v3 2.423% streaming, ~6.5 GB LFS, one command web app), ASR Approach B Qwen (Stage 0 passed v0.2.0, anchors 2.24 / 4.61, next BitLinear + QAT), CICR v2.8.0 (54 item catalog, 500 unit limit, live demo), Amazon ML Challenge v2.0.0 (leaderboard 0.811, adopted 0.8577 vs 0.8488, validator PASS).
- **Verified local:** 6 featured + 10 more cards, stat 16, ItemList 6, all 6 project pages load with valid JSON-LD and next chain, overflow clean at 320–1440, SW precache 19 runtime entries incl 16 precache (local test), console clean. Dash scan only flags legitimate technical terms (TF-IDF, scikit-learn, U-Net) and approved wording.
- **Why:** user said they have 15+ public projects, ASR is one project with two approaches, repos are updated and descriptions should be result oriented; asked to use ponytail (minimal structural change: reuse card + page patterns, compact catalogue grid instead of 15 new page templates).
## 2026-12-19 — v1.14.1: add missing v1.14.0 DECISIONS entry (docs only)

- **Files:** `DECISIONS.md`, `logs.md`. Tag `1.14.1` (docs only; site code is unchanged since 1.14.0).
- **What:** the v1.14.0 decision entry failed to apply before the 1.14.0 commit because the anchor text in the edit did not match; added the full v1.14.0 entry now.

## 2026-12-19 — v1.15.0: decluttered Work (4 main projects + 5 side builds), 15+ public projects, LinkedIn 7,500+, AI value line

- **Files:** `index.html` (Work section replaced: 4 main cards + lighter `side-list` of 5 `side-item` builds with links; stat 15+; About, Why card 03 and Human skills add effective AI tools / real value line; Contact note 7,500+ LinkedIn connections; why ASR link fixed to projects/asr.html; JSON-LD ItemList 4 & knowsAbout; CSS/JS `?v=1.15.0`), `style.css` (removed unused `.more-*` card styles, added `.side-head / .side-list / .side-item / .side-links / .side-more / .contact-note`), removed `projects/cicr-inventory.html` and `projects/amazon-ml-challenge.html`, `projects/asr.html` / `schluesselbild.html` / `scene-change-3d.html` / `mini-os-kernel.html` (`/ 04` labels, `?v=1.15.0`, next chain mini-os-kernel → asr.html), `sw.js` (`portfolio-1.15.0`, 14 precache entries, `?v=1.15.0`), `sitemap.xml` (5 URLs), `README.md`, `AGENTS.md`, `SECURITY.md`, `llms.txt`, `llms-full.txt`, `docs/ARCHITECTURE.md`, `docs/FLOW.md`, `docs/flow.svg` (v1.15.0), `docs/AUDIT-2026-12-18.md` (Addendum 4), `DECISIONS.md`, `logs.md`. Tag `1.15.0`.
- **Content:** only ASR, Schlüsselbild, 3D Scene Change Detection and Mini OS Kernel Simulator stay as main recruiter-facing projects. Side builds: CICR Inventory Hub (described, live demo, LinkedIn post https://lnkd.in/p/g3u96jhd, repo), RootsSecure (org https://github.com/RootsSecure, algo_main, app), Market Watch (live-stock-dashboard), Cloud Student Attendance System, Mini Linux Shell with Process Manager; closing line notes 15+ public projects on GitHub. Stat reads 15+. Contact note adds 7,500+ LinkedIn connections. About / Why / Human skills state modern AI tools are used effectively and actually derive value.
- **Verified local:** 4 main cards + 5 side items render, stat animates to 15+ on scroll, ItemList 4 equals main projects, why ASR link works, side links include LinkedIn post and 3 RootsSecure URLs, project pages show P.01-P.04 / 04 and next chain ends mini-os-kernel → asr.html, overflow clean at 320 / 375 / 768 / 1024 / 1440, side grid single column at 320, SW cache portfolio-1.15.0 with 14 entries, deleted CICR and Amazon pages return 404.
- **Why:** user said only show ASR, Schlüsselbild, 3D Scene Change Detection and Mini OS Kernel Simulator to recruiters, list 15+ public projects, mention effective AI tool use that derives value and 7,500+ LinkedIn connections, cover weekend builds with CICR LinkedIn post and RootsSecure org repos, and reduce clutter so other projects take less space (ponytail: reuse existing tokens, hairline list instead of new frames).


## 2026-12-19 — v1.16.0: RootsSecure replaces Mini OS as main P.04; weekend builds shortened with expandable Details; Amazon added; 7,500+ LinkedIn badge

- **Files:** `index.html` (P.04 card replaced with RootsSecure (NRI Plot Sentinel); side list now 6 items: CICR Inventory Hub, Amazon ML Challenge 2026, Market Watch, Cloud Student Attendance System, Mini Linux Shell, Mini OS Kernel Simulator, each with a 1 or 2 line summary plus a Details toggle and collapsed full description, stack and links; side note updated; contact note replaced with pill link badge 7,500+ connections on LinkedIn; JSON-LD ItemList 4th entry RootsSecure, knowsAbout adds MQTT, Jetpack Compose, Edge AI, Android, Computer Vision; `?v=1.16.0`), `style.css` (side-toggle, side-expand, side-detail, side-full styles; contact-note/contact-badge pill highlight), `main.js` (`initProjects` closest `.project, .side-item`), `projects/rootssecure.html` (new P.04 page with JSON-LD SoftwareSourceCode, six reading links), removed `projects/mini-os-kernel.html`, `projects/scene-change-3d.html` (next link to rootssecure.html, `?v=1.16.0`), `projects/asr.html` and `projects/schluesselbild.html` (`?v=1.16.0`), `sw.js` (`portfolio-1.16.0`, precache rootssecure replaces mini-os-kernel, 14 entries, `?v=1.16.0`), `sitemap.xml` (rootssecure URL, 5 URLs), `README.md`, `AGENTS.md`, `SECURITY.md` (release 1.16.0, 46 links), `llms.txt`, `llms-full.txt` (P.04 RootsSecure write-up from org READMEs; side builds add Amazon and Mini OS; site map updated), `docs/ARCHITECTURE.md`, `docs/FLOW.md`, `docs/flow.svg` (v1.16.0), `docs/AUDIT-2026-12-18.md` (Addendum 5), `DECISIONS.md`, `logs.md`. Tag `1.16.0`.
- **Content:** RootsSecure page facts trace to RootsSecure/algo_main and RootsSecure/app READMEs: Python 3.12 edge/cloud platform with MOG2 motion gate, INT8 NCNN YOLO detection for JCB machines, tractors and humans, 5 frame sustained confidence rule; MQTT JSON alerts on sentinel/+/alerts and hourly hardware health on sentinel/+/heartbeat via local Pi broker 192.168.4.1:1883; Kotlin Android app with Jetpack Compose, MVVM, Clean Architecture, HiveMQ, Room offline cache, persistent background service, 1080p photo proof with AI reasoning, local first privacy; both repos MIT licensed, started and last updated April 2026. Weekend builds shortened to 1 or 2 lines and expand via Details to full description, stack and links; Amazon ML Challenge 2026 added. Contact shows 7,500+ connections on LinkedIn as a clay pill link badge.
- **Verified local:** 4 main cards (ASR, Schlüsselbild, 3D Scene Change Detection, RootsSecure) and 6 side items (CICR, Amazon, Market Watch, Cloud Attendance, Mini Shell, Mini OS); side summaries 111 to 175 chars; Details toggle sets aria-expanded true, adds open class, shows full copy and collapses again; contact badge text "7,500+ CONNECTIONS ON LINKEDIN ↗" links to LinkedIn; overflow clean at 320 / 375 / 768 / 1024 / 1440 and expanded on 320; project pages show P.01 to P.04 / 04, valid JSON-LD and chain scene-change-3d → rootssecure → asr; rootssecure.html 200, mini-os-kernel.html 404; SW cache portfolio-1.16.0 with 14 entries.
- **Why:** user asked to add amazon-hackathon to weekend builds, shorten those entries to 1 or 2 liners that expand like main projects, move Mini OS Kernel Simulator out of main and put RootsSecure in main, and highlight 7,500+ LinkedIn connections more (ponytail: reused existing project toggle and expand transition instead of new JS; moved existing copy into the expander rather than rewriting it).


## 2026-12-19 — v1.17.0: new hero robot cutout + space cupola backdrop (WebGL shader removed), contact pill replaced by inline 7,500+ link

- **Files:** `index.html` (hero `canvas#scope` replaced by `.hero-bot#heroBot > img.hero-bot-img` using `assets/robot.webp`; hints/HUD copy updated to `move to tilt / tap to say hi` and `OPTICS · TILT X +00° · Y +00°`; contact pill replaced by `.contact-link` inline note; `?v=1.17.0`), `style.css` (hero backdrop `assets/space-cupola.webp`, retuned `.hero::before` scrim, new `.hero-bot` / `.hero-bot-img` tilt + `bot-float` + `bot-hop` + `is-paused` rules, removed `#scope` / `no-gl` and old contact-badge styles, added `.contact-link` inline styling, portrait and short landscape robot placement rules, reduced-motion bot rule), `main.js` (removed WebGL/GLSL VERT/FRAG/initScope/initHeroScope block; added `initHeroBot` with tilt vars, name parallax, tap hop, HUD, IO pause and reduced-motion return; file 1385 to 753 lines), `assets/robot.webp` (new transparent 951x899 cutout ~100 KB), `assets/space-cupola.webp` (new backdrop 1672x941 ~138 KB), deleted `assets/room.svg`, `sw.js` (`portfolio-1.17.0`, 15 precache entries replacing room.svg with robot.webp + space-cupola.webp, `?v=1.17.0`), `projects/asr.html`, `schluesselbild.html`, `scene-change-3d.html`, `rootssecure.html` (`?v=1.17.0`), `AGENTS.md`, `COLORS.md` (hero robot and backdrop sections rewritten, GLSL material table removed), `README.md`, `SECURITY.md` (release 1.17.0, 15 precached entries), `docs/ARCHITECTURE.md` (sections 1, 2, 3, 4, 5, 6 rewritten for image hero, cache values), `docs/FLOW.md`, `docs/flow.svg` (hero nodes + v1.17.0), `llms.txt`, `llms-full.txt` (hero descriptions replaced; practical AI leverage added to Human skills), `docs/AUDIT-2026-12-18.md` (Addendum 6), `DECISIONS.md`, `logs.md`. Tag `1.17.0`.
- **Assets:** robot cut out locally from `Adorable Hovering Robot Mascot.png` with a polynomial background model + flood fill (threshold 22) + largest connected component + feather/decontamination, cropped with padding; cupola converted from `Panoramic Earthrise Observation Cupola.png` to WebP. Both live in `assets/`, zero third party requests.
- **Hero behaviour:** pointer moves tilt the robot (`--rx/--ry`), drift (`--tx/--ty`) and shift the hero name opposite (`--hx/--hy`); one rAF task eases targets and sleeps when settled; tap outside links/buttons adds `.is-happy` and plays CSS `bot-hop`; HUD shows tilt degrees; idle `bot-float` pauses when the hero is offscreen; reduced motion gives a static robot; portrait reserves a robot band; short landscape keeps CTA clear of the bottom nav pill.
- **Contact:** 7,500+ LinkedIn connections is now an inline clay number and underlined link in the mono note (no pill border or background).
- **Verified local:** 1440x900 and 1920x1080 hero screenshots clean (no halo/ring, readable copy), 375/320/768 portrait band and 844x390 landscape fit, pointer tilt updates vars and HUD, tap hop works, reduced motion animation none, zero horizontal overflow across 320/375/768/1024/1440/1920/844x390 and all 4 project pages, SW cache portfolio-1.17.0 with 15 entries, JSON-LD valid on all 5 pages, 46 new-tab links all noopener noreferrer.
- **Why:** user asked to replace the existing robot with the attached hovering robot image, replace the background with the attached space cupola image, and noted the 7,500+ pill looked out of place (ponytail: deleted the now unused WebGL shader code instead of keeping it alongside the image; reused the rAF scheduler for tilt).


## 2026-12-19 — v1.17.0 audit fixes: reveal visible by default, dead resume link removed, repo renamed to user site root, OG card + 404 + llms When to use

- **Files:** `style.css` (`.reveal` visible by default; `.reveal.in` plays `reveal-in` keyframes; reduced-motion disables reveal animation), `index.html` (removed dead Resume social link and kept TODO comment; JSON-LD Person email plain gunjanp520@gmail.com; og:image/twitter:image meta; canonical/OG/JSON-LD URLs to root), `projects/asr.html`, `schluesselbild.html`, `scene-change-3d.html`, `rootssecure.html` (canonical/OG/JSON-LD URLs to root; og:type article, og:image + width/height/type/alt, twitter summary_large_image + twitter:image), `404.html` (new branded noindex not found page), `assets/og.jpg` (new 1200x630 Open Graph share card, 135.5 KB), `llms.txt` (root URLs + new "When to use" line), `llms-full.txt` (root URLs), `robots.txt`, `sitemap.xml`, `.well-known/security.txt` (root URLs), `README.md`, `AGENTS.md` (reveal rule, no dead resume link, 404/og file map, root checks), `COLORS.md` (og card note), `SECURITY.md` (6 HTML pages CSP, root agent files, 404/og note), `docs/ARCHITECTURE.md` (404 section, reveal default visible, root user site, meta/og, resume rule, CSP counts), `docs/FLOW.md` (404/og + root hosting), `docs/AUDIT-2026-12-18.md` (Addendum 6 and Addendum 7), `DECISIONS.md`, `logs.md`. Tag `1.17.0`.
- **Repo migration:** renamed GitHub repo Gunjan00001/Portfolio_01 → Gunjan00001/gunjan00001.github.io via gh; local git origin updated; Pages source main / built. All living-file absolute URLs migrated from https://gunjan00001.github.io/Portfolio_01/... to https://gunjan00001.github.io/...; old project path now 404 (no GitHub Pages redirect for old project path). Old logs/DECISIONS historical entries left untouched as history.
- **Reveal fix:** `initReveal` still adds `.in` once via IntersectionObserver, but `.reveal` is always visible base state and `.in` triggers a keyframes rise/fade; verified no-scroll load at 1440x900 gives 32/32 reveal elements opacity 1 (and 0 hidden under reduced motion, animation names none). No-JS/full-page agents now see everything.
- **Resume:** removed `<a href="#" aria-disabled="true">Resume ↓</a>` from contact socials; 0 aria-disabled elements; TODO comment marks where to add the link when a PDF is supplied. No resume file was present on disk.
- **Parser quirks:** plain email in JSON-LD; og:image/twitter:image + summary_large_image on all 5 content pages; llms.txt When to use; branded 404.html (noindex, no JS, root stylesheet link).
- **Verified local:** no-scroll reveal check 32/32 visible; socials GitHub/LinkedIn/X only; JSON-LD email plain and parses on 5 content pages; og/twitter tags on all 5; 404 page renders with body bg and no overflow; 15 precache SW cache; `node --check` passes; living files contain zero Portfolio_01 references.
- **Parallel agents:** three subagents created assets/og.jpg, created 404.html, and renamed the repo + verified Pages root files while core files were edited.
- **Why:** screenshot audit flagged hidden reveal sections, dead resume promise, root agent files 404, and parser quirks; user asked to fix ASAP using multiple parallel agents.


## 2026-12-19 — v1.18.0: uploaded resume.pdf and applied resume content; thruster robot + graded cupola; reference-style hero UI (pill CTAs, clean footer, soft thruster glow, no HUD)

- **Files:** `resume.pdf` (new, copied from `D:\Docs\Resume\Waken_Robotics\Gunjan Pal.pdf`, 185 KB), `index.html` (resume bio/education/stats/bench skills 4 groups + 6 human skills/leadership titles & dates/achievements strip/Resume ↗ social link/JSON-LD Person 57 skills + affiliation + awards + subjectOf resume/full name Gunjan Pal in title, author, og, footer; removed all 5 TODO markers; hero markup kicker divider + pill CTA buttons with inline SVG icons + hero-bot-glow + clean footer `Scroll to explore —— ↓` / `Delhi, India · 28.61° N, 77.21° E`; removed HUD/spin/hints; `height/width` of robot updated 908x903), `style.css` (graded cupola scrim retune, `.hero-bot` 908/903 + `--thruster` glow + `bot-float` 5.8s, `thruster-pulse`, `.hero-bot-glow`, kicker divider `.kicker-sep`, pill `.btn-line` styles with `.btn-ico`, clean `.hero-foot` scroll/location styles, removed HUD/spin rules, portrait + short landscape and phone button fits, reduced-motion glow disable), `main.js` (removed HUD code from `initHeroBot`, splitName uses `data-full` for aria-label `Gunjan Pal`, typist phrases updated to resume topics, 738 lines), `assets/robot.webp` (new 908x903 thruster jet cutout ~105 KB), `assets/space-cupola.webp` (graded 1672x941 ~144 KB), `assets/og.jpg` (new 1200x630 graded cupola + thruster robot ~124 KB), `sw.js` (`portfolio-1.18.0`, precache 16 entries adding `resume.pdf`, `?v=1.18.0`), `projects/asr.html` / `schluesselbild.html` / `scene-change-3d.html` / `rootssecure.html` / `404.html` (titles, author, og:site_name, JSON-LD author name, footer Gunjan Pal, `?v=1.18.0`), `README.md`, `AGENTS.md`, `COLORS.md` (`--thruster` token + graded hero/robot/og docs), `SECURITY.md` (release 1.18.0, 47 links, 16 precached entries, public resume disclosure, phone note), `docs/ARCHITECTURE.md` (repo map, anatomy, hero, resume section, precache 16, runbook), `docs/FLOW.md`, `docs/flow.svg` (v1.18.0, thruster hero, resume PDF, 16 precache), `llms.txt`, `llms-full.txt` (resume profile/skills/leadership/achievements/three resume project summaries/Resume URL/When to use), `docs/AUDIT-2026-12-18.md` (Addendum 8), `DECISIONS.md`, `logs.md`. Tag `1.18.0`.
- **Resume facts applied:** Gunjan Pal; JIIT Noida, B.Tech Electronics and Computer Engineering, 2024 to 2028; About bio updated; Bench 01 Robotics & Edge AI, 02 Machine Learning, 03 Computer Vision & Spatial AI, 04 Data & Tools (7 rows each); Human skills 6 rows; Technical Head CICR Robotics Club (Jan 2025 to Present), Management Head Dronotics Drone Club (Aug 2026 to Present), Coordinator Jaypee Youth Club (Nov 2024 to Present); Winner Droidrun Devsprint 2026; Finalist Sky Maneuver Drone Competition; Resume ↗ link to `resume.pdf`; phone number kept only inside the PDF (not printed on site).
- **Hero/UI:** reference-style pill buttons (filled cream primary with play SVG, outlined ghost with arrow SVG), divider kicker, oversized serif name kept, graded cupola with prominent Earth horizon and warm cabin lights, thruster robot cutout over cupola with soft `--thruster` glow + pulse, clean footer scroll cue + Delhi coordinates, HUD/tilt hints removed. Short landscape CTA bottom 309 vs nav top 339; phone pills fit one row; overflow clean at 320 / 375 / 768 / 1024 / 1440 / 1920 / 844x390.
- **Verified local:** 0 TODO markers; 4 social links (GitHub, LinkedIn, Resume, X) all target blank + noopener noreferrer; SW cache `portfolio-1.18.0` 16 entries incl `/resume.pdf`; 5 content pages valid JSON-LD; titles/author Gunjan Pal; 404 styled; 47 new-tab links; `node --check main.js`/`sw.js` pass.
- **Parallel agents:** one subagent graded `assets/space-cupola.webp` and regenerated `assets/og.jpg`; one cut out the thruster robot `assets/robot.webp` preserving blue jets and regenerated `assets/og.jpg`; one synced `llms.txt` + `llms-full.txt` with resume facts. Hero UI, resume application and all other docs edited locally.


## 2026-12-19 — v1.18.1: fix corrupted footer copyright symbol

- **Files:** `index.html`, `404.html`, `projects/asr.html`, `projects/schluesselbild.html`, `projects/scene-change-3d.html`, `projects/rootssecure.html` (footer `c 2026 Gunjan Pal` → `&copy; 2026 Gunjan Pal`; `?v=1.18.1`), `sw.js` (cache `portfolio-1.18.1`, precache queries `?v=1.18.1`), `docs/flow.svg` (v1.18.1), `SECURITY.md` (release 1.18.1), `docs/ARCHITECTURE.md` (cache values), `docs/AUDIT-2026-12-18.md` (Addendum 9), `DECISIONS.md`, `logs.md`. Tag `1.18.1`.
- **Verified:** `&copy; 2026 Gunjan Pal` on all six pages; syntax checks pass; no layout/content change.


## 2026-12-19 — v1.18.2: correction note for v1.18.1 footer check (docs only)

- **Correction:** byte inspection confirmed the footer on all six HTML pages already contained the proper UTF-8 copyright symbol (`\xc2\xa9`); the Windows console rendered it as `c` and triggered a false alarm. `v1.18.1` is a harmless version bump; the footer displays `© 2026 Gunjan Pal` correctly. No site code changed since 1.18.1. Files: `logs.md`, `docs/AUDIT-2026-12-18.md`, `DECISIONS.md`. Tag `1.18.2` (docs only).


## 2026-12-19 — v1.19.0: remove scrollbar/ticker/progress/reveal, single aligned section numbers, trim copy/notes, 3 hero CTAs (Projects / Resume / Contact), Coursera links, LinkedIn bracket

- **Files:** `index.html` (title/og/twitter/ProfilePage `Gunjan Pal Portfolio`; removed `.progress`, `.ticker-wrap`, `.hero-location`, About secondary paragraph, `.why-lede`, `.work-lede`, `.side-note`, `.contact-note`, `.leader/.note` bench rows, `.role-note` spans, small numbers from section labels; hero CTAs now three pills Projects/Resume/Contact with SVG icons; hero foot scroll centered; contact LinkedIn + `(7,500+ connections)` bracket; 4 Coursera links in ML bench group; JSON-LD hasCredential ×4; removed all `.reveal` classes), `style.css` (hidden native scrollbar; translucent `::selection`; removed ticker/progress/reveal CSS; `.sec-head::after` static `top:.02em`; removed work-lede/side-note/contact-note/leader/note/role-note CSS; `.role-name` nowrap clamp `.8rem..1.15rem`, one-column roles ≤900px; `.bench-certs` styles; `.social-meta`; hero foot centered; 3-pill mobile spacing fits 320/375), `main.js` (removed `initReveal`, scroll fx/ticker/progress/ghost drift code, boot call; 652 lines), `sw.js` (cache `portfolio-1.19.0`, `?v=1.19.0`, 16 entries), all project pages + `404.html` (`?v=1.19.0`, reveal classes removed), `README.md`, `AGENTS.md` (rules/verify updated), `COLORS.md` (selection/scrollbar/footer/contact notes), `SECURITY.md` (release 1.19.0, 51 links all noopener), `llms.txt`, `llms-full.txt` (hero copy + Coursera credentials), `docs/ARCHITECTURE.md`, `docs/FLOW.md`, `docs/flow.svg` (v1.19.0, no ticker/progress/reveal), `docs/AUDIT-2026-12-18.md` (Addendum 10), `DECISIONS.md`, `logs.md`. Tag `1.19.0`.
- **Content removals:** Delhi location text; About 2nd paragraph; Why lede; Work lede; weekend note; bench right-side notes/leaders; leadership/achievement right-side notes; standalone 7,500+ line; ticker; progress bar; scroll reveal animations; native scrollbar hidden. Roles/achievements one line.
- **Additions:** 3 hero pill CTAs: Projects → `#work`, Resume → `resume.pdf` (new tab, noopener noreferrer), Contact → `#contact`; Coursera links in Machine Learning bench + JSON-LD `hasCredential`: Supervised ML: Regression and Classification, Advanced Learning Algorithms, Unsupervised Learning, Recommenders, Reinforcement Learning, ML Specialization; contact socials `LinkedIn ↗ (7,500+ connections)`.
- **Video fix:** Contact fading/flicker from reveal animations removed by deleting reveal observer/keyframes/classes; all sections visible immediately on load/scroll.
- **Verified local:** DOM checks (ticker/progress/HUD/hero-location/work-lede/side-note/contact-note/role-note/bench notes all absent; 5 role rows 44px with 23px one-line names; title exact; 3 CTAs; 4 Coursera links + 4 JSON-LD credentials; socials bracket); hidden scrollbar; hero CTA bottom 309 vs rail top 339 at 844x390; 3 pills in one row at 320/375; zero overflow at 320/375/768/1024/1440/1920/844x390; SW cache `portfolio-1.19.0` 16 entries.
- **Why:** user feedback from 20 annotated screenshots + WhatsApp screen recording; Coursera links supplied by owner.


## 2026-12-19 — v1.19.1: degree abbreviation corrected to ECM

- **Files:** `index.html` (stat note `B.Tech ECE` → `B.Tech ECM`, `?v=1.19.1`), `404.html`, `projects/asr.html`, `schluesselbild.html`, `scene-change-3d.html`, `rootssecure.html` (`?v=1.19.1`), `sw.js` (cache `portfolio-1.19.1`, `?v=1.19.1`, 16 entries), `README.md`, `llms.txt`, `llms-full.txt` (full degree annotated `(ECM)`), `docs/ARCHITECTURE.md`, `docs/flow.svg` (v1.19.1, `B.Tech ECM`), `SECURITY.md` (release 1.19.1), `docs/AUDIT-2026-12-18.md` (Addendum 11), `DECISIONS.md`, `logs.md`. Tag `1.19.1`.
- **Why:** owner said the degree is ECM and asked to check the resume; resume PDF reads B.Tech in Electronics and Computer Engineering, 2024 to 2028, so full name kept and short form corrected to ECM.


## 2026-12-19 — v1.19.2: add Arduino, ESP32, Simulations to Robotics & Edge AI

- **Files:** `index.html` (bench group 01 adds Arduino, ESP32 after Raspberry Pi and Simulations before Spatial computing; Person JSON-LD knowsAbout adds Arduino, ESP32, Simulations; `?v=1.19.2`), `404.html`, `projects/asr.html`, `schluesselbild.html`, `scene-change-3d.html`, `rootssecure.html` (`?v=1.19.2`), `sw.js` (cache `portfolio-1.19.2`, `?v=1.19.2`, 16 entries), `README.md`, `llms.txt`, `llms-full.txt`, `docs/ARCHITECTURE.md`, `docs/flow.svg` (v1.19.2), `SECURITY.md` (release 1.19.2), `docs/AUDIT-2026-12-18.md` (Addendum 12), `DECISIONS.md`, `logs.md`. Tag `1.19.2`.
- **Why:** owner asked to add Arduino, ESP32 and Simulations to Robotics & Edge AI.


## 2026-12-19 — v1.20.0: System design & data flow section (stages + design map) on all 4 project pages; hero lede rewritten to problem/how without college

- **Files:** `projects/asr.html`, `projects/schluesselbild.html`, `projects/scene-change-3d.html`, `projects/rootssecure.html` (new `02 System design & data flow` section after The idea; existing Method/Stack/Results/Reading renumbered 03–06; `?v=1.20.0`), `style.css` (`.flow-chain` 3-col stage cards + arrow connectors, `.design-row` design map, mobile vertical timeline ≤760px; restored `.leader`/`.note` CSS used by project Stack lists), `index.html` (hero lede rewritten to problems/how without college; `?v=1.20.0`), `404.html` (`?v=1.20.0`), `sw.js` (cache `portfolio-1.20.0`, `?v=1.20.0`, 16 entries), `README.md` (project pages six sections + hero lede note), `AGENTS.md` (rule 13 six sections/flow-chain/design-map contract; verify project pages), `docs/ARCHITECTURE.md` (template sections, CSS order, bullets, cache values), `docs/FLOW.md`, `docs/flow.svg` (v1.20.0, project page flow), `llms.txt` (System design and data flow section + hero lede), `llms-full.txt` (new System design and data flow section for P.01–P.04 + hero lede), `SECURITY.md` (release 1.20.0), `docs/AUDIT-2026-12-18.md` (Addendum 13), `DECISIONS.md`, `logs.md`. Tag `1.20.0`.
- **Content added:** ASR two pipelines (Approach A audio → packed Wav2Vec2 Conformer runtime/CTC/browser/start.sh/eval loop; Approach B 320 ms chunks → vLLM + Qwen3 ASR anchors/gate/BitLinear+QAT/per stage branches) with 5 design rows; Schlüsselbild author encrypt/segmented QR export + viewer passthrough/ZXing/full set gate/decrypt/overlay with trust boundary/gates/verification/status; Scene Change VGGT 1B per clip → shared frame → DINOv2 matching → Qwen3 VL naming → change records → viewer/eval with SceneDiff limits; RootsSecure 8 stage flow edge camera → MOG2 → INT8 NCNN YOLO → 5 frame rule → JSON alert/photo proof → MQTT topics → Android HiveMQ/Room/Compose → Python companion/desktop simulation.
- **Hero lede:** now "I take machine learning out of the notebook and onto real hardware... own the loop from data and evaluation to deployment"; no college/degree mention in hero.
- **Verified:** all 4 pages list six sections 01..06, flow chain + design map counts present, desktop 3-col card grid + mobile vertical down-arrow timeline, no overflow 320/375/768/1024/1440, project Stack `.leader`/`.note` visible, index bench has no notes, JSON-LD valid, docs/llms synced, SW cache 16 entries.

- **Overflow fix:** `.skill` now shrinks/wraps (`flex: 0 1 auto; min-width: 0; overflow-wrap: anywhere`), so long project Stack rows fit at 320px on all pages.


## 2026-12-19 — v1.20.1: Drone systems links to LinkedIn post

- **Files:** `index.html` (Drone systems skill -> anchor https://lnkd.in/p/gBiynNsE, new tab noopener noreferrer, arrow; `?v=1.20.1`), `style.css` (`.skill-link` dotted underline + accent hover), `404.html`, `projects/asr.html`, `schluesselbild.html`, `scene-change-3d.html`, `rootssecure.html` (`?v=1.20.1`), `sw.js` (cache `portfolio-1.20.1`, `?v=1.20.1`, 16 entries), `README.md`, `SECURITY.md` (release 1.20.1, 52 links), `llms.txt`, `llms-full.txt`, `docs/ARCHITECTURE.md`, `docs/flow.svg` (v1.20.1), `docs/AUDIT-2026-12-18.md` (Addendum 14), `DECISIONS.md`, `logs.md`. Tag `1.20.1`.
- **Why:** owner asked to add the LinkedIn link after Drone systems.


## 2026-12-19 — v1.20.2: Arduino links to LinkedIn post

- **Files:** `index.html` (Arduino skill -> anchor https://lnkd.in/p/gGSN3HYK, new tab noopener noreferrer, arrow; `?v=1.20.2`), `404.html`, `projects/asr.html`, `schluesselbild.html`, `scene-change-3d.html`, `rootssecure.html` (`?v=1.20.2`), `sw.js` (cache `portfolio-1.20.2`, `?v=1.20.2`, 16 entries), `README.md`, `SECURITY.md` (release 1.20.2, 53 links), `llms.txt`, `llms-full.txt`, `docs/ARCHITECTURE.md`, `docs/flow.svg` (v1.20.2), `docs/AUDIT-2026-12-18.md` (Addendum 15), `DECISIONS.md`, `logs.md`. Tag `1.20.2`.
- **Why:** owner asked to add this LinkedIn link after Arduino.


## 2026-12-19 — v1.20.3: fix P.03 cover arrows

- **Files:** `index.html` (P.03 cover SVG arrows redrawn symmetric: `M174 98 C 192 82, 208 82, 226 94` wings `l-5 -10` / `l-11 -1`; `M226 152 C 208 168, 192 168, 174 156` wings `l5 10` / `l11 1`; `?v=1.20.3`), `404.html`, `projects/asr.html`, `schluesselbild.html`, `scene-change-3d.html`, `rootssecure.html` (`?v=1.20.3`), `sw.js` (cache `portfolio-1.20.3`, `?v=1.20.3`, 16 entries), `SECURITY.md` (release 1.20.3), `docs/ARCHITECTURE.md`, `docs/flow.svg` (v1.20.3), `docs/AUDIT-2026-12-18.md` (Addendum 16), `DECISIONS.md`, `logs.md`. Tag `1.20.3`.
- **Why:** owner asked to fix the arrows in the Scene Change cover art; old wings hooked the wrong way.


## 2026-12-19 — v1.20.4: remove About doodle caption

- **Files:** `index.html` (removed `.doodle-wrap` arrow SVG + `ML, vision, robotics, edge` caption; `?v=1.20.4`), `style.css` (removed unused `.doodle*` rules and reduced-motion `.doodle path` rule), `404.html`, `projects/asr.html`, `schluesselbild.html`, `scene-change-3d.html`, `rootssecure.html` (`?v=1.20.4`), `sw.js` (cache `portfolio-1.20.4`, `?v=1.20.4`, 16 entries), `COLORS.md`, `docs/ARCHITECTURE.md`, `docs/flow.svg` (v1.20.4), `SECURITY.md` (release 1.20.4), `docs/AUDIT-2026-12-18.md` (Addendum 17), `DECISIONS.md`, `logs.md`. Tag `1.20.4`.
- **Why:** owner marked the About caption "ML, vision, robotics, edge" for removal.


## 2026-12-19 — v1.20.5: update ASR project to v2.1.0 (new release + live streaming fixes)

- **Files:** `projects/asr.html` (meta/JSON-LD, System design & data flow Approach A 7 stages + Approach B 5, design map rows, Method, Stack, Results updated to v2.1.0; ?v=1.20.5), `index.html` (P.01 approach, summary, outcome, chips incl PyAV/Silero VAD/WebSocket / HTTP; ?v=1.20.5), `404.html`, `projects/schluesselbild.html`, `scene-change-3d.html`, `rootssecure.html` (?v=1.20.5), `sw.js` (cache `portfolio-1.20.5`, ?v=1.20.5, 16 entries), `llms.txt`, `llms-full.txt`, `docs/ARCHITECTURE.md`, `docs/flow.svg` (v1.20.5), `SECURITY.md` (release 1.20.5), `docs/AUDIT-2026-12-18.md` (Addendum 18), `DECISIONS.md`, `logs.md`. Tag `1.20.5`.
- **Research sources:** `ASR_1bit` release v2.1.0 (2026-12-18) + current README (pushed 2026-12-19); Qwen repo unchanged. No invented numbers; resume PDF untouched.
- **Updated facts:** v2.1.0 LFS + release assets + checksums; optional word LSTM ~76 MB; one command macOS/Linux/Windows launch; /app + / demo + /app?transport=http; default ffn2bit_robust_v3 2.345/2.423% with noise matrix and unmet gate caveat; two pass finalize 2.46/2.73 and 2.58/2.74; accurate partials 7.80%; Silero VAD v6; micro batching default 8; serving cache on by default RTF 0.021/0.020, 3.22/3.26 GB peak GPU, uncached 1.02–1.23 and ~20× slower caveat; PyAV/soundfile upload decode; raw mic/AEC-NS-AGC/downmix/mic chooser; trigram 2.49%, word LSTM 2.577%; Qwen stage 0 unchanged.
- **Why:** owner said the ASR project has new versions, so update it.


## 2026-12-19 — v1.20.6: remove bracket text from RootsSecure title

- **Files:** `index.html` (project card title + ItemList name `RootsSecure`; `?v=1.20.6`), `projects/rootssecure.html` (title/OG/Twitter/LD name/h1 `RootsSecure`, keywords NRI plot owners; `?v=1.20.6`), `projects/scene-change-3d.html` (next link `Next: RootsSecure →`; `?v=1.20.6`), `projects/asr.html`, `schluesselbild.html`, `404.html` (`?v=1.20.6`), `sw.js` (`portfolio-1.20.6`, `?v=1.20.6`), `README.md`, `llms.txt`, `llms-full.txt`, `docs/ARCHITECTURE.md`, `docs/flow.svg` (v1.20.6), `SECURITY.md` (release 1.20.6), `docs/AUDIT-2026-12-18.md` (Addendum 19), `DECISIONS.md`, `logs.md`. Tag `1.20.6`.
- **Why:** owner asked to remove the bracket text from the RootsSecure title.


## 2026-12-19 — v1.20.7: fix P.04 RootsSecure cover waves to radiate from property

- **Files:** `index.html` (P.04 cover SVG: inner wave `M144 90 C 168 56, 224 54, 248 88`, outer wave `M120 98 C 156 28, 236 26, 262 92` anchored on field slopes; check mark `M96 56 L108 68 L132 42`; `?v=1.20.7`), `404.html`, `projects/asr.html`, `schluesselbild.html`, `scene-change-3d.html`, `rootssecure.html` (`?v=1.20.7`), `sw.js` (cache `portfolio-1.20.7`, `?v=1.20.7`), `docs/ARCHITECTURE.md`, `docs/flow.svg` (v1.20.7), `SECURITY.md` (release 1.20.7), `docs/AUDIT-2026-12-18.md` (Addendum 20), `DECISIONS.md`, `logs.md`. Tag `1.20.7`.
- **Why:** owner said the two waves should go outward from the field/property itself, not empty space.


## 2026-12-19 — v1.20.8: fix P.04 waves to radiate from camera circle node

- **Files:** `index.html` (P.04 cover arcs now centered on circle (286,88): inner `M310 84 A 24 24 0 0 0 282 64`, outer `M325 81 A 40 40 0 0 0 279 49`; `?v=1.20.8`), `404.html`, `projects/asr.html`, `schluesselbild.html`, `scene-change-3d.html`, `rootssecure.html` (`?v=1.20.8`), `sw.js` (cache `portfolio-1.20.8`, `?v=1.20.8`), `docs/ARCHITECTURE.md`, `docs/flow.svg` (v1.20.8), `SECURITY.md` (release 1.20.8), `docs/AUDIT-2026-12-18.md` (Addendum 21), `DECISIONS.md`, `logs.md`. Tag `1.20.8`.
- **Why:** owner said the Wi-Fi half circles should go outward from the circle inside the property; previous boundary arcs were wrong.
