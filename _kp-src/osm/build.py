import pickle,json,math,heapq
import networkx as nx
nodes,ways,named=pickle.load(open('osm.pkl','rb'))
LON0,LAT0,K=99.95,9.81,4000;C=math.cos(math.radians(9.73))
def P(lon,lat):return (round((lon-LON0)*K*C,1),round((LAT0-lat)*K,1))
def dp(pts,eps):
    if len(pts)<3:return pts
    a,b=pts[0],pts[-1];dx,dy=b[0]-a[0],b[1]-a[1];L=math.hypot(dx,dy) or 1e-12
    dmax,idx=0,0
    for i in range(1,len(pts)-1):
        d=abs(dy*pts[i][0]-dx*pts[i][1]+b[0]*a[1]-b[1]*a[0])/L
        if d>dmax:dmax,idx=d,i
    if dmax>eps:return dp(pts[:idx+1],eps)[:-1]+dp(pts[idx:],eps)
    return [a,b]
def path(pts,close=False):
    s="M"+" L".join(f"{x},{y}" for x,y in pts)
    return s+("Z" if close else "")
# coastline stitch
segs=[n for n,t in ways.values() if t.get('natural')=='coastline']
segs=[s for s in segs if all(x in nodes for x in s)]
rings=[];opens=[]
for s in segs:
    (rings if s[0]==s[-1] else opens).append(list(s))
changed=True
while changed:
    changed=False
    for i in range(len(opens)):
        for j in range(len(opens)):
            if i!=j and opens[i] and opens[j] and opens[i][-1]==opens[j][0]:
                opens[i]+=opens[j][1:];opens[j]=[];changed=True
    opens=[o for o in opens if o]
    for o in opens[:]:
        if o[0]==o[-1]:rings.append(o);opens.remove(o)
print('rings',len(rings),'open',len(opens),[len(o) for o in opens][:10])
coast=[]
def area(r):return abs(sum(r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1] for i in range(len(r)-1)))/2
for r in rings+opens:
    pts=[P(*nodes[n]) for n in r]
    if r in rings and area(pts)<15:continue
    m=len(pts)//2
    pts=dp(pts[:m+1],0.6)[:-1]+dp(pts[m:],0.6)
    coast.append(path(pts,r in rings))
print('coast paths',len(coast))
# roads display
CLS={'trunk':'a','primary':'a','secondary':'a','secondary_link':'a','tertiary':'b','unclassified':'b','road':'b','residential':'c','living_street':'c','track':'d'}
disp={'a':[],'b':[],'c':[],'d':[]}
for n,t in ways.values():
    c=CLS.get(t.get('highway'))
    if not c or not all(x in nodes for x in n):continue
    pts=dp([P(*nodes[x]) for x in n],0.5)
    disp[c].append(path(pts).replace(' L','L'))
roads={k:"".join(v) for k,v in disp.items()}
print({k:len(v) for k,v in roads.items()})
# graph
SPD={'trunk':35,'primary':35,'secondary':32,'secondary_link':30,'tertiary':26,'unclassified':24,'road':24,'residential':20,'living_street':15,'service':15,'track':12}
G=nx.Graph()
def hav(a,b):
    lo1,la1=a;lo2,la2=b;R=6371000
    p1,p2=math.radians(la1),math.radians(la2);dl=math.radians(lo2-lo1);dp_=p2-p1
    x=math.sin(dp_/2)**2+math.cos(p1)*math.cos(p2)*math.sin(dl/2)**2
    return 2*R*math.asin(math.sqrt(x))
for wid,(n,t) in ways.items():
    h=t.get('highway')
    if h not in SPD or not all(x in nodes for x in n):continue
    if t.get('access') in('private','no'):continue
    for a,b in zip(n,n[1:]):
        d=hav(nodes[a],nodes[b]);G.add_edge(a,b,len=d,t=d/(SPD[h]/3.6),track=(h=='track'))
comp=max(nx.connected_components(G),key=len);G=G.subgraph(comp).copy()
print('graph',G.number_of_nodes())
gn=list(G.nodes)
def snap(lon,lat):
    best=min(gn,key=lambda x:(nodes[x][0]-lon)**2+(nodes[x][1]-lat)**2)
    return best,hav(nodes[best],(lon,lat))
POI=json.load(open('poi.json'))
start,_=snap(100.0049516,9.7736334)
dist,paths=nx.single_source_dijkstra(G,start,weight='t')
routes={}
for p in POI:
    if p.get('noroute'):continue
    tn,off=snap(p.get('rlon',p['lon']),p.get('rlat',p['lat']))
    pth=paths[tn];km=sum(G[a][b]['len'] for a,b in zip(pth,pth[1:]))/1000
    tr=sum(G[a][b]['len'] for a,b in zip(pth,pth[1:]) if G[a][b]['track'])/1000
    mins=dist[tn]/60
    pts=dp([P(*nodes[x]) for x in pth],0.4)
    routes[p['id']]=dict(d=path(pts),km=round(km,1),min=max(1,round(mins/5)*5 if mins>12 else round(mins)),track=round(tr,1),walk=round(off))
    print(p['id'],routes[p['id']]['km'],'km',round(mins),'min track',routes[p['id']]['track'],'off',round(off))
