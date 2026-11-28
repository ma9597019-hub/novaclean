/* NOVA Clean service worker: app shell offline + fast repeat loads. API/Supabase are never cached. */
const V="nova-v1",SHELL=["/","/manifest.webmanifest","/icons/icon-192.png"];
const CDN=["cdn.jsdelivr.net","cdnjs.cloudflare.com","fonts.googleapis.com","fonts.gstatic.com"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||!/^https?:$/.test(u.protocol))return;
 if(u.pathname.startsWith("/api/")||u.hostname.endsWith("supabase.co"))return;
 if(r.mode==="navigate"){
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put("/",cp))}return res}).catch(()=>caches.match("/")));return}
 if(u.origin===location.origin||CDN.includes(u.hostname)){
  e.respondWith(caches.open(V).then(c=>c.match(r).then(hit=>{
   const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit);
   return hit||net})))}
});
