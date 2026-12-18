/* ============================================================
   Gunjan portfolio — service worker cache with a 48 hour limit
   Rules:
   - Same-origin GET requests only. Never caches cross-origin or sw.js.
   - Cache-first while an entry is younger than MAX_AGE_MS (48 hours).
   - After 48 hours the entry is fetched fresh from the network and
     replaced; if the network fails the stale copy is served.
   - Bump CACHE (and the ?v= values below) on every release: installing the
     new worker precaches fresh files and deletes old caches, so updates
     go live on the next visit instead of waiting out the 48 hours.
   See docs/ARCHITECTURE.md section 7 and AGENTS.md rule 16.
   ============================================================ */
'use strict';

const CACHE = 'portfolio-1.14.0';
const MAX_AGE_MS = 48 * 60 * 60 * 1000; // 48 hour cache limit

// Precached shell: pages, styles, script, backdrop and self hosted fonts.
const PRECACHE = [
  './',
  'index.html',
  'projects/asr.html',
  'projects/schluesselbild.html',
  'projects/scene-change-3d.html',
  'projects/mini-os-kernel.html',
  'projects/cicr-inventory.html',
  'projects/amazon-ml-challenge.html',
  'style.css?v=1.14.0',
  'main.js?v=1.14.0',
  'assets/room.svg',
  'assets/fonts/fraunces-latin.woff2',
  'assets/fonts/fraunces-italic-latin.woff2',
  'assets/fonts/plex-mono-400-latin.woff2',
  'assets/fonts/plex-mono-500-latin.woff2',
  'assets/fonts/plex-mono-600-latin.woff2'
];

function stamp(res, now) {
  const headers = new Headers(res.headers);
  headers.set('x-sw-stored', String(now));
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

function isStaticAsset(pathname) {
  return /\.(css|js|mjs|svg|woff2?|png|jpe?g|webp|ico)$/.test(pathname);
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const now = Date.now();
    await Promise.all(PRECACHE.map(async url => {
      const res = await fetch(new Request(url, { cache: 'reload' }));
      if (!res.ok) throw new Error('precache failed: ' + url + ' ' + res.status);
      await cache.put(url, stamp(res, now));
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.indexOf('portfolio-') === 0 && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/sw.js')) return;
  const isNavigation = req.mode === 'navigate';
  if (!isNavigation && !isStaticAsset(url.pathname)) return;
  event.respondWith(handle(req, isNavigation, url));
});

async function handle(req, isNavigation, url) {
  const cache = await caches.open(CACHE);
  const now = Date.now();
  let cached = await cache.match(req);

  // Links like "about" or "./" normalise to the cached index.html copy
  if (!cached && isNavigation && (url.pathname === '/' || /\/$/.test(url.pathname))) {
    cached = await cache.match('index.html');
  }

  if (cached) {
    const stored = Number(cached.headers.get('x-sw-stored') || 0);
    const fresh = stored > 0 && (now - stored) < MAX_AGE_MS;
    if (fresh) return cached;

    // Older than 48 hours (or unstamped): refresh from the network, fall back to stale copy
    try {
      const res = await fetch(new Request(req, { cache: 'no-cache' }));
      if (res && res.ok) {
        await cache.put(req, stamp(res.clone(), now));
        return res;
      }
    } catch (err) { /* offline: serve the stale copy below */ }
    return cached;
  }

  try {
    const res = await fetch(req);
    if (res && res.ok && (isNavigation || isStaticAsset(url.pathname))) {
      await cache.put(req, stamp(res.clone(), now));
    }
    return res;
  } catch (err) {
    if (isNavigation) {
      const fallback = await cache.match('index.html');
      if (fallback) return fallback;
    }
    throw err;
  }
}
