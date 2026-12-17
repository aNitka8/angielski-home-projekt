/* Działanie bez internetu: zapamiętuje pliki aplikacji. Zapytania do AI nigdy nie są zapamiętywane. */
const CACHE = 'hp-english-0.23.0';
const FILES = ['./', 'index.html', 'js/czytnik.js', 'js/podroz.js', 'js/budowa.js', 'css/style.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'js/core.js', 'js/icons.js', 'js/rewards.js', 'js/data-situations.js', 'js/data-vocab.js', 'js/views-home.js', 'js/views-situations.js',
  'js/views-cards.js', 'js/checker.js', 'js/ai.js', 'js/free.js', 'js/views-chat.js', 'js/views-voice.js', 'js/views-progress.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
