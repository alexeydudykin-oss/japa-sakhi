/* Japa Sakhi service worker: network-first, so new files always win. The cache is only a fallback for offline use. */
const VERSION="0.4.2",CACHE="japa-"+VERSION;
const FILES=["./","index.html","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png","icon-180.png","inspiration.json","songbook.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:"reload"}).then(r=>{if(r.ok)return c.put(f,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{if(e.data==="skip")self.skipWaiting()});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin===location.origin){
  e.respondWith(fetch(r.url,{cache:"no-cache"}).then(res=>{if(res.ok&&!u.pathname.endsWith("version.json")){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r.url.split("?")[0],cp))}return res})
   .catch(()=>caches.match(r.url.split("?")[0]).then(h=>h||caches.match("index.html"))));return}
 if(u.host==="fonts.googleapis.com"||u.host==="fonts.gstatic.com"){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res}).catch(()=>h)))}});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window"}).then(l=>l.length?l[0].focus():self.clients.openWindow("./")))});
