// The build supplies offline.version and offline.html in sw.js.
const prefix = 'bongoponji-offline-';
const current = prefix + offline.version;
const files = ['/icon-192.png', '/downloads/bangladesh-calendar-2027.pdf'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const storage = await caches.open(current);
    await storage.addAll(files.map(path => new Request(path, {
      credentials: 'omit', cache: 'reload', redirect: 'error', referrerPolicy: 'no-referrer',
    })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== current)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (files.includes(url.pathname) && !url.search && !request.headers.has('range')) {
    event.respondWith(caches.match(request, { cacheName: current }).then(hit => hit || fetch(request)));
    return;
  }
  // No HTML snapshots, query keys, embedded widgets, feeds or personal tool responses.
  if (request.mode !== 'navigate' || request.destination !== 'document' ||
      url.pathname.startsWith('/widgets/embed') || /\.[^/]+$/.test(url.pathname)) return;
  event.respondWith(fetch(request, { cache: 'no-store' }).catch(() => new Response(offline.html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'none'",
    },
  })));
});
