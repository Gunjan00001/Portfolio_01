# COLORS.md

All tokens are defined once in `style.css` → `:root`. Do not use raw hex outside `:root`.
**Rule: no neon.** The palette is deliberately muted and earth toned (see AGENTS.md rule 12).

## Base: "midnight bench"

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0b0d0c` | Page background (green tinted near black) |
| `--bg2` | `#111513` | Raised panels (project cards, stats cells) |
| `--ink` | `#e8e6df` | Primary text (warm paper white) |
| `--muted` | `#8a938c` | Secondary text, labels, notes (sage grey) |
| `--line` | `#1c221f` | Faint tint lines (stat grid, hover tints) |
| `--line2` | `#2a322d` | Hairlines, borders, dashed rules |

There is **no page background grid** (removed in v1.2.0). The background is flat `--bg`.

## Role accents (muted, no neon)

| Role | Token | Hex | Contrast on `--bg` | Where |
|---|---|---|---|---|
| Robotics / Hero / Work / Ochre pages | `--ochre` | `#d4a15f` | ≈ 8.3 : 1 | Hero robot accents (antenna tip, ear dots, collar ring, chest core, pulse ring), name dot, Work section, P.03 & P.06 accents, nav default |
| ML / About / Sage pages | `--sage` | `#9cbd9f` | ≈ 9.4 : 1 | Hero robot eyes and smile, About section, doodle arrow, typist line, P.01 & P.04 accents, ML bench group |
| AI / Bench / Heather pages | `--heather` | `#b1a3c6` | ≈ 8.2 : 1 | Bench section accent, AI bench group, P.02 accent |
| FDE / Contact / Clay pages | `--clay` | `#cd8a72` | ≈ 6.9 : 1 | Contact accent, FDE bench group, P.05 accents |

Derived at runtime (never hardcoded as hex):
- `--accent`: current section accent (JS sets `body[data-accent]`; animated via `@property`, initial value `#d4a15f`).
- `--sec-accent`: local section accent from `[data-accent="…"]` (`ochre`, `sage`, `heather`, `clay`).
- `--c`: per element accent set inline (`style="--c: var(--sage)"`).

## Hero robot palette (GLSL, `main.js` → FRAG, linear light space)

Constants: `BGL = vec3(0.0031, 0.0041, 0.0036)` (linear of `#0b0d0c`), `OCH = vec3(0.66, 0.36, 0.12)`
(linear ochre), `SAGE = vec3(0.33, 0.52, 0.36)` (linear sage).

| Element | Colour | Notes |
|---|---|---|
| Robot shell (body, head, ears, neck) | albedo `vec3(0.058, 0.068, 0.061)` graphite | matte ceramic, spec power 34 |
| Visor glass | albedo `vec3(0.004, 0.005, 0.005)` | high gloss, spec power 90, stronger env reflection |
| Eyes | `SAGE * 2.3` (+ 1.2 flare on click) | emissive, blink every ~4.8 s, track pointer |
| Smile | `SAGE * 0.80` | dim emissive |
| Antenna tip, ear dots, collar ring, chest core | `OCH * 1.55` (+ 1.3 flare on click) | emissive accents |
| Click pulse ring | `OCH * 1.9`, fading over 1.2 s | expanding 3D torus |
| Key light | `vec3(1.0, 0.87, 0.70) * 1.65` | warm, upper right, soft shadowed |
| Fill light | `vec3(0.42, 0.56, 0.46) * 0.78` | cool sage, left |
| Rim light | `vec3(0.76, 0.47, 0.21) * 1.45` | ochre, behind left |
| Floor bounce | `vec3(0.032, 0.022, 0.012)` | under surfaces |
| Backdrop halo | `OCH * 0.022` + `SAGE * 0.012` exp falloff | blends into flat `--bg` |
| Tone map | `c / (1 + c * 0.52)` then gamma 2.2 | keeps emissives from blowing out |

Favicon stroke: `#d4a15f` (URL encoded `%23d4a15f`).

## Usage rules
- Max **2 accent hues** visible per viewport. Accents colour lines, dots, underlines, numbers,
  small text and soft glows. Never large fills or gradient hero backgrounds.
- Large areas are always `--bg`, `--bg2` or `--ink`.
- Accent tinted surfaces use `color-mix(in srgb, var(--c) N%, transparent)` with N ≤ 16%.
- Text on an accent fill (toast, selection) is `--bg`.
- **Forbidden (looks neon):** saturated hues, accent coloured `box-shadow` or `drop-shadow`
  glows, pure white or pure black, opacity stacked accents that blow out to bright colour.
- Keep `--muted` for 11 px and up; small labels stay uppercase with letter spacing.
