const V="bsm-v3";
const SHELL=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png"];
const CDN=["https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js","https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(V);
  await Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})));
  await Promise.all(CDN.map(u=>{const r=new Request(u,{mode:"no-cors"});return fetch(r).then(x=>c.put(r,x)).catch(()=>{})}));
  self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||/supabase\.(co|in)$/.test(u.hostname)||u.protocol==="chrome-extension:")return;
  if(r.mode==="navigate"){e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(V).then(c=>c.put("index.html",cp));return x}).catch(()=>caches.match("index.html").then(x=>x||caches.match("./"))));return}
  e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r);
    const net=fetch(r).then(x=>{if(x&&(x.ok||x.type==="opaque"))c.put(r,x.clone());return x}).catch(()=>hit);
    return hit||net}))});
