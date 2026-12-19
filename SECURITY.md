# SECURITY.md

Security posture and the checks run on this portfolio (last reviewed 2026-12-19, release 1.19.0).

## What this site is

A static, read only portfolio hosted on GitHub Pages. There is no server code, no database, no
login, no form submission, no cookies, no analytics and no user supplied content stored or
rendered anywhere. The only JavaScript is `main.js`, a static file that reads no input from the
URL and writes only to fixed elements it created or that exist in the HTML.

## Assets and trust boundaries

| Asset | Notes |
|---|---|
| Page integrity | Content and links shown to recruiters and agents |
| Visitor privacy | No tracking; no third party requests after v1.4.0 (fonts self hosted) |
| Contact email | Public on purpose (`gunjanp520@gmail.com`); expect spam, no secret data sent to it |
| Repository | Source and docs on GitHub; nothing confidential lives here |

Boundaries: the visitor's browser loading static files from GitHub Pages; outbound links to
GitHub, LinkedIn, X, arXiv, Hugging Face, NIST, ISO and other references. No inbound data.

## Controls in place

* **Content Security Policy** (meta tag on all 6 HTML pages: home, four project pages and the branded 404, enforced in browsers):
  `default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:;
  font-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests`
  `'unsafe-inline'` for styles is required by inline `style` attributes and the `<noscript>`
  fallback; it is not needed nor granted for scripts. Verified in Chrome: no site resource blocked.
* **Referrer policy**: `<meta name="referrer" content="strict-origin-when-cross-origin">`.
* **Zero third party runtime requests**: Fraunces and IBM Plex Mono (latin subsets) are self
  hosted as woff2 in `assets/fonts/`; no CDN, no analytics, no remote scripts. This also removes
  Google Fonts from the privacy boundary.
* **External links**: every `target="_blank"` link carries `rel="noopener noreferrer"` (51 links).
* **No dangerous sinks**: `main.js` contains no `eval`, `new Function`, `innerHTML`, `outerHTML`,
  `insertAdjacentHTML`, `document.write`, `fetch`, `XMLHttpRequest`, `localStorage`,
  `sessionStorage`, `document.cookie` or `window.open`. Dynamic text is written with
  `textContent` only. No inline `on*` event attributes exist in any HTML page.
* **No secrets**: repository and full git history scanned for token and key patterns; none found.
  No `.env`, no credentials, no private keys tracked.
* **Transport**: GitHub Pages enforces HTTPS and sends `Strict-Transport-Security:
  max-age=31556952`; plain HTTP redirects with 301 to HTTPS; TLS verification passes. All
  `href` and `src` values are HTTPS, relative or `mailto:` (no mixed content).
* **Service worker cache (`sw.js`)**: registered only on HTTPS or localhost; caches same-origin
  GET responses only (cross-origin and `sw.js` itself are never cached), with a 48 hour maximum
  age per entry; nothing leaves the browser and no credentials/PII are involved. Allowed by CSP
  `worker-src 'self'`.
* **Responsible disclosure contact**: `.well-known/security.txt` (RFC 9116) points to the email
  above with an expiry of 2027-12-31. Bump the `Expires` date when it is within a year.
* **Root-hosted agent files:** `robots.txt`, `llms.txt`, `sitemap.xml` and `.well-known/security.txt`
  are served from the host root `https://gunjan00001.github.io/`; the site also ships a branded
  noindex `404.html`, a local Open Graph share card `assets/og.jpg`, and the public resume PDF
  `resume.pdf` (185 KB) linked from the contact socials and precached.
* **Public resume PDF:** `resume.pdf` is intentionally published at the owner's request and
  linked from the contact socials. It contains the phone number and email exactly as supplied in
  the resume; the site HTML does not print the phone number.
* **Agent facing files** (`llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml`, JSON-LD) are
  plain text or JSON without executable content.

## Checks run (2026-12-16)

| Check | Result |
|---|---|
| Secret pattern scan over working tree | Clean |
| Secret pattern scan over full git history (`git log -p --all`) | Clean |
| JS sink scan (`eval`, `innerHTML`, `document.write`, `fetch`, XHR, storage, cookies, `window.open`) | None found |
| Inline event handler scan in all HTML | None found |
| Insecure `http://` href or src scan | None found |
| `target="_blank"` without `noopener noreferrer` | None (all 51 links hardened) |
| CSP present on every page | Yes (6 of 6 HTML pages), tested in Chrome with zero site violations; `worker-src 'self'` allows the same-origin service worker |
| Service worker scope | Root scope, same-origin GET only, 16 precached entries, 48 h TTL expiry refresh verified |
| Third party requests at runtime | Zero (font files served from `assets/fonts/`) |
| Live headers `curl -sI https://gunjan00001.github.io/` | `Strict-Transport-Security: max-age=31556952`, `Content-Type: text/html; charset=utf-8`; HTTP to HTTPS 301 |
| TLS verification (`curl` ssl_verify_result) | 0 (valid), scheme https |
| Linked external references (arXiv, Hugging Face, ISO, NIST, GitHub, LinkedIn, X) | HTTPS only, opened with `noopener noreferrer` |
| Automated pentest with Strix (`strix -t . -m quick -n`) | Not run: Docker daemon not available on this machine and no LLM API key configured for the agent. Manual review above used instead. |

## Residual risks (accepted, GitHub Pages limits)

* GitHub Pages does not allow custom HTTP response headers, so `X-Content-Type-Options`,
  `X-Frame-Options` / `frame-ancestors`, `Permissions-Policy` and a header level CSP cannot be
  set. The meta CSP and referrer meta cover the browser enforced parts; there is nothing
  sensitive to frame or sniff on a static page with no state.
* `Access-Control-Allow-Origin: *` is GitHub Pages' default on public static files. Content is
  public and no credentials or cookies exist, so this exposes nothing.
* The email address is intentionally public. Do not send secrets over email.
* Personal facts (bio, numbers, projects) are maintained by hand; keep them truthful and in sync
  with the resume. Never publish private phone numbers or addresses in HTML here (the owner
  approved `resume.pdf` itself as public, which includes the resume phone number).
* Third party links are outside this site's control; they were verified at release time.

## Reporting

Email `gunjanp520@gmail.com` with the page, what you observed, and how to reproduce it. Please do
not open public issues for anything sensitive.
