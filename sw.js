// sw.js - tiene in memoria la pagina e le icone, cosi l'app si apre anche senza internet.
// Con la rete disponibile prende sempre la versione nuova; senza rete usa quella in memoria.
var NOME = 'mpy-file-2';
var FILES = ['mpy-file.html', 'mpy-cross.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-192.png', 'icon-maskable-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(NOME).then(function (c) { return c.addAll(FILES); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (x) { return x !== NOME; }).map(function (x) { return caches.delete(x); }));
  }));
  self.clients.claim();
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') { return; }
  e.respondWith(fetch(e.request).then(function (r) {
    var copia = r.clone();
    caches.open(NOME).then(function (c) { c.put(e.request, copia); });
    return r;
  }).catch(function () { return caches.match(e.request); }));
});
