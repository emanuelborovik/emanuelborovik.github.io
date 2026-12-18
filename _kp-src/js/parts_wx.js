// Wetter live: Open-Meteo (ohne Schlüssel), Kopfzeile + Kachel in „Praktisch“, letzter Stand in localStorage kp_wx
{const WXU="https://api.open-meteo.com/v1/forecast?latitude=9.74&longitude=100.02&current=temperature_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,precipitation_probability,weather_code,is_day&timezone=Asia%2FBangkok&forecast_days=2";
const MXU="https://marine-api.open-meteo.com/v1/marine?latitude=9.62&longitude=99.9&current=wave_height&timezone=Asia%2FBangkok";
const top=document.querySelector("header.top");
const wb=document.createElement("button");wb.className="wxb";wb.hidden=true;wb.setAttribute("aria-label","Wetter");top.appendChild(wb);
const bento=document.querySelector("#praktisch .bento");
const wt=document.createElement("div");wt.className="bt w wxt";wt.id="wxt";wt.hidden=true;bento.prepend(wt);
const ico=(c,d)=>c<=1?(d?"☀️":"🌙"):c===2?(d?"⛅":"☁️"):c===3?"☁️":c<=48?"🌫️":c<=57?"🌦️":c<=67?"🌧️":c<=77?"🌧️":c<=82?(d?"🌦️":"🌧️"):"⛈️";
const txt=c=>c===0?"Klar":c===1?"Überwiegend klar":c===2?"Teils bewölkt":c===3?"Bedeckt":c<=48?"Dunstig":c<=57?"Nieselregen":c<=65?(c>=65?"Starker Regen":"Regen"):c<=67?"Regen":c<=77?"Regen":c<=82?(c===82?"Heftige Schauer":"Schauer"):"Gewitter";
const DIR=["Nord","Nordost","Ost","Südost","Süd","Südwest","West","Nordwest"];
const dir=g=>DIR[Math.round(((g%360)+360)%360/45)%8];
const n0=v=>Math.round(v);
const hh=t=>t.slice(11,13);
function hint(w,wave){const c=w.current,d=c.wind_direction_10m,s=c.wind_speed_10m;const L=[];
if(s>=15&&(d>=0&&d<=110||d>=330))L.push("Wind aus "+dir(d)+": An der Westküste (Haad Yao, Sri Thanu, Zen Beach) ist das Meer meist ruhiger.");
else if(s>=15&&d>=180&&d<=290)L.push("Wind aus "+dir(d)+": Heute ist die Ostküste geschützter.");
if(wave!=null&&wave>=1.5)L.push("Hohe Wellen auf See. Bootstouren nach Ang Thong oder Koh Tao fallen bei so viel Seegang oft aus, frag beim Anbieter nach.");
else if(wave!=null&&wave>=1)L.push("Etwas Seegang. Auf der Fähre und im Speedboot kann es schaukeln.");
return L.map(t=>`<p>${t}</p>`).join("")}
function draw(w,wave,ts){if(!w||!w.current)return;const c=w.current,H=w.hourly;
const now=c.time.slice(0,13);let i0=H.time.findIndex(t=>t.slice(0,13)>=now);if(i0<0)i0=0;
const nx=[];for(let i=i0+1;i<H.time.length&&nx.length<6;i+=2)nx.push(i);
const r6=Math.max(...H.precipitation_probability.slice(i0,i0+7).map(v=>v||0));
wb.innerHTML=`<span>${ico(c.weather_code,c.is_day)}</span>${n0(c.temperature_2m)}°`;wb.hidden=false;
const age=Date.now()-ts,old=age>3*36e5;
const st=new Date(ts+7*36e5);const sts=String(st.getUTCHours()).padStart(2,"0")+":"+String(st.getUTCMinutes()).padStart(2,"0");
wt.innerHTML=`<span class="k">WETTER JETZT${old?" · STAND "+sts:""}</span><div class="wxn"><span class="v">${n0(c.temperature_2m)}°</span><span class="wxi">${ico(c.weather_code,c.is_day)}</span><p><b>${txt(c.weather_code)}</b><br>Gefühlt ${n0(c.apparent_temperature)}° · Wind ${n0(c.wind_speed_10m)} km/h aus ${dir(c.wind_direction_10m)}${wave!=null?` · Wellen ${String(Math.round(wave*10)/10).replace(".",",")} m`:""}</p></div>
<p>Regen in den nächsten 6 Stunden: ${r6<20?"eher nicht":r6<50?"möglich, bis "+r6+" %":"wahrscheinlich, bis "+r6+" %"}.</p>
<div class="wxh">${nx.map(i=>`<div><small>${hh(H.time[i])} Uhr</small><span>${ico(H.weather_code[i],H.is_day[i])}</span><b>${n0(H.temperature_2m[i])}°</b><small class="rp">${H.precipitation_probability[i]||0} %</small></div>`).join("")}</div>
${hint(w,wave)}<small class="wxcr">Daten: Open-Meteo.com</small>`;wt.hidden=false}
let cache=null;try{cache=JSON.parse(localStorage.getItem("kp_wx")||"null")}catch(e){}
if(cache)draw(cache.w,cache.m,cache.t);
let busy=0;
function load(){if(busy||cache&&Date.now()-cache.t<15*6e4)return;busy=1;
Promise.all([fetch(WXU).then(r=>r.ok?r.json():null),fetch(MXU).then(r=>r.ok?r.json():null).catch(()=>null)]).then(([w,m])=>{if(!w||!w.current)return;
const wave=m&&m.current&&m.current.wave_height!=null?m.current.wave_height:null;cache={w,m:wave,t:Date.now()};try{localStorage.setItem("kp_wx",JSON.stringify(cache))}catch(e){}draw(w,wave,cache.t)}).catch(()=>{}).finally(()=>{busy=0})}
load();document.addEventListener("visibilitychange",()=>{if(!document.hidden)load()});setInterval(()=>{if(!document.hidden)load()},10*6e4);
wb.onclick=()=>{document.getElementById("mehr").open=true;document.getElementById("praktisch").open=true;setTimeout(()=>wt.scrollIntoView({behavior:"smooth",block:"start"}),60)}}