for key,lo,la in [('a_bantai',100.0347,9.7001),('a_srithanu',99.9690,9.7540),('a_tnpyai',100.0570,9.7700),('a_market',99.98625,9.71019),('a_chalok',100.0042,9.7866),('a_haadyao',99.96829,9.77832),('a_haadrin',100.0640,9.6775),('a_salad',99.9728,9.7851),('a_sunsetbar',100.0090,9.7036)]:
    tn,off=snap(lo,la);pth=paths[tn];km=sum(G[a][b]['len'] for a,b in zip(pth,pth[1:]))/1000;mins=dist[tn]/60
    pts=dp([P(*nodes[x]) for x in pth],0.4)
    routes[key]=dict(d=path(pts),km=round(km,1),min=max(1,round(mins/5)*5 if mins>12 else round(mins)),track=0,walk=round(off),x=P(lo,la)[0],y=P(lo,la)[1])
    print(key,routes[key]['km'],routes[key]['min'])

# ---- extras: landcover, buildings, isochrone
def polys(cond,eps=0.4,minA=0.5):
    out=[]
    for n,t in ways.values():
        if n[0]!=n[-1] or not cond(t) or not all(x in nodes for x in n):continue
        pts=[P(*nodes[x]) for x in n]
        if area(pts)<minA:continue
        m=len(pts)//2;pts=dp(pts[:m+1],eps)[:-1]+dp(pts[m:],eps)
        if len(pts)>=3:out.append(path(pts,True).replace(' L','L'))
    return "".join(out)
beach=polys(lambda t:t.get('natural') in('beach','sand'))
water=polys(lambda t:t.get('natural')=='water' and t.get('water')!='swimming_pool' and t.get('leisure')!='swimming_pool',0.4,1)
bld=polys(lambda t:'building' in t,0.3,0.02)
riv=[]
for n,t in ways.values():
    if t.get('waterway') in('river','stream') and all(x in nodes for x in n):
        riv.append(path(dp([P(*nodes[x]) for x in n],0.5)).replace(' L','L'))
riv="".join(riv)
bins=[[],[],[],[]]
def b_of(x):
    m=dist.get(x)
    if m is None:return None
    m/=60;return 0 if m<10 else 1 if m<20 else 2 if m<30 else 3
for wid,(n,t) in ways.items():
    if t.get('highway') not in SPD or not all(x in nodes for x in n):continue
    run=[];cb=None
    for a,b in zip(n,n[1:]):
        if not G.has_edge(a,b):
            if len(run)>1:bins[cb].append(run)
            run=[];cb=None;continue
        bb=b_of(a) if b_of(b) is None else max(b_of(a),b_of(b))
        if bb!=cb:
            if len(run)>1:bins[cb].append(run)
            run=[a];cb=bb
        run.append(b)
    if len(run)>1 and cb is not None:bins[cb].append(run)
iso=["".join(path(dp([P(*nodes[x]) for x in r],0.5)).replace(' L','L') for r in rs) for rs in bins]

for p in POI:p['x'],p['y']=P(p['lon'],p['lat'])
S=P(*nodes[start])
boat=path([P(100.0045,9.7895),P(100.0075,9.7975),P(100.0200,9.8045),P(100.0330,9.8000),P(100.0360,9.7955)])
places=[[n,*P(lo,la)] for n,lo,la in [('Chaloklum',100.0035,9.7855),('Thong Sala',99.9880,9.7140),('Haad Rin',100.0610,9.6790),('Ban Tai',100.0345,9.7040),('Ban Khai',100.0450,9.6985),('Thong Nai Pan',100.0520,9.7790),('Sri Thanu',99.9700,9.7520),('Haad Yao',99.9720,9.7780),('Wok Tum',99.9835,9.7400),('Haad Salad',99.9760,9.7870)]]
json.dump(dict(coast=coast,roads=roads,routes=routes,poi=POI,start=S,boat=boat,beach=beach,water=water,bld=bld,riv=riv,iso=iso,peak=[*P(100.0214,9.7619)],places=places,w=round(0.14*K*C,1),h=round(0.15*K,1)),open('mapdata.json','w'),ensure_ascii=False,separators=(',',':'))
import os;print(os.path.getsize('mapdata.json'))
# compact routing graph for the browser
deg=dict(G.degree());keyn=[n for n in G.nodes if deg[n]!=2]
idx={n:i for i,n in enumerate(keyn)};seen=set();E=[]
for s in keyn:
    for nb in G[s]:
        if (s,nb) in seen:continue
        ch=[s,nb];prev=s;cur=nb
        while cur not in idx:
            nxt=[x for x in G[cur] if x!=prev][0];prev,cur=cur,nxt;ch.append(cur)
        for a,b in zip(ch,ch[1:]):seen.add((a,b));seen.add((b,a))
        t=sum(G[a][b]['t'] for a,b in zip(ch,ch[1:]));L=sum(G[a][b]['len'] for a,b in zip(ch,ch[1:]))
        pts=dp([P(*nodes[x]) for x in ch],0.3)
        E.append([idx[s],idx[cur],round(t),round(L),[c for p in pts for c in p]])
NN=[c for n in keyn for c in P(*nodes[n])]
json.dump(dict(n=NN,e=E),open('graph.json','w'),separators=(',',':'))
print('graph nodes',len(keyn),'edges',len(E),os.path.getsize('graph.json'))
