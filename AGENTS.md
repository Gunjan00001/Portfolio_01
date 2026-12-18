# AGENTS.md — Portfolio rules (read this first)

Single-page portfolio for **Gunjan** — Robotics · ML · AI · Forward-Deployed Engineer.
No framework, no build step, no npm. Everything is `index.html` + `style.css` + `main.js`.

## Hard rules

1. **Log everything.** Every edit, content change, placeholder swap, color tweak, decision, or fix
   MUST get an entry appended to `logs.md` (date, what changed, which files, why). Append-only —
   never delete or rewrite old entries. If it isn't in `logs.md`, it didn't happen.
2. **Stay dependency-free.** No frameworks, no bundlers, no npm. **Zero third party requests at
   runtime:** Fraunces and IBM Plex Mono (latin subsets) are self hosted as woff2 files in
   `assets/fonts/` and declared with `@font-face` at the top of `style.css`. Icons/covers are
   inline SVG.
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
   - Pause on `document.hidden`; GL draws only while the hero is on screen.
   - Listeners are `{ passive: true }`; pointer work is batched into the rAF loop; don't read
     layout (`getBoundingClientRect`) inside per-frame loops.
   - DPR capped at 2. Shader is raw GLSL, no three.js.
   - Everything visible must respect `prefers-reduced-motion: reduce` (JS checks `reduce`; CSS
     override at end of `style.css`).
   - Keep the WebGL fallback: if context/shader fails, `hero.classList.add('no-gl')` + CSS glow.
6. **Accessibility is non-negotiable.** Real semantic HTML, `aria-label` on split hero name,
   `aria-expanded` on project toggles, `aria-live` toast, `:focus-visible` styles, skip link,
   contrast of `--ink`/`--muted` on `--bg`.
7. **Content placeholders are marked `<!-- TODO: resume -->` in `index.html`.** A single
   find-all on that marker lists everything awaiting real resume data.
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
    accent hues and no accent coloured `box-shadow` / `drop-shadow` / `filter` glows. Shader
    colours must match the table in `COLORS.md`.
13. **Project pages (`projects/*.html`).** Four main projects each have a page with: a "plain
    words" lede, "The idea" prose, "How it works" numbered steps, "Stack" list (reuse
    `.bench-list`), "Results / status" facts, "Reading" links with real URLs, and next/back
    navigation. Every fact traces to the project's repo README; never invent numbers. Template:
    `projects/asr.html` (a single project page can cover multiple approaches and repos, like the
    1 bit speech project). Other public work (weekend builds, club tools, hackathon repos) lives as
    compact `.side-item` entries in the Work section with a 1 or 2 line summary that opens on
    Details to the full description, stack line and links, plus a 15+ public projects on GitHub line. Keep the Projects stat in
    `index.html`, `llms.txt`, `llms-full.txt`, `README.md` and the JSON-LD `ItemList` in sync.
14. **Agent friendly (keep in sync).** AI recruiter and search agents must be able to read the
    whole profile without JavaScript. When content changes, update: the JSON-LD block in each
    page (`index.html`: Person + ProfilePage + ItemList graph; project pages:
    `SoftwareSourceCode`), `llms.txt`, `llms-full.txt`, `sitemap.xml` (add a `<url>` for any new
    page) and `robots.txt` (must stay open: never block crawlers). Keep the canonical URL
    `https://gunjan00001.github.io/Portfolio_01/...` accurate on every page. All visible facts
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
| `projects/*.html` | Four main project pages (plain words, method, stack, results, reading); compact weekend build entries for the rest live in `index.html`. |
| `style.css` | Tokens, layout, CSS animations. |
| `sw.js` | Service worker: same-origin cache-first shell + assets, 48 hour TTL, auto-refresh, offline fallback. |
| `main.js` | rAF scheduler, WebGL GLSL hero robot (raymarched SDF, optics tracking, blink, click nod), scramble, typewriter, counters, tilt, magnetic button, cursor, ticker skew, nav/accent observer, copy-email, clock. |
| `assets/fonts/*.woff2` | Self hosted Fraunces + IBM Plex Mono latin subsets (zero external requests). |
| `assets/room.svg` | Landing backdrop: hand drawn sunset studio room (replaceable with the owner's reference image). |
| `AGENTS.md` | These rules. |
| `DECISIONS.md` | Chosen approach + what was deliberately skipped. |
| `COLORS.md` | Palette tokens, role→hue mapping, usage rules. |
| `logs.md` | Append-only change log. **Required on every edit.** |
| `README.md` | Visitor-facing overview: features, tech, run/deploy, docs index. |
| `robots.txt` | Open to all crawlers + AI agents; points to the sitemap. |
| `sitemap.xml` | All 7 page URLs. |
| `llms.txt` · `llms-full.txt` | Compact + full plain text of the profile and projects for AI agents. |
| `SECURITY.md` | Threat model, controls, checks run and residual risks. |
| `.well-known/security.txt` | RFC 9116 disclosure contact (bump `Expires` yearly). |
| `docs/ARCHITECTURE.md` | Detailed architecture reference for maintainers. |
| `docs/FLOW.md` · `docs/flow.svg` | System flow diagram (rendered SVG + Mermaid source + explanations). |
| `docs/AUDIT-2026-12-18.md` | Production readiness audit report. |

## Verify before claiming done

Open `index.html` directly (file://). Check: no console errors (ignore injected browser extension noise), hero
robot C-01 (raymarched 3D all white robot with pearl grey joints and muted colour accents:
heather bezels, clay ear rings/waist/soles, ochre bolts/antenna/core ring, sage glowing lens eyes,
on a transparent canvas over the sunset room
backdrop; head, body and both lens eyes follow the pointer; HUD yaw/pitch changes; drag orbits
360 degrees including the back; tap or click makes it nod and wave, with no pulse ring or
bloom burst), role scramble, letter stagger, counters once-only (04, 05, 03), project tilt +
expand, copy email toast, rail active state + accent morph (6 sections), no page background
grid, reduced-motion, self hosted fonts load, hero starts at the top on phones and tablets with
no dead space, hero renders sharp at its native resolution baseline and only flexes 0.82x to
1.12x before throttling to 32 fps. Validate the JSON-LD blocks parse,
`llms-full.txt` names every project, CSP causes no site violations, service worker registers and precaches
(48 h TTL expiry refresh tested), and re-run the checks in SECURITY.md.

Responsive matrix (no horizontal overflow, no clipped text, comfortable tap targets):
320x568 · 375x812 · 768x1024 · 1024x768 · 1440x900 · 1920x1080 · 844x390 (short landscape).
Touch (`hover: none`) shows the project spec sheet as a static block; rail becomes a bottom pill
at ≤900px; the hero compresses at ≤600px height; layout widens at ≥1700px.
