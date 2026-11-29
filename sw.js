const CACHE_NAME = "saj-portal-v1";
const ASSETS = ["./", "./index.html", "./portal.html", "./staff.html", "./images/logo.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).catch(() => {}));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
