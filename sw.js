const CACHE_NAME = "saj-portal-v2";
const ASSETS = ["./", "index.html", "home.html", "portal.html", "cbt.html", "staff.html", "css/style.css", "js/script.js", "js/cbt.js", "js/jamb_bank.js", "data/results.js", "images/logo.png"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS).catch(() => {})));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request).then(cached => cached || new Response("Offline", { status: 503, statusText: "Offline" })))
  );
});
