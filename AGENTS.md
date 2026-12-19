# AGENTS.md — Portfolio rules (read this first)

Single-page portfolio for **Gunjan Pal** — Robotics · Machine Learning · Computer Vision · Edge AI.
No framework, no build step, no npm. Everything is `index.html` + `style.css` + `main.js`.

## Hard rules

1. **Log everything.** Every edit, content change, placeholder swap, color tweak, decision, or fix
   MUST get an entry appended to `logs.md` (date, what changed, which files, why). Append-only —
   never delete or rewrite old entries. If it isn't in `logs.md`, it didn't happen.
2. **Stay dependency-free.** No frameworks, no bundlers, no npm. **Zero third party requests at
   runtime:** Fraunces and IBM Plex Mono (latin subsets) are self hosted as woff2 files in
   `assets/fonts/` and declared with `@font-face` at the top of `style.css`. Icons/covers are
   inline SVG; the hero robot and cupola backdrop are local WebP assets (`assets/robot.webp`,
   `assets/space-cupola.webp`).
3. **Site layout.** Main page = `index.html` + `style.css` + `main.js` (shared by all pages).
   Each featured project has its own page in `projects/*.html` that links `../style.css` and
   `../main.js` (no per page JS). The other public projects are compact `.side-item` entries in
   a lighter weekend builds list in the Work section of `index.html`. Don't add more shared files unless one exceeds ~900 lines;
   log the reason if you do.
4. **Design tokens live in `style.css` `:root` and in `COLORS.md`.** Changing a color means changing
   both, plus a `logs.md` entry. No raw hex values scattered outside `:root`.
5. **Animation performance contract** (do not regress):
   - CSS animations may only animate `transform` and `opacity` (no `width/height/top/left`).
   - All JS motion runs through the single rAF scheduler (`wake()` / `tasks[]` in `main.js`).
     Never add a second `requestAnimationFrame` loop or a `setInterval` for animation.
   - Loop must stay asleep when idle (returns `false` when nothing is animating / hero offscreen).
   - Pause on `document.hidden`; the hero robot CSS float pauses while the hero is offscreen.
   - Listeners are `{ passive: true }`; pointer work is batched into the rAF loop; don't read
     layout (`getBoundingClientRect`) inside per-frame loops.
   - No scroll reveal animations, ticker, scroll progress hairline or ghost-number drift: all content
     renders immediately so no-JS visitors and full-page screenshot agents see every section.
   - Hero robot is the local WebP cutout with thruster jets (`assets/robot.webp`) tilted with CSS
     custom properties (`--rx`/`--ry`/`--tx`/`--ty`) plus a soft `--thruster` glow; no WebGL, no
     shader, no three.js, no HUD.
   - Everything visible must respect `prefers-reduced-motion: reduce` (JS checks `reduce`; CSS
     override at end of `style.css`).
6. **Accessibility is non-negotiable.** Real semantic HTML, `aria-label` on split hero name,
   `aria-expanded` on project toggles, `aria-live` toast, `:focus-visible` styles, skip link,
   contrast of `--ink`/`--muted` on `--bg`.
7. **Content placeholders are marked `<!-- TODO: resume -->` in `index.html`.** A single
   find-all on that marker lists everything awaiting real resume data. The resume is now published at
   `resume.pdf` and linked from the contact socials; zero TODO markers currently remain. Keep
   the marker convention for future edits and replace `resume.pdf` only with a PDF the owner supplies.
8. **Uploading the resume → update workflow:** read resume → replace every `<!-- TODO: resume -->`
   block (bio, stats, hard skills, human skills, contact links, name/email) → keep structure and
   class names → remove the TODO marker only once real data is in → sync `llms.txt`,
   `llms-full.txt` and the JSON-LD blocks → append a `logs.md` entry listing every changed fact.
   Do not invent facts the resume doesn't support.
9. Don't paste marketing fluff ("passionate", "leveraging cutting-edge"). Voice: first-person,
   plain, technical, short sentences.
10. **Version tags are `major.minor.bugs`** — no `v` prefix (e.g. `1.0.0`).
    - `major` — redesign, breaking structure or content model change
    - `minor` — new section, feature or file
    - `bugs` — bug fixes, docs, logging-only or other non-feature changes
    Tag the release commit and push the tag (`git tag 1.0.1 && git push origin 1.0.1`), and note
    the tag in that commit's `logs.md` entry. Bump the `?v=X.Y.Z` query on every `style.css` and
    `main.js` link in all pages with each release: GitHub Pages caches assets for 10 minutes, so
    without the bump returning visitors keep the old script and CSS.
