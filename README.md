# Portfolio · Gunjan

A hand written portfolio for **Gunjan**, a third year engineering student working across
**Robotics · Machine Learning · Computer Vision · Edge AI**. Open to product-driven work.

**Live site:** https://gunjan00001.github.io/

Contact: **gunjanp520@gmail.com** · **7,500+ connections on LinkedIn** · [Resume](resume.pdf)

[GitHub](https://github.com/Gunjan00001) · [LinkedIn](https://www.linkedin.com/in/gunjan-pal-796093284/) · [X](https://x.com/Gunjanpaljii)

---

## For recruiters and AI agents

This site is built to be read by people and by machines:

* **Profile snapshot:** Gunjan Pal, third year B.Tech student in Electronics and Computer Engineering (ECM) at Jaypee Institute of Information Technology, Noida (2024 to 2028). Focus areas robotics, machine learning, computer vision and edge AI. Student projects only so far; no industry experience claimed. Open to product-driven work. **7,500+ LinkedIn connections.** Resume PDF published at `/resume.pdf`. Uses modern AI tools effectively and actually derives value from them, not just demos.
* **`llms.txt`**: a compact index of the profile, skills and projects for LLM agents (includes the truthful numbers shown on the site: 4 focus areas, 15+ public projects, 3rd year of study).
* **`llms-full.txt`**: the complete readable text of the whole site (profile, every skill, every project write up, papers) in one file.
* **JSON-LD structured data** on every page: `Person` + `ProfilePage` + `ItemList` on the home page, `SoftwareSourceCode` on each project page (name, description, code repository, language, keywords, author, sameAs links).
* **`robots.txt`** explicitly allows search engines and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google Extended, CCBot and more).
* **`sitemap.xml`** lists all 5 content pages. The repo is the GitHub user site (`gunjan00001.github.io`), so `robots.txt`, `llms.txt`, `sitemap.xml` and `.well-known/security.txt` live at the host root. Browser title is `Gunjan Pal Portfolio`.
* **Share card, 404 and resume:** `assets/og.jpg` (1200x630) powers `og:image` and `twitter:image`; a branded `404.html` handles bad URLs; `llms.txt` has a When to use section; Resume opens `resume.pdf` (185 KB, precached).
* **Share card, 404 and resume:** `assets/og.jpg` (1200x630) powers `og:image` and `twitter:image` for link previews; a branded `404.html` handles bad URLs; `llms.txt` includes an explicit "When to use" section; the Resume link opens [`resume.pdf`](resume.pdf) (185 KB, precached for offline).
* Every page has a canonical URL, author meta and plain semantic HTML. All content is real text, no text baked into images.

Fastest path for an agent: read `https://gunjan00001.github.io/llms-full.txt`.

## What's inside the site

