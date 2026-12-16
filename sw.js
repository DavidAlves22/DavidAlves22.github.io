// Service worker do portal: o que torna o David Games instalável. A rede vem primeiro (sempre a versão mais nova);
// se estiver sem internet, mostra a última cópia da página. Vídeos grandes não são guardados.
const CACHE = 'david-games-v1';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'index.html', 'icones/icone.svg'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin || /\.webm$/.test(req.url)) return;
  e.respondWith(fetch(req).then(res => { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); return res; }).catch(() => caches.match(req)));
});
