const prefix='podo-play-'+self.registration.scope+'-';
const version=prefix+'1';
const files=['./','index.html','app.css','friends.js','items.js','props.js','room.js','game.js','manifest.webmanifest','assets/icon-180.png','assets/icon-192.png','assets/icon-512.png','assets/Jua.ttf','assets/pop.wav','assets/double.wav','assets/shine.wav'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(version).then(async c=>(await c.match(req,{ignoreSearch:true}))||fetch(req)));
});
