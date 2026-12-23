/* As Crônicas dos Gatos das Sombras — service worker (offline/PWA)
   Publicação no GitHub Pages: copie este arquivo também para a RAIZ do
   repositório como sw.js (o jogo tenta registrar "sw.js" primeiro e
   "assets/sw.js" como reserva). Bump CACHE ao republicar. */
const CACHE = "gatos-das-sombras-v10";
const inAssets = /\/assets\/sw\.js$/.test(self.location.pathname);
const ROOT = inAssets ? "../" : "./";
const ASSETS = [
  ROOT + "index.html",
  ROOT + "assets/capa.webp",
  ROOT + "assets/retratos.webp",
  ROOT + "assets/cenas1.webp", ROOT + "assets/cenas2.webp",
  ROOT + "assets/cenas3.webp", ROOT + "assets/cenas4.webp",
  ROOT + "assets/cenas5.webp", ROOT + "assets/cenas6.webp",
  ROOT + "assets/cenas7.webp", ROOT + "assets/cenas8.webp",
  ROOT + "assets/cenas9.webp", ROOT + "assets/cenas10.webp",
  ROOT + "assets/icon-192.png", ROOT + "assets/icon-512.webp",
  ROOT + "assets/manifest.webmanifest"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.allSettled(ASSETS.map((u) => c.add(u))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      const net = fetch(e.request).then((res) => {
        if (res && res.ok && new URL(e.request.url).origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
