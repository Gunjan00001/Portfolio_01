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
| `--line` | `#1c221f` | Blueprint grid lines |
| `--line2` | `#2a322d` | Hairlines, borders, dashed rules |

## Role accents (muted, no neon)

| Role | Token | Hex | Contrast on `--bg` | Where |
|---|---|---|---|---|
| Robotics / Hero / Work / Ochre pages | `--ochre` | `#d4a15f` | ≈ 8.3 : 1 | Hero shader trace, name dot, Work section, P.03 & P.06 accents, nav default |
| ML / About / Sage pages | `--sage` | `#9cbd9f` | ≈ 9.4 : 1 | About section, doodle arrow, typist line, P.01 & P.04 accents, ML bench group |
| AI / Bench / Heather pages | `--heather` | `#b1a3c6` | ≈ 8.2 : 1 | Bench section accent, AI bench group, P.02 accent, third shader trace hint |
| FDE / Trace / Contact / Clay pages | `--clay` | `#cd8a72` | ≈ 6.9 : 1 | Timeline trace, Contact accent, FDE bench group, P.05 accents |

Derived at runtime (never hardcoded as hex):
- `--accent`: current section accent (JS sets `body[data-accent]`; animated via `@property`, initial value `#d4a15f`).
- `--sec-accent`: local section accent from `[data-accent="…"]` (`ochre`, `sage`, `heather`, `clay`).
- `--c`: per element accent set inline (`style="--c: var(--sage)"`).

## Shader palette (GLSL, `main.js` → FRAG)

| Element | Colour | Notes |
|---|---|---|
| Trace 1 | `vec3(0.83, 0.63, 0.37)` ochre | k = 0.92 |
| Trace 2 | `vec3(0.72, 0.42, 0.28)` sienna | k = 0.30 |
| Trace 3 | `vec3(0.61, 0.74, 0.62)` sage | k = 0.26 |
| Pointer bloom | `vec3(0.83, 0.64, 0.40)` × 0.10 | low intensity glow |
| Scan sweep | `vec3(0.84, 0.70, 0.46)` × 0.04 | near invisible |
| Click pulse rings | `vec3(0.84, 0.66, 0.40)` × 0.50 | expands and fades in 1.2 s |
| Core line | `core * 0.90 + glow` | glow = `exp(-d*34)*0.24 + exp(-d*8)*0.06` |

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
