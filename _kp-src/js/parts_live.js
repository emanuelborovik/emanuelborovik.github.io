// Live-Standort: blauer Punkt mit Richtung, Karte folgt, Navigation mit Restweg
const LV={on:false,follow:false,watch:null,head:null,gpsHead:null,spd:null,T:null,lastR:0,lastXY:null,wl:null,nav:false};
const mapbox=svg.closest(".mapbox");
const liveB=document.createElement("button");liveB.className="liveb";liveB.id="liveb";liveB.setAttribute("aria-label","Live-Standort");
liveB.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4 3.5 10.8l7 2.7 2.7 7z"/></svg>`;
const navBar=document.createElement("div");navBar.className="navbar";navBar.hidden=true;
const liveMsg=document.createElement("div");liveMsg.className="livemsg";liveMsg.hidden=true;
mapbox.append(liveB,navBar,liveMsg);
const say=(t,ms)=>{liveMsg.textContent=t;liveMsg.hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>{liveMsg.hidden=true},ms||3500)};
const liveUI=()=>{liveB.classList.toggle("on",LV.on);liveB.classList.toggle("fol",LV.on&&LV.follow)};
const curHead=()=>LV.spd!=null&&LV.spd>1.5&&LV.gpsHead!=null&&!isNaN(LV.gpsHead)?LV.gpsHead:LV.head;

drawMe=function(){GW.innerHTML="";if(!ME)return;const r=8/Math.pow(k,.8);
if(ME.acc&&!ME.approx)el("circle",{cx:ME.x,cy:ME.y,r:Math.max(ME.acc/27.8,1),fill:"#3fa7ff",opacity:.12},GW);
if(ME.approx)el("circle",{cx:ME.x,cy:ME.y,r:22,fill:"#3fa7ff",opacity:.18,stroke:"#3fa7ff","stroke-width":1.5/k,"stroke-dasharray":`${4/k} ${3/k}`},GW);
const h=LV.on?curHead():null;
if(h!=null){const R=r*5.5,a=34*Math.PI/180;const cone=el("path",{d:`M${ME.x},${ME.y}L${ME.x+R*Math.sin(-a)},${ME.y-R*Math.cos(a)}A${R},${R} 0 0 1 ${ME.x+R*Math.sin(a)},${ME.y-R*Math.cos(a)}Z`,fill:"url(#lvcone)",transform:`rotate(${h} ${ME.x} ${ME.y})`},GW)}
else el("circle",{cx:ME.x,cy:ME.y,r:r*2.4,fill:"#3fa7ff",opacity:.25,class:LV.on?"lvpulse":""},GW);
el("circle",{cx:ME.x,cy:ME.y+0.8/k,r:r+1.2/k,fill:"#000",opacity:.3},GW);
el("circle",{cx:ME.x,cy:ME.y,r,fill:"#0a84ff",stroke:"#fff","stroke-width":2.5/k},GW);
if(!LV.on||!LV.follow){const t=el("text",{class:"ml"},GW);LBL(t,ME.x+r*1.6,ME.y+FS(4.5),13);t.textContent=ME.approx?"Ungefähr hier":"Du bist hier"}};
(()=>{let defs=svg.querySelector("defs");if(!defs){defs=document.createElementNS("http://www.w3.org/2000/svg","defs");svg.prepend(defs)}
defs.insertAdjacentHTML("beforeend",`<radialGradient id="lvcone" cx="0.5" cy="1" r="1" fx="0.5" fy="1"><stop offset="0" stop-color="#3fa7ff" stop-opacity=".75"/><stop offset="1" stop-color="#3fa7ff" stop-opacity="0"/></radialGradient>`)})();

const center=(dur)=>{if(!ME)return;const kk=Math.max(k,LV.nav?9:6);S.transition().duration(dur==null?600:dur).call(zoom.transform,d3.zoomIdentity.translate(D.w/2,D.h/2).scale(kk).translate(-ME.x,-ME.y))};
zoom.on("zoom.live",e=>{const se=e.sourceEvent;if(!LV.on||!LV.follow||!se)return;if(se.type==="wheel"||(se.touches&&se.touches.length>1))return;LV.follow=false;liveUI();drawMe()});

