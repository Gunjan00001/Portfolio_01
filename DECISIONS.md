# DECISIONS.md

Running record of what was decided and why. Newest on top. Full history in `logs.md`.

## 2026-12-19 — v1.17.0 follow-up: reveal visibility, dead resume link, root user site, share card and 404

* **Reveal visibility audit finding:** default hidden reveal states make full-page screenshot
  agents, link-preview bots and no-JS readers see blank sections. Fixed by deleting the hidden
  base state (`.reveal` visible by default) and making `.in` play a keyframes animation instead of
  transitioning from hidden; a missed observer callback can never hide content again.
* **Resume audit finding:** dead `href="#" aria-disabled` Resume link removed until a PDF exists;
  TODO comment retained. No resume file was available in the repo or attachments.
* **Root host audit finding:** agent files lived under `/Portfolio_01/` while agents check the host
  root. Renamed the GitHub repo to `Gunjan00001/gunjan00001.github.io` (one shot user site), updated
  local `origin`, and migrated canonical/OG/JSON-LD/llms/sitemap/robots/security/doc URLs to
  `https://gunjan00001.github.io/`. Old `/Portfolio_01/` paths now 404 (GitHub Pages does not
  redirect project paths); external references must use the root URL.
* **Parser quirks:** plain email in JSON-LD; local 1200x630 `assets/og.jpg` wired into
  `og:image` and Twitter large card on all five content pages; `llms.txt` gains `When to use`;
  branded `404.html` added; docs and counts synced (6 HTML pages including 404 for CSP).
* **Parallel execution:** delegated share-card creation, 404 page creation and repo rename/Pages
  activation to separate subagents while the core reveal/resume/meta/URL changes were applied.

## 2026-12-19 — v1.18.2: correction (docs only)

* The footer was never corrupted: byte inspection shows proper UTF-8 `©` on all six pages; Windows console encoding had shown `c`. v1.18.1 stands as a harmless version bump; docs corrected. Tag `1.18.2`.

## 2026-12-19 — v1.18.1: footer copyright entity fix

* The v1.18.0 footer replacement lost the copyright glyph (showed `c 2026 Gunjan Pal` on all six HTML pages). Fixed with `&copy; 2026 Gunjan Pal`, bumped asset queries and SW cache to `1.18.1`; no other changes.

## 2026-12-19 — v1.20.8: center RootsSecure waves on camera node circle

* Owner clarified the waves must radiate outward from the circle node inside the property, not from the property boundary. Replaced boundary arcs with two concentric 90° SVG arcs centered exactly on the camera circle (286,88), radius 24 and 40, opening up-right outward. Versions/cache 1.20.8.

## 2026-12-19 — v1.20.7: emit RootsSecure signal waves from the property

* Owner pointed out the two network waves floated out of empty space right of the field. Redrew both arcs anchored to the field polygon left/right slopes, bulging upward over the property; check mark nudged left so nothing collides. Versions/cache 1.20.7.

## 2026-12-19 — v1.20.6: remove "(NRI Plot Sentinel)" from RootsSecure title

* Owner marked the bracket subtitle for removal. All visible title surfaces, metadata, JSON-LD, next link, README, llms and docs now say RootsSecure. Release 1.20.6 bumps cache/query strings.

## 2026-12-19 — v1.20.5: ASR page and card updated to v2.1.0 live release

* Owner said the ASR project has new versions. Checked GitHub: ASR_1bit pushed 2026-12-19, latest release v2.1.0 (LFS weights, one command install, real world audio fixes) plus main README documenting the v2.1.0 line; Qwen repo unchanged (Stage 0 v0.2.0).
* Updated projects/asr.html sections 01–05 (system design now 7 stages for Approach A, 5 for B), design map rows, method, stack, results, meta/JSON-LD, plus index P.01 card summary/outcome/chips and llms.txt + llms-full.txt. Facts limited to README/release notes: LFS + release asset paths, SHA256SUMS.assets, optional word LSTM ~76 MB, /app + / + /app?transport=http fallback, default ffn2bit_robust_v3 metrics and noise caveats, two pass finalize, accurate partials 7.80%, Silero VAD v6, micro batching default 8, serving cache on by default with RTF and 3.22/3.26 GB peak GPU figures, cached/uncached RTF, ~20x slower caveat, PyAV + soundfile uploads, raw mic/AEC-NS-AGC/downmix/mic chooser, trigram 2.49%, word LSTM 2.577%, lowercased English limitation.
* Did not change Qwen status or the static resume PDF; release 1.20.5 (cache + ?v bumped).

## 2026-12-19 — v1.20.4: remove About doodle caption

* Owner asked to remove the marked "ML, vision, robotics, edge" text. Removed the whole `.doodle-wrap` (curved arrow + caption) since the arrow only existed to point at the caption, plus unused CSS. Versions/cache 1.20.4.

## 2026-12-19 — v1.20.3: fix Scene Change cover arrows

* Owner flagged the P.03 3D Scene Change Detection cover exchange arrows. Redrew both arcs and arrowhead wings as an exact vertical mirror pair between the solid and dashed boxes using tangent aligned wings; synced cache/version 1.20.3.

## 2026-12-19 — v1.20.2: link Arduino to LinkedIn post

* Owner asked to add https://lnkd.in/p/gGSN3HYK after Arduino. Arduino skill row now links to it in a new tab with noopener noreferrer and arrow, using the shared `.skill-link` style; synced llms/README/SECURITY (53 links), versions and cache 1.20.2.

## 2026-12-19 — v1.20.1: link Drone systems to LinkedIn post

* Owner asked to add https://lnkd.in/p/gBiynNsE after Drone systems. The skill row is now an anchor with an arrow, new tab + noopener noreferrer; hover accent underline. Synced llms/README/SECURITY counts (52 links), cache and asset versions to 1.20.1.

## 2026-12-19 — v1.20.0: system design & data flow section per project; hero lede speaks to problems not college

* **User request:** every detailed project breakdown should give a full system design and data
  flow (what happens and how); hero lede should not name the college/student status, rather what
  problem is solved and how.
* **Structure:** added `02 System design & data flow` to all four main project pages, shifting
  Method/Stack/Results/Reading to 03–06. Two reusable patterns (no new files or JS):
  `ol.flow-chain` stage cards for step-by-step movement and `.design-map` key/value rows for
  inputs, components, artifacts/trust boundary, outputs, failure gates and status. Both are
  plain HTML text, responsive (3-column grid desktop, vertical arrow timeline under 760px), and
  reuse existing tokens/fonts. CSS `.leader`/`.note` restored for project stack lists.
