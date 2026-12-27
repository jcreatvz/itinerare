var APP = "ph-trip-app-v3";
var SHELL = ["./", "index.html", "pins.js", "routes.js", "basemap.js", "tiles/manifest.js",
  "vendor/leaflet.js", "vendor/leaflet.css", "vendor/pmtiles.js", "vendor/protomaps-leaflet.js",
  "vendor/images/layers.png", "vendor/images/layers-2x.png",
  "manifest.webmanifest", "icon.svg", "apple-touch-icon.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(APP).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  // Keep the downloaded map cache (ph-tiles-*); drop only old app-shell caches.
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return /^ph-trip-app-/.test(k) && k !== APP; }).map(function (k) { return caches["delete"](k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Map chunks are cached by the page itself, in their own cache.
  if (/\/tiles\/[^/]+\/\d{4}\.bin$/.test(url.pathname)) return;

  // App files: answer from cache at once, refresh in the background.
  e.respondWith(caches.open(APP).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      })["catch"](function () { return hit; });
      return hit || net;
    });
  }));
});
