var HIFADHI = "dldm-v1";
var mafaili = ["./", "index.html", "dawa.js", "onyo.js", "mauzo.js", "ondoa.js", "matumizi.js",
  "tahadhari.js", "nakala.js", "akaunti.js", "madeni.js", "wauzaji.js", "risiti.js", "chati.js", "tuma.js"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(HIFADHI).then(function (c) { return c.addAll(mafaili); }));
  self.skipWaiting();
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || e.request.url.indexOf(self.location.origin) !== 0) { return; }
  e.respondWith(
    fetch(e.request, { cache: "no-cache" }).then(function (r) {
      if (r.ok) {
        var nakala = r.clone();
        caches.open(HIFADHI).then(function (c) { c.put(e.request, nakala); });
      }
      return r;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true });
    })
  );
});