* **Fact sourcing:** only facts already in each repo README/existing page (model names, ports,
  topics, gates, metrics, layers, limitations); no new numbers invented. ASR covers both
  approaches separately; RootsSecure combines edge, MQTT transport, Android and Python tooling.
* **Hero lede rewrite:** removed JIIT Noida / degree from the hero lede; now problem + method
  ("take machine learning out of the notebook and onto real hardware..." ending "own the loop
  from data and evaluation to deployment"). Education stays in About bio / JSON-LD. llms hero
  line updated to match.
* **Sync/release:** README, AGENTS rule 13 + verify, ARCHITECTURE template/CSS/cache, FLOW,
  flow.svg, llms.txt, llms-full.txt, SECURITY, audit Addendum 13, DECISIONS, logs; tag 1.20.0,
  SW cache `portfolio-1.20.0`, 16 precache entries, `?v=1.20.0`.

## 2026-12-19 — v1.19.2: add Arduino, ESP32, Simulations to Robotics & Edge AI

* Owner asked to add Arduino, ESP32 and Simulations to the Robotics & Edge AI bench group. Added as plain skill rows; synced JSON-LD knowsAbout, llms.txt, llms-full.txt and README. Release 1.19.2 (SW cache and asset queries bumped).

## 2026-12-19 — v1.19.1: degree abbreviation is ECM

* Owner corrected the short form from ECE to ECM. Stat note reads `B.Tech ECM · 2024 to 2028`; full degree from resume stays "B.Tech in Electronics and Computer Engineering", annotated `(ECM)` in README and llms files. Cache/version bumped to 1.19.1.

## 2026-12-19 — v1.19.0: remove scroll chrome/ticker/reveal, align single section numbers, trim copy/notes, three hero CTAs, Coursera certs, contact bracket

* **User feedback (20 screenshots + video):** hide scrollbar; remove Delhi/location footer; center
  scroll cue; stop repeating small numbers + ghost numbers per section and align ghost numbers to
  the hairline; remove About secondary paragraph and Why lede; fix selected hero text hiding
  content beneath; make leadership/achievement rows one-liners; remove right-side notes in
  leadership/achievements and bench; remove ticker bar; browser title just "Gunjan Pal Portfolio";
  remove work lede and side note; three hero buttons for Projects, one-page resume and contact;
  remove standalone LinkedIn connections line and put `(7,500+ connections)` after LinkedIn; fix
  contact fading shown in the video; add four Coursera links in ML.
* **Ponytail deletions:** removed ticker markup/CSS/JS, progress hairline markup/CSS/JS, reveal
  observer/animations/CSS/classes, ghost-number scroll drift, dead `.work-lede`/`.side-note`/
  `.contact-note`/`.role-note`/bench note CSS and markup, and separate contact line. Content is
  visible by default, JS scheduler only handles counter/tilt/magnet/typist/hero/cursor tasks.
* **Single numbers:** section labels keep no small number; ghost `data-num` numbers (02–05) are
  the only section numbers, anchored at `top: .02em` on the header hairline with no transform.
* **Hero actions:** Projects (`#work`, filled primary), Resume (`resume.pdf`, outlined, new tab
  noopener), Contact (`#contact`, outlined). Compact mobile spacing keeps all three pills in one
  row from 320px up; shorter landscape keeps CTA above the nav pill.
* **Data sync:** four Coursera credentials added to Machine Learning bench, JSON-LD Person
  `hasCredential`, llms.txt and llms-full.txt. Contact bracket uses verified 7,500+ count from
  existing profile. Title metadata set to "Gunjan Pal Portfolio".
* **Why video flicker fixed:** removing reveal keyframes/observer eliminates elements fading
  out/in when entering view; contact heading/email/socials are always visible with full opacity.
* **Release:** tag 1.19.0, SW cache `portfolio-1.19.0`, 16 precache entries, `?v=1.19.0`, docs and
  audit Addendum 10 updated; 51 new-tab links all noopener noreferrer.

## 2026-12-19 — v1.18.0: resume uploaded and synced, thruster robot over graded cupola, reference-style hero UI

* **Resume:** the owner supplied `D:\Docs\Resume\Waken_Robotics\Gunjan Pal.pdf` (and LaTeX
  source). The PDF is copied byte for byte to `resume.pdf` (185 KB), linked from the contact
  socials and precached. Content was extracted locally with PyMuPDF and every
  `<!-- TODO: resume -->` block was replaced: full name Gunjan Pal, JIIT Noida B.Tech ECE
  2024 to 2028, About bio, skills (four resume groups), human skills trimmed to six supported
  rows, leadership titles/dates, achievements strip, JSON-LD, titles, footers and llms files.
  The phone number stays only inside the PDF; it is not printed in HTML. Stage-1 ASR resume
  numbers (7.52% ternary offline, 11.55% clean / 18.98% other streaming) are recorded in the
  "From the resume" summaries rather than overwriting repo-traceable project pages.
* **Hero art:** replaced the backdrop with a graded version of the cupola (brighter Earth
  horizon, teal/blue lift, warm amber practical lights with bloom, vignette) and rebuilt
  `robot.webp` from the thruster reference: ring and navy background removed, blue/white jet
  flames preserved as additive glow alpha. Regenerated `og.jpg` with the new pair. Added one
  muted cool blue token `--thruster` for the soft animated glow under the robot; it is hero-only
  and documented in `COLORS.md`.
* **Reference-style UI (owner said "do your thing"):** oversized serif name kept; kicker uses a
  thin divider and no brackets; primary + ghost CTAs become intentional pills with inline SVG
  play/arrow icons; hero footer reduced to scroll cue/line/arrow left and Delhi coordinates
  right. HUD, tilt/spin hints removed from markup, CSS and JS (less clutter, no tech readout).
* **Mobile/short landscape:** button padding/font tightened so both pills fit one row on phones;
  short landscape compresses copy, name and pills so the CTA never sits under the bottom nav
  pill (verified 309 px vs rail top 339 px at 844x390).
* **Release:** tag 1.18.0, SW cache `portfolio-1.18.0`, 16 precache entries, `?v=1.18.0`, docs
  and audit Addendum 8 updated. Parallel subagents regenerated the graded cupola/OG card,
  thruster robot cutout, and synced `llms.txt` / `llms-full.txt` with the resume while the hero
  UI, resume application and docs were edited locally.

## 2026-12-19 — v1.17.0: new robot cutout and space cupola backdrop replace the WebGL hero; contact pill becomes an inline note

* **User steer:** replace the existing hero robot with the attached hovering robot image, use the
  attached space station cupola image as the new background, and fix the 7,500+ LinkedIn pill
  which looked out of place.
* **Asset pipeline (local, dependency free):** the robot reference was cut out from its dark
  studio background using a fitted polynomial background model, flood fill at distance 22, largest
  connected component (drops the glow ring and halo) and a feathered, decontaminated alpha edge;
  cropped to 951x899 and saved as `assets/robot.webp` (~100 KB). The cupola reference was
  converted to `assets/space-cupola.webp` (1672x941, ~138 KB). `assets/room.svg` was deleted.
* **Hero implementation (ponytail: delete the shader, reuse the rAF scheduler):** removed the
  entire WebGL/GLSL raymarcher and orbit code from `main.js` (1385 to 753 lines) instead of
  layering an image on top. New `initHeroBot` uses CSS custom properties for pointer tilt and name
  parallax, one rAF task that sleeps when settled, tap-to-hop CSS keyframes, HUD tilt text, an
  IntersectionObserver to pause the float offscreen, and a reduced-motion early return. CSS
  handles idle float (`bot-float`) and hop (`bot-hop`) with transform only. Short landscape and
  portrait get their own robot placement and padding rules.
* **Contact note:** the bordered pill looked out of place (it was the only pill in the section),
  so 7,500+ LinkedIn connections is now an inline clay number and subtle underlined link that
  matches the surrounding mono note.
* **Cache/docs:** cache `portfolio-1.17.0`, precache 15 entries, `?v=1.17.0`; AGENTS animation
  contract and COLORS hero sections rewritten; README, SECURITY, ARCHITECTURE, FLOW, flow.svg,
  llms files synced; audit Addendum 6 added.

## 2026-12-19 — v1.16.0: RootsSecure replaces Mini OS as main P.04, weekend builds become 1 to 2 liners with expandable Details, Amazon added, 7,500+ badge

* **User steer:** add amazon-hackathon to Weekend builds; shorten those entries to 1 or 2 liners
  that expand like main projects with full descriptions; move Mini OS Kernel Simulator out of main
  projects; put RootsSecure (NRI Plot Sentinel) in main projects; highlight 7,500+ connections a
  little more.
* **Main projects:** ASR, Schlüsselbild, 3D Scene Change Detection, RootsSecure. New
  `projects/rootssecure.html` built strictly from the RootsSecure org READMEs (`algo_main` and
  `app`); `projects/mini-os-kernel.html` removed. Next chain updated on the scene page and the new
  page loops to asr. RootsSecure was already a side item, so it simply moved up and got a full page.
* **Weekend builds:** six `.side-item` entries (CICR Inventory Hub, Amazon ML Challenge 2026,
  Market Watch, Cloud Student Attendance System, Mini Linux Shell, Mini OS Kernel Simulator) each
  with a 1 or 2 line summary and a `Details` toggle. Reused the main card mechanism: `main.js`
  `initProjects()` now checks `closest('.project, .side-item')`; new `.side-expand` /
  `.side-detail` styles reuse the same `0fr` to `1fr` grid transition and plus to cross rotation.
  The old always-visible long copy, stack and links moved inside the expander.
* **LinkedIn highlight:** replaced the plain contact note with a clay pill link badge
  "7,500+ connections on LinkedIn ↗" followed by the short helper sentence. Same link, more visual
  weight, no new section.
* **Counts:** still 5 HTML pages, 5 sitemap URLs, 14 SW precache entries (rootssecure replaces
  mini-os-kernel), cache `portfolio-1.16.0`, `?v=1.16.0`; new-tab links now 46, all with
  `noopener noreferrer`, reflected in SECURITY.md. Docs and agent files synced; audit Addendum 5
  added.

## 2026-12-19 — v1.15.0: declutter Work to 4 main projects plus side builds, 15+ projects, LinkedIn 7,500+

* **User steer:** recruiters should see only ASR, Schlüsselbild, 3D Scene Change Detection and
  Mini OS Kernel Simulator as main work; the site felt cluttered with repos and projects; other
  work gets much less space; state 15+ public projects; mention effective use of AI tools that
  actually derives value; mention 7,500+ LinkedIn connections; cover weekend builds Market Watch,
  Cloud Student Attendance System, Mini Linux Shell and CICR Inventory Hub (with LinkedIn post),
  plus RootsSecure (org, algo_main, app).
* **Structure (ponytail):** 4 main cards + 4 pages stay. CICR Inventory Hub and Amazon ML
  Challenge pages removed. New lightweight `.side-list` of 5 `.side-item` rows (hairline dividers,
  no boxes) with short result copy, mono stack line and links; closing 15+ GitHub line. Removed the
  unused `.more-card` CSS block. Sitemap back to 5 URLs, ItemList 4, SW precache 14 entries,
  cache `portfolio-1.15.0`, all pages `?v=1.15.0`.
* **Profile copy:** stat 15+; About and Why card 03 say modern AI tools are used effectively and
  actually derive value; Human skills gains "Practical AI leverage"; Contact note adds 7,500+
  LinkedIn connections. Mirrored in llms.txt, llms-full.txt, README, SECURITY (5 pages, 39 links),
  ARCHITECTURE, FLOW, flow.svg, JSON-LD.
* **Numbers stay honest:** 15+ counts the public GitHub repos in total (main work plus weekend and
  exploratory repos), not a padded catalogue.

## 2026-12-19 — v1.14.0: 16 public projects catalogue, merged 1 Bit Speech project with two approaches

* **Work section restructured (ponytail):** six featured projects keep the big card + detail page
  pattern (`1 Bit Speech Recognition`, `Schlüsselbild`, `3D Scene Change Detection`,
  `Mini OS Kernel Simulator`, `CICR Inventory Hub`, `Amazon ML Challenge 2026`); ten more public
  projects (P.07–P.16) are compact `.more-card` entries in a `More public projects` grid, each
  with a result focused summary, stack chips and repo link. Stat 16, "sixteen projects" link,
  JSON-LD `ItemList` of 6, sitemap 7 URLs, `llms.txt` / `llms-full.txt`, README, docs updated.
* **ASR merged:** `projects/asr.html` replaces `asr-one-bit.html` and `asr-one-bit-qwen.html`;
  both approaches live on one page (Wav2Vec2 Conformer packed packs, Qwen3 ASR streaming gate)
  and one card links both repos. Numbers refreshed from updated READMEs: v2.0.0 six deployable
  packs (~6.5 GB, SHA 256 verified, robust v3 2.423% streaming), 2.58% / 1.13 GB, 2.74% /
  989 MB; Qwen Stage 0 passed v0.2.0 anchors 2.24 / 4.61, Stage 1 BitLinear + QAT next.
* **New pages:** `projects/cicr-inventory.html` (v2.8.0, 54 item catalog, 500 unit limit, atomic
  double borrow guards, Redis/BullMQ, live demo cicrinventory.vercel.app) and
  `projects/amazon-ml-challenge.html` (v2.0.0, leaderboard macro F0.5 0.811, adopted matcher
  0.8577 vs 0.8488, validator PASS). Next chain updated; old ASR pages removed.
* **Catalogue list:** Cloud Student Attendance System, Mini Linux Shell with Process Manager,
  Market Watch, RootsSecure Edge and Cloud Sentinel, RootsSecure Android Command Center,
  ClearSight Vision Engine, OmniSight All Weather Vision, Multi Object Tracking Engine, Aerial
  Perception, Course-O-Rama. Forks, old portfolio variants and duplicate repo copies were merged
  or excluded. Copy written from each current repo README.
* **Cache:** `sw.js` cache `portfolio-1.14.0` with 16 precache entries; `?v=1.14.0` on all 7
  pages.

## 2026-12-19 — v1.13.0: 48 hour cache limiter (service worker)

* **Request:** keep the site fast from the browser cache, but cap cache lifetime at 48 hours
  and auto-refresh; updates should not leave recruiters on an old portfolio for days.
* **Chosen mechanism:** a small same-origin service worker `sw.js` (Cache Storage API) layered
  on top of GitHub Pages' HTTP caching (Pages sends `max-age=600` + ETag and cannot take custom
  headers). It precaches 15 shell files (home, 5 project pages, CSS, JS with `?v=1.13.0`,
  room.svg, 5 fonts), stamps each response with `x-sw-stored`, serves cache-first while younger
  than `MAX_AGE_MS` (48 h), refreshes from the network when expired, and serves the stale copy if
  offline. `CACHE` + `PRECACHE` version bump each release: the new worker installs a fresh cache
  and deletes old `portfolio-*` caches, so updates appear on the next visit instead of waiting
  48 h (Pages HTML cache is only 10 min anyway).
