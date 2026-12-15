let ME=null;const GW=el("g",{},Z);
const MOO={kp:{1:["Thong Sala",99.9994,9.7081],3:["Maduea Wan, an der Straße Thong Sala–Chaloklum",100.0062,9.7353],4:["bei Wat Phu Khao Noi",99.9932,9.7281],6:["Wok Tum",99.9835,9.7400],7:["zwischen Chaloklum und eurer Unterkunft",100.0061,9.7771],8:["Sri Thanu",99.9700,9.7520]},bt:{3:["Ban Tai",100.0230,9.7030],5:["Thong Nai Pan",100.0570,9.7720],6:["Haad Rin",100.0640,9.6775]}};
const PLACEKW=[[/hin\s*kong/i,"Hin Kong",99.9780,9.7499],[/wok\s*tum|woktum|nai\s*wok/i,"Wok Tum",99.9819,9.7378],[/s(r)?i\s*thanu|srithanu/i,"Sri Thanu",99.9662,9.7558],[/ha+d\s*yao|had\s*yao/i,"Haad Yao",99.9673,9.7748],[/ha+d\s*salad/i,"Haad Salad",99.9728,9.7851],[/mae\s*ha+d/i,"Mae Haad",99.9822,9.7958],[/chalo(k|c)\s*lum|chaloklum/i,"Chaloklum",100.0070,9.7853],[/thong\s*nai\s*pan/i,"Thong Nai Pan",100.0546,9.7747],[/ha+d\s*rin|hadrin/i,"Haad Rin",100.0656,9.6756],[/ban\s*khai|baan\s*khai|baan\s*kai/i,"Ban Khai",100.0366,9.6994],[/thong\s*sala|thongsala/i,"Thong Sala",99.9864,9.7106],[/ban\s*tai|baan\s*tai/i,"Ban Tai",100.0192,9.7038],[/madua\s*wan|maduea\s*wan|madeua\s*wan/i,"Maduea Wan",100.0076,9.7387],[/nai\s*suan/i,"Nai Suan",100.0098,9.7265]];
function parseAddr(s){s=String(s||"");const clean=s.replace(/\S+\s+(rd\.?|road)(?=\W|$)/gi," ").replace(/(soi|ถนน|ซอย)\s*\S+/gi," ");
const m=s.match(/(?:moo|m\.|หมู่(?:ที่)?)\s*(\d{1,2})/i);const t=/ban\s*tai|บ้านใต้|baantai/i.test(s)?"bt":"kp";
if(m){const e=MOO[t][+m[1]];if(e)return{name:e[0],lat:e[2],lon:e[1],moo:+m[1]}}
for(const [re,n,lo,la] of PLACEKW){if(re.test(clean))return{name:n,lat:la,lon:lo,moo:null}}return null}
function parseLL(s){s=String(s||"").replace(/,(?=\d{3,}\b)/g,".");const nums=(s.match(/-?\d{1,3}\.\d{3,}/g)||[]).map(Number);
for(let i=0;i<nums.length-1;i++){const a=nums[i],b=nums[i+1];if(a>9.4&&a<10.1&&b>99.7&&b<100.4)return[a,b];if(b>9.4&&b<10.1&&a>99.7&&a<100.4)return[b,a]}
const dms=[...s.matchAll(/(\d{1,3})°\s*(\d{1,2})['’′]\s*([\d.]+)?["”″]?\s*([NSEO])/gi)].map(m=>(+m[1]+ +m[2]/60+(+m[3]||0)/3600));if(dms.length>=2&&dms[0]>9.4&&dms[0]<10.1)return[dms[0],dms[1]];return null}
const toXY=(lat,lon)=>[(lon-99.95)*4000*KC,(9.81-lat)*4000];
function drawMe(){GW.innerHTML="";if(!ME)return;const r=8/Math.pow(k,.8);if(ME.acc&&!ME.approx)el("circle",{cx:ME.x,cy:ME.y,r:Math.max(ME.acc/27.8,1),fill:"#3fa7ff",opacity:.12},GW);if(ME.approx)el("circle",{cx:ME.x,cy:ME.y,r:22,fill:"#3fa7ff",opacity:.18,stroke:"#3fa7ff","stroke-width":1.5/k,"stroke-dasharray":`${4/k} ${3/k}`},GW);el("circle",{cx:ME.x,cy:ME.y,r:r*2.4,fill:"#3fa7ff",opacity:.25},GW);el("circle",{cx:ME.x,cy:ME.y,r,fill:"#3fa7ff",stroke:"#fff","stroke-width":2.5/k},GW);const t=el("text",{class:"ml"},GW);LBL(t,ME.x+r*1.6,ME.y+FS(4.5),13);t.textContent=ME.approx?"Ungefähr hier":"Du bist hier"}

const drawMarks0=drawMarks;drawMarks=function(){drawMarks0();drawMe()};
function distKm(x1,y1,x2,y2){return Math.hypot(x1-x2,y1-y2)*27.8/1000}
function showMe(){const {x,y,lat,lon}=ME;clear();drawMe();
S.transition().duration(700).call(zoom.transform,d3.zoomIdentity.translate(D.w/2,D.h/2).scale(Math.max(k,3.5)).translate(-x,-y));
const near=POI.map((p,i)=>({p,i,d:distKm(x,y,p.x,p.y)})).sort((a,b)=>a.d-b.d).slice(0,4);
const reg=near[0]?RN[near[0].p.reg].n:"";const home=distKm(x,y,D.start[0],D.start[1]);const fmt=d=>d<1?Math.round(d*1000/10)*10+" m":d.toFixed(1).replace(".",",")+" km";
poi.innerHTML=`<div class="pc"><div class="b"><h3 style="font-size:22px">${home<0.4&&!ME.approx?"Du bist bei eurer Unterkunft":"Du bist "+(reg?"im "+reg:"auf der Insel")}</h3><p class="hint" style="margin-top:4px">In der Nähe von ${esc(near[0].p.n)}</p><div class="addhere"><button id="addFood"><span>+</span>Essen hier eintragen</button><button id="addPlace"><span>+</span>Ort hier eintragen</button></div>${ME.approx?`<p class="hint" style="margin-top:4px">Ungefähr, aus der Adresse</p>`:ME.acc?`<p class="hint" style="margin-top:4px">GPS, auf ±${Math.round(ME.acc)} m genau</p>`:""}
<div class="ride"><div><span>ZUR UNTERKUNFT</span><b>${fmt(home)}</b></div><div><span>FAHRZEIT ETWA</span><b>${Math.max(2,Math.round(home*1.45/24*60))} Min.</b></div></div>
<div class="nav2"><a class="gm am" href="https://maps.apple.com/?daddr=9.7736334,100.0049516&dirflg=d">Heimweg in Apple Karten</a></div>
${sugg(x,y)}
<div class="rowb" style="margin-top:12px"><button id="meNew">Neu</button></div></div></div>`;
poi.querySelectorAll(".sg2 button[data-i]").forEach(b=>b.onclick=()=>pick(+b.dataset.i));poi.querySelectorAll(".sg2 button[data-z]").forEach(b=>b.onclick=()=>showFood(+b.dataset.z));poi.querySelectorAll(".sg2 button[data-m]").forEach(b=>b.onclick=()=>showMark(b.dataset.m));
document.getElementById("meNew").onclick=whereForm;
const add=t=>{tmp={id:"tmp",kind:"v",typ:t,stars:0,name:"",note:"",x,y,ts:Date.now()};drawMarks();form(tmp,true)};document.getElementById("addFood").onclick=()=>add("essen");document.getElementById("addPlace").onclick=()=>add("ort")}
function setME(lat,lon,approx,acc){const [x,y]=toXY(lat,lon);if(x<-20||y<-20||x>D.w+20||y>D.h+20)return false;
ME={x,y,lat,lon,ts:Date.now(),approx:approx||null,acc:acc||null};try{sessionStorage.setItem("kp_me",JSON.stringify(ME))}catch(e){}showMe();return true}
let GPSW=null;
function gps(onErr){if(!navigator.geolocation){onErr&&onErr("Standort ist hier nicht verfügbar. Öffne den Guide über das App-Symbol.");return}
const b=document.getElementById("wGps");if(b){b.textContent="Suche Standort…";b.disabled=true}
navigator.geolocation.getCurrentPosition(p=>{const c=p.coords;if(!setME(c.latitude,c.longitude,null,c.accuracy)){onErr&&onErr("Du bist gerade nicht auf Koh Phangan.");if(b){b.textContent="Genauen Standort verwenden";b.disabled=false}return}
if(GPSW!==null)navigator.geolocation.clearWatch(GPSW);let n=0;
GPSW=navigator.geolocation.watchPosition(q=>{if(!ME||ME.approx)return;const [x,y]=toXY(q.coords.latitude,q.coords.longitude);ME.x=x;ME.y=y;ME.lat=q.coords.latitude;ME.lon=q.coords.longitude;ME.acc=q.coords.accuracy;drawMe();if(++n>40){navigator.geolocation.clearWatch(GPSW);GPSW=null}},()=>{},{enableHighAccuracy:true,maximumAge:5000})},
e=>{if(b){b.textContent="Genauen Standort verwenden";b.disabled=false}onErr&&onErr(e.code===1?"Standortzugriff ist aus. Einstellungen › Datenschutz › Ortungsdienste › Safari-Websites › „Beim Verwenden“ und „Genauer Standort“ an.":"Kein GPS-Signal. Kurz warten und nochmal tippen.")},{enableHighAccuracy:true,timeout:15000,maximumAge:0})}
function whereForm(){clear();poi.innerHTML=`<div class="pc"><div class="b"><h3>Wo bin ich?</h3>
<div class="mform"><div class="rowb" style="margin:0 0 10px"><button class="ok" id="wGps" style="flex:1">Genauen Standort verwenden</button></div><input id="wIn" inputmode="text" autocomplete="off" placeholder="Standort einfügen"><p id="wErr" class="warn" hidden></p><div class="rowb"><button id="wGo">Anzeigen</button></div></div>
</div></div>`;
const inp=document.getElementById("wIn"),er=document.getElementById("wErr");inp.oninput=()=>{er.hidden=true};
const go=()=>{let ll=parseLL(inp.value),approx=null;if(!ll){const a=parseAddr(inp.value);if(a){ll=[a.lat,a.lon];approx=a}}if(!ll){er.textContent=inp.value.trim()?"Diese Adresse kann ich nicht zuordnen.":"Erst einfügen.";er.hidden=false;return}
if(!setME(ll[0],ll[1],approx?approx.name+(approx.moo?" (Moo "+approx.moo+")":""):null)){er.textContent="Nicht auf Koh Phangan.";er.hidden=false}};
document.getElementById("wGps").onclick=()=>gps(msg=>{er.textContent=msg;er.hidden=false});
document.getElementById("wGo").onclick=go;inp.addEventListener("paste",()=>setTimeout(go,60));inp.addEventListener("keydown",e=>{if(e.key==="Enter")go()});setTimeout(()=>inp.focus(),60)}
document.getElementById("goWhere").onclick=()=>{whereForm();document.getElementById("wGps").click();window.scrollTo({top:0,behavior:"smooth"})};
try{const s=JSON.parse(sessionStorage.getItem("kp_me")||"null");if(s&&Date.now()-s.ts<3*36e5){ME=s;drawMe()}}catch(e){}

const estMin=d=>Math.max(2,Math.round(d*1.4/24*60));
const fmtD=d=>d<1?Math.round(d*1000/10)*10+" m":d.toFixed(1).replace(".",",")+" km";
function sugg(x,y){const D2=(a,b)=>distKm(x,y,a,b);
const row=(attr,dot,name,sub,d)=>`<button ${attr}><i style="background:${dot}"></i><span><b>${esc(name)}</b><small>${sub} · ${fmtD(d)} · ca. ${estMin(d)} Min.</small></span></button>`;
const food=FZ.map(([z,key,sub,L],zi)=>({zi,z,L,d:D2(RT[key].x,RT[key].y)})).filter(f=>f.d<4).sort((a,b)=>a.d-b.d).slice(0,2);
const see=POI.map((p,i)=>({p,i,d:D2(p.x,p.y)})).filter(o=>!["ort","gym"].includes(o.p.cat)&&o.d<7).sort((a,b)=>a.d-b.d).slice(0,5);
const wish=MARKS.filter(m=>m.kind==="w").map(m=>{const p=m.poi?POI.find(q=>q.id===m.poi):null;return{m,d:D2(p?p.x:m.x,p?p.y:m.y)}}).filter(o=>o.d<7).sort((a,b)=>a.d-b.d).slice(0,3);
let sun="";try{const st=sunTimes(new Date()).set;const left=(st-new Date())/6e4;if(left>0&&left<150){const west=["zen","secret","haadyao","maehaad"].map(id=>{const i=POI.findIndex(p=>p.id===id);return{i,p:POI[i],d:D2(POI[i].x,POI[i].y)}}).sort((a,b)=>a.d-b.d)[0];
sun=`<p class="sgh">Sonnenuntergang um ${hm(st)}</p><div class="sg2">${row(`data-i="${west.i}"`,"#ff9500",west.p.n,"Sunset-Spot",west.d)}</div>`}}catch(e){}
return `${sun}${wish.length?`<p class="sgh">Auf deiner Merkliste</p><div class="sg2">${wish.map(o=>o.m.poi?row(`data-i="${POI.findIndex(p=>p.id===o.m.poi)}"`,"#ff2d55",o.m.name,"Gemerkt",o.d):row(`data-m="${esc(o.m.id)}"`,"#ff2d55",o.m.name,"Gemerkt",o.d)).join("")}</div>`:""}
<p class="sgh">Sehenswert in der Nähe</p><div class="sg2">${see.map(o=>row(`data-i="${o.i}"`,CAT[o.p.cat][1],o.p.n,CAT[o.p.cat][0],o.d)).join("")||'<p class="hint">Nichts im Umkreis von 7 km.</p>'}</div>
${food.length?`<p class="sgh">Essen in der Nähe</p><div class="sg2">${food.map(f=>row(`data-z="${f.zi}"`,"#ffb35c",f.z,f.L.length+(f.L.length===1?" Tipp":" Tipps"),f.d)).join("")}</div>`:""}`}
const pick0=pick;pick=function(i){pick0(i);const p=POI[i];if(!ME||Date.now()-ME.ts>3*36e5)return;
cancelAnimationFrame(anim);scoot.setAttribute("display","none");route.setAttribute("display","none");halo.setAttribute("display","none");boat.setAttribute("display","none");
const d=`M${ME.x},${ME.y}L${p.x},${p.y}`;route.setAttribute("d",d);halo.setAttribute("d",d);route.style.strokeDasharray="6 7";route.setAttribute("display","");halo.setAttribute("display","none");
const x0=Math.min(ME.x,p.x),y0=Math.min(ME.y,p.y);fit({x:x0,y:y0,width:Math.abs(ME.x-p.x),height:Math.abs(ME.y-p.y)},40,7);
const dist=distKm(ME.x,ME.y,p.x,p.y);const rd=poi.querySelector(".ride");if(rd)rd.innerHTML=`<div><span>VON DIR</span><b>${fmtD(dist)}</b></div><div><span>FAHRZEIT ETWA</span><b>${estMin(dist)} Min.</b></div>`;
const t=poi.querySelector(".t");if(t&&!poi.querySelector(".fromme")){const n=document.createElement("p");n.className="hint fromme";n.style.margin="-6px 0 8px";n.textContent="Luftlinie ab deinem Standort";t.after(n)}};
const clear2=clear;clear=function(){clear2();route.style.strokeDasharray=""};
document.getElementById("zr").addEventListener("click",()=>{poi.innerHTML=""});

(()=>{try{const q=new URLSearchParams(location.search).get("ll");if(q){const ll=parseLL(q.replace(/\s/g,""))||parseLL(q);if(ll)setTimeout(()=>setME(ll[0],ll[1]),400)}}catch(e){}})();
const dm2=drawMarks;drawMarks=function(){dm2();if(!dcQ)dcQ=requestAnimationFrame(declutter)};
