// Räumt die frühere Browser-Fassung auf: löscht ihren Zwischenspeicher und meldet sich selbst ab. Gespielt wird nur noch in der Windows-App.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(n=>caches.delete(n)))).then(()=>self.registration.unregister())));
