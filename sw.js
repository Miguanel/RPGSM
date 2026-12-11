/* RPG - SM: pamięć podręczna, żeby narzędzie działało też bez internetu.
   Po każdej zmianie plików podbij numer wersji poniżej. */
const V = 'rpgsm-v3';
const APP = ['Karty-graczy.html', 'Losowanie.html', 'manifest.webmanifest',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png',
  'screens/karty.webp', 'screens/losowanie.webp', 'screens/karty-tel.webp', 'screens/losowanie-tel.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(APP)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const same = u.origin === location.origin;
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!same && !font) return;
  // Strony: najpierw sieć (świeża wersja), bez sieci kopia z pamięci
  if (r.mode === 'navigate' || (same && /\.html?$|\/$/.test(u.pathname))) {
    e.respondWith(fetch(r).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('Karty-graczy.html'))));
    return;
  }
  // Reszta (ikony, czcionki): najpierw pamięć
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
    return res;
  })));
});
