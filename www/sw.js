/* Jarquía: funciona sin cobertura. Solo guarda en caché los archivos de la propia app;
   nunca datos del usuario (esos viven en el almacenamiento del navegador). */
'use strict';
const CACHE = 'jarquia-2.1.1';
const ASSETS = ['./', 'index.html', 'app.css', 'app.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/logo-arco.svg', 'icons/sebka-ladrillo.svg', 'icons/cenefa.svg', 'ayudas.json', 'fotos/bienvenida-aguacate-mar.jpg', 'fotos/tienda-mango-osteen.jpg',
  'fonts/atkinson-hyperlegible-latin-400-normal.woff2', 'fonts/atkinson-hyperlegible-latin-700-normal.woff2', 'fonts/bricolage-700.woff2', 'fonts/bricolage-800.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  /* La lista de ayudas cambia: primero la red y, sin conexión, la última guardada */
  if (new URL(req.url).pathname.endsWith('/ayudas.json')) { e.respondWith(fetch(req).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(k => k.put(req, c)); } return res; }).catch(() => caches.match(req, {ignoreSearch: true}))); return; }
  if (req.mode === 'navigate') { e.respondWith(fetch(req).catch(() => caches.match('index.html'))); return; }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
