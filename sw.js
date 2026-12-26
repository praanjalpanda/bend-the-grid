// Opens the page from a saved copy, so it is quick and works with no internet from the first visit on. A new version is fetched whole, in the background, and shows from the next visit.
const VERSION='86769d802e0f'; // docs/make.mjs writes this from the files themselves. A change here is what tells browsers there is something new
const KEEP='bend-the-grid ',BOX=KEEP+VERSION,at=self.registration.scope,home=new URL('./',at).href;
const put=async(box,u,ours)=>{const r=await fetch(u,ours?{cache:'no-cache'}:{mode:'cors'});if(!r.ok)throw Error(u);await box.put(u,r.clone());return r};
self.addEventListener('install',e=>e.waitUntil((async()=>{ // every file the page names. If one of ours fails, nothing changes and the old copy stays
  const box=await caches.open(BOX),html=await(await put(box,home,true)).text(),ours=[new URL('js/worker.js',at).href],theirs=[];
  for(const m of html.matchAll(/(?:src|href)="([^"#]+\.(?:js|css|json|svg|png)|https:\/\/fonts\.googleapis\.com[^"]+)"/g)){const u=new URL(m[1].replace(/&amp;/g,'&'),at).href;(u.startsWith(at)?ours:theirs).push(u)}
  const text=await Promise.all(ours.map(async u=>{const r=await put(box,u,true);return/png$/.test(u)?'':r.text()})),sum=await crypto.subtle.digest('SHA-256',new TextEncoder().encode([html,...text].join('').replace(/\r/g,'')));
  if([...new Uint8Array(sum)].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,12)!==VERSION){await caches.delete(BOX);throw Error('Some files are still the old ones.')} // half old and half new would not work, so try again on the next visit
  const lib=/CASLIB='([^']+)'/.exec(await(await box.match(new URL('js/page/algebra-answers.js',at).href)).text());if(lib)theirs.push(lib[1]); // algebra too
  await Promise.all(theirs.map(async u=>{const had=await caches.match(u);had?await box.put(u,had):await put(box,u).catch(()=>{})}));
  await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const n of await caches.keys())if(n!==BOX&&(n==='bend-the-grid'||n.startsWith(KEEP)))await caches.delete(n);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||!/^https?:/.test(u.protocol)||/open-meteo|frankfurter|wikipedia/.test(u.host))return; // look-ups are never kept
  const page=e.request.mode==='navigate';if(page&&![home,home+'index.html'].includes(u.origin+u.pathname))return; // other pages here, like the documentation, open as usual
  e.respondWith((async()=>{const box=await caches.open(BOX),old=await box.match(page?home:e.request,{ignoreSearch:page});if(old)return old;
    const r=await fetch(e.request);if(r.ok&&u.origin!==self.location.origin)await box.put(e.request,r.clone());return r})())}); // fonts are kept as they are used
