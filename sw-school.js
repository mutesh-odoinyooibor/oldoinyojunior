var C="school-shell-v3",LIB="school-libs-v1";
self.addEventListener("install",function(e){e.waitUntil(self.skipWaiting())});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&x!==LIB}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
function put(n,r,x){if(x&&(x.ok||x.type==="opaque")){var y=x.clone();caches.open(n).then(function(c){c.put(r,y)}).catch(function(){})}return x}
self.addEventListener("fetch",function(e){
 var r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
 /* libraries from the CDN: keep one copy on the phone, use it first */
 if(u.hostname==="cdnjs.cloudflare.com"||u.hostname==="cdn.jsdelivr.net"||u.hostname==="fonts.gstatic.com"||u.hostname==="fonts.googleapis.com"){
  e.respondWith(caches.open(LIB).then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(x){return put(LIB,r,x)})})}));return}
 if(u.origin!==location.origin)return;
 /* the scores portal never opens from the phone copy: no internet, no portal */
 if(r.mode==="navigate"&&/\/(portal|junior|primary|timetables|master)\.html$/.test(u.pathname)){e.respondWith(fetch(r));return}
 /* school pages: use the network, but on a slow line show the saved copy after 3 seconds */
 e.respondWith(caches.open(C).then(function(c){return c.match(r,{ignoreSearch:r.mode==="navigate"}).then(function(m){
  var net=fetch(r).then(function(x){return put(C,r,x)});
  if(!m)return net.catch(function(){return caches.match("index.html")});
  var slow=new Promise(function(ok){setTimeout(function(){ok(m)},3000)});
  return Promise.race([net.catch(function(){return m}),slow])})}))});
