// Nur meine Spots (Wunsch Dez. 2026): Vorschläge, Abschnitte und Legende ausgeblendet. Karte zeigt nur eigene Orte (+ Ortsnamen, Zuhause).
// Der übrige Code bleibt drin, damit man es leicht zurückholen kann: diese Datei aus build.sh nehmen.
{document.documentElement.classList.add("onlymine");
Object.keys(LAY).forEach(k=>LAY[k]=0);LAY.mine=1;LAY.names=1;applyLay();
sugg=()=>"";
const st=document.getElementById("steuer");
const top=document.createElement("div");top.className="madd";
top.innerHTML=`<button id="mAddMap" class="pri"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>Spot eintragen</button><button id="mAddHere" aria-label="Spot hier, wo ich bin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 18.5l7.3 2.5c.6.2 1-.4.8-.9L12 3 3.9 20.1c-.2.5.2 1.1.8.9z"/></svg>Hier</button><button id="mList"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/></svg>Meine<em id="mN">0</em></button>`;
st.prepend(top);
function list(){document.getElementById("mN").textContent=MARKS.length}
showList=function(){clear();selMark=null;drawMarks();const L=[...MARKS].sort((a,b)=>b.ts-a.ts);
poi.innerHTML=`<div class="pc"><div class="b"><h3 style="font-size:22px">Meine Spots</h3><p class="hint" style="margin-top:4px">${L.length?(L.length===1?"1 Spot":L.length+" Spots")+" · antippen zeigt ihn auf der Karte":"Noch keine Spots. Tippe auf „Spot eintragen“ und dann auf die Stelle in der Karte."}</p>${L.length?`<div class="mall">${L.map(m=>`<button data-id="${esc(m.id)}"><i style="background:${MKC[m.kind][1]}"></i><span><b>${esc(m.name)}</b><small>${m.typ==="essen"?"Essen · ":""}${m.stars?"★".repeat(m.stars)+" · ":""}${MKC[m.kind][0]}${m.note?" · "+esc(m.note.slice(0,50)):""}</small></span></button>`).join("")}</div>`:""}</div></div>`;
poi.querySelectorAll(".mall button").forEach(b=>b.onclick=()=>{const m=MARKS.find(x=>x.id===b.dataset.id);if(!m)return;if(m.poi){poi.innerHTML="";pick(POI.findIndex(p=>p.id===m.poi))}else showMark(m.id)})};
document.getElementById("mList").onclick=()=>showList();
const dm=drawMarks;drawMarks=function(){dm();list()};list();
document.getElementById("mAddMap").onclick=()=>{document.getElementById("markb").click();poi.innerHTML="";window.scrollTo({top:0,behavior:"smooth"})};
const hb=document.getElementById("mAddHere");
hb.onclick=()=>{if(!navigator.geolocation){hb.textContent="Standort nicht verfügbar";return}const t0=hb.innerHTML;hb.textContent="Suche Standort …";
navigator.geolocation.getCurrentPosition(p=>{hb.innerHTML=t0;const x=(p.coords.longitude-99.95)*4000*KC,y=(9.81-p.coords.latitude)*4000;
if(x<0||y<0||x>D.w||y>D.h){hb.textContent="Du bist nicht auf der Insel";setTimeout(()=>hb.innerHTML=t0,2500);return}
clear();tmp={id:"tmp",kind:"v",typ:"ort",stars:0,name:"",note:"",x,y,ts:Date.now()};drawMarks();form(tmp,true);
S.transition().duration(600).call(zoom.transform,d3.zoomIdentity.translate(D.w/2,D.h/2).scale(Math.max(k,5)).translate(-x,-y));window.scrollTo({top:0,behavior:"smooth"})},
()=>{hb.textContent="Standort nicht freigegeben";setTimeout(()=>hb.innerHTML=t0,2500)},{enableHighAccuracy:true,timeout:15000,maximumAge:60000})}
// Spot öffnen: Fenster über der Seite, Hintergrund unscharf
const ms=st.querySelector(".mside");const sh=document.createElement("div");sh.className="msheet";
const cb=document.createElement("button");cb.className="mclose";cb.setAttribute("aria-label","Schließen");cb.innerHTML="&times;";
sh.append(cb,poi);ms.appendChild(sh);
const closeM=()=>{clear();poi.innerHTML="";drawMarks()};
cb.onclick=closeM;ms.addEventListener("click",e=>{if(e.target===ms)closeM()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&poi.innerHTML)closeM()});
new MutationObserver(()=>{if(poi.innerHTML)sh.scrollTop=0}).observe(poi,{childList:true})}
