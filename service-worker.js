const CACHE_NAME = "hint-answer-pwa-v13";
const APP_SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  const isPage = req.mode === "navigate" ||
    new URL(req.url).pathname.endsWith("/index.html") ||
    new URL(req.url).pathname.endsWith("/");

  if (isPage) {
    // Always try the latest deployed HTML first. Fall back to the cached shell offline.
    event.respondWith((async () => {
      try {
        const response = await fetch(req, { cache: "no-store" });
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(req, response.clone());
        }
        return response;
      } catch (error) {
        return (await caches.match(req)) ||
          (await caches.match("./index.html")) ||
          Response.error();
      }
    })());
    return;
  }

  // Static assets remain cache-first for offline use.
  event.respondWith((async () => {
    const cached = await caches.match(req);
    if (cached) return cached;
    const response = await fetch(req);
    if (response && response.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(req, response.clone());
    }
    return response;
  })());
});
