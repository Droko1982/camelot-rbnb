// Service worker de Hotel Camelot Armenia (generado por scripts/build.mjs). Versión ccf2f5f24d
const CACHE = 'camelot-ccf2f5f24d';
const CORE = ["/","/css/styles.css?v=8c1a6407","/js/app.js?v=0d8b1362","/js/theme.js?v=333404e2","/assets/fonts/cormorant-latin.woff2","/assets/fonts/manrope-latin.woff2","/assets/icons/favicon.svg","/404.html"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(r, copy)); return res; })
      .catch(() => caches.match(r).then((m) => m || caches.match('/'))));
    return;
  }
  e.respondWith(caches.match(r).then((m) => m || fetch(r).then((res) => { if (res.ok && /\/(assets|css|js)\//.test(r.url)) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(r, copy)); } return res; })));
});
