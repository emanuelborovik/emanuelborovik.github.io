// Nur meine Spots (Wunsch Dez. 2026): Vorschläge, Abschnitte und Legende ausgeblendet. Karte zeigt nur eigene Orte (+ Ortsnamen, Zuhause).
// Der übrige Code bleibt drin, damit man es leicht zurückholen kann: diese Datei aus build.sh nehmen.
{document.documentElement.classList.add("onlymine");
Object.keys(LAY).forEach(k=>LAY[k]=0);LAY.mine=1;LAY.names=1;applyLay();
sugg=()=>"";
const st=document.getElementById("steuer");
const top=document.createElement("div");top.className="dock";
const I=(d,w)=>`<svg width="${w||24}" height="${w||24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
top.innerHTML=`<button id="mAddHere" class="dk" aria-label="Spot hier, wo ich bin">${I('<circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="8"/><path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5"/>')}<span>Hier</span></button><button id="mAddMap" class="dk dkp" aria-label="Spot eintragen">${I('<path d="M12 5v14M5 12h14"/>',30)}</button><button id="mList" class="dk" aria-label="Meine Spots">${I('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" stroke-width="3"/>')}<span>Meine</span><em id="mN">0</em></button>`;
const toast=document.createElement("div");toast.className="mtoast";toast.hidden=true;document.body.appendChild(toast);
let tt=0;const say=(t,ms)=>{toast.textContent=t;toast.hidden=false;clearTimeout(tt);if(ms)tt=setTimeout(()=>toast.hidden=true,ms)};
st.prepend(top);
function list(){document.getElementById("mN").textContent=MARKS.length}
showList=function(){clear();selMark=null;drawMarks();const L=[...MARKS].sort((a,b)=>b.ts-a.ts);
poi.innerHTML=`<div class="pc"><div class="b"><h3 style="font-size:22px">Meine Spots</h3><p class="hint" style="margin-top:4px">${L.length?(L.length===1?"1 Spot":L.length+" Spots")+" · antippen zeigt ihn auf der Karte":"Noch keine Spots. Tippe auf „Spot eintragen“ und dann auf die Stelle in der Karte."}</p>${L.length?`<div class="mall">${L.map(m=>`<button data-id="${esc(m.id)}"><i style="background:${MKC[m.kind][1]}"></i><span><b>${esc(m.name)}</b><small>${m.typ==="essen"?"Essen · ":""}${m.stars?"★".repeat(m.stars)+" · ":""}${MKC[m.kind][0]}${m.note?" · "+esc(m.note.slice(0,50)):""}</small></span></button>`).join("")}</div>`:""}</div></div>`;
poi.querySelectorAll(".mall button").forEach(b=>b.onclick=()=>{const m=MARKS.find(x=>x.id===b.dataset.id);if(!m)return;if(m.poi){poi.innerHTML="";pick(POI.findIndex(p=>p.id===m.poi))}else showMark(m.id)})};
document.getElementById("mList").onclick=()=>showList();
const dm=drawMarks;drawMarks=function(){dm();list()};list();
const mb=document.getElementById("markb"),addB=document.getElementById("mAddMap");
addB.onclick=()=>{mb.click();poi.innerHTML=""};
new MutationObserver(()=>{const on=mb.getAttribute("aria-pressed")==="true";addB.classList.toggle("on",on);addB.setAttribute("aria-label",on?"Eintragen abbrechen":"Spot eintragen")}).observe(mb,{attributes:true,attributeFilter:["aria-pressed"]});
const hb=document.getElementById("mAddHere");
hb.onclick=()=>{if(!navigator.geolocation){say("Standort nicht verfügbar",2500);return}say("Suche deinen Standort …");
navigator.geolocation.getCurrentPosition(p=>{toast.hidden=true;const x=(p.coords.longitude-99.95)*4000*KC,y=(9.81-p.coords.latitude)*4000;
if(x<0||y<0||x>D.w||y>D.h){say("Du bist gerade nicht auf der Insel",2500);return}
clear();tmp={id:"tmp",kind:"v",typ:"ort",stars:0,name:"",note:"",x,y,ts:Date.now()};drawMarks();form(tmp,true);
S.transition().duration(600).call(zoom.transform,d3.zoomIdentity.translate(D.w/2,D.h/2).scale(Math.max(k,5)).translate(-x,-y))},
()=>say("Standort nicht freigegeben",2500),{enableHighAccuracy:true,timeout:15000,maximumAge:60000})}
// Spot öffnen: Fenster über der Seite, Hintergrund unscharf
const ms=st.querySelector(".mside");const sh=document.createElement("div");sh.className="msheet";
const cb=document.createElement("button");cb.className="mclose";cb.setAttribute("aria-label","Schließen");cb.innerHTML="&times;";
sh.append(cb,poi);ms.appendChild(sh);
const closeM=()=>{clear();poi.innerHTML="";drawMarks()};
cb.onclick=closeM;ms.addEventListener("click",e=>{if(e.target===ms)closeM()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&poi.innerHTML)closeM()});
new MutationObserver(()=>{if(poi.innerHTML)sh.scrollTop=0}).observe(poi,{childList:true})}
// Startansicht: Insel so groß wie möglich (Breite füllen), zwischen Titel und Leiste
{const IB={x:42,y:24,w:477,h:553};
const homeT=()=>{const pf=PXF()||0.7,b=svg.getBoundingClientRect(),W=b.width||innerWidth,H=b.height||innerHeight;
const hd=(document.querySelector("header.top")||{}).offsetHeight||60,dk=(document.querySelector(".dock")||{}).offsetHeight||100;
const kk=Math.max(1,Math.min(W/((IB.w+12)*pf),(H-hd-dk)/((IB.h+12)*pf)));
return d3.zoomIdentity.translate(D.w/2,D.h/2+(hd-dk)/2/pf).scale(kk).translate(-(IB.x+IB.w/2),-(IB.y+IB.h/2))};
requestAnimationFrame(()=>S.call(zoom.transform,homeT()));
document.getElementById("zr").onclick=()=>{clear();poi.innerHTML="";S.transition().duration(700).call(zoom.transform,homeT())}}
// Sicherung: Spots als Datei speichern und wieder laden (iPhone löscht Daten mit dem Home-Symbol)
{const exp=async()=>{try{localStorage.setItem("kp_bak",Date.now())}catch(e){}const L=MARKS.filter(m=>m.id!=="tmp");const txt=JSON.stringify({app:"kp-spots",v:1,ts:Date.now(),marks:L},null,1);
const d=new Date();const fn=`phangan-spots-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}.json`;
try{const f=new File([txt],fn,{type:"application/json"});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:"Meine Phangan-Spots"});return}}catch(e){if(e&&e.name==="AbortError")return}
const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"application/json"}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)};
const inp=document.createElement("input");inp.type="file";inp.accept=".json,application/json,text/plain";inp.hidden=true;document.body.appendChild(inp);
inp.onchange=async()=>{const f=inp.files[0];inp.value="";if(!f)return;try{const j=JSON.parse(await f.text());const L=Array.isArray(j)?j:j.marks;if(!Array.isArray(L))throw 0;
const ids=new Set(MARKS.map(m=>m.id));let n=0;L.forEach(m=>{if(m&&m.id&&!ids.has(m.id)&&typeof m.x==="number"&&typeof m.y==="number"){MARKS.push(m);dbSave(m);n++}});
count();drawMarks();showList();say(n?(n===1?"1 Spot geladen":n+" Spots geladen"):"Alle Spots waren schon da",2500)}catch(e){say("Die Datei konnte ich nicht lesen",2500)}};
const sl=showList;showList=function(){sl();const b=poi.querySelector(".pc .b");if(!b)return;const r=document.createElement("div");r.className="mbak";
r.innerHTML=`<button id="mExp">Sichern</button><button id="mImp">Laden</button><p>Deine Spots liegen nur auf diesem iPhone. Mit „Sichern“ speicherst du sie als Datei, zum Beispiel in Dateien oder iCloud.</p>`;b.appendChild(r);
document.getElementById("mExp").onclick=exp;document.getElementById("mImp").onclick=()=>inp.click()}}
// Einmaliges Leeren (23.12.) und Schutz vor Datenverlust
{let done=null;try{done=localStorage.getItem("kp_restored1")}catch(e){}
// 23.12.2026: Wunsch „alle Spots löschen, ich fange neu an“. Einmalig alles entfernen, was vor dieser Nachricht angelegt wurde.
let wiped=null;try{wiped=localStorage.getItem("kp_wipe1")}catch(e){}
if(!wiped){const CUT=1798001390000;const old=MARKS.filter(m=>m.id!=="tmp"&&!((m.ts||0)>CUT));if(old.length){MARKS=MARKS.filter(m=>!old.includes(m));old.forEach(m=>dbDel(m.id));count();drawMarks()}
try{localStorage.setItem("kp_wipe1","1");localStorage.setItem("kp_restored1","1")}catch(e){}done=done||"1"}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
let lb=0;try{lb=+localStorage.getItem("kp_bak")||0}catch(e){}
const last=Math.max(0,...MARKS.map(m=>m.ts||0));if(!done)lb=0;
let sy=null;try{sy=localStorage.getItem("kp_sync")}catch(e){}
if(!sy&&MARKS.length&&last>lb&&Date.now()-lb>6*864e5)setTimeout(()=>{const e=document.querySelector(".mtoast");if(e&&e.hidden){e.textContent="Tipp: Unter „Meine“ die Auto-Sicherung einrichten";e.hidden=false;setTimeout(()=>e.hidden=true,5000)}},done?2500:5000)}
