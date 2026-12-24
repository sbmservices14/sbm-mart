// SBM Mart service worker — works offline, always tries the newest version first
const C='sbm-mart-v39';
const FILES=['./','index.html','manifest.json','config.js','mart.js','simple.js','stock.js','staff.html','icon-192.png','icon-512.png'];
// Cloudflare redirects staff.html -> /staff. The browser refuses a redirected response for a page
// (ERR_FAILED), so make a clean copy before saving or showing it
const clean=async r=>r&&r.redirected?new Response(await r.blob(),{status:r.status,statusText:r.statusText,headers:r.headers}):r;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(async f=>{
  const r=await fetch(f,{cache:'reload'});if(!r.ok)throw new Error(f);await c.put(f,await clean(r))}))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!='GET'||!e.request.url.startsWith(self.location.origin))return; // Google Drive calls are never cached
  // show the saved copy at once, refresh it in the background
  const net=fetch(e.request).then(async r=>{r=await clean(r);if(r.ok){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(clean).then(hit=>hit||net.catch(()=>e.request.mode=='navigate'?caches.match(/\/staff(\.html)?(\?|$)/.test(e.request.url)?'staff.html':'index.html'):Response.error())));
});
