const C = 'afisha-v1';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.add('/offline.html'))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const page = r.mode === 'navigate';
  if (!page && !u.pathname.startsWith('/_next/static/')) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(C).then(c => c.put(r, copy))); }
    return res;
  }).catch(async () => (await caches.match(r)) || (page ? caches.match('/offline.html') : Response.error())));
});
