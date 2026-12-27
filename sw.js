var HIFADHI = "dldm-v1";
var mafaili = ["./", "index.html", "dawa.js", "onyo.js", "mauzo.js", "ondoa.js", "matumizi.js",
  "tahadhari.js", "nakala.js", "akaunti.js", "madeni.js", "wauzaji.js", "risiti.js", "chati.js", "tuma.js",
  "maboresho.js", "kikapu.js", "vipya.js", "manifest.json", "ikoni.svg"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(HIFADHI).then(function (c) { return c.addAll(mafaili); }));
  self.skipWaiting();
});

/* Fungua haraka kutoka kwenye simu, kisha chukua toleo jipya kimyakimya */
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || e.request.url.indexOf(self.location.origin) !== 0) { return; }
  var mpya = fetch(e.request.url, { cache: "no-cache" }).then(function (r) {
    if (!r.ok) { return r; }
    var nakala = r.clone();
    return caches.open(HIFADHI).then(function (c) { return c.put(e.request, nakala); }).then(function () { return r; });
  });
  e.waitUntil(mpya.catch(function () {}));
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (zamani) { return zamani || mpya; })
  );
});
