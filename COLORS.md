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
| Robotics / Hero / Work / Ochre pages | `--ochre` | `#d4a15f` | ≈ 8.3 : 1 | Hero name dot and role line, Work section, P.02 & P.06 accents, side build accents, nav default |
| ML / About / Sage pages | `--sage` | `#9cbd9f` | ≈ 9.4 : 1 | About section, doodle arrow, typist line, P.01 accent, ML bench group, hero status text, side build accents |
| Vision / Bench / Heather pages | `--heather` | `#b1a3c6` | ≈ 8.2 : 1 | Bench section accent, Computer Vision & Spatial AI bench group, P.05 accent, side build accents |
| Contact / Clay pages | `--clay` | `#cd8a72` | ≈ 6.9 : 1 | Contact accent, Data & Tools bench group, P.03, P.04 accents, side build accents |

Hero-only token:

| Role | Token | Hex | Where |
|---|---|---|---|
| Thruster glow | `--thruster` | `#7fa9c4` | Soft muted cool blue radial glow + pulse under the hero robot (`hero-bot-glow`); not an accent hue, no accent box/drop shadows |

Derived at runtime (never hardcoded as hex):
- `--accent`: current section accent (JS sets `body[data-accent]`; animated via `@property`, initial value `#d4a15f`).
- `--sec-accent`: local section accent from `[data-accent="…"]` (`ochre`, `sage`, `heather`, `clay`).
- `--c`: per element accent set inline (`style="--c: var(--sage)"`).

## Hero robot and backdrop (`assets/robot.webp`, `assets/space-cupola.webp`)

The hero art is two local WebP images: no WebGL, no shader, zero third party requests.

* **Backdrop** `assets/space-cupola.webp` (1672x941, ~144 KB, graded v1.18.0): panoramic space station cupola with a brighter Earth horizon (deep blue/teal lift), warm amber trim lights with soft bloom, deeper metallic framing and a subtle edge vignette. Painted by `.hero` with `background-size: cover`, centred high (`44%`) on desktop and anchored bottom in portrait.
* **Robot** `assets/robot.webp` (908x903 transparent WebP, ~105 KB): white and pale pink hovering robot mascot with glowing cyan smile eyes, amber ear lights, antenna and blue thruster jets under the body and arm, ring removed. Its built in cyan, amber and rim tones echo the existing sage, ochre and clay accents; they are part of the approved image asset. A neutral black drop shadow sits under it plus a soft `--thruster` radial glow (`hero-bot-glow`, opacity + transform pulse, blur 18px, never an accent coloured shadow).
* **Scrim** `.hero::before`: dark `rgba(10, 11, 13, …)` gradients, horizontal from .93 on the left through .82 at 22%, .46 at 44%, .08 at 65% and .05 at 86%, plus light top/bottom vignette and a soft left radial shade, so copy stays readable while the graded cupola, Earth horizon and robot stay bright.
* **Share card** `assets/og.jpg` (1200x630, ~124 KB) reuses the graded cupola, the thruster robot cutout and these tokens (graphite scrim, ink name, ochre period, muted subtitle) for link previews.
* **Palette discipline:** the old GLSL robot material table (shell, pearl, glass, glow, heather
  and clay albedos, key/fill/rim lights, fallback glow) was removed in v1.17.0 with the WebGL
  shader. No new accent hex values were added.

Favicon stroke: `#d4a15f`; favicon tile fill `#0a0b0d` (URL encoded `%230a0b0d`). `theme-color` meta: `#0a0b0d`.

## Usage rules
- Max **2 accent hues** visible per viewport. Accents colour lines, dots, underlines, numbers and
  small text. Never large fills or gradient hero backgrounds. `--thruster` is the only cool glow
  and is restricted to the hero robot hover effect.
- Large areas are always `--bg`, `--bg2`, `--ink` (or the approved hero image assets).
- Accent tinted surfaces use `color-mix(in srgb, var(--c) N%, transparent)` with N ≤ 16%.
- Text on an accent fill (toast) is `--bg`. Text selection uses `color-mix(in srgb, var(--accent) 36%, transparent)` with ink text so content underneath stays readable.
- Hero footer uses centered muted scroll cue only (no location line); the native scrollbar is hidden via CSS while scrolling stays functional.
- **Forbidden (looks neon):** saturated hues, accent coloured `box-shadow` or `drop-shadow`
  glows, pure white or pure black, opacity stacked accents that blow out to bright colour.
- Keep `--muted` for 11 px and up; small labels stay uppercase with letter spacing.
