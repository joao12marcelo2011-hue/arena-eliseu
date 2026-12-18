const CACHE_NAME = "arena-eliseu-v8.0";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./css/estilo.css",
  "./js/cloud-config.js",
  "./js/utils.js",
  "./js/dados-eliseu.js",
  "./js/questoes.js",
  "./js/storage.js",
  "./js/auth-db.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      // Cache individual: um asset opcional faltando não derruba a instalação inteira
      await Promise.allSettled(
        CORE_ASSETS.map(async asset => {
          try {
            const res = await fetch(asset, { cache: "no-cache" });
            if (res.ok) await cache.put(asset, res);
          } catch (_) {}
        })
      );
    })
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  // Nunca intercepta requisições externas (Supabase Auth/DB, Google Fonts)
  if (url.origin !== self.location.origin) return;

  // Navegação HTML: network-first com fallback offline
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request, { cache: "no-cache" })
        .then(res => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put("./index.html", clone));
          }
          return res;
        })
        .catch(() => caches.match("./index.html", { ignoreSearch: true }))
    );
    return;
  }

  // Demais ativos estáticos: stale-while-revalidate (rápido e sempre atualizado)
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(cached => {
      const net = fetch(event.request)
        .then(res => {
          if (res && res.status === 200 && res.type === "basic") {
            const clone = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return res;
        })
        .catch(() => cached || new Response("Offline", { status: 503 }));
      return cached || net;
    })
  );
});
