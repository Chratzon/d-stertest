const CACHE='funzel-v5';
const FILES=['./','index.html','engine.js','art.js','teil1.js','teil2.js','teil3.js','teil4.js','teil5.js','teil6.js','teil7.js','teil8.js','teil9.js','teil10.js','datenschutz.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','fonts/fredoka.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