const fmtKm=v=>v<1?Math.round(v*100)*10+" m":v.toFixed(1).replace(".",",")+" km";
function navUpdate(force){const T=LV.T;if(!T||!ME){navBar.hidden=true;return}
const now=Date.now();const moved=LV.lastXY?Math.hypot(ME.x-LV.lastXY[0],ME.y-LV.lastXY[1])*27.8:1e9;
if(force||now-LV.lastR>4000||moved>40){LV.lastR=now;LV.lastXY=[ME.x,ME.y];const r=routeG(ME.x,ME.y,T.x,T.y);
if(r){const P=[[ME.x,ME.y],...r.pts,[T.x,T.y]];show("M"+P.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join("L"));route.style.strokeDasharray="";T.km=r.L/1000+(r.offA+r.offB)/1000;T.min=Math.max(1,Math.round(r.t/60))}
else{T.km=distKm(ME.x,ME.y,T.x,T.y);T.min=Math.max(1,Math.round(T.km*1.45/24*60))}}
const air=distKm(ME.x,ME.y,T.x,T.y);
if(air<0.06&&LV.nav){navBar.innerHTML=`<div class="nb1"><b>Du bist da</b><small>${esc(T.name)}</small></div><button class="nbx" aria-label="Beenden">Fertig</button>`;navBar.hidden=false;navBar.querySelector(".nbx").onclick=endNav;try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}LV.nav=false;return}
const sp=LV.spd!=null&&LV.spd>0.8?`<em>${Math.round(LV.spd*3.6)} km/h</em>`:"";
navBar.innerHTML=`<div class="nb1"><b>${fmtKm(T.km)} · ${T.min} Min.</b><small>bis ${esc(T.name)}</small></div>${sp}${LV.nav?"":`<button class="nbgo">Los</button>`}<button class="nbx" aria-label="Navigation beenden">✕</button>`;navBar.hidden=false;
const go=navBar.querySelector(".nbgo");if(go)go.onclick=()=>{LV.nav=true;LV.follow=true;liveUI();center(700);navUpdate(true)};navBar.querySelector(".nbx").onclick=endNav}
function endNav(){LV.T=null;LV.nav=false;navBar.hidden=true;clear();drawMe()}
function setTarget(x,y,name){if(!LV.on)return;LV.T={x,y,name};LV.nav=false;LV.follow=false;liveUI();navUpdate(true)}

function onPos(p){const c=p.coords;const [x,y]=toXY(c.latitude,c.longitude);
if(x<-20||y<-20||x>D.w+20||y>D.h+20){say("Du bist gerade nicht auf Koh Phangan.");stopLive();return}
const first=!ME||ME.approx||!LV.gotFix;if(!LV.gotFix)liveMsg.hidden=true;LV.gotFix=true;
ME={x,y,lat:c.latitude,lon:c.longitude,ts:Date.now(),approx:null,acc:c.accuracy||null};try{sessionStorage.setItem("kp_me",JSON.stringify(ME))}catch(e){}
LV.spd=c.speed!=null&&!isNaN(c.speed)?c.speed:null;LV.gpsHead=c.heading;
drawMe();if(LV.follow)center(first?700:450);if(LV.T)navUpdate()}
function onOri(e){let h=null;if(e.webkitCompassHeading!=null)h=e.webkitCompassHeading;else if(e.absolute&&e.alpha!=null)h=360-e.alpha;if(h==null)return;
const sc=screen.orientation&&screen.orientation.angle||window.orientation||0;h=(h+sc+360)%360;
if(LV.head==null||Math.abs(((h-LV.head+540)%360)-180)>3){LV.head=h;if(ME)drawMe()}}
async function startLive(){if(!navigator.geolocation){say("Standort ist hier nicht verfügbar. Öffne den Guide über das App-Symbol.",5000);return}
try{if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==="function"){const r=await DeviceOrientationEvent.requestPermission();if(r==="granted")addEventListener("deviceorientation",onOri,true)}else{addEventListener("deviceorientationabsolute",onOri,true);addEventListener("deviceorientation",onOri,true)}}catch(e){addEventListener("deviceorientation",onOri,true)}
LV.on=true;LV.follow=true;LV.gotFix=false;liveUI();say("Suche Standort…",2000);if(ME&&!ME.approx){drawMe();center()}
LV.watch=navigator.geolocation.watchPosition(onPos,e=>{if(e.code!==1&&LV.gotFix)return;say(e.code===1?"Standortzugriff ist aus. Einstellungen › Datenschutz › Ortungsdienste › Safari-Websites › „Beim Verwenden“.":"Kein GPS-Signal. Kurz warten.",6000);if(e.code===1)stopLive()},{enableHighAccuracy:true,maximumAge:2000,timeout:30000});
try{if(navigator.wakeLock)LV.wl=await navigator.wakeLock.request("screen")}catch(e){}}
function stopLive(){if(LV.watch!=null)navigator.geolocation.clearWatch(LV.watch);LV.watch=null;LV.on=false;LV.follow=false;LV.head=null;LV.T=null;LV.nav=false;navBar.hidden=true;
removeEventListener("deviceorientation",onOri,true);removeEventListener("deviceorientationabsolute",onOri,true);try{LV.wl&&LV.wl.release()}catch(e){}LV.wl=null;liveUI();drawMe()}
liveB.onclick=()=>{if(!LV.on)startLive();else if(!LV.follow){LV.follow=true;liveUI();center();drawMe()}else stopLive()};
document.addEventListener("visibilitychange",async()=>{if(!document.hidden&&LV.on&&navigator.wakeLock&&(!LV.wl||LV.wl.released)){try{LV.wl=await navigator.wakeLock.request("screen")}catch(e){}}});

// Ziele: Spot, Essen, Punkt auf der Karte
const pickLV=pick;pick=function(i){pickLV(i);if(LV.on&&ME){const p=POI[i];setTarget(p.x,p.y,p.n)}};
const tapLV=tapAt;tapAt=function(x,y){tapLV(x,y);if(LV.on&&ME)setTarget(x,y,"Markierter Punkt")};
const showFoodLV=showFood;showFood=function(zi){showFoodLV(zi);if(LV.on&&ME){const r=RT[FZ[zi][1]];setTarget(r.x,r.y,"Essen in "+FZ[zi][0])}};
const clearLV=clear;clear=function(){clearLV();if(LV.T){LV.T=null;LV.nav=false;navBar.hidden=true}};
