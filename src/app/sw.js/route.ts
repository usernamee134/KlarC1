import { readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { BASE_PATH } from '@/lib/base-path';
import { viewPaths } from '@/lib/views';

export const dynamic = 'force-static';

/** Changes on every build, so a deploy installs a fresh app shell and drops the old one. */
const VERSION = Date.now().toString(36);

/**
 * Service worker, served as `/sw.js`. Offline the app opens from the cache:
 * - pages: network first, cache when offline (always fresh online);
 * - `_next/static` (hashed, immutable): all of it cached on install — lazy screens (`dynamic()`) are not in the HTML;
 * - audio and word pictures: cached the first time they are used (128 MB is too much to fetch upfront);
 * - everything not from this site (AI check, sync) goes straight to the network, except Google Fonts.
 */
const source = (base: string, version: string, pages: string[], statics: string[]) => `'use strict';
const BASE = ${JSON.stringify(base)};
const SHELL = 'klar-shell-' + ${JSON.stringify(version)};
const MEDIA = 'klar-media-v1';
const PAGES = ${JSON.stringify(pages)};
const STATIC = ${JSON.stringify(statics)};
const EXTRA = ['/manifest.webmanifest', '/audio/manifest.json', '/icon/192', '/icon/512', '/icon-maskable', '/apple-icon'].map(p => BASE + p);
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    const assets = new Set([...EXTRA, ...STATIC]);
    for (const page of PAGES) {
      try {
        const res = await fetch(page, { cache: 'no-store' });
        if (!res.ok) continue;
        await cache.put(page, res);
      } catch {}
    }
    await Promise.all([...assets].map(url => cache.add(url).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('klar-shell-') && key !== SHELL) await caches.delete(key);
    await self.clients.claim();
  })());
});

/** A page URL → the cached copy of that screen (without query or hash). */
const pageKey = url => { let p = url.pathname; if (!p.endsWith('/')) p += '/'; return p; };

async function page(request) {
  const cache = await caches.open(SHELL);
  const key = pageKey(new URL(request.url));
  try {
    const res = await fetch(request);
    if (res.ok) cache.put(key, res.clone());
    return res;
  } catch {
    return (await cache.match(key)) || (await cache.match(BASE + '/')) || Response.error();
  }
}

async function cacheFirst(request, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok || res.type === 'opaque') cache.put(request, res.clone());
  return res;
}

async function staleWhileRevalidate(request, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(request);
  const fresh = fetch(request).then(res => { if (res.ok || res.type === 'opaque') cache.put(request, res.clone()); return res; });
  if (hit) { fresh.catch(() => {}); return hit; }
  return fresh;
}

/** Audio: Safari asks for byte ranges, so a cached file is answered with 206 Partial Content. */
async function audio(request) {
  const cache = await caches.open(MEDIA);
  const url = request.url.split('?')[0];
  const hit = await cache.match(url);
  const range = request.headers.get('range');
  if (!hit) {
    if (!range) return cacheFirst(request, MEDIA);
    // Play from the network now, keep the whole file for next time.
    fetch(url).then(res => { if (res.ok) cache.put(url, res); }).catch(() => {});
    return fetch(request);
  }
  if (!range) return hit;
  const body = await hit.arrayBuffer();
  const m = /bytes=(\\d*)-(\\d*)/.exec(range);
  let start = m && m[1] ? Number(m[1]) : 0;
  let end = m && m[2] ? Number(m[2]) : body.byteLength - 1;
  if (m && !m[1] && m[2]) { start = Math.max(0, body.byteLength - Number(m[2])); end = body.byteLength - 1; }
  end = Math.min(end, body.byteLength - 1);
  if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + body.byteLength } });
  return new Response(body.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg',
    'Content-Range': 'bytes ' + start + '-' + end + '/' + body.byteLength,
    'Content-Length': String(end - start + 1),
    'Accept-Ranges': 'bytes',
  } });
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    if (FONT_HOSTS.includes(url.hostname)) event.respondWith(staleWhileRevalidate(request, MEDIA));
    return;
  }
  if (!url.pathname.startsWith(BASE + '/')) return;
  const path = url.pathname.slice(BASE.length);
  if (request.mode === 'navigate') event.respondWith(page(request));
  else if (path.startsWith('/_next/static/')) event.respondWith(cacheFirst(request, SHELL));
  else if (path.startsWith('/audio/') && path.endsWith('.mp3')) event.respondWith(audio(request));
  else if (path.startsWith('/words/')) event.respondWith(cacheFirst(request, MEDIA));
  else event.respondWith(staleWhileRevalidate(request, SHELL));
});
`;

/** Every built client file (`.next/static` → `/_next/static/…`); read at build time. */
function staticFiles(): string[] {
  const root = join(process.cwd(), '.next', 'static');
  try {
    return readdirSync(root, { recursive: true, withFileTypes: true })
      .filter(f => f.isFile())
      .map(f => BASE_PATH + '/_next/static/' + relative(root, join(f.parentPath, f.name)).split(sep).join('/'));
  } catch { return []; }
}

export function GET() {
  const pages = Object.values(viewPaths).map(p => BASE_PATH + p);
  return new Response(source(BASE_PATH, VERSION, pages, staticFiles()), {
    headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-cache' },
  });
}