* **Registration:** `main.js → initCache()` on HTTPS or localhost (`../sw.js` from project
  pages so scope stays root), `updateViaCache: 'none'` + `registration.update()`. CSP gains
  `worker-src 'self'` on all six pages; `sw.js` never caches cross-origin requests or itself.
* **Verified locally:** root-scope worker active, 15 cached entries, fresh entries' timestamps
  unchanged across reload (cache hit), entry aged to 49 h refetched/restamped on next reload,
  project pages controlled by the same worker.

## 2026-12-18 — v1.12.0: production audit, detailed docs + flow diagram, robot life pass

* **Production readiness audit** run across all six pages and the live site, written up in
  `docs/AUDIT-2026-12-18.md`. One gap found and fixed: the five project pages lacked
  `og:title` and `og:description` (added from each page's `<title>` and description). Everything
  else passed: metadata, JSON-LD on 6/6, CSP 6/6, 36/36 responsive overflow checks clean,
  interactions verified (CTA anchors, Details toggle, copy toast, hero tracking), zero third
  party requests, no secrets or sinks, docs links resolve.
* **Documentation:** new `docs/ARCHITECTURE.md` (detailed reference: repo map, CSS layers and
  breakpoints, JS scheduler/task table, hero shader pipeline with uniforms, materials, quality
  policy, interactions, accessibility, agent layer, security, QA + release runbook,
  troubleshooting) and `docs/FLOW.md` + `docs/flow.svg` (full system flow diagram: visitors and
  agents → GitHub Pages → browser runtime with CSS layer, rAF scheduler, WebGL robot pipeline,
  interaction map → page/project journey → agent + security layers → release pipeline, plus a
  Mermaid source mirror). README docs table refreshed (removed a duplicated SECURITY row, added
  the new docs), AGENTS file map updated.
* **Robot life pass:** added a curious head roll toward the pointer (`hq.xy = rot(look.x*0.10)`),
  gentle idle sway of the torso and both arms (arm angles get `0.03*sin(1.25 t)` in `armSD`,
  combined with the tap wave on the right arm), slightly deeper breathing bob, heather hip
  rings, and soft time pulsing on the sage and ochre emissive accents.
* **Release:** version query `?v=1.12.0` on `style.css` / `main.js` links across all six pages.

## 2026-12-17 — v1.11.0: second detail pass on the robot

* **Head:** pearl brow ridges over both lenses, two heather cheek vent slots per side, and a
  rear hatch (pearl cylinder cap, heather rim ring, clay centre dot) visible when orbiting.
* **Torso:** heather collar trim band across the upper chest, two small ochre studs on the clay
  waist band, a pearl back module with three tiny status LEDs (ochre, sage, clay); back vents
  moved lower to stay visible below the module.
* **Arms:** heather bands around the upper arm and forearm (armSD gained an `out float he`), so
  they rotate with the arm and move during the wave.
* **Legs:** heather thigh bands, clay heel guards, ochre boot side bolts alongside the existing
  knee pads, ankle rings, toe caps and soles.
* All mirrored via existing `abs(x)` groups; reuses the existing materials (pearl id 2, heather
  id 7, clay id 8, ochre id 5, sage id 4). Verified front and rotated-back screenshots: details
  read clearly, canvas stays 1456x950, no shader errors.

## 2026-12-17 — v1.10.0: more surface detail on the robot

* Added small SDF details that read at hero size, all mirrored with `abs(x)` so both sides match:
  two heather vent slots on the chest panel (under the core ring), two heather vent slots on the
  back plate, heather shoulder badge rings with an ochre bolt at each centre (replacing the plain
  shoulder bolts), clay knee pads with raised ochre bolts, heather ankle rings, clay toe caps on
  the boots, a heather forehead sensor ring with a sage dot, and a heather collar at the antenna
  base. Uses the existing heather / clay / ochre / sage materials, so no new shading code;
  ~10 extra primitives in `map()`.

## 2026-12-17 — v1.9.0: colour accents on the robot; hero CTA links fixed

* **Robot colours (user asked for more colour):** white shell and pearl joints stay; the accent
  palette from `COLORS.md` now paints the details: heather (violet) lens bezel rings and collar
  ring; clay (coral) ear rings, waist band and boot soles; ochre glow on antenna tip, ear,
  shoulder and knee bolts and the chest core ring; sage glow on lens irises, pupils, chest light
  and smile; black glass lenses. New shader ids 7 (heather) and 8 (clay) with satin shading,
  id 5 ochre glow restored.
* **"Get in touch" and "See the work" buttons fixed:** v1.6.0 moved drag-rotate to start on
  `pointerdown` and called `hero.setPointerCapture()` immediately. Pointer capture retargets the
  pointerup to the hero, so the native click fired on the hero instead of the anchor and the
  links never activated. Drag now starts only after 6 px of movement (capture is called at that
  moment); a press that never crosses the threshold is a normal click (native link navigation
  works) plus the robot wave. Added `pointercancel` handling and cancel press state on window
  leave.

## 2026-12-17 — v1.8.0: all white robot

* **User asked for a fully white robot.** Repainted the whole body: shell id 1 is now bright warm
  white `vec3(0.86, 0.855, 0.835)`; every formerly black part (lens housings and bezels, neck,
  pelvis, chest and back panels, core ring, all joints, boot soles, antenna stem and tip, ear,
  shoulder and knee bolts) is now cool pearl grey `vec3(0.66, 0.685, 0.72)` so the silhouette and
  joints still read through shading and AO. Removed the ochre emissive material and all ochre
  dots; the only colour left on the robot is the sage glow of the lens irises, pupils, chest
  light and smile, plus the near-black glass lens domes.
* **Lighting retuned for white:** key `vec3(1.0, 0.90, 0.78) * 1.48`, fill
  `vec3(0.50, 0.60, 0.56) * 0.58`, rim `vec3(0.82, 0.56, 0.32) * 1.10`, plus lower pearl
  specular/env so the white shell stays soft instead of clipping.
* **Docs synced (agent friendly, rule 14):** `COLORS.md` robot palette, `README.md` hero
  bullet, `AGENTS.md` verify line, `llms.txt` and `llms-full.txt` hero descriptions now say all
  white with pearl joints and two lens eyes; `llms.txt` hero note also finally matches the two
  lens eyes, 360° orbit and tap wave (old text still mentioned one lens, speaker port and pulse
  ring).

## 2026-12-17 — v1.7.1: fix inverted head and body follow direction

* **Bug:** in v1.7.0 the pointer-to-rotation mapping was inverted on both axes: pointer left/up
  produced a positive HUD yaw but rotated the face to screen right and downward, so the robot
  looked away from the cursor (user screenshot: cursor top-left, face right).
* **Fix:** flip the signs at the source in `main.js` GLSL: head `yaw = -u_look.x * 0.78`,
  `pitch = u_look.y * 0.38`, body `rot(-u_look.x * 0.24)`; the HUD now reports the visual
  direction (yaw positive = turning right, pitch positive = looking up). Nod dip stays negative.
  Eye pupils were already moving toward the cursor and are unchanged.
* **Verified with screenshots at 900x620:** pointer top-left (60,110) → HUD `YAW −39° · PITCH
  +13°`, face and pupils point screen-left and up; pointer bottom-right (850,560) → HUD `YAW
  +41° · PITCH −22°`, face and pupils point screen-right and down.

## 2026-12-17 — v1.7.0: robot tracks the cursor properly, better eyes and face; status wording

* **Cursor following fixed and strengthened.** Pointer tracking moved from a hero-only listener to
  a window `pointermove` listener with client coordinates converted against the canvas rect at
  draw time (no stale rect after scroll; the robot follows the pointer anywhere over the page
  while the hero is on screen, and leaves to the idle scan only when the pointer leaves the
  window). Full-range mapping: ±1 across the canvas width and height, smoothing gain raised to
  `1 - exp(-dt*7)`. Gains raised: head yaw ±0.74 rad (~42°), pitch ±0.36 rad, body yaw ±0.22
  rad; camera parallax reduced to 0.09 so the robot itself does the turning. HUD multipliers
  updated to match. Pupils and iris rings shift up to 0.058 / 0.018 with the look vector,
  clamped to unit length, on both eyes in the same screen direction.
* **Robot face and shell polish.** The two lens eyes are now much more forward facing (tilt
  0.22 rad instead of 0.42) and slightly larger (housing 0.134, bezel 0.132, glass 0.106, iris
  ring 0.060, pupil 0.026), so it looks straight at you and reads the look direction clearly.
  Added a dark torus framing the chest core light and small ochre shoulder bolts; kept the back
  plate, panel grooves, smile, centred antenna, orbit and wave.
* **Status wording.** Replaced "open to internships" with **`[ open to product-driven work ]`**
  in the hero, footer, meta/OG descriptions, JSON-LD `seeks` and descriptions, about bio,
  `llms.txt`, `llms-full.txt` and README (no "internship" or "job" wording left in current
  copy; old log entries are historical and unchanged).

## 2026-12-16 — v1.6.2: robot sharpness restored (native resolution baseline)

* **Why:** v1.6.0's 0.62x internal canvas (dropping to 0.36x) looked blurry on desktop.
* **Resolution policy:** internal canvas = CSS pixels × min(DPR, 1.5), capped by a pixel budget
  (1.5M desktop, 0.95M portrait). On a 1440x900 DPR 1 screen that is 1425x900 native (was
  884x558). Adaptive scaling only flexes between 0.82x and 1.12x of that baseline; if the frame
  time is still above ~28 ms at 0.82x, the renderer throttles to ~32 fps instead of going any
  blurrier. Fast GPUs can climb to 1.12x (slight supersample).
* **Shader cost cuts to pay for it:** 64 march steps, 8 shadow steps, 3 AO taps, 3 head groove
  tori instead of 5, ears and legs mirrored with `abs(x)` (one evaluation per side instead of
  two), same visual design. Tried a soft-alpha silhouette (partial coverage where the march
  stops near the surface) but it made interior pixels semi-transparent and ghosted on the
  software rasterizer, so hits are opaque again with the original tight hit epsilon.

## 2026-12-16 — v1.6.0: sunset studio backdrop, smoother raymarcher, symmetric eyes, orbit to 360°, no bloom burst

* **Landing background**: `.hero` now has `background-image: url('assets/room.svg')` (cover,
  center 58%) under a `.hero::before` readability scrim (left dark gradient + top/bottom fade).
  The reference image from chat is not exposed as a file on disk, so an original vector version
  of the same scene was drawn: sunset sky and skyline through big windows, desk with red lamp,
  red chair, teal sofa, rug, plants, bookshelf, hanging lantern, warm floor spill. Replacing
  `assets/room.svg` (or the CSS URL) with a real photo swaps it with no other change. The
  previous `.hero.no-gl::before` glow moved to `::after`; `#scope` and overlays re-layered.
* **Lag fixed**: the raymarcher was drawing ~2M pixels per frame at full CSS/DPR resolution.
  Now the canvas renders at a reduced internal resolution: base 0.62x desktop (0.95x portrait),
  with adaptive scaling every 45 frames from an EMA of frame time (down to 0.36x, up to 0.8x;
  portrait 0.5x–1.15x), DPR independent and CSS-upscaled. Shader cost also cut: 60 march steps,
  12 shadow steps, 4 AO taps, transparent canvas with early miss exit. Still raw WebGL/GLSL.
* **Click bloom removed**: deleted the expanding pulse ring (id 6 torus), the flare multipliers on
  emissive accents and the old speaker port. Click/tap now only nods the head and waves the
  right arm.
* **Symmetric face**: two matching camera lens eyes (mirrored housing, bezel, glass, sage iris
  ring and pupil) replace the single lens + speaker; pupils move toward the pointer on both
  eyes; small centred sage smile; antenna centred on top. Added a dark back plate on the torso
  so the rear view reads well.
* **True 3D orbit**: dragging the hero rotates the whole robot around Y (unbounded, with release
  inertia) and tilts camera pitch ±0.5 rad via `u_orbit` inside `map()`. Head/body tracking and
  the arm wave still work; while dragging, optics settle forward. Pointer capture keeps drags
  alive outside the hero. Hints added: "Drag the robot to rotate" in the hero foot and a phone
  hint "drag the robot to spin it, tap it to make it wave".

## 2026-12-16 — v1.5.0: white/black robot C-01, cool studio backdrop, mobile headspace, content trim

* **Robot redesigned to match the user's reference sketch (white and black robot, big sphere
  head).** SDF scene rebuilt in GLSL: big sphere head (radius 0.40) with carved panel grooves
  (latitude tori at ±0.215, equator, two great circles), side ear discs with dark rims and ochre
  bolts, antenna with swaying stem and ochre tip, one large camera lens eye on the right front
  (dark housing cylinder + bezel torus + glossy black glass dome + sage iris ring + moving sage
  pupil), round speaker port on the left with a sage ring, armoured white torso with dark chest
  panel and sage chest light, dark neck and pelvis, jointed arms with dark shoulder/elbow/wrist/
  palm joints and white claw fingers, chunky legs with dark hips, knees (ochre bolts), ankles,
  white boots and dark soles. Palette: off-white shell `vec3(0.60,0.585,0.545)`, black gunmetal
  dark parts `vec3(0.024,0.026,0.026)`, black glass, sage/ochre emissive accents. Studio key,
  fill, rim lights, soft shadows, AO, fresnel env reflection, filmic tone map + gamma.
