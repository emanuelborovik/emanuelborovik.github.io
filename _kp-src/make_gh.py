import os
R=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(R,'build/index.html')).read()
rep=[(">Villa</button>",">Zuhause</button>"),("<span>Villa</span>","<span>Zuhause</span>")]
for a,b in rep:s=s.replace(a,b)
head_add='''<meta name="robots" content="noindex,nofollow">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Phangan">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f2f2f7"><meta name="theme-color" media="(prefers-color-scheme: dark)" content="#000000">
<link rel="apple-touch-icon" href="icon.png">
<link rel="manifest" href="manifest.webmanifest">
<meta http-equiv="Cache-Control" content="no-cache">'''
s=s.replace('<meta name="viewport" content="width=device-width,initial-scale=1">','<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'+head_add,1)
s=s.replace('.top{padding:14px 18px 10px;','.top{padding:calc(14px + env(safe-area-inset-top)) 18px 10px;')
import time
ver=time.strftime('%Y%m%d%H%M%S')
upd='''<script>{const V="'''+ver+'''";let busy=0;const chk=()=>{if(busy)return;busy=1;fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(r=>r.json()).then(j=>{if(!j.v||j.v===V)return;const u=new URL(location.href);const k="kp_upd_"+j.v;if(u.searchParams.get("v")!==j.v){u.searchParams.set("v",j.v);location.replace(u.toString())}else if(!sessionStorage.getItem(k)){sessionStorage.setItem(k,1);u.searchParams.set("r",Date.now());location.replace(u.toString())}}).catch(()=>{}).finally(()=>{busy=0})};chk();document.addEventListener("visibilitychange",()=>{if(!document.hidden)chk()});addEventListener("pageshow",chk);addEventListener("focus",chk);setInterval(()=>{if(!document.hidden)chk()},300000);}</script>'''
s=s.replace('</body></html>',upd+'</body></html>')
open(os.path.join(R,'../kp-2612/version.json'),'w').write('{"v":"'+ver+'"}')
assert 'Montara' not in s
open(os.path.join(R,'../kp-2612/index.html'),'w').write(s)
print('ok')
