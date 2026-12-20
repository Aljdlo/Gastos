const C="gastos-v31",F=["./","index.html","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png","favicon-32.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
const r=e.request,u=new URL(r.url);
if(r.method!=="GET"||!(u.origin===location.origin||u.hostname==="www.gstatic.com"))return;
e.respondWith(fetch(r,{cache:"no-cache"}).then(x=>{const c=x.clone();caches.open(C).then(y=>y.put(r,c));return x}).catch(()=>caches.match(r)))});
