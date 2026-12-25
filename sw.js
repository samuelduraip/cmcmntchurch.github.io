const CACHE='songs-v2';
const FILES=['./','index.html','songs.js','manifest.json','icon-192.png','icon-512.png','church.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
// Internet first, saved copy when offline
self.addEventListener('fetch',e=>e.respondWith(
  fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}))));
