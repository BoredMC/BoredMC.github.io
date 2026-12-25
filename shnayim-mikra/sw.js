const CACHE='sm2-shell-1';
const FILES=['./index.html','./manifest.webmanifest','./SBL_Hbrw.ttf','./icon-192.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('shnayim-mikra-companion/')||(n.startsWith('sm2-shell')&&n!==CACHE)).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  const fonts=/fonts\.(googleapis|gstatic)\.com$|www\.gstatic\.com$/.test(u.hostname);
  if(!fonts&&!u.href.startsWith(self.registration.scope))return;
  // our own files: newest from the network, saved copy when offline. Fonts and libraries: saved copy first.
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request.mode==='navigate'?'./index.html':e.request,{ignoreVary:true});
    if(hit&&(fonts||u.pathname.endsWith('.ttf')))return hit;
    try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request.mode==='navigate'?'./index.html':e.request,r.clone());return r}catch(err){if(hit)return hit;throw err}
  }));
});
