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
| Robotics / Hero / Work / Ochre pages | `--ochre` | `#d4a15f` | ≈ 8.3 : 1 | Hero instrument arm, name dot, Work section, P.03 & P.06 accents, nav default |
| ML / About / Sage pages | `--sage` | `#9cbd9f` | ≈ 9.4 : 1 | About section, doodle arrow, typist line, P.01 & P.04 accents, ML bench group, hero network |
| AI / Bench / Heather pages | `--heather` | `#b1a3c6` | ≈ 8.2 : 1 | Bench section accent, AI bench group, P.02 accent |
| FDE / Contact / Clay pages | `--clay` | `#cd8a72` | ≈ 6.9 : 1 | Contact accent, FDE bench group, P.05 accents |

Derived at runtime (never hardcoded as hex):
- `--accent`: current section accent (JS sets `body[data-accent]`; animated via `@property`, initial value `#d4a15f`).
- `--sec-accent`: local section accent from `[data-accent="…"]` (`ochre`, `sage`, `heather`, `clay`).
- `--c`: per element accent set inline (`style="--c: var(--sage)"`).

## Hero instrument palette (GLSL, `main.js` → FRAG)

Two GLSL constants only: `OCHRE = vec3(0.83, 0.63, 0.37)` and `SAGE = vec3(0.61, 0.74, 0.62)`.

| Element | Colour | Notes |
|---|---|---|
| Arm links, pedestal, joints, reach arcs, ticks | OCHRE | pedestal / links use widths 0.0075, 0.0058, 0.0030 |
| Gripper fingers, end effector trail, reticle, policy network | SAGE | trail fades from 1.0 to 0.0 over 8 samples |
| Click pulse rings | OCHRE | two rings, fade out over 1.2 s |
| Conduit flow, network pulses | SAGE | additive strokes, `gl.blendFunc(ONE, ONE)` |

Region fade (keeps copy readable, see AGENTS.md rule 5):
- wide layout: `smoothstep(0.38, 0.50, q.x)` — instrument lives in the right half only.
- portrait layout: `mix(1.0, 0.02, smoothstep(0.225, 0.30, q.y))` — instrument lives in the low band.
- pixels with region < 0.015 return transparent (early out).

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
