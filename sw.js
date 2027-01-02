const prefix='ledger-web-',version=prefix+'RbITWllHnrVShpQB',base=self.registration.scope
self.oninstall=e=>e.waitUntil((async()=>{const c=await caches.open(version);await c.addAll(['index.html','icon192.png','icon512.png','manifest.webmanifest'].map(n=>new Request(base+n,{cache:'reload'})));await self.skipWaiting()})())
self.onactivate=e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);await clients.claim()})())
self.onfetch=e=>{if(e.request.url.startsWith(base)&&e.request.method==='GET')e.respondWith(caches.open(version).then(async c=>(await c.match(e.request.mode==='navigate'?base+'index.html':e.request,{ignoreSearch:true}))||fetch(e.request)))}
