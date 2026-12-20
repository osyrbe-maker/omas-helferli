/* Hält Omas Helferli auch ohne Internet bereit.
   Nach jeder Änderung an den Anleitungen die Versionsnummer erhöhen. */
const VERSION = 'helferli-30';
try { importScripts('./toene.js'); } catch (e) {}
const DATEIEN = ['./', './index.html', './anleitungen.js', './manifest.webmanifest', './icon-maskable.png', './icon-192.png', './icon-512.png', './bilder/familie.jpg', './bilder/logo-schriftzug.png', './toene.js'].concat(Object.values(self.TOENE || {}).map(d => './' + d));
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x))))); self.clients.claim(); });
/* Erst online versuchen (immer frisch beim Server nachfragen, damit neue Anleitungen sofort ankommen), sonst gespeicherte Fassung */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const frisch = new URL(e.request.url).origin === location.origin ? fetch(e.request.url, { cache: 'no-cache' }) : fetch(e.request);
  e.respondWith(frisch.then(r => { const k = r.clone(); caches.open(VERSION).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request)));
});
