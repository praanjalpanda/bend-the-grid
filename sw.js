// Keeps a copy of the page so it opens with no internet. It always asks the network first, so an update shows up straight away.
const KEEP='bend-the-grid';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!/^https?:/.test(e.request.url)||/open-meteo|frankfurter|wikipedia/.test(new URL(e.request.url).host))return; // look-ups are never kept
  e.respondWith((async()=>{const box=await caches.open(KEEP),key=e.request.mode==='navigate'?new Request(new URL('./',self.registration.scope)):e.request;
    try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')box.put(key,r.clone());return r}catch(x){const old=await box.match(key,{ignoreSearch:true});if(old)return old;throw x}})())
});
