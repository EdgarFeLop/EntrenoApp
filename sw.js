// Guarda la app en el móvil: abre al instante y busca actualizaciones en segundo plano
const CACHE='entreno';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!='GET'||new URL(req.url).origin!=location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const guardado=await c.match(req,{ignoreSearch:true});
  const red=fetch(req,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(req,r.clone());return r});
  if(guardado){e.waitUntil(red.catch(()=>{}));return guardado}
  return red;
 }));
});
