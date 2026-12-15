const LAY0={gym:1,strand:1,aussicht:1,wasser:1,tempel:0,ort:0,essen:0,mine:1,names:1};
let LAY={...LAY0};try{Object.assign(LAY,JSON.parse(localStorage.getItem("kp_layers")||"{}"))}catch(e){}
const LROWS=()=>[["gym","Gym","#ff7ad9","gym",1],["strand","Strände","#ffd54a","strand",POI.filter(p=>p.cat==="strand").length],["aussicht","Aussicht","#ff5a3c","aussicht",POI.filter(p=>p.cat==="aussicht").length],["wasser","Wasserfälle","#5fd4e6","wasser",POI.filter(p=>p.cat==="wasser").length],["tempel","Tempel","#b98cff","tempel",POI.filter(p=>p.cat==="tempel").length],["ort","Orte","#f3efe4","ort",POI.filter(p=>p.cat==="ort").length],["essen","Essen","#ffb35c","essen",FM.length],["mine","Meine Orte","#c6f36b","check",MARKS.length],["names","Ortsnamen","#f3efe4","",0]];
function applyLay(){MK.forEach((m,i)=>m.g.classList.toggle("off",!LAY[POI[i].cat]));FM.forEach(m=>m.g.classList.toggle("off",!LAY.essen));GM.style.display=LAY.mine?"":"none";PL.forEach(t=>t.style.visibility=LAY.names?"":"hidden");try{localStorage.setItem("kp_layers",JSON.stringify(LAY))}catch(e){}}
function chipRender(){const el2=document.getElementById("lchips");if(!el2)return;el2.innerHTML=LROWS().filter(r=>r[0]!=="names"&&r[0]!=="ort").map(([k,n,c,ic])=>`<button data-k="${k}" aria-pressed="${!!LAY[k]}"><i style="background:${c}"><svg viewBox="0 0 24 24" fill="none" stroke="#071a16" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ICO[ic]}</svg></i>${k==="gym"?"Gym":k==="mine"?"Meine":n}</button>`).join("");
el2.querySelectorAll("button").forEach(b=>b.onclick=()=>{const k=b.dataset.k;LAY[k]=LAY[k]?0:1;b.setAttribute("aria-pressed",!!LAY[k]);applyLay();if(!leg.hidden)legRender()})}
function legRender(){document.getElementById("legl").innerHTML=LROWS().map(([k,n,c,ic,cnt])=>`<button class="lr" data-k="${k}" aria-pressed="${!!LAY[k]}"><i style="background:${c}">${ic?`<svg viewBox="0 0 24 24" fill="none" stroke="#071a16" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ICO[ic]}</svg>`:`<b style="font-size:11px;color:#071a16">Aa</b>`}</i><span>${n}</span>${cnt?`<small>${cnt}</small>`:""}<em></em></button>`).join("");
document.querySelectorAll("#legl .lr").forEach(b=>b.onclick=()=>{const k=b.dataset.k;LAY[k]=LAY[k]?0:1;b.setAttribute("aria-pressed",!!LAY[k]);applyLay();chipRender()})}
const legB=document.getElementById("legb"),leg=document.getElementById("leg");
const legOpen=o=>{leg.hidden=!o;legB.setAttribute("aria-expanded",o);if(o)legRender()};
legB.onclick=()=>legOpen(leg.hidden);document.getElementById("legx").onclick=()=>legOpen(false);
leg.addEventListener("pointerdown",e=>e.stopPropagation());leg.addEventListener("click",e=>e.stopPropagation());
document.getElementById("isob").addEventListener("click",()=>legOpen(false));
document.getElementById("markb").addEventListener("click",()=>legOpen(false));
const showRegion0=typeof showRegion==="function"?showRegion:null;
document.getElementById("zr").addEventListener("click",()=>applyLay());
applyLay();chipRender();
addEventListener("resize",()=>sty());
let dcQ=0;
function declutter(){dcQ=0;const L=[];
GW.querySelectorAll("text").forEach(t=>L.push(t));
L.push(home.lab);MK.forEach((m,i)=>{if(POI[i].cat==="gym")L.push(m.lab)});
MK.forEach(m=>{if(m.g.classList.contains("on"))L.push(m.lab)});FM.forEach(m=>{if(m.g.classList.contains("on"))L.push(m.lab)});
GM.querySelectorAll("text").forEach(t=>L.push(t));
MK.forEach(m=>L.push(m.lab));FM.forEach(m=>L.push(m.lab));L.push(pkL);PL.forEach(t=>L.push(t));
const seen=new Set(),placed=[],box=svg.getBoundingClientRect();
for(const t of L){if(seen.has(t))continue;seen.add(t);t.classList.remove("dc");
if(t.style.display==="none"||t.style.visibility==="hidden"||!t.isConnected||t.closest(".off:not(.on)")||!t.textContent)continue;
const r=t.getBoundingClientRect();if(!r.width||r.right<box.left||r.left>box.right||r.bottom<box.top||r.top>box.bottom)continue;
const p=2;if(placed.some(q=>r.left<q.right+p&&r.right>q.left-p&&r.top<q.bottom+p&&r.bottom>q.top-p)){t.classList.add("dc");continue}
placed.push(r)}}
const sty1=sty;sty=function(){sty1();if(!dcQ)dcQ=requestAnimationFrame(declutter)};
const applyLay1=applyLay;applyLay=function(){applyLay1();if(!dcQ)dcQ=requestAnimationFrame(declutter)};
sty();
