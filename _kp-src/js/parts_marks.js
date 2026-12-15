const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KC=Math.cos(9.73*Math.PI/180);
const toLL=(x,y)=>[+(9.81-y/4000).toFixed(6),+(99.95+x/(4000*KC)).toFixed(6)];
const MKC={v:["Hier war ich","#c6f36b","check"],w:["Will ich hin","#ff7ad9","heart"]};
let MARKS=[],DB=null,UID=null,markMode=false,selMark=null,tmp=null;
try{MARKS=JSON.parse(localStorage.getItem("kp_marks")||"[]")}catch(e){MARKS=[]}
const saveLocal=()=>{try{localStorage.setItem("kp_marks",JSON.stringify(MARKS))}catch(e){}};
const mpath=id=>`data/users/${UID}/${id}`;
async function dbSave(mk){saveLocal();if(DB&&UID){try{await DB.doc(mpath(mk.id)).set(mk)}catch(e){}}}
async function dbDel(id){saveLocal();if(DB&&UID){try{await DB.doc(mpath(id)).delete()}catch(e){}}}
(async()=>{try{if(!window.claude||!claude.use)return;const [db,user]=await Promise.all([claude.use("db"),claude.use("user")]);if(!db||!user)return;
const id=await user.id();if(!id)return;DB=db;UID=id;
const snap=await db.collection(`data/users/${UID}`).get();if(snap&&snap.metadata&&snap.metadata.fromCache&&!snap.docs.length)return;
const remote=(snap.docs||[]).map(d=>d.data());const ids=new Set(remote.map(r=>r.id));
const onlyLocal=MARKS.filter(m=>!ids.has(m.id));MARKS=[...remote.map(r=>({...r})),...onlyLocal];saveLocal();onlyLocal.forEach(m=>dbSave(m));drawMarks();count()}catch(e){}})();
const GM=el("g",{},Z);
function count(){document.getElementById("mcnt").textContent=MARKS.length}
let drawMarks=function(){GM.innerHTML="";const L=[...MARKS];if(tmp)L.push(tmp);
L.forEach(mk=>{let x=mk.x,y=mk.y;if(mk.poi){const p=POI.find(q=>q.id===mk.poi);if(!p)return;x=p.x+9/Math.pow(k,.8);y=p.y-9/Math.pow(k,.8)}
const sel=selMark&&selMark.id===mk.id;const g=el("g",{class:"mrk"+(sel?" sel":""),tabindex:0,role:"button","aria-label":mk.name||"Markierung"},GM);
const r=(mk.poi?6:9)/Math.pow(k,.8)*(sel?1.3:1);const c=MKC[mk.kind][1];
if(!mk.poi){el("path",{d:`M${x},${y}L${x-r*.7},${y-r*1.3}A${r},${r} 0 1 1 ${x+r*.7},${y-r*1.3}Z`,fill:c,class:"pin","stroke-width":1.6/k},g)}else el("circle",{cx:x,cy:y,r,fill:c,class:"pin","stroke-width":1.4/k},g);
const cy=mk.poi?y:y-r*1.9;const s=r*1.3/24;const ig=el("g",{fill:"none",stroke:"#071a16","stroke-width":2.6,"stroke-linecap":"round","stroke-linejoin":"round",transform:`translate(${x-12*s},${cy-12*s}) scale(${s})`},g);ig.innerHTML=ICO[mk.typ==="essen"?"essen":MKC[mk.kind][2]];
if(!mk.poi&&(k>=2||sel||mk===tmp)){const t=el("text",{},g);LBL(t,x+r+FS(4),cy+FS(LS()*.36),LS());t.textContent=mk.name||"Neuer Ort"}
if(mk!==tmp)g.addEventListener("click",e=>{e.stopPropagation();if(mk.poi){pick(POI.findIndex(p=>p.id===mk.poi))}else showMark(mk.id)})});};
const markB=document.getElementById("markb"),mhint=document.getElementById("mhint");
function setMode(on){markMode=on;markB.setAttribute("aria-pressed",on);mhint.hidden=!on;svg.style.cursor=on?"crosshair":""}
markB.onclick=()=>{setMode(!markMode);if(markMode){clear();poi.innerHTML=`<div class="pc"><div class="b"><span class="tag" style="background:#ff7ad9;color:#071a16">Markieren</span><h3 style="margin-top:10px">Wo warst du?</h3><p class="hint" style="margin-top:6px">Zoome nah ran und tippe genau auf die Stelle. Danach gibst du ihr einen Namen und eine Notiz.</p></div></div>`}};
svg.addEventListener("click",e=>{if(!markMode)return;const [x,y]=d3.pointer(e,Z);tmp={id:"tmp",kind:"v",typ:"ort",stars:0,name:"",note:"",x,y,ts:Date.now()};setMode(false);drawMarks();form(tmp,true)});
function form(mk,isNew){poi.innerHTML=`<div class="pc"><div class="b"><span class="tag" style="background:#ff7ad9;color:#071a16">${isNew?"Neuer Ort":"Bearbeiten"}</span><div class="mform"><div class="seg segt"><button data-t="essen" aria-pressed="${mk.typ==="essen"}">Essen und Trinken</button><button data-t="ort" aria-pressed="${mk.typ!=="essen"}">Ort oder Spot</button></div><div class="seg"><button data-k="v" aria-pressed="${mk.kind==="v"}">Hier war ich</button><button data-k="w" aria-pressed="${mk.kind==="w"}">Will ich hin</button></div><div class="stars" role="group" aria-label="Eigene Bewertung">${[1,2,3,4,5].map(n=>`<button data-s="${n}" aria-label="${n} Sterne" aria-pressed="${(mk.stars||0)>=n}">★</button>`).join("")}<small>Deine Bewertung</small></div><input id="mname" maxlength="60" placeholder="${mk.typ==="essen"?"Name, z.B. Pad-Thai-Stand am Markt":"Name, z.B. Schöne Bucht"}" value="${esc(mk.name)}"><textarea id="mnote" maxlength="500" placeholder="${mk.typ==="essen"?"Was war gut? Preis? z.B. Mango-Shake 60 Baht":"Notiz, z.B. ruhig, gut zum Schnorcheln"}">${esc(mk.note)}</textarea><p id="merr" class="warn" hidden>Gib dem Ort einen Namen.</p><div class="rowb"><button class="ok" id="msave">Speichern</button><button id="mcancel">Abbrechen</button></div></div></div></div>`;
let kind=mk.kind,typ=mk.typ||"ort",stars=mk.stars||0;
poi.querySelectorAll(".seg:not(.segt) button").forEach(b=>b.onclick=()=>{kind=b.dataset.k;poi.querySelectorAll(".seg:not(.segt) button").forEach(x=>x.setAttribute("aria-pressed",x===b));if(isNew){tmp.kind=kind;drawMarks()}});
poi.querySelectorAll(".segt button").forEach(b=>b.onclick=()=>{typ=b.dataset.t;poi.querySelectorAll(".segt button").forEach(x=>x.setAttribute("aria-pressed",x===b));if(isNew){tmp.typ=typ;drawMarks()}});
poi.querySelectorAll(".stars button").forEach(b=>b.onclick=()=>{const n=+b.dataset.s;stars=stars===n?0:n;poi.querySelectorAll(".stars button").forEach(x=>x.setAttribute("aria-pressed",+x.dataset.s<=stars))});
const nm=document.getElementById("mname"),er=document.getElementById("merr");nm.oninput=()=>{er.hidden=true};
document.getElementById("mcancel").onclick=()=>{tmp=null;drawMarks();isNew?poi.innerHTML=`<div class="pc"><div class="b"><h3>Abgebrochen</h3><p class="hint" style="margin-top:6px">Nichts gespeichert.</p></div></div>`:showMark(mk.id)};
document.getElementById("msave").onclick=()=>{const name=nm.value.trim();if(!name){er.hidden=false;nm.focus();return}
const note=document.getElementById("mnote").value.trim();let rec;
if(isNew){rec={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),kind,typ,stars,name,note,x:+mk.x.toFixed(2),y:+mk.y.toFixed(2),poi:null,ts:Date.now()};MARKS.push(rec);tmp=null}
else{rec=MARKS.find(m=>m.id===mk.id);rec.kind=kind;rec.typ=typ;rec.stars=stars;rec.name=name;rec.note=note}
dbSave(rec);count();drawMarks();showMark(rec.id,true)};if(isNew)setTimeout(()=>nm.focus(),50)}
function showMark(id,just){const mk=MARKS.find(m=>m.id===id);if(!mk)return;clear();selMark=mk;drawMarks();
const [lat,lon]=toLL(mk.x,mk.y);const dx=(mk.x-D.start[0])*27.8/1000,dy=(mk.y-D.start[1])*27.8/1000;const air=Math.hypot(dx,dy);const est=Math.max(2,Math.round(air*1.45/24*60/5)*5);
const d=new Date(mk.ts);const ds=d.toLocaleDateString("de-DE",{day:"numeric",month:"long"});
poi.innerHTML=`<div class="pc"><div class="b"><span class="tag" style="background:${MKC[mk.kind][1]};color:#071a16">${MKC[mk.kind][0]}</span>${mk.typ==="essen"?'<span class="tag" style="background:#ffb35c;color:#071a16;margin-left:6px">Essen</span>':""}${just?'<span class="saved"> · Gespeichert</span>':""}<h3 style="margin-top:10px;font-size:22px"></h3><p class="saved" style="margin-top:2px">${mk.stars?`<span class="st5">${"★".repeat(mk.stars)}${"☆".repeat(5-mk.stars)}</span> · `:""}Markiert am ${ds}</p>${mk.note?`<p id="mnt" style="margin-top:8px"></p>`:""}<div class="ride"><div><span>LUFTLINIE</span><b>${air.toFixed(1).replace(".",",")} km</b></div><div><span>FAHRZEIT ETWA</span><b>${est} Min.</b></div></div><div class="nav2"><a class="gm am" href="https://maps.apple.com/?daddr=${lat},${lon}&dirflg=d">Route starten</a></div><div class="rowb" style="margin-top:12px"><button id="medit">Bearbeiten</button><button class="del" id="mdel">Löschen</button></div></div></div>`;
poi.querySelector("h3").textContent=mk.name;if(mk.note)document.getElementById("mnt").textContent=mk.note;
document.getElementById("medit").onclick=()=>form(mk,false);
const db=document.getElementById("mdel");db.onclick=()=>{if(db.dataset.c){MARKS=MARKS.filter(m=>m.id!==mk.id);dbDel(mk.id);selMark=null;count();drawMarks();showList()}else{db.dataset.c=1;db.textContent="Wirklich löschen?"}};
if(!just)S.transition().duration(600).call(zoom.transform,d3.zoomIdentity.translate(D.w/2,D.h/2).scale(Math.max(k,4)).translate(-mk.x,-mk.y))}
function showList(){clear();selMark=null;drawMarks();const L=[...MARKS].sort((a,b)=>b.ts-a.ts);
poi.innerHTML=`<div class="pc"><div class="b"><span class="tag" style="background:#ffd54a;color:#071a16">Meine Orte</span><h3 style="margin-top:10px">${L.length?(L.length===1?"1 gespeicherter Ort":L.length+" gespeicherte Orte"):"Noch nichts markiert"}</h3><p class="hint" style="margin-top:6px">${L.length?"Antippen zeigt den Ort auf der Karte.":"Tippe auf „+ Markieren“ in der Karte oder bei einem Spot auf „Hier war ich“."}</p><div class="mlist">${L.map(m=>`<button data-id="${esc(m.id)}"><i style="background:${MKC[m.kind][1]}"></i><span><b>${esc(m.name)}</b><small>${m.typ==="essen"?"Essen · ":""}${m.stars?"★".repeat(m.stars)+" · ":""}${MKC[m.kind][0]} · ${new Date(m.ts).toLocaleDateString("de-DE",{day:"numeric",month:"short"})}${m.note?" · "+esc(m.note.slice(0,40)):""}</small></span></button>`).join("")}</div></div></div>`;
poi.querySelectorAll(".mlist button").forEach(b=>b.onclick=()=>{const m=MARKS.find(x=>x.id===b.dataset.id);if(m.poi)pick(POI.findIndex(p=>p.id===m.poi));else showMark(m.id)})}
document.getElementById("goMine").onclick=showList;
function poiActs(p){const box=poi.querySelector(".poiact");if(!box)return;const has=kd=>MARKS.find(m=>m.poi===p.id&&m.kind===kd);
const r=()=>{box.innerHTML=`<button class="v" aria-pressed="${!!has("v")}">${has("v")?"Hier war ich ✓":"Hier war ich"}</button><button class="w" aria-pressed="${!!has("w")}">${has("w")?"Gemerkt ✓":"Merken"}</button>`;
box.querySelectorAll("button").forEach(b=>b.onclick=()=>{const kd=b.classList.contains("v")?"v":"w";const ex=has(kd);
if(ex){MARKS=MARKS.filter(m=>m!==ex);dbDel(ex.id)}else{const rec={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),kind:kd,name:p.n,note:"",x:p.x,y:p.y,poi:p.id,ts:Date.now()};
if(kd==="v"){const w=has("w");if(w){MARKS=MARKS.filter(m=>m!==w);dbDel(w.id)}}MARKS.push(rec);dbSave(rec)}count();drawMarks();r()})};r()}
const clear1=clear;clear=function(){clear1();selMark=null;if(tmp){tmp=null};try{applyLay()}catch(e){}};
count();drawMarks();
