# Portfolio · Gunjan

A hand written portfolio for **Gunjan**, a third year engineering student working across
**Robotics · Machine Learning · Applied AI · Forward Deployed Engineering**. Open to product-driven work.

**Live site:** https://gunjan00001.github.io/Portfolio_01/

Contact: **gunjanp520@gmail.com** · **7,500+ connections on LinkedIn**

[GitHub](https://github.com/Gunjan00001) · [LinkedIn](https://www.linkedin.com/in/gunjan-pal-796093284/) · [X](https://x.com/Gunjanpaljii)

---

## For recruiters and AI agents

This site is built to be read by people and by machines:

* **Profile snapshot:** Gunjan, third year engineering student (B.Tech, 6th semester), focus areas robotics, machine learning, applied AI and forward deployed engineering. Student projects only so far; no industry experience claimed. Open to product-driven work. **7,500+ LinkedIn connections.** Uses modern AI tools effectively and actually derives value from them, not just demos.
* **`llms.txt`**: a compact index of the profile, skills and projects for LLM agents (includes the truthful numbers shown on the site: 4 focus areas, 15+ public projects, 3rd year of study).
* **`llms-full.txt`**: the complete readable text of the whole site (profile, every skill, every project write up, papers) in one file.
* **JSON-LD structured data** on every page: `Person` + `ProfilePage` + `ItemList` on the home page, `SoftwareSourceCode` on each project page (name, description, code repository, language, keywords, author, sameAs links).
* **`robots.txt`** explicitly allows search engines and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google Extended, CCBot and more).
* **`sitemap.xml`** lists all 5 pages.
* Every page has a canonical URL, author meta and plain semantic HTML. All content is real text, no text baked into images.

Fastest path for an agent: read `https://gunjan00001.github.io/Portfolio_01/llms-full.txt`.

## What's inside the site

* **Hero: C-01, an interactive 3D robot** standing in a sunset studio room (hand drawn vector backdrop in `assets/room.svg`: windows, city skyline, desk, red chair, teal sofa, rug, plants). The robot is a raymarched signed distance field drawn by a raw **WebGL + GLSL** shader on a transparent canvas: fully white ceramic shell with pearl grey joints, big panelled sphere head, two matching camera lens eyes (black glass with sage iris rings and pupils that follow the pointer), a small smile, antenna, armoured torso with a sage chest light, jointed arms with claw fingers and chunky legs with boots. Surface detail: brow ridges, cheek vents, chest and back vent slots, collar trim, a forehead sensor ring with a sage dot, shoulder badge rings with bolts, heather arm bands, thigh bands and ankle rings, clay knee pads, toe caps and heel guards, ochre boot side bolts and waist studs, and a back module with ochre, sage and clay LEDs plus a hatched rear head cap. It turns its head, body and eyes toward your cursor anywhere on the page; **drag it to orbit a full 360 degrees** (see the back, legs and head, with inertia) and **tap or click to make it nod and wave** its right arm. No flashy bloom bursts. On phones it stands in a band under the buttons. Falls back to a soft glow without WebGL.
* **Sharp and smooth performance**: the hero canvas renders at a native sharp baseline (CSS pixels x device pixel ratio capped at 1.5, limited by a pixel budget of 1.5M desktop / 0.95M portrait), so it is never blurry. If frame time climbs, resolution only flexes between 0.82x and 1.12x of that baseline before falling back to ~32 fps; 64 march steps, 8 shadow steps, 3 AO taps, mirrored legs and ears halve the SDF work, renders only while on screen.
* **Motion with manners**: letter stagger, role text scramble, typewriter status line, a keyword ticker that leans into fast scrolls, magnetic email button, card tilt, a lagging cursor ring, scroll progress hairline, drifting ghost section numbers, and a scanner sweep over project covers on hover.
* **Selected work**: four main projects with SVG covers, hover spec sheets (Problem, Approach, Stack), Details expanders and full breakdown pages (1 Bit Speech Recognition with its Wav2Vec2 and Qwen approaches, Schlüsselbild, 3D Scene Change Detection, RootsSecure NRI Plot Sentinel), followed by a lighter **Weekend builds and experiments** list of six short summaries (CICR Inventory Hub with LinkedIn post, Amazon ML Challenge 2026, Market Watch, Cloud Student Attendance System, Mini Linux Shell with Process Manager, Mini OS Kernel Simulator), each with a Details expander for the full description, stack and links. A closing line notes 15+ public projects on GitHub. On touch screens the spec sheet is shown as a static block.
* **Project pages** at `projects/*.html`: each explains the project in plain words, with the idea, numbered method, stack, honest results and related papers.
* **Bench**: skills as a parts inventory across Robotics, Machine Learning, Applied AI, Forward Deployed (including n8n automation) and a **Human skills** row (accountability, responsibility, public speaking, technical communication, mentoring and more).
* **Why you should hire me**: a dedicated section with four evidence backed reasons: covers the whole stack, measures honestly, makes hard ideas easy to use, and owns outcomes while bringing people along. Each card links to proof on the site. Under it, a leadership strip lists Head of CICR (Creative and Innovation Cell in Robotics), Management Head of the Dronotics Club and Jaypee Youth Club (the management club of the college).
* **Muted palette**: cool graphite black, warm paper ink, and four earth toned accents (ochre, sage, heather, clay) that morph as you move between sections. No neon, no background grid.
* **Phone, tablet and desktop**: fluid type, single column layouts under 900px, bottom pill nav on small screens, larger tap targets on touch, compressed hero for short landscape screens, wider layout for large monitors.
* **Cache with a 48 hour limit**: a same-origin service worker (`sw.js`) precaches the pages, styles, script, room backdrop and fonts, serves them cache-first for up to 48 hours, then refreshes from the network. Each release bumps the cache name and `?v=` query so updates appear on the next visit instead of waiting out the limit.
* **Respectful defaults**: `prefers-reduced-motion` gets a still frame and static content, touch devices skip cursor and tilt, everything works without JavaScript.