* **Follows the cursor strongly:** head yaw ±0.62 rad, pitch ±0.30 rad and body yaw ±0.16 rad
  follow the smoothed pointer; the lens pupil and iris shift inside the glass; camera sways
  slightly. Idle slow scan when the pointer leaves. Click fires a pulse ring, accent flare and
  raises the right arm to wave for 1.5 s (`u_wave`, rotated about the shoulder in the shader).
* **Cool studio backdrop (replaces warm brown halo).** Hero shader BGL is linear `#0a0b0d` with
  a cool light pool, quiet floor gradient and faint sage tint; page base tokens moved to a
  cool graphite palette (`--bg #0a0b0d`, `--bg2 #101319`, `--ink #e9e8e4`, `--muted #8b9199`,
  `--line #1a1e25`, `--line2 #282e38`). theme-color and favicon tile updated to `#0a0b0d`.
  `no-gl` fallback glow is now cool ink and sage, not ochre.
* **Mobile / tablet headspace removed.** Portrait phones and tablets (≤900px, or portrait
  ≤1024px) get `min-height: 0` and start content at 2.3rem from the top; phones in portrait
  reserve a 13.75rem standing band for the robot between the buttons and the ticker (compact
  view scale 3.45, centre -0.34). Tablet portrait (e.g. 768x944) uses the side layout with a
  491px hero and no dead space above the fold.
