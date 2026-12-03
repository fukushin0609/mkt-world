// Increment VERSION whenever application files change. Saves are not stored here.
const VERSION = 'v1.0.0';
const PREFIX = 'mkt-world:' + self.registration.scope + ':';
const CACHE = PREFIX + VERSION;
const SHELL = ['./index.html','./styles.css','./pwa.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png'];
const allowed = new Set(SHELL.map(path => new URL(path,self.registration.scope).href));
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL))));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) if(name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url), scope = new URL(self.registration.scope);
  if (req.mode === 'navigate' && url.origin === scope.origin && url.pathname.startsWith(scope.pathname)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match('./index.html')) || fetch(req))); return;
  }
  if (allowed.has(url.href)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(req)) || fetch(req))); return;
  }
  // Optional Leaflet libraries; do not cache location-based map tiles.
  if (url.origin === 'https://unpkg.com' && /^\/leaflet@1\.9\.4\/dist\/leaflet\.(js|css)$/.test(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE), hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) await cache.put(req,res.clone());
      return res;
    })());
  }
});
