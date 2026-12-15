// Eigene Fotos: bleiben auf dem iPhone (IndexedDB), pro Spot oder eigenem Ort
const PH={db:null,ok:true,cache:{}};
function phDB(){if(PH.db)return PH.db;PH.db=new Promise((res,rej)=>{try{const r=indexedDB.open("kp_photos",1);r.onupgradeneeded=()=>{const s=r.result.createObjectStore("p",{keyPath:"id"});s.createIndex("ref","ref")};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}});PH.db.catch(()=>{PH.ok=false});return PH.db}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
async function phList(ref){const db=await phDB();return new Promise(res=>{const out=[];const t=db.transaction("p").objectStore("p").index("ref").openCursor(IDBKeyRange.only(ref));t.onsuccess=()=>{const c=t.result;if(c){const v=c.value;if(v.blob instanceof ArrayBuffer)v.blob=new Blob([v.blob],{type:"image/jpeg"});if(v.thumb instanceof ArrayBuffer)v.thumb=new Blob([v.thumb],{type:"image/jpeg"});out.push(v);c.continue()}else res(out.sort((a,b)=>a.ts-b.ts))};t.onerror=()=>res([])})}
async function phPut(o){const db=await phDB();return new Promise((res,rej)=>{const t=db.transaction("p","readwrite");t.objectStore("p").put(o);t.oncomplete=res;t.onerror=()=>rej(t.error)})}
async function phDel(id){const db=await phDB();return new Promise(res=>{const t=db.transaction("p","readwrite");t.objectStore("p").delete(id);t.oncomplete=res;t.onerror=res})}
async function phCountAll(){try{const db=await phDB();return new Promise(res=>{const r=db.transaction("p").objectStore("p").count();r.onsuccess=()=>res(r.result);r.onerror=()=>res(0)})}catch(e){return 0}}
async function shrink(file){let bmp;try{bmp=await createImageBitmap(file,{imageOrientation:"from-image"})}catch(e){bmp=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(file)})}
const W=bmp.width,H=bmp.height,s=Math.min(1,1600/Math.max(W,H));const c=document.createElement("canvas");c.width=Math.round(W*s);c.height=Math.round(H*s);c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
const t=document.createElement("canvas"),ts=Math.min(1,320/Math.max(W,H));t.width=Math.round(W*ts);t.height=Math.round(H*ts);t.getContext("2d").drawImage(c,0,0,t.width,t.height);
const toBuf=async(cv,q)=>{let b=await new Promise(r=>{try{cv.toBlob(r,"image/jpeg",q)}catch(e){r(null)}});if(!b){const u=cv.toDataURL("image/jpeg",q);const s=atob(u.split(",")[1]);const a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a.buffer}return await b.arrayBuffer()};
return{blob:await toBuf(c,.82),thumb:await toBuf(t,.7)}}
const ou=b=>URL.createObjectURL(b);
const CAM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2"/><path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/></svg>';
// Bereich "Deine Fotos" in eine Karte einhängen
async function photoStrip(ref,host,heroHost){if(!host)return;const box=document.createElement("div");box.className="phs";box.innerHTML=`<p class="sgh">Deine Fotos</p><div class="phr"></div><input type="file" accept="image/*" multiple hidden>`;host.appendChild(box);
const row=box.querySelector(".phr"),inp=box.querySelector("input");
const render=async()=>{let L=[];try{L=await phList(ref)}catch(e){row.innerHTML=`<p class="hint">Eigene Fotos gehen nur in der App auf deinem Home-Bildschirm.</p>`;return}
row.innerHTML=L.map((p,i)=>`<button class="pht" data-i="${i}"><img src="${ou(p.thumb||p.blob)}" alt=""></button>`).join("")+`<button class="phadd">${CAM}<span>${L.length?"Foto":"Foto hinzufügen"}</span></button>`;
row.querySelector(".phadd").onclick=()=>inp.click();row.querySelectorAll(".pht").forEach(b=>b.onclick=()=>viewer(L,+b.dataset.i,render));
if(heroHost){const h=heroHost.querySelector(".hero.mine");if(L.length&&!heroHost.querySelector(".hero:not(.mine)")){if(h)h.src=ou(L[L.length-1].blob);else{const im=document.createElement("img");im.className="hero mine";im.alt="";im.src=ou(L[L.length-1].blob);heroHost.prepend(im)}}else if(!L.length&&h)h.remove()}};
inp.onchange=async()=>{const fs=[...inp.files];inp.value="";if(!fs.length)return;const add=row.querySelector(".phadd");add.disabled=true;add.querySelector("span").textContent="Speichere…";
try{for(const f of fs){const {blob,thumb}=await shrink(f);await phPut({id:"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),ref,blob,thumb,ts:Date.now()})}}catch(e){console.log("PHERR",e&&e.message,e&&e.name);alertBox(row,"Das Foto konnte nicht gespeichert werden.")}
render();phBadge()};
render()}
function alertBox(row,msg){const p=document.createElement("p");p.className="hint";p.style.color="#ff453a";p.textContent=msg;row.after(p)}
// Vollbild-Ansicht
function viewer(L,i,after){const v=document.createElement("div");v.className="phv";document.body.appendChild(v);document.body.style.overflow="hidden";
const close=()=>{v.remove();document.body.style.overflow=""};
const draw=()=>{const p=L[i];const d=new Date(p.ts).toLocaleDateString("de-DE",{day:"numeric",month:"long"});
v.innerHTML=`<div class="phvtop"><button class="x">Fertig</button><span>${d}${L.length>1?` · ${i+1} von ${L.length}`:""}</span><button class="del">Löschen</button></div><img src="${ou(p.blob)}" alt="">`;
v.querySelector(".x").onclick=close;const del=v.querySelector(".del");del.onclick=async()=>{if(!del.dataset.c){del.dataset.c=1;del.textContent="Wirklich?";return}await phDel(p.id);L.splice(i,1);phBadge();if(!L.length){close();after();return}i=Math.min(i,L.length-1);draw();after()}};
let x0=null;v.addEventListener("touchstart",e=>{x0=e.touches[0].clientX},{passive:true});v.addEventListener("touchend",e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50&&L.length>1){i=(i+(dx<0?1:-1)+L.length)%L.length;draw()}});
draw()}
function phBadge(){}
// Spots: Foto oben in der Karte statt versteckt, plus eigene Fotos
const pickP=pick;pick=function(i){pickP(i);const p=POI[i];const b=poi.querySelector(".pc .b");if(!b)return;
const mi=b.querySelector(".mimg");if(mi){const h=document.createElement("img");h.className="hero";h.alt="";h.src=mi.src;b.prepend(h);mi.remove();const cr=b.querySelector(".more small.cr");if(cr){const c2=cr.cloneNode(true);c2.classList.add("herocr");h.after(c2)}}
photoStrip("poi:"+p.id,b,b)};
const showMarkP=showMark;showMark=function(id,just){showMarkP(id,just);const b=poi.querySelector(".pc .b");if(b)photoStrip("mark:"+id,b,b)};
