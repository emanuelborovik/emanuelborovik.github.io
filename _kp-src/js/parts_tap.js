// Antippen irgendwo auf der Karte: Weg dorthin + Vorschläge in der Nähe
const GE=GR.e.map(([u,v,t,L,c])=>{const P=[];for(let i=0;i<c.length;i+=2)P.push([c[i],c[i+1]]);const cum=[0];for(let i=1;i<P.length;i++)cum.push(cum[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const tot=cum[cum.length-1]||1;return{u,v,t,L,P,f:cum.map(c=>c/tot)}});
const ADJ=Array.from({length:GR.n.length/2},()=>[]);GE.forEach((e,i)=>{ADJ[e.u].push(i);if(e.v!==e.u)ADJ[e.v].push(i)});
function snapG(x,y){let b=null,bd=1e9;GE.forEach((e,ei)=>{const P=e.P;for(let j=0;j<P.length;j++){const d=(P[j][0]-x)**2+(P[j][1]-y)**2;if(d<bd){bd=d;b={ei,j}}}
for(let j=0;j<P.length-1;j++){const ax=P[j][0],ay=P[j][1],dx=P[j+1][0]-ax,dy=P[j+1][1]-ay,l2=dx*dx+dy*dy;if(!l2)continue;const s=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/l2));const px=ax+s*dx,py=ay+s*dy,d=(px-x)**2+(py-y)**2;if(d<bd){bd=d;b={ei,j,s,px,py}}}});
const e=GE[b.ei];const j=b.j,s=b.s||0;const f=e.f[j]+(b.s!==undefined&&j+1<e.f.length?(e.f[j+1]-e.f[j])*s:0);const pt=b.px!==undefined?[b.px,b.py]:e.P[j];return{e,ei:b.ei,j,f,pt,off:Math.sqrt(bd)*27.8}}
function partTo(e,f,j,pt,toStart){// Punkte von Schnappstelle bis zum Knoten
return toStart?[pt,...e.P.slice(0,j+1).reverse()]:[pt,...e.P.slice(j+1)]}
function routeG(ax,ay,bx,by){const A=snapG(ax,ay),B=snapG(bx,by);const N=ADJ.length;
let best=null;
if(A.ei===B.ei){const e=A.e;const t=Math.abs(A.f-B.f)*e.t;let P;if(A.f<=B.f)P=[A.pt,...e.P.slice(A.j+1,B.j+1),B.pt];else P=[A.pt,...e.P.slice(B.j+1,A.j+1).reverse(),B.pt];best={t,L:Math.abs(A.f-B.f)*e.L,pts:P}}
const dist=new Float64Array(N).fill(Infinity),prev=new Int32Array(N).fill(-1),pe=new Int32Array(N).fill(-1);
const H=[];const push=(d,n)=>{H.push([d,n]);let i=H.length-1;while(i>0){const p=(i-1)>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}};
const pop=()=>{const top=H[0],last=H.pop();if(H.length){H[0]=last;let i=0;for(;;){const l=2*i+1,r=l+1;let m=i;if(l<H.length&&H[l][0]<H[m][0])m=l;if(r<H.length&&H[r][0]<H[m][0])m=r;if(m===i)break;[H[m],H[i]]=[H[i],H[m]];i=m}}return top};
const sA={[A.e.u]:A.f*A.e.t,[A.e.v]:(1-A.f)*A.e.t};for(const n in sA){if(sA[n]<dist[n]){dist[n]=sA[n];push(sA[n],+n)}}
const goal={[B.e.u]:B.f*B.e.t,[B.e.v]:(1-B.f)*B.e.t};
while(H.length){const [d,n]=pop();if(d>dist[n])continue;if(best&&d>best.t)break;
if(goal[n]!==undefined){const tt=d+goal[n];if(!best||tt<best.t)best={t:tt,end:n}}
for(const ei of ADJ[n]){const e=GE[ei];const m=e.u===n?e.v:e.u;const nd=d+e.t;if(nd<dist[m]){dist[m]=nd;prev[m]=n;pe[m]=ei;push(nd,m)}}}
if(!best)return null;if(best.pts)return{t:best.t,L:best.L,pts:best.pts,offA:A.off,offB:B.off};
// Pfad zusammensetzen
const chain=[];let n=best.end;while(prev[n]!==-1){chain.push([pe[n],n]);n=prev[n]}chain.reverse();const startNode=n;
const pts=partTo(A.e,A.f,A.j,A.pt,startNode===A.e.u);let L=(startNode===A.e.u?A.f:1-A.f)*A.e.L;
for(const [ei,to] of chain){const e=GE[ei];const seg=e.v===to?e.P:[...e.P].reverse();pts.push(...seg.slice(1));L+=e.L}
const tail=partTo(B.e,B.f,B.j,B.pt,best.end===B.e.u).reverse();pts.push(...tail.slice(1));L+=(best.end===B.e.u?B.f:1-B.f)*B.e.L;
return{t:best.t,L,pts,offA:A.off,offB:B.off}}
const toLL2=(x,y)=>[+(9.81-y/4000).toFixed(6),+(x/(4000*KC)+99.95).toFixed(6)];
const TG=el("g",{class:"tapg"},Z);
function origin(){if(ME&&Date.now()-ME.ts<3*36e5)return{x:ME.x,y:ME.y,me:true};return{x:D.start[0],y:D.start[1],me:false}}
function drawRoute(o,tx,ty){const r=routeG(o.x,o.y,tx,ty);if(!r)return null;const P=[[o.x,o.y],...r.pts,[tx,ty]];
const d="M"+P.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join("L");show(d);
const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);const x0=Math.min(...xs),y0=Math.min(...ys);fit({x:x0,y:y0,width:Math.max(...xs)-x0,height:Math.max(...ys)-y0},34,9);animate([route]);
const min=Math.max(1,Math.round(r.t/60));return{km:r.L/1000+(r.offA+r.offB)/1000,min:min>12?Math.round(min/5)*5:min,walk:r.offB}}
const kmF=v=>v<1?Math.round(v*100)*10+" m":v.toFixed(1).replace(".",",")+" km";
function tapAt(x,y){clear();TG.innerHTML="";const r=7/Math.pow(k,.8);
el("path",{d:`M${x},${y}L${x-r*.7},${y-r*1.3}A${r},${r} 0 1 1 ${x+r*.7},${y-r*1.3}Z`,fill:"#ff375f",stroke:"#fff","stroke-width":1.6/k},TG);el("circle",{cx:x,cy:y-r*1.9,r:r*.35,fill:"#fff"},TG);
const o=origin();const R=drawRoute(o,x,y);const [lat,lon]=toLL2(x,y);
const near=POI.map((p,i)=>({p,i,d:distKm(x,y,p.x,p.y)})).sort((a,b)=>a.d-b.d)[0];
const reg=near?RN[near.p.reg].n:"";
poi.innerHTML=`<div class="pc"><div class="b"><h3 style="font-size:22px">Dieser Punkt</h3><p class="hint" style="margin-top:4px">${reg?"Im "+reg+" · ":""}${near?"nahe "+esc(near.p.n):""}</p>
${R?`<div class="ride"><div><span>${o.me?"VON DIR":"AB ZUHAUSE"}</span><b>${kmF(R.km)}</b></div><div><span>FAHRZEIT ETWA</span><b>${R.min} Min.</b></div></div>${R.walk>200?`<div class="warn">Hier ist keine Straße. Die letzten etwa ${Math.round(R.walk/50)*50} m gehst du zu Fuß.</div>`:""}`:""}
<div class="nav2"><a class="gm am" href="https://maps.apple.com/?daddr=${lat},${lon}&dirflg=d">Route starten</a><a class="gm" href="https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}&travelmode=driving">Google Maps</a></div>
<div class="addhere"><button id="tFood"><span>+</span>Essen hier eintragen</button><button id="tPlace"><span>+</span>Ort hier eintragen</button></div>
${sugg(x,y)}</div></div>`;
poi.querySelectorAll(".sg2 button[data-i]").forEach(b=>b.onclick=()=>pick(+b.dataset.i));poi.querySelectorAll(".sg2 button[data-z]").forEach(b=>b.onclick=()=>showFood(+b.dataset.z));poi.querySelectorAll(".sg2 button[data-m]").forEach(b=>b.onclick=()=>showMark(b.dataset.m));
const add=t=>{TG.innerHTML="";tmp={id:"tmp",kind:"v",typ:t,stars:0,name:"",note:"",x,y,ts:Date.now()};drawMarks();form(tmp,true)};document.getElementById("tFood").onclick=()=>add("essen");document.getElementById("tPlace").onclick=()=>add("ort")}
let wasMark=false;svg.addEventListener("pointerdown",()=>{wasMark=markMode},true);
svg.addEventListener("click",e=>{if(wasMark||markMode||e.defaultPrevented)return;if(e.target.closest&&e.target.closest(".mk,.mrk,.home,.fm"))return;const [x,y]=d3.pointer(e,Z);if(x<0||y<0||x>D.w||y>D.h)return;tapAt(x,y)});
const clear3=clear;clear=function(){clear3();TG.innerHTML=""};
// Spots ab deinem Standort: echte Straßenroute statt Luftlinie
pick=function(i){pick0(i);const p=POI[i];if(!ME||Date.now()-ME.ts>3*36e5)return;cancelAnimationFrame(anim);
const R=drawRoute({x:ME.x,y:ME.y},p.x,p.y);if(!R)return;const rd=poi.querySelector(".ride");if(rd)rd.innerHTML=`<div><span>VON DIR</span><b>${kmF(R.km)}</b></div><div><span>FAHRZEIT ETWA</span><b>${R.min} Min.</b></div>`;poi.querySelectorAll(".fromme").forEach(n=>n.remove())};