* **"This Portfolio" removed from Things I've Built** (now five projects): P.06 card removed
  from `index.html`, `projects/portfolio.html` deleted, sitemap entry removed, mini-os-kernel
  next link now points to P.01, public projects stat 5, "five projects" link copy, JSON-LD
  ItemList trimmed to 5. `llms.txt` lists the 5 projects plus a separate "Hero animation"
  note; `llms-full.txt` P.06 section removed and site map updated.
* **Leadership list trimmed:** Student Council removed; JYC / JP Youth Club naming replaced
  with **Jaypee Youth Club** (management club of the college). Applied to the Why section
  strip, bench Event management note, JSON-LD `memberOf`, `llms.txt`, `llms-full.txt`, README.
  Remaining roles: Head of CICR, Management Head of the Dronotics Club, Jaypee Youth Club.

## 2026-12-16 — v1.4.0: raymarched 3D robot hero, honest student profile, security hardening

* **Hero replaced again (user feedback: the IK arm looked cheap and forced).** Now **C-01**, a
  raymarched 3D robot in a single GLSL fragment shader: rounded graphite head, glossy black
  visor, mint emissive eyes that track the pointer and blink on two timers, small smile,
  antenna with swaying tip, ear discs, collar ring, chest core. Studio lighting (warm key with
  soft shadows, cool fill, ochre rim), 5-tap ambient occlusion, fresnel environment reflection,
  filmic tone map and gamma. Pointer moves the optics (head yaw/pitch, pupil offsets, slight
  camera parallax); click triggers a head nod, an eye/accent flare and an expanding 3D pulse
  ring. Idle: gentle float and slow look-around. Wide layout puts it in the right half, medium
  aspect recenters, portrait makes it peek up from the low band under the CTAs. Opaque canvas
  painted with linear `#0b0d0c` so it blends with the flat page. Bounding-sphere early out;
  rays outside exit at once; DPR capped at 1.25 (0.82 on portrait); renders only while the hero
  is visible; reduced motion draws one still frame; `no-gl` CSS glow fallback kept. HUD now
  reads optics yaw/pitch. Old IK/network shader and uniforms removed.
