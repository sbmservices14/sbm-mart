// SBM Services service worker — works offline, always tries the newest version first
const C='sbm-services-v6-11';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!='GET'||!e.request.url.startsWith(self.location.origin))return; // Google Drive calls are never cached
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){let k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode=='navigate'?caches.match('index.html'):undefined))));
});
