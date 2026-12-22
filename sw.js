const CACHE_NAME = "arena-eliseu-v8.2.1";
const DATA_CACHE = "arena-eliseu-data-v8.2.1";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./css/estilo.css",
  "./js/utils.js",
  "./js/dados-eliseu.js",
  "./js/questoes.js",
  "./js/data.js",
  "./js/storage.js",
  "./js/cloud-config.js",
  "./js/auth-db.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./icon.svg",
  "./assets/icon-192.png",
  "./assets/apple-touch-icon.png",
  "./assets/og-image.png"
];

// Arquivos opcionais: se algum ainda não existir no repositório, não quebra a instalação do SW
const OPTIONAL_ASSETS = [
  "./css/midia.css",
  "./js/midia.js",
  "./data/midia-eliseu.json"
];

const MEDIA_EXT_RE = /\.(mp3|m4a|wav|ogg|opus|mp4|webm|mov|m3u8|vtt)$/i;
const DATA_EXT_RE = /\.json$/i;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async (cache) => {
        await cache.addAll(CORE_ASSETS);
        await Promise.allSettled(
          OPTIONAL_ASSETS.map(async (asset) => {
            const res = await fetch(asset, { cache: "no-cache" });
            if (res && res.ok && res.status === 200) {
              const target = DATA_EXT_RE.test(asset) ? await caches.open(DATA_CACHE) : cache;
              await target.put(asset, res);
            }
          })
        );
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  const allowedCaches = new Set([CACHE_NAME, DATA_CACHE]);
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !allowedCaches.has(key))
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

  // Ignora áudios, vídeos, legendas e Range requests (evita erro 206 no Cache API e preserva seek)
  const isMedia =
    request.headers.has("range") ||
    request.destination === "audio" ||
    request.destination === "video" ||
    url.pathname.includes("/media/") ||
    MEDIA_EXT_RE.test(url.pathname);
  if (isMedia) return;

  // Navegação (HTML): network-first com fallback para o cache offline
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          }
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Dados editoriais (.json / pasta /data/): network-first com cache separado para leitura offline
  const isDataJson = url.pathname.includes("/data/") || DATA_EXT_RE.test(url.pathname);
  if (isDataJson) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.status === 200) {
            const copy = response.clone();
            caches.open(DATA_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() =>
          caches.open(DATA_CACHE)
            .then((cache) => cache.match(request, { ignoreSearch: true }))
            .then((cached) => cached || caches.match(request, { ignoreSearch: true }) || Response.error())
        )
    );
    return;
  }

  // Assets estáticos: cache-first com atualização em segundo plano
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok && response.status === 200) {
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
