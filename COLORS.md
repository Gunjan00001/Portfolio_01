# COLORS.md

All tokens are defined once in `style.css` → `:root`. Do not use raw hex outside `:root`.
**Rule: no neon.** The palette is deliberately muted and earth toned (see AGENTS.md rule 12).

## Base: "midnight bench"

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0a0b0d` | Page background (cool graphite near black) |
| `--bg2` | `#101319` | Raised panels (project cards, stats cells) |
| `--ink` | `#e9e8e4` | Primary text (warm paper white) |
| `--muted` | `#8b9199` | Secondary text, labels, notes (cool grey) |
| `--line` | `#1a1e25` | Faint tint lines (stat grid, hover tints) |
| `--line2` | `#282e38` | Hairlines, borders, dashed rules |

There is **no page background grid** (removed in v1.2.0). The background is flat `--bg`.

## Role accents (muted, no neon)

| Role | Token | Hex | Contrast on `--bg` | Where |
|---|---|---|---|---|
| Robotics / Hero / Work / Ochre pages | `--ochre` | `#d4a15f` | ≈ 8.3 : 1 | Hero name dot, hero role line and links, Work section, P.02 & P.06 accents, side build accents, nav default |
| ML / About / Sage pages | `--sage` | `#9cbd9f` | ≈ 9.4 : 1 | About section, doodle arrow, typist line, P.01 accent, ML bench group, hero status text, side build accents |
| AI / Bench / Heather pages | `--heather` | `#b1a3c6` | ≈ 8.2 : 1 | Bench section accent, AI bench group, P.05 accent, side build accents |
| FDE / Contact / Clay pages | `--clay` | `#cd8a72` | ≈ 6.9 : 1 | Contact accent, FDE bench group, P.03, P.04 accents, the 7,500+ LinkedIn note number, side build accents |

Derived at runtime (never hardcoded as hex):
- `--accent`: current section accent (JS sets `body[data-accent]`; animated via `@property`, initial value `#d4a15f`).
- `--sec-accent`: local section accent from `[data-accent="…"]` (`ochre`, `sage`, `heather`, `clay`).
- `--c`: per element accent set inline (`style="--c: var(--sage)"`).

## Hero robot and backdrop (`assets/robot.webp`, `assets/space-cupola.webp`)

The hero art is two local WebP images: no WebGL, no shader, zero third party requests.

* **Backdrop** `assets/space-cupola.webp`: a panoramic space station cupola with Earth out the
  windows, warm amber trim lights, a plant, screens and a small toy robot on the desk. Painted by
  `.hero` with `background-size: cover`, centred on desktop and anchored bottom in portrait.
* **Robot** `assets/robot.webp`: transparent cutout of the approved white and pale pink hovering
  robot mascot (glowing cyan smile eyes, amber ear lights, antenna, small arm and hover posture).
  Its built in cyan, amber and rim tones echo the existing sage, ochre and clay accents; they are
  part of the approved image asset, not new CSS tokens. It sits above the backdrop at z-index 1
  with a neutral black drop shadow (`rgba(0, 0, 0, .42)`), never an accent coloured glow.
* **Scrim** `.hero::before`: dark `rgba(10, 11, 13, …)` gradients, horizontal from .96 on the left
  through .58 mid to .16 on the right, plus a light top and bottom vertical vignette so the copy
  stays readable while the cupola and robot stay visible.
* **Share card** `assets/og.jpg` (1200x630) reuses the cupola backdrop, the robot cutout and these
tokens (graphite scrim, ink name, ochre period, muted subtitle) for link previews.
* **Palette discipline:** the old GLSL robot material table (shell, pearl, glass, glow, heather
  and clay albedos, key/fill/rim lights, fallback glow) was removed in v1.17.0 with the WebGL
  shader. No new accent hex values were added.

Favicon stroke: `#d4a15f`; favicon tile fill `#0a0b0d` (URL encoded `%230a0b0d`). `theme-color` meta: `#0a0b0d`.

## Usage rules
- Max **2 accent hues** visible per viewport. Accents colour lines, dots, underlines, numbers,
  small text and soft glows. Never large fills or gradient hero backgrounds.
- Large areas are always `--bg`, `--bg2`, `--ink` (or the approved hero image assets).
- Accent tinted surfaces use `color-mix(in srgb, var(--c) N%, transparent)` with N ≤ 16%.
- Text on an accent fill (toast, selection) is `--bg`.
- **Forbidden (looks neon):** saturated hues, accent coloured `box-shadow` or `drop-shadow`
  glows, pure white or pure black, opacity stacked accents that blow out to bright colour.
- Keep `--muted` for 11 px and up; small labels stay uppercase with letter spacing.
