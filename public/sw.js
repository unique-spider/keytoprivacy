// KEY to Privacy service worker.
// Same-origin only, by construction — every fetch handler below checks
// the request URL's origin before touching the cache, so this can never
// proxy or cache a third-party request even by accident.

const CACHE_VERSION = "v1";
const CACHE_NAME = `key-to-privacy-${CACHE_VERSION}`;

// Guaranteed offline-capable on first install — the quiz specifically,
// since "works with no connection at all" is the point of this file.
const PRECACHE_URLS = [
  "/en",
  "/ta",
  "/en/quiz",
  "/ta/quiz",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // HTML navigations: try the network first (so content stays fresh),
  // fall back to whatever's cached when offline.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("/en"))),
    );
    return;
  }

  // Static assets (hashed Next.js chunks, fonts, icons): cache-first,
  // refresh in the background so a stale asset doesn't linger forever.
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request).then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        });
        return cached || network;
      }),
    );
    return;
  }

  // Everything else same-origin (pages not yet visited, JSON endpoints):
  // network-first, cache as a fallback for next time.
  event.respondWith(
    fetch(request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        return response;
      })
      .catch(() => caches.match(request)),
  );
});