* **Truthful student profile (user: third year B.Tech, 6th semester, no industry experience).**
  Hero lede, about bio, titles/meta rewritten for a third year engineering student. Status
  becomes `[ open to internships ]` (hero + footer + JSON-LD `seeks`). Stats replaced with
  true numbers: Focus areas 04, Public projects 06 (five repos plus this site), Year of study
  03 (B.Tech, 6th semester). Work title now "Things I've built". Why hire me lede and card 01
  reworded to learning/building end to end; card 04 keeps the real club roles. Typist phrases
  no longer imply a job. JSON-LD `jobTitle` = Engineering Student; `llms.txt`, `llms-full.txt`
  and README now state education, "student projects only, no industry experience yet" and
  seeking internships.
* **Security and privacy hardening (see `SECURITY.md`).**
  * Fonts (Fraunces, IBM Plex Mono, latin subsets) downloaded to `assets/fonts/*.woff2` and
    declared with `@font-face` in `style.css`; all Google Fonts links removed. Zero third party
    requests at runtime now.
  * Strict CSP meta on all 7 pages (`default-src 'none'; script-src 'self'; style-src 'self'
    'unsafe-inline'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none';
    upgrade-insecure-requests`) plus referrer meta `strict-origin-when-cross-origin`.
  * Every `target="_blank"` link upgraded to `rel="noopener noreferrer"` (38 links).
  * Added `.well-known/security.txt` (RFC 9116), `.nojekyll` (so dotfiles are served raw),
    `SECURITY.md` (assets, boundaries, controls, check results, residual GitHub Pages limits),
    AGENTS rule 15 (security baseline). `main.js` has no dangerous sinks (checked).
  * Strix pentest attempt (`strix -t . -m quick -n`) could not run: Docker daemon unavailable
    and no LLM key configured. Manual and tool based review done instead and recorded.

