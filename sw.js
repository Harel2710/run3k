// Offline support. The page itself loads network-first (so the home-screen app always gets the latest version
// when online, and falls back to the cached copy offline); icons and other files are served from the cache.
const CACHE = 'run3k-v10';
const SHELL = ['./', './index.html', './seed.json', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const isPage = (req, url) => req.mode === 'navigate' ||
  (url.origin === self.location.origin && (url.pathname.endsWith('/') || /\.(html|json|webmanifest)$/.test(url.pathname)));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);

  if (isPage(e.request, url)) {
    // Network-first, revalidating past the browser's HTTP cache; give up after 4 s and use the cached copy.
    e.respondWith(caches.open(CACHE).then(async cache => {
      const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 4000);
      try {
        const res = await fetch(url.href, { cache: 'no-cache', signal: ctrl.signal });
        clearTimeout(timer);
        if (res.ok) cache.put(url.pathname.endsWith('/') ? './' : e.request, res.clone());
        return res;
      } catch {
        clearTimeout(timer);
        return (await cache.match(e.request, { ignoreSearch: true })) ||
          (e.request.mode === 'navigate' && (await cache.match('./'))) || Response.error();
      }
    }));
    return;
  }

  // Everything else: answer from cache at once, refresh the cache from the network.
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(e.request, res.clone());
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
