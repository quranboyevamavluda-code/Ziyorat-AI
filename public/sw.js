// Ziyorat AI service worker: oflayn kesh.
// Ilova fayllari — avval internetdan (yangi versiya darhol), internet bo'lmasa keshdan.
// Kutubxonalar va rasmlar — avval keshdan (tez), orqada yangilanadi.
const CACHE = 'ziyorat-ai-v12';
const CORE = ['./', './index.html', './app.js', './auth.js', './call.js', './kb.json', './logo.svg', './vendor/leaflet/leaflet.js', './vendor/leaflet/leaflet.css', './vendor/qrcode/qrcode.js', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const put = (req, res) => { if (res && res.status === 200 && (res.type === 'basic' || res.type === 'cors')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.pathname.startsWith('/api/')) return;
  const staticAsset = url.origin !== location.origin || url.pathname.includes('/vendor/') || /\.(png|svg|jpg|webp|woff2?)$/.test(url.pathname);
  if (staticAsset) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => put(e.request, r))));
    return;
  }
  e.respondWith(fetch(e.request).then(r => put(e.request, r)).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html'))));
});
