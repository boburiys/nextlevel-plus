// Offline cache. Pages, scripts and styles: network first, so a page and its CSS/JS always come from the
// same deploy (cache-first CSS once paired a new page with an old stylesheet). Cache only when offline.
// Fonts, vendor libs and icons rarely change: served from cache instantly, refreshed in the background.
const CACHE = 'next-level-v74';
const ASSETS = ['./', './index.html', './scores.html', './common.css', './common.js', './curriculum.js', './seed.js', './bank.js', './seated.js', './grammar.js', './words.js', './curriculum2.js', './seed2.js', './grammar2.js', './words2.js', './curriculum3.js', './seed3.js', './grammar3.js', './words3.js', './curriculum4.js', './seed4.js', './grammar4.js', './words4.js', './gbook.js', './studio.js', './studio1.js', './studio2.js', './studio3.js', './studio4.js', './level.js', './profiles.js', './planners.js', './planstyles.js', './kit.js', './deck.js', './defs.js', './defs2.js', './docs.js', './tick.js', './sync.js', './feedback.js', './ts-rules.js', './teststudio.js', './sx-draw.js', './science.js', './sci-1.js', './sci-2.js', './sci-3.js', './sci-x1.js', './sci-x2.js', './sci-x3.js', './g3-1.js', './g3-2.js', './g3-3.js', './g3-x1.js', './g3-x2.js', './g3-x3.js', './vendor/supabase.js', './hw.html', './manifest.json', './icon-192.png', './icon-512.png',
  './fonts/patrick-hand.woff2', './fonts/roboto-slab.woff2', './fonts/quicksand.woff2', './vendor/html2canvas.min.js', './vendor/jspdf.umd.min.js', './world.js', './islands.js', './glb.js', './models/house_cottage.glb', './models/house_family.glb', './models/house_townhouse.glb', './models/house_timber.glb', './village.js', './lowpoly.js', './vendor/three/three.module.min.js', './vendor/three/addons/RoundedBoxGeometry.js', './vendor/three/addons/RoomEnvironment.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    const url = new URL(e.request.url); url.search = ''; url.hash = '';
    const key = url.pathname.endsWith('/') ? url.href + 'index.html' : url.href;
    e.respondWith(
      fetch(e.request)
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return res; })
        .catch(() => caches.match(key).then(r => r || caches.match('./index.html')))
    );
    return;
  }
  const path = new URL(e.request.url).pathname;
  if (/\.(css|js|json)$/.test(path) && !path.includes('/vendor/')) {
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' })
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return res; })
        .catch(() => caches.match(e.request, { ignoreSearch: true }))
    );
    return;
  }
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const cached = await cache.match(e.request, { ignoreSearch: true });
      const network = fetch(e.request)
        .then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; })
        .catch(() => cached);
      return cached || network;
    })
  );
});
