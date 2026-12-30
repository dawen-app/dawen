const CACHE = 'dawen-v31';
const FILES = ['./', 'index.html', 'manifest-ar.webmanifest', 'manifest-en.webmanifest',
  'icons/icon-ar-192.png', 'icons/icon-ar-512.png', 'icons/icon-en-192.png', 'icons/icon-en-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || /lex-huge/.test(e.request.url)) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match('index.html'))));
});
