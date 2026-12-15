const go=i=>{pick(i);window.scrollTo({top:0,behavior:"smooth"})};
function showRegion(id){clear();const L=POI.filter(p=>p.reg===id);const xs=L.map(p=>p.x),ys=L.map(p=>p.y);
fit({x:Math.min(...xs),y:Math.min(...ys),width:Math.max(...xs)-Math.min(...xs),height:Math.max(...ys)-Math.min(...ys)},40,5);
MK.forEach((m,i)=>m.g.classList.toggle("off",POI[i].reg!==id));FM.forEach(m=>m.g.classList.add("off"));
const r=RN[id];poi.innerHTML=`<div class="pc"><div class="b"><span class="tag" style="background:${r.c};color:#071a16">${L.length} Spots</span><h3 style="font-size:24px;margin-top:10px">${r.n}</h3><p class="hint" style="margin-top:6px">Tippe einen Punkt für die Route. „Alle“ zeigt wieder alles.</p><details class="more"><summary>Mehr Infos</summary><p>${r.vibe}</p><p style="margin-top:8px"><b>Gut für:</b> ${r.gut}</p><p style="margin-top:8px;color:var(--mut)">${r.weg}</p></details></div></div>`;
mf.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed","false"))}
document.getElementById("rcar").innerHTML=R.map((r,i)=>`<article class="rc" style="--c:${r.c}"><span class="sw"></span><span class="num">0${i+1}</span><h3>${r.n}${r.you?'<span class="you">Du bist hier</span>':""}</h3><p class="vibe">${r.vibe}</p><dl><div><dt>ORTE</dt><dd>${r.orte}</dd></div><div><dt>GUT FÜR</dt><dd>${r.gut}</dd></div><div><dt>MIT DEM ROLLER</dt><dd>${r.weg}</dd></div></dl><button data-r="${r.id}">Auf der Karte</button></article>`).join("");
document.querySelectorAll("#rcar button").forEach(b=>b.onclick=()=>{showRegion(b.dataset.r);window.scrollTo({top:0,behavior:"smooth"})});
const rt=p=>RT[p.id]?`${String(RT[p.id].km).replace(".",",")} km · ca. ${RT[p.id].min} Min.`:(p.boat?"Per Boot":"");
const T=POI.map((p,i)=>[p,i]).filter(([p])=>p.cat==="tempel");
document.getElementById("tcar").innerHTML=T.map(([p,i])=>`<article class="tc${p.img?"":" noimg"}">${IMG(p.img)}<div class="b"><div class="row"><span class="tag">${rt(p)}</span><button data-i="${i}">Route</button></div><h3>${p.n}</h3><p>${p.txt}</p>${p.img?`<small class="cr">Foto: ${CR[p.img][0]}, Wikimedia Commons, ${CR[p.img][1]}</small>`:""}</div></article>`).join("");
document.querySelectorAll("#tcar button").forEach(b=>b.onclick=()=>go(+b.dataset.i));
const sf=document.getElementById("sf");let scat="alle";const SC=["strand","aussicht","wasser","ort"];
sf.innerHTML=[["alle","Alle",""],...SC.map(k=>[k,CAT[k][0],CAT[k][1]])].map(([k,n,c])=>`<button data-k="${k}" aria-pressed="${k==="alle"}">${c?`<i style="background:${c}"></i>`:""}${n}</button>`).join("");
function spots(){const L=POI.map((p,i)=>[p,i]).filter(([p])=>p.cat!=="tempel"&&(scat==="alle"||p.cat===scat));
document.getElementById("sg").innerHTML=L.map(([p,i])=>`<button class="sp${p.img?"":" plain"}" data-i="${i}" style="--c:${CAT[p.cat][1]}">${p.img?IMG(p.img):`<span class="big">${p.txt}</span>`}<span class="ic" style="background:${CAT[p.cat][1]}">${CAT[p.cat][0]}</span><span class="b"><b>${p.n}</b><small>${rt(p)}</small></span></button>`).join("");
document.querySelectorAll("#sg .sp").forEach(b=>b.onclick=()=>go(+b.dataset.i))}
sf.querySelectorAll("button").forEach(b=>b.onclick=()=>{scat=b.dataset.k;sf.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));spots()});spots();
document.querySelectorAll(".arrows").forEach(a=>{const c=document.getElementById(a.dataset.for);const [p,n]=a.querySelectorAll("button");const st=()=>c.firstElementChild.getBoundingClientRect().width+14;p.onclick=()=>c.scrollBy({left:-st(),behavior:"smooth"});n.onclick=()=>c.scrollBy({left:st(),behavior:"smooth"})});
sty();
document.getElementById("goGym").onclick=()=>pick(POI.findIndex(p=>p.id==="maa"));
document.getElementById("goVilla").onclick=()=>{clear();fit({x:D.start[0]-40,y:D.start[1]-40,width:80,height:80},10,4);poi.innerHTML=`<div class="pc"><div class="b"><span class="tag" style="background:#c6f36b;color:#071a16">Eure Unterkunft</span><h3 style="margin-top:10px">Unterkunft</h3><p class="hint" style="margin-top:6px">Chaloklum, an der Straße nach Thong Sala. Von hier starten alle Routen. Nach Chaloklum sind es ca. 5 Min., zum Gym ca. ${RT.maa.min} Min.</p><div class="nav2"><a class="gm am" href="https://maps.apple.com/?ll=9.7736334,100.0049516&q=Unterkunft">In Apple Karten</a></div></div></div>`};
function sunTimes(date){const lat=9.75,lng=100.02,rad=Math.PI/180;
const d0=Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate(),12);const n=Math.round((d0-Date.UTC(2000,0,1,12))/864e5);
const Js=n-lng/360,M=(357.5291+0.98560028*Js)%360,C=1.9148*Math.sin(M*rad)+0.02*Math.sin(2*M*rad)+0.0003*Math.sin(3*M*rad);
const lam=(M+C+180+102.9372)%360,Jt=2451545+Js+0.0053*Math.sin(M*rad)-0.0069*Math.sin(2*lam*rad);
const dec=Math.asin(Math.sin(lam*rad)*Math.sin(23.4397*rad));const w=Math.acos((Math.sin(-0.833*rad)-Math.sin(lat*rad)*Math.sin(dec))/(Math.cos(lat*rad)*Math.cos(dec)))/rad;
const toDate=J=>new Date((J-2440587.5)*864e5);return{set:toDate(Jt+w/360),rise:toDate(Jt-w/360)}}
const hm=d=>{const t=new Date(d.getTime()+7*36e5);return String(t.getUTCHours()).padStart(2,"0")+":"+String(t.getUTCMinutes()).padStart(2,"0")};
const nowTH=()=>new Date();
const SUN=[["zen","Zen Beach","Freitags mit Drum Circle, sonst entspannte Musik."],["haadyao","Haad Yao","Langer Strand mit Bars, Happy Hour am Nachmittag."],["secret","Secret Beach","Kleine Bucht, klares Wasser, Strandbar."],["a_salad","Haad Salad","Ruhige Bucht im Nordwesten."],["maehaad","Mae Haad und Koh Ma","Am nächsten an der Villa, Blick über die Sandbank."]];
const sunB=document.getElementById("goSun");
function sunUpdate(){const st=sunTimes(nowTH());document.getElementById("sunT").textContent=hm(st.set)}
sunUpdate();setInterval(sunUpdate,6e4);
sunB.onclick=()=>{clear();const st=sunTimes(nowTH()),set=st.set;const left=Math.round((set-nowTH())/6e4);
const L=SUN.map(([id,n,t])=>{const i=POI.findIndex(p=>p.id===id);const r=RT[id];const go=new Date(set.getTime()-(r.min+15)*6e4);const late=go<nowTH();return{id,n,t,i,r,go,late}}).sort((a,b)=>a.r.min-b.r.min);
const head=left>0?(left>90?`Heute um <b>${hm(set)}</b> Uhr. Noch ${Math.floor(left/60)} Std. ${left%60} Min.`:`Heute um <b>${hm(set)}</b> Uhr, also in ${left} Minuten.`):`Heute war er um ${hm(set)} Uhr. Morgen geht die Sonne um <b>${hm(sunTimes(new Date(Date.now()+864e5)).set)}</b> Uhr unter.`;
S.transition().duration(700).call(zoom.transform,d3.zoomIdentity.translate(D.w/2,D.h/2).scale(1.6).translate(-140,-230));
poi.innerHTML=`<div class="pc"><div class="b"><span class="tag" style="background:#ffa04a;color:#071a16">Sonnenuntergang</span><h3 style="margin-top:10px;font-size:22px">Sunset an der Westküste</h3><p style="margin-top:6px">${head}</p><p class="hint" style="margin-top:4px">Sonnenaufgang morgen: ${hm(sunTimes(new Date(Date.now()+(left>0?864e5:864e5))).rise)} Uhr, am besten von der Ostküste.</p><div class="fl" style="margin-top:12px">${L.map(x=>`<div class="fi${x.late&&left>0?"":" top"}"><span class="ty">${x.r.km.toString().replace(".",",")} KM · CA. ${x.r.min} MIN.</span><b>${x.n}</b><p>${x.t}</p><p style="margin-top:4px"><b style="font-family:Manrope,sans-serif;font-size:15px;color:#ffb35c">${left>0?(x.late?"Heute knapp, losfahren sofort":"Losfahren bis "+hm(x.go)+" Uhr"):"Morgen losfahren bis "+hm(new Date(x.go.getTime()+864e5))+" Uhr"}</b></p><div class="acts"><button class="pri" data-i="${x.i}">Route</button></div></div>`).join("")}</div><p class="hint" style="margin-top:10px">Die Abfahrtszeit rechnet 15 Minuten Puffer ein, damit ihr vor dem Sonnenuntergang einen Platz habt. Die Zeit ist berechnet und kann um ein bis zwei Minuten abweichen.</p></div></div>`;
poi.querySelectorAll(".pri").forEach(b=>b.onclick=()=>pick(+b.dataset.i))};
