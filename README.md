# Portfolio · Gunjan

A hand written portfolio for **Robotics · Machine Learning · AI · Forward Deployed Engineering**.

**Live site:** https://gunjan00001.github.io/Portfolio_01/

Contact: **gunjanp520@gmail.com**

[GitHub](https://github.com/Gunjan00001) · [LinkedIn](https://www.linkedin.com/in/gunjan-pal-796093284/) · [X](https://x.com/Gunjanpaljii)

---

## What's inside

* **Hero oscilloscope** drawn by a raw **WebGL + GLSL** shader. Three muted signal traces bend
  toward your pointer; clicking sends out pulse rings. The wave dims itself behind the copy on
  wide screens and drops to a low band on phones, so animation never fights the text.
* **Motion with manners**: letter stagger, role text scramble, typewriter status line, a keyword
  ticker that leans into fast scrolls, magnetic email button, card tilt, a lagging cursor ring,
  scroll progress hairline, drifting ghost section numbers, a timeline trace that draws itself
  as you scroll, and a scanner sweep over project covers on hover.
* **Selected work**: six real projects with blueprint SVG covers, hover spec sheets (Problem,
  Approach, Stack) and a Details expander for outcomes. Every card title opens its own page.
* **Project pages** at `projects/*.html`: each explains the project in plain words, with the
  idea, numbered method, stack, honest results and related papers.
* **Bench**: skills as a parts inventory across Robotics, Machine Learning, Applied AI and
  Forward Deployed. No progress bars.
* **Muted palette**: midnight green black, paper ink, and four earth toned accents (ochre, sage,
  heather, clay) that morph as you move between sections. No neon anywhere.
* **Respectful defaults**: `prefers-reduced-motion` gets a still frame and static content,
  touch devices skip cursor and tilt, everything works without JavaScript.
* **Phone, tablet and desktop**: fluid type with `clamp()`, single column layouts under 900px,
  a bottom pill nav on small screens, larger tap targets on coarse pointers, static project
  spec blocks wherever hover is unavailable, a compressed hero for short landscape screens,
  and a wider layout for large monitors. Verified with no horizontal overflow from 320px up.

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
| `main.js` | Shared rAF scheduler, GLSL hero, text scramble, typewriter, counters, tilt, magnetic button, cursor, timeline draw, ticker skew, nav and accent observer, copy to clipboard, clock |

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
`index.html`. Search for that marker to list everything to replace (bio, stats, timeline,
display name, resume link).

Before editing anything, read the project docs:

| Doc | What it covers |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Rules for contributors and agents: no neon, no dashes in visible copy, animation performance contract, project page structure, logging rule |
| [`COLORS.md`](COLORS.md) | Palette tokens, accent roles, contrast numbers, shader colours |
| [`DECISIONS.md`](DECISIONS.md) | Why the stack, look and animation engine are what they are |
| [`logs.md`](logs.md) | Append only record of every change made to this project |

**Every change gets an entry in `logs.md`.** Tags follow `major.minor.bugs` (e.g. `1.1.0`).

## Performance notes

* One `requestAnimationFrame` scheduler drives every JS animation and sleeps when nothing moves.
* The WebGL shader only renders while the hero is on screen; hidden tabs cancel the loop.
* CSS animations only touch `transform` and `opacity`.
* Device pixel ratio is capped at 2.
* If WebGL is unavailable the hero falls back to a soft CSS glow instead of breaking.

## License

Personal project: content and identity © Gunjan. Code is free to learn from.