* **Hero: thruster robot over a space station cupola**: graded cupola backdrop (`assets/space-cupola.webp`: bright Earth horizon, warm amber lights, deep cockpit) behind the hovering robot cutout with blue thruster jets (`assets/robot.webp`), a soft muted thruster glow + slow pulse, and the oversized serif `Gunjan.` name. Roles, lede and three compact pill buttons: filled **Projects** (play icon, scrolls to work), outlined **Resume** (document icon, opens `resume.pdf`) and outlined **Contact** (chat icon, scrolls to contact). Clean footer: a single centered `Scroll to explore` cue with animated line and arrow; no HUD, location line, ticker or progress hairline. Pointer tilt + hero-name parallax and tap-to-hop remain in the shared rAF loop. Selected name text uses a translucent accent highlight so content under it stays readable.
* **Sharp and light**: the hero art is two local WebP files (robot ~105 KB at 908x903, backdrop ~144 KB at 1672x941) with a neutral dark drop shadow, one soft blue radial thruster glow and CSS `transform` / `opacity` only motion. No canvas, no per-frame image decode, no GPU shader; the compositor handles the idle float, thruster pulse and hop.
* **Motion with manners**: letter stagger, role text scramble, typewriter status line, magnetic email button, card tilt, a lagging cursor ring, subtle cover scanner sweep, hero float/thruster pulse/hop and accent morphs. No scroll-reveal animation (all content is visible by default), no ticker, no scroll progress bar and no ghost-number drift; section numbers appear once as large watermarks aligned to each header hairline and the native scrollbar is hidden while scrolling still works.
* **Selected work**: four main projects with SVG covers, hover spec sheets (Problem, Approach, Stack), Details expanders and full breakdown pages (1 Bit Speech Recognition with its Wav2Vec2 and Qwen approaches, Schlüsselbild, 3D Scene Change Detection, RootsSecure NRI Plot Sentinel), followed by a lighter **Weekend builds and experiments** list of six short summaries (CICR Inventory Hub with LinkedIn post, Amazon ML Challenge 2026, Market Watch, Cloud Student Attendance System, Mini Linux Shell with Process Manager, Mini OS Kernel Simulator), each with a Details expander for the full description, stack and links. A closing line notes 15+ public projects on GitHub. On touch screens the spec sheet is shown as a static block.
* **Project pages** at `projects/*.html`: each explains the project in plain words with six sections: The idea, **System design & data flow** (a stage by stage flow chain plus a design map of inputs, components, boundaries, outputs and results), Method, Stack, Results / status and Reading. The hero lede focuses on the problems solved and how: taking ML out of the notebook onto real hardware.
* **Bench**: clean one-column lists (right-side descriptions removed) across **Robotics & Edge AI** (Drone systems and Arduino link to LinkedIn posts; includes ESP32, Simulations, Coursera credentials in ML), **Machine Learning**, **Computer Vision & Spatial AI**, **Data & Tools**, plus a six-row **Human skills** area. The Machine Learning group links four Coursera credentials: [Supervised Machine Learning: Regression and Classification](https://www.coursera.org/account/accomplishments/verify/EH9XZWXY2W6C), [Advanced Learning Algorithms](https://www.coursera.org/account/accomplishments/verify/7WWFCTC29ILX), [Unsupervised Learning, Recommenders, Reinforcement Learning](https://www.coursera.org/account/accomplishments/verify/EBHLTHBNWHO7) and [Machine Learning Specialization](https://www.coursera.org/account/accomplishments/specialization/Z7IJ25YLXYNC).
* **Why you should hire me**: four evidence backed reasons plus one-line leadership and achievement lists with the right-side notes removed: Technical Head, CICR Robotics Club (Jan 2025 to Present); Management Head, Dronotics Drone Club (Aug 2026 to Present); Coordinator, Jaypee Youth Club (Nov 2024 to Present); Winner, Droidrun Devsprint 2026; Finalist, Sky Maneuver Drone Competition. The About section carries one concise resume bio and a rotating bench line, and the Contact socials list GitHub, LinkedIn `(7,500+ connections)`, Resume and X without a separate connections line.
* **Muted palette**: cool graphite black, warm paper ink, and four earth toned accents (ochre, sage, heather, clay) that morph as you move between sections. No neon, no background grid.
* **Phone, tablet and desktop**: fluid type, single column layouts under 900px, bottom pill nav on small screens, larger tap targets on touch, compressed hero for short landscape screens, wider layout for large monitors.
* **Cache with a 48 hour limit**: a same-origin service worker (`sw.js`) precaches the pages, `resume.pdf`, styles, script, robot and cupola images and fonts (16 entries), serves them cache-first for up to 48 hours, then refreshes from the network. Each release bumps the cache name and `?v=` query so updates appear on the next visit instead of waiting out the limit.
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
| `main.js` | Shared rAF scheduler, hero bot pointer tilt + tap hop, hero name parallax, text scramble, typewriter, counters, tilt, magnetic button, cursor, nav and accent observer, copy to clipboard, clock, cache registration |
| `resume.pdf` | Public resume PDF (185 KB, linked from the contact socials and precached) |
| `404.html` | Branded not found page (noindex, no JS) |
| `assets/og.jpg` | Open Graph / Twitter share card (1200x630) |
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

Static hosting on **GitHub Pages** as the user site `gunjan00001.github.io` (repo
`Gunjan00001/gunjan00001.github.io`, source: `main`, folder `/`). Any static host works the same:
Netlify, Vercel, Cloudflare Pages, publish the repository root with no build command.

## Updating content

The resume has been applied: bio, stats, hard skills (four resume categories), human skills,
leadership roles, achievements, full name and the Resume link (`resume.pdf`) all come from the
published resume. The `<!-- TODO: resume -->` marker convention stays available for future
resume edits (currently zero markers remain). When the resume PDF changes, replace `resume.pdf`
and re-sync this README, `llms.txt`, `llms-full.txt`, JSON-LD and docs. After any
content change, also sync `llms.txt`,
`llms-full.txt`, the JSON-LD blocks and `sitemap.xml` (AGENTS.md rule 14).

Before editing anything, read the project docs:

| Doc | What it covers |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Rules for contributors and agents: no neon, no dashes in visible copy, animation performance contract, project page structure, agent friendly rule, security baseline, logging rule |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Detailed architecture: file map, CSS layers, JS scheduler and tasks, image hero robot, performance, accessibility, agent layer, release runbook, troubleshooting |
| [`docs/FLOW.md`](docs/FLOW.md) + [`docs/flow.svg`](docs/flow.svg) | Flow diagram of the whole system (visitors, agents, CDN, browser runtime, hero robot, security, release pipeline) with Mermaid source |
| [`docs/AUDIT-2026-12-18.md`](docs/AUDIT-2026-12-18.md) | Production readiness audit: every check run, results and non-blocking follow-ups |
| [`SECURITY.md`](SECURITY.md) | Threat model, hardening controls, checks run and residual risks |
| [`COLORS.md`](COLORS.md) | Palette tokens, accent roles, contrast numbers, hero robot with thrusters, thruster glow token and backdrop section |
| [`logs.md`](logs.md) | Append only record of every change made to this project |

**Every change gets an entry in `logs.md`.** Tags follow `major.minor.bugs` (e.g. `1.12.0`).

## Performance notes

* One `requestAnimationFrame` scheduler drives every JS animation and sleeps when nothing moves.
* CSS animations only touch `transform` and `opacity`.
* The hero robot tilt and hero name parallax use CSS custom properties eased in the single rAF
  task, which returns false once settled. The idle float, thruster pulse (opacity + transform) and
  hop are compositor only CSS animations and pause while the hero is offscreen; no WebGL, canvas
  or shader runs.
* Hero art is two local WebP files (robot cutout with thruster jets ~105 KB at 908x903, graded
  cupola backdrop ~144 KB at 1672x941); the hoisted `<img>` loads with the page and is not
  decoded per frame. `resume.pdf` (185 KB) is precached by the service worker.
* Caching: service worker cache-first fast loads with a 48 hour limit per entry, auto-refresh after expiry, and instant invalidation on each release via the cache version bump.
* Hardening: strict CSP meta on every page (`script-src 'self'`, no third party origins), self
  hosted fonts, `rel="noopener noreferrer"` on every new tab link, no secrets in repo or history.
  Details and the full check log live in [`SECURITY.md`](SECURITY.md).

## License

Personal project: content and identity © Gunjan. Code is free to learn from.