## 2026-12-16 — v1.3.0: "Why you should hire me" section

* Added section `05 / Why hire me` between Bench and Contact (Contact back to 06, rail gains
  "Why me", nav observer list updated). Structure: serif lede plus a 2x2 grid of four cards
  (collapses to one column at ≤760px), each with an accent number, serif title, short body and
  a mono link to proof on the site.
* Four reasons: (01) covers the whole stack, links to Work; (02) measures honestly, links to
  the P.04 honest negative result; (03) makes hard ideas easy to use, links to the P.01 plain
  words page; (04) owns outcomes and brings people along, links to Contact. Reason 02 reuses
  real numbers from the project READMEs (about 20× slower packed inference, 0.0000 SceneDiff
  AP), so the section stays evidence backed instead of fluff.
* **Leadership strip** below the cards (`.why-roles` / `.role-list`, two columns, one column at
  ≤760px): Head of CICR (Creative and Innovation Cell in Robotics); Management Head, Dronotics
  Club (the drones club); Student Council; JYC · JP Youth Club (Jaypee Youth Club, the college
  management club). Card 04 also names the CICR and Dronotics roles. Bench Human skills gains
  Leadership and Event management rows. JSON-LD Person gains `memberOf` entries for all four
  organisations and extra `knowsAbout` terms.
* Synced `llms.txt` and `llms-full.txt` (new "Why hire me" content, sections renumbered, leadership
  roles added to profile, skills and Why sections) per AGENTS.md rule 14. JSON-LD on the home
  page already covers the whole page semantically.

## 2026-12-16 — v1.2.0: robot arm hero, no grid, no timeline, human skills, agent friendly

* **Removed the background grid**: `.grid-bg` element, CSS and JS parallax are gone (looked
  generic). Project cover grid pattern replaced with a soft radial tint. Flat `--bg` background.
* **New hero: the sine wave is replaced by a robotics instrument.** JS solves two link inverse
  kinematics (elbow up, clamped to the reach annulus) toward the pointer or a slow idle patrol;
  uniforms carry 6 segments, 3 joints, reach radius, an 8 point end effector trail and 9 network
  nodes. GLSL draws the arm, joints, flowing conduit dashes, gripper, trail, target reticle,
  dashed reach arcs with ticks, a 3-4-2 policy network firing pulses (wide layout only) and
  click pulse rings. Region fade keeps the copy column clear; portrait layout shrinks the arm
  into the low band and hides the network. A mono HUD in the hero foot shows live joint angles.
  Still raw WebGL GLSL, still renders only while onscreen, still one static frame under
  reduced motion, CSS glow fallback kept.
* **Removed Signal history / timeline**: section, rail link, CSS, JS scroll draw and observer
  entry removed; Contact is now section 05. Reason: user said the timeline content was wrong.
* **Bench**: added `n8n automation` row (Forward Deployed) and a full width `05 Human skills`
  group: accountability, responsibility, taking ownership, public speaking, technical
  communication, mentoring, collaboration, customer empathy, adaptability, time management.
* **Agent friendly**: JSON-LD on every page (`ProfilePage` + `Person` + `WebSite` + `ItemList`
  on index; `SoftwareSourceCode` on project pages), canonical URLs, author and robots meta,
  `robots.txt` explicitly allowing AI crawlers, `sitemap.xml`, `llms.txt` and `llms-full.txt`
  (complete readable site text). All facts remain real HTML text. `llms.txt` intentionally
  omits the still unverified placeholder stats so agents never repeat them as fact.

## 2026-12-16 — v1.1.1: responsive pass (phone, tablet, desktop)

* Fluid type: hero name min 3.6rem (3.45rem at ≤360px) so 320px phones never clip; section and
  contact titles lowered at the small end. Hero uses `100vh` then `100svh`.
* Touch: `(hover: none)` or ≤640px turns the hover spec sheet into a static block inside the
  cover, so Problem / Approach / Stack are readable without hover. Hover only effects (cover
  dim, scanner) are gated behind `@media (hover: hover)`.
* Rail on ≤900px: tighter pill with padded links (≈ 30px tap targets) and 8px dots.
* Short landscape (≤600px height): compressed hero paddings, name sized by `min(15vw, 23vh)`,
  scroll cue hidden. Big monitors (≥1700px): `--maxw: 96rem`, body 16px.
* Coarse pointer tap targets enlarged (toggles, magnet, footer links, papers).
* Project pages: `.proj-sec > * { min-width: 0 }` and `.papers .pm` no longer `nowrap`; this
  fixes a 10px overflow at 320px caused by the paper meta line forcing the grid track wide.
