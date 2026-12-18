const CACHE_NAME = "arena-eliseu-v7.1";
const ASSETS = [
  "./",
  "./index.html",
  "./css/estilo.css",
  "./js/utils.js",
  "./js/dados-eliseu.js",
  "./js/questoes.js",
  "./js/storage.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./icon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/apple-touch-icon.png",
  "./assets/og-image.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      const results = await Promise.allSettled(
        ASSETS.map(async asset => {
          const res = await fetch(asset, { cache: "no-cache" });
          if (!res.ok || res.status !== 200) throw new Error(`${asset}: ${res.status}`);
          await cache.put(asset, res);
        })
      );
      results
        .filter(r => r.status === "rejected")
        .forEach(r => console.warn("[SW] Falha no precache:", r.reason));
    })
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isNavigation = event.request.mode === "navigate";

  event.respondWith(
    fetch(event.request, { cache: "no-cache" })
      .then(response => {
        if (response && response.ok && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request, { ignoreSearch: true }).then(cached => {
          if (cached) return cached;
          if (isNavigation) return caches.match("./index.html", { ignoreSearch: true });
          return new Response("Offline", { status: 503, statusText: "Offline" });
        })
      )
  );
});
