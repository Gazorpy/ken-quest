// Ken Quest offline cache: app shell first, then fonts and the game's own files as they are fetched.
const CACHE = 'kenquest-v5';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // map tiles and other outside requests go straight to the network, so the cache never fills up with streets
  const host = new URL(e.request.url).hostname;
  if (host !== location.hostname && !/^fonts\.(googleapis|gstatic)\.com$/.test(host)) return;
  const isPage = e.request.mode === 'navigate';
  e.respondWith(
    (isPage
      // pages: try the network for updates, fall back to the cached game when offline
      ? fetch(e.request).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp)); return res; })
          .catch(() => caches.match('./index.html'))
      : caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
          if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
          return res;
        })))
  );
});
