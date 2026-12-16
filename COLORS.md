# COLORS.md

All tokens defined once in `style.css` → `:root`. Do not use raw hex outside `:root`.

## Base — "midnight bench"

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0b0d0c` | Page background (green-tinted near-black) |
| `--bg2` | `#111513` | Raised panels (project cards, stats cells) |
| `--ink` | `#e8e6df` | Primary text (warm paper white) |
| `--muted` | `#8a938c` | Secondary text, labels, notes (sage gray) |
| `--line` | `#1c221f` | Blueprint grid lines |
| `--line2` | `#2a322d` | Hairlines, borders, dashed rules |

## Role accents

| Role | Token | Hex | Where |
|---|---|---|---|
| Robotics / Hero / Work | `--amber` | `#ffb454` | Hero shader + name dot, work section accent, nav default |
| ML / About | `--green` | `#7fd1a8` | About section accent, doodle arrow, ML bench group |
| AI / Bench | `--violet` | `#9d8cff` | Bench section accent, AI bench group, third trace hint (violet never used as gradient fill) |
| FDE / Trace / Contact | `--coral` | `#ff6b57` | Timeline signal trace, contact accent, FDE bench group |

Derived at runtime (never hardcoded):
- `--accent` — current section accent (JS sets `body[data-accent]`; animated via `@property`).
- `--sec-accent` — local section accent from `[data-accent="…"]` on each `<section>`.
- `--c` — per-card/per-row accent color, set inline per element.
- Shader colors (GLSL, not CSS): trace 1 `vec3(1.0, 0.66, 0.30)` amber, trace 2 `vec3(1.0, 0.45, 0.22)`
  ember, trace 3 `vec3(0.50, 0.82, 0.66)` signal green, glow `vec3(1.0, 0.68, 0.32)`.

## Usage rules
- Max **2 accent hues** visible per viewport. Accents color lines, dots, underlines, numbers,
  glow, small text — **never** large fills or gradient hero backgrounds.
- Large areas are always `--bg` / `--bg2` / `--ink`.
- Accent-tinted surfaces use `color-mix(in srgb, var(--c) N%, transparent)` with N ≤ 14%.
- Text on accent fill (toast, selection): `--bg` only.
- Contrast targets: `--ink` on `--bg` ≈ 15:1, `--muted` on `--bg` ≈ 5.6:1, accents on `--bg` ≥ 7:1
  for the amber/green/violet/coral values above. Keep `--muted` for 12px+ only.