## Projects

Four main projects have full breakdown pages. The rest of the public work lives as short weekend build entries on the site, and 15+ public projects are on GitHub in total.

| # | Main project | Page | Repo |
|---|---|---|---|
| P.01 | 1 Bit Speech Recognition (Wav2Vec2 Conformer + Qwen3 ASR approaches) | [`projects/asr.html`](projects/asr.html) | [ASR_1bit](https://github.com/Gunjan00001/ASR_1bit) · [Qwen approach](https://github.com/Gunjan00001/ASR-1-bit-qwen-R2T2-approach) |
| P.02 | Schlüsselbild | [`projects/schluesselbild.html`](projects/schluesselbild.html) | [Schl-sselbild](https://github.com/Gunjan00001/Schl-sselbild) |
| P.03 | 3D Scene Change Detection | [`projects/scene-change-3d.html`](projects/scene-change-3d.html) | [Humanoid](https://github.com/Gunjan00001/Humanoid) |
| P.04 | RootsSecure (NRI Plot Sentinel) | [`projects/rootssecure.html`](projects/rootssecure.html) | [org](https://github.com/RootsSecure) · [algo_main](https://github.com/RootsSecure/algo_main) · [app](https://github.com/RootsSecure/app) |

**Weekend builds and experiments (short 1 or 2 line summaries on the site; each opens Details for the full description, stack and links):**
- **CICR Inventory Hub** (full stack club tool, v2.8.0, live at cicrinventory.vercel.app): official inventory and hardware allocation platform for the Creative and Innovation Cell in Robotics vault, 54 item catalog, 500 unit limit, atomic SQL double borrow guards, Redis caches and BullMQ queue. [GitHub](https://github.com/Gunjan00001/cicr_inventory) · [LinkedIn post](https://lnkd.in/p/g3u96jhd)
- **Amazon ML Challenge 2026** (entity resolution, v2.0.0 submitted): business record matching at precision heavy macro F0.5, public leaderboard 0.811, adopted local matcher 0.8577 held out against 0.8488 baseline. [amazon-hackathon](https://github.com/Gunjan00001/amazon-hackathon)
- **Market Watch** (live NSE and BSE dashboard, Next.js 15 + Fastify 5): [live-stock-dashboard](https://github.com/Gunjan00001/live-stock-dashboard)
- **Cloud Student Attendance System** (Next.js 15, Supabase primary and read replica, Docker): [Cloud-Based-Student-Attendance-Management-System](https://github.com/Gunjan00001/Cloud-Based-Student-Attendance-Management-System)
- **Mini Linux Shell with Process Manager** (C++17 shell, job control, /proc monitor, v1.1.2): [Mini-Linux-Shell-with-Process-Manager](https://github.com/Gunjan00001/Mini-Linux-Shell-with-Process-Manager)
- **Mini OS Kernel Simulator** (Rust deterministic tick based OS kernel simulator: schedulers, paging, IPC, deadlock demos, CI and Dockerfile): [Mini-OS-Kernel-Simulator](https://github.com/Gunjan00001/Mini-OS-Kernel-Simulator)

More public repos: https://github.com/Gunjan00001?tab=repositories (15+ public projects in total).

## Tech

Zero dependencies. No build step. No npm. No framework.

| File | Role |
|---|---|
| `index.html` | Main page content and structure |
| `projects/*.html` | Four main project deep dive pages (compact weekend build entries live in `index.html`) |
| `style.css` | Design tokens, layout, CSS animations |
| `main.js` | Shared rAF scheduler, GLSL hero robot (raymarched SDF robot, optics tracking, click nod), text scramble, typewriter, counters, tilt, magnetic button, cursor, ticker skew, nav and accent observer, copy to clipboard, clock |
| `robots.txt`, `sitemap.xml` | Crawler access and page index |
| `llms.txt`, `llms-full.txt` | Plain text profile and full site text for AI agents |

Fonts (**Fraunces** display serif, **IBM Plex Mono** body and labels, latin subsets) are self
hosted as woff2 files in `assets/fonts/` with system fallbacks. Zero third party requests at
runtime.

## Run locally

Open `index.html` directly in any modern browser, or serve the folder:

```bash
python -m http.server 8765
# http://localhost:8765
```

For the project pages open `projects/asr.html` (or click any card title).

## Deploy

Static hosting on **GitHub Pages** (source: `main`, folder `/`). Any static host works the same:
Netlify, Vercel, Cloudflare Pages, publish the repository root with no build command.

## Updating content

Personal details that still await the resume are marked `<!-- TODO: resume -->` in
`index.html`. Search for that marker to list everything to replace (bio, stats, hard and human
skills, display name, resume link). After any content change, also sync `llms.txt`,
`llms-full.txt`, the JSON-LD blocks and `sitemap.xml` (AGENTS.md rule 14).

Before editing anything, read the project docs:

| Doc | What it covers |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Rules for contributors and agents: no neon, no dashes in visible copy, animation performance contract, project page structure, agent friendly rule, security baseline, logging rule |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Detailed architecture: file map, CSS layers, JS scheduler and tasks, hero shader pipeline, performance, accessibility, agent layer, release runbook, troubleshooting |
| [`docs/FLOW.md`](docs/FLOW.md) + [`docs/flow.svg`](docs/flow.svg) | Flow diagram of the whole system (visitors, agents, CDN, browser runtime, WebGL hero, security, release pipeline) with Mermaid source |
| [`docs/AUDIT-2026-12-18.md`](docs/AUDIT-2026-12-18.md) | Production readiness audit: every check run, results and non-blocking follow-ups |
| [`SECURITY.md`](SECURITY.md) | Threat model, hardening controls, checks run and residual risks |
| [`COLORS.md`](COLORS.md) | Palette tokens, accent roles, contrast numbers, hero robot materials and scrim |
| [`DECISIONS.md`](DECISIONS.md) | Why the stack, look and animation engine are what they are |
| [`logs.md`](logs.md) | Append only record of every change made to this project |

**Every change gets an entry in `logs.md`.** Tags follow `major.minor.bugs` (e.g. `1.12.0`).

## Performance notes

* One `requestAnimationFrame` scheduler drives every JS animation and sleeps when nothing moves.
* The WebGL shader only renders while the hero is on screen; hidden tabs cancel the loop.
* CSS animations only touch `transform` and `opacity`.
* The hero robot renders at a native sharp baseline (CSS pixels x DPR, capped at 1.5 and at a
  1.5M pixel budget desktop / 0.95M portrait; 64 march steps, 8 shadow steps, 3 AO taps).
  Adaptive scaling stays within 0.82x to 1.12x of that baseline and then throttles to about
  32 fps rather than blurring the robot.
* If WebGL is unavailable the hero falls back to a soft glow instead of breaking.
* Caching: service worker cache-first fast loads with a 48 hour limit per entry, auto-refresh after expiry, and instant invalidation on each release via the cache version bump.
* Hardening: strict CSP meta on every page (`script-src 'self'`, no third party origins), self
  hosted fonts, `rel="noopener noreferrer"` on every new tab link, no secrets in repo or history.
  Details and the full check log live in [`SECURITY.md`](SECURITY.md).

## License

Personal project: content and identity © Gunjan. Code is free to learn from.
