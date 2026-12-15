const ICO={"strand": "<path d=\"M17.553 16.75a7.5 7.5 0 0 0 -10.606 0\" /> <path d=\"M18 3.804a6 6 0 0 0 -8.196 2.196l10.392 6a6 6 0 0 0 -2.196 -8.196z\" /> <path d=\"M16.732 10c1.658 -2.87 2.225 -5.644 1.268 -6.196c-.957 -.552 -3.075 1.326 -4.732 4.196\" /> <path d=\"M15 9l-3 5.196\" /> <path d=\"M3 19.25a2.4 2.4 0 0 1 1 -.25a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 1 .25\" />", "aussicht": "<path d=\"M7 16m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0\" /> <path d=\"M17 16m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0\" /> <path d=\"M16.346 9.17l-.729 -1.261c-.16 -.248 -1.056 -.203 -1.117 .091l-.177 1.38\" /> <path d=\"M19.761 14.813l-2.84 -5.133c-.189 -.31 -.592 -.68 -1.421 -.68c-.828 0 -1.5 .448 -1.5 1v6\" /> <path d=\"M7.654 9.17l.729 -1.261c.16 -.249 1.056 -.203 1.117 .091l.177 1.38\" /> <path d=\"M4.239 14.813l2.84 -5.133c.189 -.31 .592 -.68 1.421 -.68c.828 0 1.5 .448 1.5 1v6\" /> <rect width=\"4\" height=\"2\" x=\"10\" y=\"12\" />", "wasser": "<path d=\"M7.502 19.423c2.602 2.105 6.395 2.105 8.996 0c2.602 -2.105 3.262 -5.708 1.566 -8.546l-4.89 -7.26c-.42 -.625 -1.287 -.803 -1.936 -.397a1.376 1.376 0 0 0 -.41 .397l-4.893 7.26c-1.695 2.838 -1.035 6.441 1.567 8.546z\" />", "tempel": "<path d=\"M3 21h7v-3a2 2 0 0 1 4 0v3h7\" /> <path d=\"M6 21l0 -9\" /> <path d=\"M18 21l0 -9\" /> <path d=\"M6 12h12a3 3 0 0 0 3 -3a9 8 0 0 1 -9 -6a9 8 0 0 1 -9 6a3 3 0 0 0 3 3\" />", "ort": "<path d=\"M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" /> <path d=\"M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z\" />", "essen": "<path d=\"M19 3v12h-5c-.023 -3.681 .184 -7.406 5 -12zm0 12v6h-1v-3m-10 -14v17m-3 -17v3a3 3 0 1 0 6 0v-3\" />", "villa": "<path d=\"M5 12l-2 0l9 -9l9 9l-2 0\" /> <path d=\"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7\" /> <path d=\"M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6\" />", "boot": "<path d=\"M2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1\" /> <path d=\"M4 18l-1 -3h18l-1 3\" /> <path d=\"M11 12h7l-7 -9v9\" /> <path d=\"M8 7l-2 5\" />", "scooter": "<path d=\"M18 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M6 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M8 17h5a6 6 0 0 1 5 -5v-5a2 2 0 0 0 -2 -2h-1\" />", "gym": "<path d=\"M18 4m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> <path d=\"M3 9l4.5 1l3 2.5\" /> <path d=\"M13 21v-8l3 -5.5\" /> <path d=\"M8 4.5l4 2l4 1l4 3.5l-2 3.5\" />", "check": "<path d=\"M5 12l5 5l10 -10\" />", "heart": "<path d=\"M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572\" />"};
const NS="http://www.w3.org/2000/svg",svg=document.getElementById("map");
svg.setAttribute("viewBox",`0 0 ${D.w} ${D.h}`);
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e};
el("rect",{x:-3000,y:-3000,width:7000,height:7000,fill:"#0c3640"});
const Z=el("g",{});
D.coast.forEach(d=>el("path",{d,fill:"#2c5a40"},Z));
const REL=el("image",{href:"img/relief.webp",x:0,y:0,width:D.w,height:D.h,preserveAspectRatio:"none"},Z);
D.coast.forEach(d=>el("path",{d,class:"coast"},Z));
el("path",{d:D.beach,class:"beach"},Z);
el("path",{d:D.water,class:"lake"},Z);el("path",{d:D.riv,class:"riv"},Z);
const BLD=el("path",{d:D.bld,class:"bld"},Z);
const RD=el("g",{},Z);
el("path",{d:D.roads.d,class:"rd"},RD);el("path",{d:D.roads.c,class:"rc2"},RD);el("path",{d:D.roads.b,class:"rb"},RD);el("path",{d:D.roads.a,class:"ra"},RD);
const ISO=el("g",{display:"none"},Z);const ISC=["#c6f36b","#ffd54a","#ffa04a","#ff5a3c"];
D.iso.slice().reverse().forEach((d,i)=>el("path",{d,class:"iso",stroke:ISC[3-i]},ISO));
const boat=el("path",{d:D.boat,class:"boat",display:"none"},Z);
const halo=el("path",{class:"rhalo",display:"none"},Z),route=el("path",{class:"route",display:"none"},Z);
const PL=D.places.map(([n,x,y])=>{if(n==="Chaloklum")y-=12;const t=el("text",{x,y,"text-anchor":"middle",class:"pl"},Z);t.textContent=n;return t});
const pk=el("g",{class:"peak"},Z);const pkT=el("path",{fill:"#f3efe4",stroke:"#071a16"},pk);const pkL=el("text",{x:D.peak[0],y:D.peak[1],"text-anchor":"middle",class:"pkl"},pk);pkL.textContent="Khao Ra · 630 m";
const ico=(k,g)=>{const w=el("g",{class:"ic"},g);w.innerHTML=ICO[k];return w};
function marker(x,y,k,fill,shape){const g=el("g",{class:"mk",tabindex:0,role:"button"},Z);const hit=el("circle",{cx:x,cy:y,fill:"transparent"},g);
const b=shape==="sq"?el("rect",{fill,class:"d"},g):el("circle",{cx:x,cy:y,fill,class:"d"},g);const i=ico(k,g);const lab=el("text",{x,y,class:"ml"},g);return{g,hit,b,i,lab,x,y,shape}}
const MK=POI.map((p,i)=>{const m=marker(p.x,p.y,p.cat,CAT[p.cat][1]);m.lab.textContent=p.cat==="gym"?"Gym":p.n;if(p.cat==="gym")m.g.classList.add("me");m.g.setAttribute("aria-label",p.n);
m.g.addEventListener("click",e=>{e.stopPropagation();pick(i)});m.g.addEventListener("keydown",e=>{if(e.key==="Enter")pick(i)});return m});
const FM=FZ.map(([z,key,sub,L],zi)=>{const r=RT[key];const m=marker(r.x,r.y,"essen","#ffb35c","sq");m.lab.textContent=`${z} · ${L.length}`;m.g.classList.add("fm");m.g.setAttribute("aria-label","Essen in "+z);m.r=r;
m.g.addEventListener("click",e=>{e.stopPropagation();showFood(zi)});m.g.addEventListener("keydown",e=>{if(e.key==="Enter")showFood(zi)});return m});
const home=marker(D.start[0],D.start[1],"villa","#c6f36b");home.g.classList.add("home");home.lab.textContent="Unterkunft";home.g.style.pointerEvents="none";
const scoot=el("g",{class:"scoot",display:"none"},Z);const sc=el("circle",{fill:"#c6f36b",stroke:"#071a16"},scoot);const si=ico("scooter",scoot);
let k=1,tr=d3.zoomIdentity;
const PXF=()=>{const w=svg.getBoundingClientRect().width;return w>0?w/D.w:0.68};
const FS=px=>px/(k*PXF());
const LBL=(t,X,Y,px,sw)=>{const f=PXF();t.setAttribute("x",0);t.setAttribute("y",0);t.setAttribute("font-size",(px/f).toFixed(2));t.setAttribute("stroke-width",((sw||3.4)/f).toFixed(2));t.setAttribute("text-rendering","geometricPrecision");t.setAttribute("transform",`translate(${X},${Y}) scale(${1/k})`)};const LS=()=>k<3?12:k<8?13:14;
function place(m,big){const r=(big?13:10)/Math.pow(k,.8);if(m.shape==="sq"){m.b.setAttribute("x",m.x-r);m.b.setAttribute("y",m.y-r);m.b.setAttribute("width",2*r);m.b.setAttribute("height",2*r);m.b.setAttribute("rx",r*.35)}else m.b.setAttribute("r",r);
m.b.setAttribute("stroke-width",(big?2.6:1.8)/k);m.hit.setAttribute("r",Math.max(r,16/k));const s=r*1.25/24;m.i.setAttribute("transform",`translate(${m.x-12*s},${m.y-12*s}) scale(${s})`);m.i.setAttribute("stroke-width",2.2);
LBL(m.lab,m.x+r+FS(4),m.y+FS(LS()*.36),LS())}
let sty=function(){const show=k>=2.4;
MK.forEach((m,i)=>{const on=m.g.classList.contains("on"),me=POI[i].cat==="gym";place(m,on||me);m.lab.style.display=(show||on||me)?"":"none"});
FM.forEach(m=>{const on=m.g.classList.contains("on");place(m,on);m.lab.style.display=(show||on)?"":"none"});
place(home,true);home.lab.style.display="";
PL.forEach(t=>{if(t._x===undefined){t._x=+t.getAttribute("x");t._y=+t.getAttribute("y")}LBL(t,t._x,t._y,12.5,3.6);t.style.display=k>=3.2?"none":""});
const ps=7/Math.pow(k,.8);pkT.setAttribute("d",`M${D.peak[0]},${D.peak[1]-ps}L${D.peak[0]+ps},${D.peak[1]+ps*.7}L${D.peak[0]-ps},${D.peak[1]+ps*.7}Z`);pkT.setAttribute("stroke-width",1.4/k);
LBL(pkL,D.peak[0],D.peak[1]+ps*.7+FS(14),12);
BLD.style.opacity=k<1.6?0:Math.min(.6,(k-1.6)*.4);REL.style.opacity=k<6?1:Math.max(.4,1-(k-6)/10);
const rw=k<4?1:Math.min(3,1+(k-4)/5);RD.style.setProperty("--rw",rw);ISO.style.setProperty("--rw",rw);
try{drawMarks()}catch(e){}
sc.setAttribute("r",9/Math.pow(k,.8));sc.setAttribute("stroke-width",2/k);
scale()};
const zoom=d3.zoom().scaleExtent([1,22]).translateExtent([[-60,-60],[D.w+60,D.h+60]]).on("zoom",e=>{tr=e.transform;k=tr.k;Z.setAttribute("transform",tr);sty()});
const S=d3.select(svg).call(zoom).on("dblclick.zoom",null);
function fit(b,pad=40,max=6){const kk=Math.max(1,Math.min(max,Math.min(D.w/(b.width+pad*2),D.h/(b.height+pad*2))));
S.transition().duration(800).call(zoom.transform,d3.zoomIdentity.translate(D.w/2,D.h/2).scale(kk).translate(-(b.x+b.width/2),-(b.y+b.height/2)))}
document.getElementById("zr").onclick=()=>{clear();S.transition().duration(700).call(zoom.transform,d3.zoomIdentity)};
const sb=document.getElementById("sbar"),sbl=document.getElementById("sbl");
function scale(){const cw=svg.getBoundingClientRect().width||D.w;const pxkm=36*k*cw/D.w;let m=1000;for(const c of [5000,2000,1000,500,200,100]){if(pxkm*c/1000<=110){m=c;break}}sb.style.width=(pxkm*m/1000)+"px";sbl.textContent=m>=1000?(m/1000)+" km":m+" m"}
let iso=false;const isoB=document.getElementById("isob"),isoL=document.getElementById("isol");
isoB.onclick=()=>{iso=!iso;ISO.setAttribute("display",iso?"":"none");RD.style.opacity=iso?.25:1;isoB.setAttribute("aria-pressed",iso);isoL.hidden=!iso;
if(iso){clear();S.transition().duration(700).call(zoom.transform,d3.zoomIdentity);poi.innerHTML=`<div class="pc"><div class="b"><span class="tag" style="background:#c6f36b;color:#071a16">Fahrzeit-Karte</span><h3 style="margin-top:10px">Wie weit ist alles?</h3><p class="hint" style="margin-top:6px">Jede Straße ist nach der Fahrzeit mit dem Roller ab eurer Unterkunft eingefärbt. Grün ist unter 10 Minuten, Rot über 30 Minuten.</p></div></div>`}};
let anim=0;const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function animate(paths){cancelAnimationFrame(anim);scoot.setAttribute("display","");const L=paths.map(p=>p.getTotalLength());const tot=L.reduce((a,b)=>a+b,0);
let t0=performance.now();
const step=now=>{const dt=(now-t0)/1000;const dr=Math.min(1,dt/1.3);const f=k*(svg.getBoundingClientRect().width||D.w)/D.w,Ls=L[0]*f;if(!RM&&dr<1){route.style.strokeDasharray=Ls+" "+(Ls*2);route.style.strokeDashoffset=Ls*(1-dr)}else{route.style.strokeDasharray="";route.style.strokeDashoffset=""}
const loop=Math.max(3,tot/60);let d=((dt>1.3?dt-1.3:0)%loop)/loop*tot;if(dt<=1.3)d=dr*L[0];
let pth=paths[0];if(d>L[0]&&paths[1]){pth=paths[1];d-=L[0]}const pt=pth.getPointAtLength(Math.min(d,pth===paths[0]?L[0]:L[1]));
const s=18/Math.pow(k,.8)/24;sc.setAttribute("cx",pt.x);sc.setAttribute("cy",pt.y);si.setAttribute("transform",`translate(${pt.x-12*s},${pt.y-12*s}) scale(${s})`);
anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step)}
let clear=function(){cancelAnimationFrame(anim);scoot.setAttribute("display","none");route.setAttribute("display","none");halo.setAttribute("display","none");boat.setAttribute("display","none");route.style.strokeDasharray="";[...MK,...FM].forEach(m=>m.g.classList.remove("on"))};
function show(d){route.setAttribute("d",d);halo.setAttribute("d",d);route.setAttribute("display","");halo.setAttribute("display","")}
const poi=document.getElementById("poi");
function pick(i){const p=POI[i],r=RT[p.id];clear();MK[i].g.classList.add("on");MK[i].g.parentNode.appendChild(MK[i].g);sty();
let ride="";
if(r){show(r.d);const b=route.getBBox();const x0=Math.min(b.x,p.x),y0=Math.min(b.y,p.y);fit({x:x0,y:y0,width:Math.max(b.x+b.width,p.x)-x0,height:Math.max(b.y+b.height,p.y)-y0},34,7);animate([route]);
const w=[];if(r.track>=1)w.push(`Etwa ${String(r.track).replace(".",",")} km davon sind Schotterpiste. Das ist steil und rutschig, fahr nur bei Trockenheit und mit Erfahrung.`);
if(r.walk>300)w.push(`Die letzten etwa ${Math.round(r.walk/100)*100} m gehst du zu Fuß.`);
if(p.id==="thien")w.push("Bequemer ist ein Boot ab Haad Rin.");
ride=`<div class="ride"><div><span>STRECKE</span><b>${String(r.km).replace(".",",")} km</b></div><div><span>FAHRZEIT</span><b>ca. ${r.min} Min.</b></div></div>${w.map(x=>`<div class="warn">${x}</div>`).join("")}<div class="nav2"><a class="gm am" href="https://maps.apple.com/?daddr=${p.lat},${p.lon}&dirflg=d">Route starten</a><a class="gm" href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}&travelmode=driving">Google Maps</a></div>`}
else if(p.boat){const c=RT.chaloklum;show(c.d);boat.setAttribute("display","");const b1=boat.getBBox(),b2=route.getBBox();const x0=Math.min(b1.x,b2.x),y0=Math.min(b1.y,b2.y);fit({x:x0,y:y0,width:Math.max(b1.x+b1.width,b2.x+b2.width)-x0,height:Math.max(b1.y+b1.height,b2.y+b2.height)-y0},30,6);animate([route,boat]);
ride=`<div class="ride"><div><span>1. ROLLER BIS PIER</span><b>ca. 5 Min.</b></div><div><span>2. LONGTAIL-BOOT</span><b>ca. 15 Min.</b></div></div><div class="warn">Es gibt keine befahrbare Straße direkt hierher. Stell den Roller in Chaloklum ab und nimm am Pier ein Boot (blau gestrichelt).</div><div class="nav2"><a class="gm am" href="https://maps.apple.com/?daddr=9.7880,100.0045&dirflg=d">Zum Pier in Apple Karten</a></div>`}
poi.innerHTML=`<div class="pc"><div class="b"><h3>${p.n}</h3><div class="t"><span class="tag" style="background:${CAT[p.cat][1]};color:#071a16">${CAT[p.cat][0]}</span><span class="tag">${RN[p.reg].n}</span></div>${ride}<div class="poiact" data-poi="${p.id}"></div><details class="more"><summary>Mehr Infos</summary>${p.img?`<img class="mimg" src="img/${p.img}.webp" alt="">`:""}<p>${p.txt}</p>${cred(p.img)}</details></div></div>`;try{poiActs(p)}catch(e){}}
function showFood(zi){const [z,key,sub,L]=FZ[zi];const r=RT[key];clear();FM[zi].g.classList.add("on");FM[zi].g.parentNode.appendChild(FM[zi].g);show(r.d);fit(route.getBBox(),34,7);animate([route]);sty();
poi.innerHTML=`<div class="pc"><div class="b"><span class="tag" style="background:#ffb35c;color:#071a16">Essen · ${L.length} Tipps</span><h3 style="margin-top:10px;font-size:22px">${z}</h3><div class="ride"><div><span>STRECKE</span><b>${km(r)} km</b></div><div><span>FAHRZEIT</span><b>ca. ${r.min} Min.</b></div></div><details class="more" open><summary>${L.length===1?"Das Restaurant":"Die "+L.length+" Restaurants"}</summary><div class="fl">${L.map(([n,ty,tx,top])=>`<div class="fi${top?" top":""}"><span class="ty">${top?"TOP-TIPP · ":""}${ty.toUpperCase()}</span><b>${n}</b><p>${tx}</p>${acts(n)}</div>`).join("")}</div><p class="hint" style="margin-top:10px">Die Route führt in den Ort. „Apple Karten“ bringt dich zum genauen Lokal, „Bewertungen“ zeigt Sterne und Öffnungszeiten.</p></details></div></div>`}
const mf=document.getElementById("mf");
mf.innerHTML=[["alle","Alle",""],...Object.entries(CAT).map(([k,v])=>[k,v[0],v[1]]),["essen","Essen","#ffb35c"]].map(([k,n,c])=>`<button data-k="${k}" aria-pressed="${k==="alle"}">${c?`<i style="background:${c}"></i>`:""}${n}</button>`).join("");
mf.querySelectorAll("button").forEach(b=>b.onclick=()=>{const c=b.dataset.k;mf.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));MK.forEach((m,i)=>m.g.classList.toggle("off",c!=="alle"&&POI[i].cat!==c));FM.forEach(m=>m.g.classList.toggle("off",c!=="alle"&&c!=="essen"))});
document.getElementById("fz").innerHTML=FZ.map(([z,key,sub,L],zi)=>{const r=RT[key];return `<div><h3 class="z">${z}<small>${sub} · ${km(r)} km · ca. ${r.min} Min.</small></h3><div class="fg">${L.map(([n,ty,tx,top])=>`<article class="fc${top?" top":""}"><span class="ty">${top?"TOP-TIPP · ":""}${ty.toUpperCase()}</span><b>${n}</b><p>${tx}</p>${acts(n,zi)}</article>`).join("")}</div></div>`}).join("");
document.querySelectorAll("#fz .pri").forEach(b=>b.onclick=()=>{showFood(+b.dataset.z);window.scrollTo({top:0,behavior:"smooth"})});
