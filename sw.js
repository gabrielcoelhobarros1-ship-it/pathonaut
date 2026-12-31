// Service worker do Pathonaut: guarda o app no aparelho para abrir sem internet.
const CACHE = 'pathonaut-9c41f7b2ae';
const ASSETS = ["./", "./apoio.js", "./apple-touch-icon.png", "./atkinson-400.woff2", "./atkinson-700.woff2", "./banco-po.js", "./banco.js", "./bases-imuno.js", "./casos.js", "./etapas.js", "./favicon-48.png", "./fontes-licenca.txt", "./foto-fant1.webp", "./foto-fcor1.webp", "./foto-fduo1.webp", "./foto-fduo2.webp", "./foto-ffgp1.webp", "./foto-ffgp2.webp", "./foto-fghp1.webp", "./foto-fhip1.webp", "./foto-fhip2.webp", "./foto-finv1.webp", "./foto-finv2.webp", "./foto-finv3.webp", "./foto-fmel.webp", "./foto-fnor1.webp", "./foto-fssl1.webp", "./foto-fssl2.webp", "./foto-fssl3.webp", "./foto-fssl4.webp", "./foto-fta1.webp", "./foto-fta2.webp", "./foto-fta3.webp", "./foto-ftsa.webp", "./foto-ftva1.webp", "./foto-ftva2.webp", "./foto-ftva3.webp", "./foto-fvil1.webp", "./foto-fvil2.webp", "./fotos-licenca.txt", "./fotos.js", "./icon-192.png", "./icon-512.png", "./imunologia.js", "./index.html", "./macro-tecnica.js", "./macroguia.js", "./manifest.webmanifest", "./pato.js", "./pista.js", "./polipos-desenho.js", "./polipos.js", "./r1plus.js", "./revisao.js", "./rubik.woff2"];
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
