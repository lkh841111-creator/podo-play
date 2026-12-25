const prefix='podo-play-'+self.registration.scope+'-';
const version=prefix+'2.1';
const files=[
  "./",
  "index.html",
  "app.css",
  "hub.css",
  "dream.css",
  "care.css",
  "kitchen.css",
  "explore.css",
  "friends.js",
  "items.js",
  "props.js",
  "room.js",
  "art.js",
  "dream.js",
  "care.js",
  "kitchen.js",
  "explore.js",
  "game.js",
  "manifest.webmanifest",
  "assets/double.wav",
  "assets/dream0.wav",
  "assets/dream1.wav",
  "assets/dream2.wav",
  "assets/dream3.wav",
  "assets/icon-180.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/Jua.ttf",
  "assets/pop.wav",
  "assets/shine.wav",
  "music.js",
  "assets/bgm0.mp3",
  "assets/bgm1.mp3",
  "assets/bgm2.mp3",
  "assets/bgm3.mp3",
  "assets/bgm4.mp3",
  "assets/bgm5.mp3",
  "assets/bgm6.mp3",
  "assets/bgm7.mp3",
  "assets/bgm8.mp3",
  "assets/bgm9.mp3",
  "assets/bgm10.mp3",
  "assets/bgm11.mp3",
  "assets/bgm12.mp3",
  "assets/bgm13.mp3",
  "assets/bgm14.mp3",
  "assets/bgm15.mp3",
  "assets/bgm16.mp3",
  "assets/bgm17.mp3",
  "assets/bgm18.mp3",
  "assets/bgm19.mp3",
  "assets/bgm20.mp3",
  "assets/bgm21.mp3",
  "assets/bgm22.mp3"
];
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
