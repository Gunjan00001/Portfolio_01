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
| Robotics / Hero / Work / Ochre pages | `--ochre` | `#d4a15f` | ≈ 8.3 : 1 | Hero robot accents (antenna tip, ear bolts, knee bolts, chest core, pulse ring), name dot, Work section, P.03 accents, nav default |
| ML / About / Sage pages | `--sage` | `#9cbd9f` | ≈ 9.4 : 1 | Hero robot lens iris and pupil, speaker ring, chest light, About section, doodle arrow, typist line, P.01 & P.04 accents, ML bench group |
| AI / Bench / Heather pages | `--heather` | `#b1a3c6` | ≈ 8.2 : 1 | Bench section accent, AI bench group, P.02 accent |
| FDE / Contact / Clay pages | `--clay` | `#cd8a72` | ≈ 6.9 : 1 | Contact accent, FDE bench group, P.05 accents |

Derived at runtime (never hardcoded as hex):
- `--accent`: current section accent (JS sets `body[data-accent]`; animated via `@property`, initial value `#d4a15f`).
- `--sec-accent`: local section accent from `[data-accent="…"]` (`ochre`, `sage`, `heather`, `clay`).
- `--c`: per element accent set inline (`style="--c: var(--sage)"`).

## Hero robot palette (GLSL, `main.js` → FRAG, linear light space, white and black robot)

The canvas is **transparent**: pixels that miss the robot output `vec4(0.0)` and show the CSS
backdrop (`assets/room.svg` under the `.hero::before` scrim). There is no shader background.

Constants: `OCH = vec3(0.66, 0.36, 0.12)` (linear ochre), `SAGE = vec3(0.33, 0.52, 0.36)` (linear sage).

| Material (id) | Albedo (linear) | Look |
|---|---|---|
| Shell, id 1: head, ears, torso, shoulder pads, arms, claw fingers, legs, boots | `vec3(0.60, 0.585, 0.545)` warm off white | matte ceramic, spec power 36, spec amount 0.28 |
| Dark, id 2: lens housings and bezels, neck, pelvis, chest and back panels, hip / knee / ankle / elbow / wrist / palm joints, boot soles, antenna stem | `vec3(0.024, 0.026, 0.026)` black gunmetal | semi gloss, spec power 58, spec amount 0.65 |
| Glass, id 3: two camera lens domes | `vec3(0.004, 0.005, 0.005)` | high gloss, spec power 120, spec amount 1.5, env 1.6 |
| Glow sage, id 4: lens iris rings, pupils, chest light | `SAGE * 2.1` | emissive |
| Glow ochre, id 5: antenna tip, ear bolts, knee bolts | `OCH * 1.55` | emissive |
| Soft sage, id 6: centered smile | `SAGE * 0.80` | emissive |

There is no click flare and no pulse ring (removed in v1.6.0). A tap only nods the head and waves
the right arm (`u_wave`).

Lights (camera framed on the robot only; background comes from CSS):

| Light | Colour | Notes |
|---|---|---|
| Key | `vec3(1.0, 0.88, 0.72) * 1.65` | warm, upper right, soft shadowed |
| Fill | `vec3(0.46, 0.58, 0.52) * 0.62` | cool sage, left |
| Rim | `vec3(0.80, 0.52, 0.26) * 1.15` | ochre, behind left |
| Floor bounce | `vec3(0.03, 0.022, 0.013)` | under surfaces |
| Tone map | `c / (1 + c * 0.50)` then gamma 2.2 | keeps whites soft, not blown out |
| No GL fallback | inline CSS radial gradients of `var(--ink) 12%` | cool glow behind robot area |

## Landing backdrop (`assets/room.svg`) and scrim

Hand drawn sunset studio vector: sky gradient `#3a2a4e → #8a4a63 → #e07a58 → #ffb072 → #ffd79c`,
city silhouettes `#6a4868 / #402d52 / #2a1e3a` with lit windows `#ffd9a2`, wall `#2c2438 →
#17141f`, floor `#3a2422 → #150d0e`, lamp and lantern gradients `#ff8a58 → #c43a28`, teal sofa
`#4f9a8d → #1c4644`, rug `#b15a5e → #3c2648`. To swap in a real photo: replace the file
(or point the `.hero` `background-image` at the new asset) and keep the `.hero::before` scrim
(dark `rgba(10, 11, 13, …)` gradients) so the copy stays readable.

Favicon stroke: `#d4a15f`; favicon tile fill `#0a0b0d` (URL encoded `%230a0b0d`). `theme-color` meta: `#0a0b0d`.

## Usage rules
- Max **2 accent hues** visible per viewport. Accents colour lines, dots, underlines, numbers,
  small text and soft glows. Never large fills or gradient hero backgrounds.
- Large areas are always `--bg`, `--bg2`, `--ink` (or the white robot shell inside the canvas).
- Accent tinted surfaces use `color-mix(in srgb, var(--c) N%, transparent)` with N ≤ 16%.
- Text on an accent fill (toast, selection) is `--bg`.
- **Forbidden (looks neon):** saturated hues, accent coloured `box-shadow` or `drop-shadow`
  glows, pure white or pure black, opacity stacked accents that blow out to bright colour.
- Keep `--muted` for 11 px and up; small labels stay uppercase with letter spacing.
