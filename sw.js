var APP = "ph-trip-app-v5";
var SHELL = ["./", "index.html", "pins.js", "photos.js", "routes.js", "itinerary.js", "links.js", "basemap.js", "tiles/manifest.js",
  "vendor/leaflet.js", "vendor/leaflet-rotate.js", "vendor/leaflet.css", "vendor/pmtiles.js", "vendor/protomaps-leaflet.js",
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

function timeout(ms) { return new Promise(function (_, reject) { setTimeout(function () { reject(new Error("timeout")); }, ms); }); }

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Map chunks are cached by the page itself, in their own cache.
  if (/\/tiles\/[^/]+\/\d{4}\.bin$/.test(url.pathname)) return;

  // App files: newest version when there is signal, the saved copy when offline or slow.
  e.respondWith(
    Promise.race([fetch(req, { cache: "no-cache" }), timeout(4000)]).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(APP).then(function (c) { c.put(req, copy); }); }
      return res;
    })["catch"](function () {
      return caches.open(APP).then(function (c) {
        return c.match(req, { ignoreSearch: true }).then(function (hit) {
          return hit || (req.mode === "navigate" ? c.match("index.html") : null) || Response.error();
        });
      });
    })
  );
});
