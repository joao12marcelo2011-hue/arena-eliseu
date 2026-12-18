const CACHE_NAME = "arena-eliseu-v8.2";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./css/estilo.css",
  "./css/melhorias-arena-v8.2.css",
  "./js/utils.js",
  "./js/dados-eliseu.js",
  "./js/questoes.js",
  "./js/data.js",
  "./js/storage.js",
  "./js/cloud-config.js",
  "./js/auth-db.js",
  "./js/ui-motion-arena-v8.2.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./icon.svg",
  "./assets/icon-192.png",
  "./assets/apple-touch-icon.png",
  "./assets/og-image.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Ignora requisições externas (Supabase, Google Fonts, etc.)
  if (url.origin !== self.location.origin) return;

  // Navegação (HTML): network-first com fallback para o cache offline
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          }
          return response;
        })
        .catch(() => caches.match("./index.html", { ignoreSearch: true }))
    );
    return;
  }

  // Assets estáticos: cache-first com atualização em segundo plano (ignoreSearch evita falha com ?v=8.2)
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
