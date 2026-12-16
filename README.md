# Portfolio · Gunjan

A hand written portfolio for **Robotics · Machine Learning · AI · Forward Deployed Engineering**.

**Live site:** https://gunjan00001.github.io/Portfolio_01/

Contact: **gunjanp520@gmail.com**

[GitHub](https://github.com/Gunjan00001) · [LinkedIn](https://www.linkedin.com/in/gunjan-pal-796093284/) · [X](https://x.com/Gunjanpaljii)

---

## For recruiters and AI agents

This site is built to be read by people and by machines:

* **`llms.txt`**: a compact index of the profile, skills and projects for LLM agents.
* **`llms-full.txt`**: the complete readable text of the whole site (profile, every skill, every project write up, papers) in one file.
* **JSON-LD structured data** on every page: `Person` + `ProfilePage` + `ItemList` on the home page, `SoftwareSourceCode` on each project page (name, description, code repository, language, keywords, author, sameAs links).
* **`robots.txt`** explicitly allows search engines and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google Extended, CCBot and more).
* **`sitemap.xml`** lists all 7 pages.
* Every page has a canonical URL, author meta and plain semantic HTML. All content is real text, no text baked into images.

Fastest path for an agent: read `https://gunjan00001.github.io/Portfolio_01/llms-full.txt`.

## What's inside the site

* **Hero instrument** drawn by a raw **WebGL + GLSL** shader. A two link robot arm solves inverse kinematics toward your pointer: shoulder, elbow and wrist joints move, a gripper opens and closes at the tip, the end effector leaves a fading trail, and the reach envelope is drawn as dashed workspace arcs with tick marks. Above it a small policy network (3, 4, 2 nodes) fires glowing pulses along its edges. Clicking sends pulse rings; a mono HUD shows live joint angles. On phones the instrument drops into a low band under the controls.
* **Motion with manners**: letter stagger, role text scramble, typewriter status line, a keyword ticker that leans into fast scrolls, magnetic email button, card tilt, a lagging cursor ring, scroll progress hairline, drifting ghost section numbers, and a scanner sweep over project covers on hover.
* **Selected work**: six real projects with SVG covers, hover spec sheets (Problem, Approach, Stack) and a Details expander for outcomes. Every card title opens its own page. On touch screens the spec sheet is shown as a static block.
* **Project pages** at `projects/*.html`: each explains the project in plain words, with the idea, numbered method, stack, honest results and related papers.
* **Bench**: skills as a parts inventory across Robotics, Machine Learning, Applied AI, Forward Deployed (including n8n automation) and a **Human skills** row (accountability, responsibility, public speaking, technical communication, mentoring and more).
* **Why you should hire me**: a dedicated section with four evidence backed reasons: covers the whole stack, measures honestly, makes hard ideas easy to use, and owns outcomes while bringing people along. Each card links to proof on the site. Under it, a leadership strip lists Head of CICR (Creative and Innovation Cell in Robotics), Management Head of the Dronotics Club, Student Council and JYC (JP Youth Club).
* **Muted palette**: midnight green black, paper ink, and four earth toned accents (ochre, sage, heather, clay) that morph as you move between sections. No neon, no background grid.
* **Phone, tablet and desktop**: fluid type, single column layouts under 900px, bottom pill nav on small screens, larger tap targets on touch, compressed hero for short landscape screens, wider layout for large monitors.
* **Respectful defaults**: `prefers-reduced-motion` gets a still frame and static content, touch devices skip cursor and tilt, everything works without JavaScript.

## Projects

| # | Project | Page | Repo |
|---|---|---|---|
| P.01 | One Bit Wav2Vec2 Conformer ASR | [`projects/asr-one-bit.html`](projects/asr-one-bit.html) | [ASR_1bit](https://github.com/Gunjan00001/ASR_1bit) |
| P.02 | One Bit Qwen ASR | [`projects/asr-one-bit-qwen.html`](projects/asr-one-bit-qwen.html) | [ASR-1-bit-qwen-R2T2-approach](https://github.com/Gunjan00001/ASR-1-bit-qwen-R2T2-approach) |
| P.03 | Schlüsselbild | [`projects/schluesselbild.html`](projects/schluesselbild.html) | [Schl-sselbild](https://github.com/Gunjan00001/Schl-sselbild) |
| P.04 | 3D Scene Change Detection | [`projects/scene-change-3d.html`](projects/scene-change-3d.html) | [Humanoid](https://github.com/Gunjan00001/Humanoid) |
| P.05 | Mini OS Kernel Simulator | [`projects/mini-os-kernel.html`](projects/mini-os-kernel.html) | [Mini-OS-Kernel-Simulator](https://github.com/Gunjan00001/Mini-OS-Kernel-Simulator) |
| P.06 | This Portfolio | [`projects/portfolio.html`](projects/portfolio.html) | [Portfolio_01](https://github.com/Gunjan00001/Portfolio_01) |

## Tech

Zero dependencies. No build step. No npm. No framework.

| File | Role |
|---|---|
| `index.html` | Main page content and structure |
| `projects/*.html` | One deep dive page per project |
| `style.css` | Design tokens, layout, CSS animations |
| `main.js` | Shared rAF scheduler, GLSL hero instrument (IK robot arm + policy network), text scramble, typewriter, counters, tilt, magnetic button, cursor, ticker skew, nav and accent observer, copy to clipboard, clock |
| `robots.txt`, `sitemap.xml` | Crawler access and page index |
| `llms.txt`, `llms-full.txt` | Plain text profile and full site text for AI agents |

Fonts come from Google Fonts: **Fraunces** (display serif) and **IBM Plex Mono** (body and
labels), both with system fallbacks.

## Run locally

Open `index.html` directly in any modern browser, or serve the folder:

```bash
python -m http.server 8765
# http://localhost:8765
```

For the project pages open `projects/asr-one-bit.html` (or click any card title).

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
| [`AGENTS.md`](AGENTS.md) | Rules for contributors and agents: no neon, no dashes in visible copy, animation performance contract, project page structure, agent friendly rule, logging rule |
| [`COLORS.md`](COLORS.md) | Palette tokens, accent roles, contrast numbers, hero shader colours |
| [`DECISIONS.md`](DECISIONS.md) | Why the stack, look and animation engine are what they are |
| [`logs.md`](logs.md) | Append only record of every change made to this project |

**Every change gets an entry in `logs.md`.** Tags follow `major.minor.bugs` (e.g. `1.2.0`).

## Performance notes

* One `requestAnimationFrame` scheduler drives every JS animation and sleeps when nothing moves.
* The WebGL shader only renders while the hero is on screen; hidden tabs cancel the loop.
* CSS animations only touch `transform` and `opacity`.
* Device pixel ratio is capped at 2.
* If WebGL is unavailable the hero falls back to a soft CSS glow instead of breaking.

## License

Personal project: content and identity © Gunjan. Code is free to learn from.
