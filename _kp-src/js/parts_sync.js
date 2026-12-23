// Automatische Sicherung der eigenen Spots in ein privates GitHub-Repo (Wunsch 23.12.2026).
// Der Zugangsschlüssel liegt nur auf dem Gerät (localStorage "kp_sync"), nie im Code.
// Datei im Repo: spots.json = {app,v,ts,marks:[...],del:[gelöschte ids]}
{const SK="kp_sync",DK="kp_del",DEF_REPO="emanuelborovik/phangan-spots";
const T=()=>document.querySelector(".mtoast");let st0=0;const say2=(t,ms)=>{const e=T();if(!e)return;e.textContent=t;e.hidden=false;clearTimeout(st0);st0=setTimeout(()=>e.hidden=true,ms||3000)};
let cfg=null;try{cfg=JSON.parse(localStorage.getItem(SK)||"null")}catch(e){}
let DEL=[];try{DEL=JSON.parse(localStorage.getItem(DK)||"[]")}catch(e){}
const saveDel=()=>{try{localStorage.setItem(DK,JSON.stringify(DEL.slice(-500)))}catch(e){}};
let sha=null,busy=false,again=false,tm=0,state=cfg?"…":"aus",lastOk=0;try{lastOk=+localStorage.getItem("kp_sync_ok")||0}catch(e){}
const H=c=>({Authorization:"Bearer "+c.token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"});
const URLF=c=>`https://api.github.com/repos/${c.repo}/contents/spots.json`;
const b64e=s=>btoa(unescape(encodeURIComponent(s))),b64d=s=>decodeURIComponent(escape(atob(String(s).replace(/\s/g,""))));
const hhmm=t=>new Date(t).toLocaleString("de-DE",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
function setState(s){state=s;const el=document.getElementById("mSyncS");if(el)el.textContent=label()}
function label(){if(!cfg)return"Aus";if(state==="ok")return"An · gesichert "+hhmm(lastOk);if(state==="auth")return"Schlüssel ungültig oder abgelaufen";if(state==="off")return"An · wartet auf Internet";return"An · prüfe …"}
async function pull(c){const r=await fetch(URLF(c)+"?t="+Date.now(),{headers:H(c),cache:"no-store"});
if(r.status===404){sha=null;return null}if(!r.ok)throw r.status;const j=await r.json();sha=j.sha;return JSON.parse(b64d(j.content))}
function merge(rem){if(!rem)return 0;const del=new Set([...DEL,...(rem.del||[])]);DEL=[...del];saveDel();
const ids=new Set(MARKS.map(m=>m.id));let n=0;(rem.marks||[]).forEach(m=>{if(m&&m.id&&m.id!=="tmp"&&!ids.has(m.id)&&!del.has(m.id)&&typeof m.x==="number"){MARKS.push(m);n++}});
const b=MARKS.length;MARKS=MARKS.filter(m=>!del.has(m.id));if(n||MARKS.length!==b){saveLocal();count();drawMarks()}return n}
async function sync(){if(!cfg)return;if(busy){again=true;return}busy=true;const c=cfg;
try{const rem=await pull(c);const n=merge(rem);
const L=MARKS.filter(m=>m.id!=="tmp");const same=rem&&JSON.stringify(rem.marks||[])===JSON.stringify(L)&&JSON.stringify(rem.del||[])===JSON.stringify(DEL.slice(-500));
if(!same){const body={message:"Spots "+new Date().toISOString().slice(0,16).replace("T"," "),content:b64e(JSON.stringify({app:"kp-spots",v:1,ts:Date.now(),marks:L,del:DEL.slice(-500)},null,1))};if(sha)body.sha=sha;
const r=await fetch(URLF(c),{method:"PUT",headers:H(c),body:JSON.stringify(body)});
if(r.status===409||r.status===422)again=true;else if(!r.ok)throw r.status;else sha=(await r.json()).content.sha}
lastOk=Date.now();try{localStorage.setItem("kp_sync_ok",lastOk)}catch(e){}setState("ok");busy=false;if(again){again=false;setTimeout(sync,1200)}return n}
catch(e){busy=false;setState(e===401||e===403||e===404?"auth":"off");return -1}}
const soon=()=>{clearTimeout(tm);tm=setTimeout(sync,1500)};
// Jede Änderung löst die Sicherung aus
const ds=dbSave;dbSave=function(mk){const p=ds(mk);soon();return p};
const dd=dbDel;dbDel=function(id){if(id&&id!=="tmp"&&!DEL.includes(id)){DEL.push(id);saveDel()}const p=dd(id);soon();return p};
if(cfg){setTimeout(sync,600)}
addEventListener("online",()=>{if(cfg)soon()});
document.addEventListener("visibilitychange",()=>{if(cfg&&document.visibilityState==="visible")soon()});
// Einrichten in „Meine“
function setup(){const b=poi.querySelector(".pc .b");if(!b)return;
b.innerHTML=`<span class="tag" style="background:var(--sea);color:#071a16">Auto-Sicherung</span><h3 style="margin-top:10px">Mit GitHub verbinden</h3>
<p class="hint" style="margin-top:6px">Füge deinen Zugangsschlüssel ein. Er bleibt nur auf diesem Gerät. Danach wird jede Änderung automatisch in dein privates Repo gesichert, und nach einer Neuinstallation holst du alles mit dem gleichen Schlüssel zurück.</p>
<div class="mform"><input id="sTok" placeholder="github_pat_…" autocomplete="off" autocapitalize="off" spellcheck="false" value="${cfg?esc(cfg.token):""}"><input id="sRepo" placeholder="name/repo" autocapitalize="off" spellcheck="false" value="${esc(cfg?cfg.repo:DEF_REPO)}">
<p id="sErr" class="warn" hidden></p><div class="rowb"><button class="ok" id="sGo">Verbinden</button><button id="sBack">Zurück</button></div>${cfg?`<div class="rowb"><button id="sOff">Auto-Sicherung ausschalten</button></div>`:""}</div>`;
const err=t=>{const e=document.getElementById("sErr");e.textContent=t;e.hidden=!t};
document.getElementById("sBack").onclick=showList;
if(cfg)document.getElementById("sOff").onclick=()=>{cfg=null;try{localStorage.removeItem(SK)}catch(e){}setState("aus");showList()};
document.getElementById("sGo").onclick=async()=>{const token=document.getElementById("sTok").value.trim(),repo=document.getElementById("sRepo").value.trim().replace(/^https?:\/\/github\.com\//,"").replace(/\/$/,"");
if(!token){err("Füge zuerst den Schlüssel ein.");return}if(!/^[\w.-]+\/[\w.-]+$/.test(repo)){err("Repo bitte als name/repo angeben.");return}
const go=document.getElementById("sGo");go.disabled=true;go.textContent="Prüfe …";err("");
try{const r=await fetch(`https://api.github.com/repos/${repo}`,{headers:H({token}),cache:"no-store"});
if(r.status===401){err("Der Schlüssel stimmt nicht.");return}if(r.status===404||r.status===403){err("Das Repo finde ich mit diesem Schlüssel nicht. Hat der Schlüssel Zugriff auf genau dieses Repo?");return}if(!r.ok){err("GitHub antwortet gerade nicht. Versuch es gleich nochmal.");return}
cfg={token,repo};try{localStorage.setItem(SK,JSON.stringify(cfg))}catch(e){}sha=null;const n=await sync();
if(n<0){err("Speichern hat nicht geklappt. Braucht der Schlüssel die Berechtigung „Contents: Read and write“?");return}
showList();say2(n>0?(n===1?"Verbunden · 1 Spot geholt":"Verbunden · "+n+" Spots geholt"):"Verbunden · Auto-Sicherung ist an",3000)}
catch(e){err("Keine Verbindung. Bist du online?")}finally{go.disabled=false;go.textContent="Verbinden"}}}
const sl2=showList;showList=function(){sl2();const r=poi.querySelector(".mbak");if(!r)return;
const p=r.querySelector("p");if(p)p.textContent=cfg?"Deine Spots werden automatisch in dein privates GitHub-Repo gesichert. „Sichern“ speichert zusätzlich eine Datei.":"Deine Spots liegen nur auf diesem iPhone. Richte die Auto-Sicherung ein, dann gehen sie nicht mehr verloren.";
const s=document.createElement("button");s.className="msync";s.id="mSync";s.innerHTML=`<b>Auto-Sicherung</b><span id="mSyncS">${label()}</span>`;s.onclick=setup;r.appendChild(s)}}
