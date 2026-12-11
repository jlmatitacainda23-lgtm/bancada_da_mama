var V="bancada-v4";
var CORE="index.html";
var EXTRA=["./","bancada.webmanifest","bancada-icon-192.png","bancada-icon-512.png","bancada-maskable-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){
 return c.add(CORE).then(function(){return Promise.all(EXTRA.map(function(f){return c.add(f).catch(function(){})}))})
}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET")return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(m){
  var net=fetch(e.request).then(function(r){if(r&&r.ok){var cp=r.clone();caches.open(V).then(function(c){c.put(e.request,cp)})}return r}).catch(function(){return m||caches.match("index.html")});
  return m||net}))});
