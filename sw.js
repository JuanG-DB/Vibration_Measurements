// Service worker: permite usar el programa sin conexión una vez instalado.
// La página se pide primero a la red (así siempre se usa la última versión publicada)
// y, si no hay conexión, se sirve la copia guardada.
const CACHE = 'medidas-vibraciones-v1.4';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/mv-192.png', './icons/mv-512.png', './icons/mv-maskable-512.png', './icons/mv-180.png', './icons/mv.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin){
    // tipos de letra de Google: de la caché si ya se descargaron
    if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(caches.open(CACHE).then(c => c.match(req).then(r => r || fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => r))));
    return;
  }
  e.respondWith(fetch(req).then(res => { if (res.ok){ const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return res; }).catch(() => caches.match(req, {ignoreSearch:true}).then(r => r || caches.match('./index.html'))));
});