11. **No dashes in visible copy.** Never use `-`, `–` or `—` in anything a visitor can read (body
    copy, titles, meta descriptions, aria-label, buttons, alt text). Use spaces, `·`, `/`, `:`,
    `,` or `→` instead. For negative numbers use the Unicode minus `−`. Exception: HTML
    attributes that are code or URLs (href, class, id, data-*) keep their real characters
    (repo names, file names).
12. **No neon colours.** Use only the muted earth toned tokens in `COLORS.md`. No saturated
    accent hues and no accent coloured `box-shadow` / `drop-shadow` / `filter` glows. Hero art
    must stay muted and earth toned; no neon overlays. `--thruster` is a single muted cool blue
    hero-only token (`COLORS.md`) for the soft jet glow, not an accent hue.
13. **Project pages (`projects/*.html`).** Four main projects each have a page with six sections: a
    "plain words" lede, "01 The idea" prose, "02 System design & data flow" (a `.flow-chain`
    stage list of what happens and how data moves, plus a `.design-map` of inputs, components,
    artifacts/trust boundary, outputs and failure gates), "03 Method" numbered steps, "04 Stack"
    (reuse `.bench-list`), "05 Results / status" facts, "06 Reading" links with real URLs, and
    next/back navigation. Every fact traces to the project's repo README; never invent numbers.
    Template: `projects/asr.html` (a single project page can cover multiple approaches and repos,
    like the 1 bit speech project). Other public work (weekend builds, club tools, hackathon repos)
    lives as compact `.side-item` entries in the Work section with a 1 or 2 line summary that
    opens on Details to the full description, stack line and links, plus a 15+ public projects on
    GitHub line. Keep the Projects stat in `index.html`, `llms.txt`, `llms-full.txt`,
    `README.md` and the JSON-LD `ItemList` in sync.

14. **Agent friendly (keep in sync).** AI recruiter and search agents must be able to read the
    whole profile without JavaScript. When content changes, update: the JSON-LD block in each
    page (`index.html`: Person + ProfilePage + ItemList graph; project pages:
    `SoftwareSourceCode`), `llms.txt`, `llms-full.txt`, `sitemap.xml` (add a `<url>` for any new
    page) and `robots.txt` (must stay open: never block crawlers). Keep the canonical URL
    `https://gunjan00001.github.io/...` accurate on every page. All visible facts
    must exist as real HTML text (no text baked into images, no JS only content). Never state
    experience, numbers or results the owner does not have; see SECURITY.md and the resume rule.
15. **Security baseline (do not weaken).**
    - Every page keeps the CSP meta: `default-src 'none'; script-src 'self'; style-src 'self'
      'unsafe-inline'; img-src 'self' data:; font-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none';
      upgrade-insecure-requests` and `<meta name="referrer" content="strict-origin-when-cross-origin">`.
      Test changes in a browser: zero CSP violations from site code.
    - Keep zero third party runtime requests (self hosted fonts in `assets/fonts/`).
    - Every `target="_blank"` link uses `rel="noopener noreferrer"`; no `http://` links.
    - No `eval`, `new Function`, `innerHTML`/`outerHTML`/`insertAdjacentHTML`, `document.write`,
      `fetch`/XHR, cookies, web storage, `window.open` or inline `on*` attributes. Write dynamic
      text with `textContent` only.
    - No secrets, tokens or `.env` files in the repo or its history. Keep `SECURITY.md` and
      `.well-known/security.txt` (bump `Expires` when within a year). Record each security
      review in `logs.md`.

## File map

