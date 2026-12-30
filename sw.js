// Service worker do Pathonaut: guarda o app no aparelho para abrir sem internet.
const CACHE = 'pathonaut-d0f19ca56b';
const ASSETS = ["./", "./apoio.js", "./apple-touch-icon.png", "./atkinson-400.woff2", "./atkinson-700.woff2", "./banco-po.js", "./banco.js", "./bases-imuno.js", "./casos.js", "./etapas.js", "./favicon-48.png", "./fontes-licenca.txt", "./icon-192.png", "./icon-512.png", "./imunologia.js", "./index.html", "./macro-tecnica.js", "./macroguia.js", "./manifest.webmanifest", "./pato.js", "./pista.js", "./r1plus.js", "./revisao.js", "./rubik.woff2"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pathonaut-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const fonte = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !fonte) return;
  e.respondWith(caches.match(req, {ignoreSearch: url.origin === location.origin}).then(hit => {
    const rede = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));
    return hit || rede;
  }));
});
