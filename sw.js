/* Übergang: Die frühere Supabase-App ist entfernt.
   Dieser Service Worker löscht auf Geräten, die sie installiert hatten, den alten Zwischenspeicher
   und meldet sich selbst ab. Kann gelöscht werden, sobald kein Gerät die alte App mehr öffnet. */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('lebenskompass-')).map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => clients.forEach((c) => c.navigate(c.url)))
  );
});