* Added `<meta name="color-scheme" content="dark">` to all pages.
* Verified: 35 page × width checks (320, 375, 768, 1024, 1440) zero horizontal overflow, plus
  1920 / 2560 / 844x390 checks; zero console errors.

## 2026-12-16 — v1.1.0: muted palette, new motion, real projects, project pages

* **Palette (no neon):** replaced bright accents with muted earth tones: `--ochre #d4a15f` (was amber),
  `--sage #9cbd9f` (was green), `--heather #b1a3c6` (was violet), `--clay #cd8a72` (was coral).
  Removed accent coloured glows (`box-shadow` on active rail dot, `drop-shadow` on timeline trace),
  softened shader brightness/bloom. `data-accent` values are now `ochre / sage / heather / clay`.
* **Copy rule:** no `-`, `–` or `—` in visible text. Rewrote title/meta, hero, cards, bench,
  timeline and footer copy accordingly. Negative numbers use the Unicode minus `−`.
  Status dots (hero + footer) removed; replaced with plain `[ open to work ]` text.
* **Hero shader:** added text safe zone (`u_mode`: wide screens dim the left copy column, portrait
  screens hang the wave in a low band under the controls), click pulse rings (`u_pulse`), and
  hero name pointer parallax (`--hx/--hy`).
* **New motion:** About typewriter line (`#nowText`, phrases in `main.js → initTypist`, pauses
  offscreen), scroll velocity ticker skew (ticker wrapped in `.ticker-wrap` to clip the bleed),
  fixed top scroll progress hairline, ghost section number parallax, project cover scanner
  sweep on hover. All transform/opacity, all inside the existing rAF scheduler.
* **Work section:** replaced placeholder projects with the five real GitHub repos
  (`ASR_1bit`, `ASR-1-bit-qwen-R2T2-approach`, `Schl-sselbild`, `Humanoid`,
  `Mini-OS-Kernel-Simulator`) plus this portfolio. Copy comes from each repo's README,
  including negative results. Card titles link to full breakdown pages.
* **Project pages:** six new pages in `projects/*.html` reusing `style.css` + `main.js`.
  Structure: plain words lede, The idea, How it works (steps), Stack, Results / status,
  Reading (real papers / docs links), next and back nav. No per page JS. `<noscript>` fallback
  keeps reveal content visible. Reason for separate pages (over inline expanders): shareable
  URLs, room for easy language explanations, stack, method and papers per project.
* **Contact:** email set to `gunjanp520@gmail.com`; LinkedIn and X links added.
* **Fix:** mobile horizontal overflow caused by ticker negative margins (wrapped + clipped).

## 2026-12-16 — Site built, verified, published

- Added `index.html`, `style.css`, `main.js` implementing the v1 design (see below).
- Added `README.md` for repo visitors.
- **Repo:** `https://github.com/Gunjan00001/Portfolio_01.git` (was empty). `main` branch.
- **Hosting choice:** GitHub Pages from `main` root. Reason: zero build step, zero cost, same
  three files served as-is. No GitHub Actions workflow needed.
- **Verification:** opened via local HTTP server in Chrome — desktop 1440×900, tablet/mobile
  375×812, reduced-motion emulation, scroll reveals, count-up, project tilt + spec overlay +
  Details expand/collapse (aria-expanded), copy-email toast, nav active + body accent morph,
  timeline stroke-dashoffset progress, zero console errors, no horizontal overflow at 375px.
  (file:// couldn't be driven by the automated browser relay, but the page makes no
  origin-restricted requests, so file:// works the same.)
- **Test-harness note:** occluded/background browser tabs throttle CSS transitions, so the
  Details expand appeared stuck in automation until frames were forced — not a page bug.

## 2026-12-16 — Initial build (v1)

### Stack
- **Plain HTML + CSS + vanilla JS, 3 files, no build step.** Deploy = drag-drop the folder to
  Netlify / GitHub Pages. Skipped: framework, SSR, npm, CMS, light-mode toggle.
- **Fonts:** Fraunces (display serif, variable) + IBM Plex Mono (body/labels), with system
  fallbacks. Only external requests besides files themselves.

### "Not AI-generated" direction
- Look: dark **engineering bench / oscilloscope** — midnight-green-black, blueprint grid, warm
  paper ink, mono lab-notebook voice, oversized editorial serif, section numbers as ghost glyphs.
- Deliberately absent: purple gradients, glassmorphism, emoji, progress bars, centered card
  grids, hero stock photo, "Passionate developer…" copy.
- Projects are illustrated with inline blueprint SVG motifs (arm, sim→real loop, vision boxes,
  RAG graph, gateway racks, telemetry trace) — no stock imagery.

### Animation engine ("low-level", no jank)
- **Raw WebGL + GLSL fragment shader** for hero oscilloscope (amber/violet-free glow, 3 traces
  pulled toward cursor, hotspot bloom, slow scanline). Rendered only while hero is visible.
- **One global rAF scheduler** (`wake()` / `tasks[]`), delta-time based, returns to sleep when
  nothing is busy. Hidden tab cancels rAF.
- CSS animations limited to `transform`/`opacity`. Compat only.
- Exponential-smoothed interpolation (`k = 1 - e^(-dt*rate)`) for cursor, tilt, magnet; no linear
  steps.
- Timeline signal trace: SVG `pathLength=1` + `stroke-dashoffset` updated from scroll-dirty flag
  inside the shared rAF frame (no separate scroll rAF).
- Skipped: WASM/Rust, three.js, GSAP. No payoff for this page; adds a toolchain.

### Behavior choices
- Custom cursor is an accent ring + dot **alongside** the native cursor (native stays for
  usability). Disabled on touch and reduced-motion.
- Project cards: hover reveals spec overlay (problem / approach / stack); "Details +" button
  expands outcome + links inline (grid-rows 0fr→1fr). Keyboard focus reveals overlay too.
- Nav: left rail on desktop (labels on hover/active), bottom pill on ≤900px.
- Scroll-linked accent: body `--accent` morphs per section via `@property` transition;
  sections also color themselves statically via `data-accent` so no-JS still looks right.
- Hero name "Gunjan" inferred from workspace path — **placeholder until resume is uploaded**.
- All project/person details are marked `<!-- TODO: resume -->` in `index.html`.

### Verification
- Tested by opening `index.html` in a browser at 1440 / 768 / 375 widths; console clean.
