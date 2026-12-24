const prefix='shnayim-mikra-companion/'+self.registration.scope+'/';
const cacheName=prefix+"814060e57a0c59f6";
const files=["./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./index-DkGxtZn1.js","./index-piAvE1sw.css"];
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(files))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(event.request.mode==='navigate'){
   // Keep the controlled HTML and hashed bundles from the same build, even during an update.
   event.respondWith(caches.open(cacheName).then(async c=>await c.match('./index.html')||fetch(event.request)));
   return;
 }
 event.respondWith(caches.open(cacheName).then(async c=>await c.match(event.request,{ignoreVary:true})||fetch(event.request)));
});