| File | Purpose |
|---|---|
| `index.html` | Main page content + structure. |
| `404.html` | Branded GitHub Pages not found page (noindex, no JS, root absolute CSS path). |
| `projects/*.html` | Four main project pages (plain words, method, stack, results, reading); compact weekend build entries for the rest live in `index.html`. |
| `style.css` | Tokens, layout, CSS animations. |
| `sw.js` | Service worker: same-origin cache-first shell + assets, 48 hour TTL, auto-refresh, offline fallback. |
| `main.js` | rAF scheduler, hero bot pointer tilt + thruster glow + tap hop, hero name parallax, scramble, typewriter, counters, tilt, magnetic button, cursor, nav/accent observer, copy-email, clock, cache registration. |
| `assets/fonts/*.woff2` | Self hosted Fraunces + IBM Plex Mono latin subsets (zero external requests). |
| `assets/robot.webp` | Hero robot cutout with thruster jets (transparent WebP, 908x903, ~105 KB). |
| `assets/space-cupola.webp` | Hero backdrop: graded space station cupola over a bright Earth horizon with warm lights (1672x941, ~144 KB). |
| `assets/og.jpg` | Open Graph / Twitter share card (1200x630 JPEG, graded cupola + thruster robot + name, ~124 KB). |
| `resume.pdf` | Public resume PDF (185 KB, owner supplied), linked from contact socials and precached. |
| `AGENTS.md` | These rules. |
| `DECISIONS.md` | Chosen approach + what was deliberately skipped. |
| `COLORS.md` | Palette tokens, role→hue mapping, usage rules. |
| `logs.md` | Append-only change log. **Required on every edit.** |
| `README.md` | Visitor-facing overview: features, tech, run/deploy, docs index. |
| `robots.txt` | Open to all crawlers + AI agents; points to the sitemap. |
| `sitemap.xml` | All 5 page URLs (home + four main project pages). |
| `llms.txt` · `llms-full.txt` | Compact + full plain text of the profile and projects for AI agents. |
| `SECURITY.md` | Threat model, controls, checks run and residual risks. |
| `.well-known/security.txt` | RFC 9116 disclosure contact (bump `Expires` yearly). |
| `docs/ARCHITECTURE.md` | Detailed architecture reference for maintainers. |
| `docs/FLOW.md` · `docs/flow.svg` | System flow diagram (rendered SVG + Mermaid source + explanations). |
| `docs/AUDIT-2026-12-18.md` | Production readiness audit report. |

## Verify before claiming done

Open `index.html` directly (file://). Check: no console errors (ignore injected browser extension noise), browser title is `Gunjan Pal Portfolio`, no native scrollbar visible but page scrolls, no ticker bar, no progress hairline, no HUD, no scroll-reveal classes/animations; hero is the local thruster robot cutout (`assets/robot.webp`) over the graded cupola (`assets/space-cupola.webp`) with soft thruster glow + pulse; pointer tilt updates `--rx/--ry` and drifts the hero name, tap outside links/buttons adds `.is-happy` and hops the robot; three pill CTAs: filled Projects → `#work`, outlined Resume → `resume.pdf` (new tab), outlined Contact → `#contact`; centered hero footer shows only `Scroll to explore` + line + arrow; selected hero text is translucent; section labels show no small number, and each `data-num` ghost number (02–05) sits aligned to its header hairline with no drift; About has one bio paragraph and no secondary paragraph; Why has no lede, no right-side role/achievement notes, and every role name fits one line; Bench rows show skill names only (no notes) and the Machine Learning group lists four Coursera certificate links; Contact socials show GitHub, LinkedIn with `(7,500+ connections)`, Resume and X with no separate contact note; counter once-only (04, 15+, 03), project/side Details toggles, copy-email toast, rail active + accent morph, reduced motion stills robot/animations, self hosted fonts load, hero fits phones/tablets and short landscape with no overflow. Full-page capture shows every section; Resume link opens `resume.pdf` (200); root-hosted robots.txt / llms.txt / sitemap.xml / security.txt return 200; bad URLs render 404.html; og:image resolves. Also open each of the four project pages and check six sections in order (The idea, System design & data flow with `.flow-chain` stages + `.design-map` rows, Method, Stack, Results, Reading), the hero lede speaks about problems and how without naming the college, no horizontal overflow at 320/375/768/1024/1440, project stack notes still styled via `.leader`/`.note`. Validate JSON-LD (including four Coursera credentials), CSP, service worker precache 16 entries, and re-run SECURITY.md checks.

Responsive matrix (no horizontal overflow, no clipped text, comfortable tap targets):
320x568 · 375x812 · 768x1024 · 1024x768 · 1440x900 · 1920x1080 · 844x390 (short landscape).
Touch (`hover: none`) shows the project spec sheet as a static block; rail becomes a bottom pill
at ≤900px; the hero compresses at ≤600px height; layout widens at ≥1700px.
