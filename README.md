# Portfolio — Gunjan

A single-page portfolio for **Robotics · Machine Learning · AI · Forward-Deployed Engineering**.

> I build systems that leave the screen — robot arms that move precisely, models that hold up
> in production, and AI tools that ship where the work actually happens.

**Live site:** https://gunjan00001.github.io/Portfolio_01/

---

## What's inside

- **Hero oscilloscope** — a real-time waveform rendered with raw **WebGL + GLSL**. Three signal
  traces bend toward your cursor with a glow hotspot and slow scanline sweep.
- **Terminal-style intro** — the name staggers in letter by letter; the role line decodes from
  scrambled glyphs.
- **Selected work** — six case-study cards with blueprint SVG covers, 3D cursor tilt, a spec
  sheet that slides up on hover/focus (Problem → Approach → Stack), and an inline **Details**
  expander for outcomes and links.
- **Bench** — skills as a parts inventory across Robotics, ML, Applied AI and Forward-Deployed
  Engineering. No progress bars.
- **Signal history** — a timeline whose trace draws itself as you scroll.
- **Contact** — a magnetic email button with click-to-copy and toast, plus a live local clock
  in the footer.
- **Accent morphing** — the page's accent color shifts per section (amber → green → violet →
  coral) through the nav rail, cursor and selection.

Every animation respects `prefers-reduced-motion`, and touch devices get the static-friendly
path (no custom cursor, tilt or hover overlays).

## Tech

Zero dependencies. No build step. No npm. No framework.

| File | Role |
|---|---|
| `index.html` | All content and semantic structure |
| `style.css` | Design tokens, layout, CSS animations |
| `main.js` | Shared rAF scheduler, GLSL hero, text scramble, counters, tilt, magnetic button, cursor, timeline draw, nav/accent observer, copy-to-clipboard, clock |

Fonts are loaded from Google Fonts — **Fraunces** (display serif) and **IBM Plex Mono**
(body/labels) — with system fallbacks.

## Run locally

Open `index.html` directly in any modern browser — that's it.

Nothing is fetched at runtime except the two font stylesheets, so `file://` works. If you prefer
a local server:

```bash
python -m http.server 8765
# → http://localhost:8765
```

## Deploy

Static hosting on **GitHub Pages** (Settings → Pages → deploy from `main` / root). Any static
host works the same way — Netlify, Vercel, Cloudflare Pages: publish the repository root, no
build command.

## Updating content

Personal details (bio, stats, project stories, history, contact links, email) are authored as
placeholders in `index.html` and marked with `<!-- TODO: resume -->`. Search for that marker to
find everything awaiting real data.

Before editing anything, read the project docs:

| Doc | What it covers |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Rules for contributors/agents — including the animation performance contract and the logging rule |
| [`DECISIONS.md`](DECISIONS.md) | Why the stack, aesthetic and animation engine are what they are |
| [`COLORS.md`](COLORS.md) | Palette tokens and accent usage rules |
| [`logs.md`](logs.md) | Append-only record of every change made to this project |

**Every change gets an entry in `logs.md`.** That is a project rule, not a suggestion.

## Performance notes

- One `requestAnimationFrame` scheduler drives every JS animation and sleeps completely when
  nothing is moving.
- The WebGL shader only renders while the hero is on screen; hidden tabs cancel the loop.
- CSS animations only touch `transform` and `opacity` (compositor-friendly).
- Device pixel ratio is capped at 2.
- If WebGL is unavailable, the hero falls back to a CSS glow instead of breaking.

## License

Personal project — content and identity © Gunjan. Code is free to learn from.
