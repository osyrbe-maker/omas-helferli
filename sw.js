/* Hält Omas Helferli auch ohne Internet bereit.
   Nach jeder Änderung an den Anleitungen die Versionsnummer erhöhen. */
const VERSION = 'helferli-22';
const DATEIEN = ['./', './index.html', './anleitungen.js', './manifest.webmanifest', './icon-maskable.png', './icon-192.png', './icon-512.png', './bilder/familie.jpg', './bilder/logo-schriftzug.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x))))); self.clients.claim(); });
/* Erst online versuchen (damit neue Anleitungen ankommen), sonst gespeicherte Fassung */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(VERSION).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request)));
});
