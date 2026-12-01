// Service worker: la app funciona sin conexión.
// Sube la versión cuando cambies archivos para que el móvil coja la nueva.
const VERSION = 'gym-v13';
const ARCHIVOS = ['./', 'index.html', 'styles.css', 'app.js', 'manifest.json', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // nunca cachear las llamadas a Google Apps Script
  if (url.hostname.endsWith('google.com') || url.hostname.endsWith('googleusercontent.com')) return;

  // fuentes de Google: cache primero
  if (url.hostname.includes('fonts.g')) {
    e.respondWith(caches.open(VERSION).then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((res) => { c.put(e.request, res.clone()); return res; }))));
    return;
  }

  // archivos de la app: abre al instante desde la caché y actualiza en segundo plano
  // (si el gimnasio tiene mala cobertura no se queda esperando a la red)
  if (url.origin === location.origin) {
    e.respondWith(
      caches.open(VERSION).then((c) => c.match(e.request, { ignoreSearch: true }).then((cacheada) => {
        const red = fetch(e.request)
          .then((res) => { if (res.ok) c.put(e.request, res.clone()); return res; })
          .catch(() => cacheada || c.match('./'));
        return cacheada || red;
      }))
    );
  }
});

// Al tocar la notificación del descanso, vuelve a la app
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    if (cs.length) return cs[0].focus();
    return self.clients.openWindow('./');
  }));
});
