// SBM Mart service worker — works offline, always tries the newest version first
const C='sbm-mart-v37';
const FILES=['./','index.html','manifest.json','config.js','mart.js','simple.js','stock.js','staff.html','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!='GET'||!e.request.url.startsWith(self.location.origin))return; // Google Drive calls are never cached
  // show the saved copy at once, refresh it in the background
  const net=fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||net.catch(()=>e.request.mode=='navigate'?caches.match(e.request.url.includes('staff.html')?'staff.html':'index.html'):Response.error())));
});
