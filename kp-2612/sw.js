// Offline-Modus: Seite, d3 und Bilder bleiben auf dem iPhone. Wird von make_gh.py nach kp-2612/sw.js kopiert.
const V="20261219104903",C="kp-"+V,PAGE="./",D3="https://cdnjs.cloudflare.com/ajax/libs/d3/7.9.0/d3.min.js";
const PRE=["icon.png","manifest.webmanifest",...["img/amphawan.webp", "img/bottle.webp", "img/chaloklum.webp", "img/guanyin.webp", "img/haadrin.webp", "img/haadyao.webp", "img/khaora.webp", "img/khaotham.webp", "img/madueawan.webp", "img/nai.webp", "img/pho.webp", "img/phukhaonoi.webp", "img/relief.webp", "img/relief_d.webp", "img/relief_l.webp", "img/secret.webp", "img/srithanu.webp", "img/thansadet.webp", "img/thongsala.webp", "img/tnp.webp", "img/tnpwat.webp"]];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{
await Promise.all(PRE.map(u=>c.add(u).catch(()=>{})));
await fetch(D3,{mode:"cors"}).then(r=>r.ok&&c.put(D3,r)).catch(()=>{});
await fetch(PAGE,{cache:"no-store"}).then(r=>r.ok&&c.put(PAGE,r)).catch(()=>{})}))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(async ks=>{const c=await caches.open(C);
for(const k of ks)if(k!==C&&k.startsWith("kp-")){const o=await caches.open(k);for(const r of await o.keys())if(!await c.match(r))await c.put(r,await o.match(r));await caches.delete(k)}
await self.clients.claim()})));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
if(r.mode==="navigate"&&u.origin===location.origin){
const net=fetch(r,{cache:"no-store"}).then(async x=>{if(x.ok)await (await caches.open(C)).put(PAGE,x.clone());return x});e.waitUntil(net.catch(()=>{}));
e.respondWith((async()=>{const c=await caches.open(C);
const timer=new Promise(res=>setTimeout(res,6000,null));
try{const x=await Promise.race([net,timer]);if(x)return x}catch(err){}
const hit=await c.match(PAGE);if(hit)return hit;return net})());return}
const font=u.host==="fonts.googleapis.com"||u.host==="fonts.gstatic.com";
const own=font||u.origin===location.origin&&(/\/img\/[^/]+\.webp$/.test(u.pathname)||/icon\.png$/.test(u.pathname));
if(own||r.url===D3){e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r.url===D3?D3:r,{ignoreSearch:true});if(hit)return hit;
const x=await fetch(r);if(x.ok||x.type==="opaque")c.put(r.url===D3?D3:r,x.clone());return x}))}});
