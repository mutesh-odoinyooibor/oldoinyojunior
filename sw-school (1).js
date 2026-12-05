var C="school-shell-v1";
self.addEventListener("install",function(e){e.waitUntil(self.skipWaiting())});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(function(x){if(x.ok&&r.mode==="navigate"){var y=x.clone();caches.open(C).then(function(c){c.put(r,y)}).catch(function(){})}return x}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("index.html")})}))});
