/* Nexora apps: keep the app screens on the phone so they open with no signal.
   Pages, styles and scripts: try the internet first, use the saved copy when offline.
   Make (hook.*.make.com) calls are never cached: the app keeps its own last data. */
var CACHE = "nexora-v1-2";
self.addEventListener("install", function(e){ self.skipWaiting(); });
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){ return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  var req = e.request, url = new URL(req.url);
  if(req.method !== "GET") return;
  var mine = url.origin === location.origin, fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if(!mine && !fonts) return;
  e.respondWith(fetch(mine ? new Request(req, { cache: "no-cache" }) : req).then(function(res){
    if(res && res.ok){ var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(req, copy); }); }
    return res;
  }).catch(function(){
    return caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(function(hit){
      return hit || new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:600 17px system-ui;padding:40px 24px;color:#14231B;background:#EEF3EF">No signal. Open the app once when you have signal, then it will also open without it.</body>', { headers: { "Content-Type": "text/html" } });
    });
  }));
});
