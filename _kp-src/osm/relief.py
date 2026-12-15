import numpy as np, math, json, re
from PIL import Image, ImageDraw, ImageFilter
LON0,LAT0,K=99.95,9.81,4000;C=math.cos(math.radians(9.73))
D=json.load(open('mapdata.json'));W,H=D['w'],D['h'];S=2
X0,Y0=6370,3871
mos=np.zeros((5*256,4*256,3),np.float64)
for i,x in enumerate(range(6370,6374)):
    for j,y in enumerate(range(3871,3876)):
        mos[j*256:(j+1)*256,i*256:(i+1)*256]=np.array(Image.open(f'dem/{x}-{y}.png').convert('RGB'),float)
elev=mos[...,0]*256+mos[...,1]+mos[...,2]/256-32768
ow,oh=int(W*S),int(H*S)
u,v=np.meshgrid(np.arange(ow)/S,np.arange(oh)/S)
lon=LON0+u/(K*C);lat=LAT0-v/K
n=2**13
px=(lon+180)/360*n*256-X0*256
py=(1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n*256-Y0*256
x0=np.floor(px).astype(int);y0=np.floor(py).astype(int);fx=px-x0;fy=py-y0
x0=np.clip(x0,0,mos.shape[1]-2);y0=np.clip(y0,0,mos.shape[0]-2)
e=(elev[y0,x0]*(1-fx)*(1-fy)+elev[y0,x0+1]*fx*(1-fy)+elev[y0+1,x0]*(1-fx)*fy+elev[y0+1,x0+1]*fx*fy)
print('max elev',e.max())
from scipy.ndimage import gaussian_filter
e=gaussian_filter(e,1.6)
# hillshade
cell=27.8/S
gy,gx=np.gradient(e,cell)
slope=np.arctan(np.hypot(gx,gy)*1.6)
aspect=np.arctan2(-gx,gy)
az,alt=math.radians(315),math.radians(40)
hs=np.sin(alt)*np.cos(slope)+np.cos(alt)*np.sin(slope)*np.cos(az-aspect)
hs=np.clip(hs,0,1)
# hypsometric palette
stops=[(0,(46,104,70)),(60,(52,116,74)),(180,(70,122,70)),(350,(98,124,72)),(520,(128,128,86)),(650,(160,150,112))]
ev=np.clip(e,0,650);col=np.zeros(e.shape+(3,))
for (a,ca),(b,cb) in zip(stops,stops[1:]):
    m=(ev>=a)&(ev<=b);t=((ev-a)/(b-a))[m][:,None]
    col[m]=np.array(ca)*(1-t)+np.array(cb)*t
shade=0.45+0.85*hs
rgb=np.clip(col*shade[...,None],0,255).astype(np.uint8)
# land mask from coast
mask=Image.new('L',(ow,oh),0);dr=ImageDraw.Draw(mask)
for d in D['coast']:
    pts=[(float(a)*S,float(b)*S) for a,b in re.findall(r'(-?[\d.]+),(-?[\d.]+)',d)]
    if len(pts)>2:dr.polygon(pts,fill=255)
mask=mask.filter(ImageFilter.GaussianBlur(0.6))
land=Image.fromarray(rgb).convert('RGBA');land.putalpha(mask)
sh=mask.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(10))
shallow=Image.new('RGBA',(ow,oh),(64,150,160,0));shallow.putalpha(sh.point(lambda a:int(a*0.55)))
img=Image.new('RGBA',(ow,oh),(0,0,0,0));img.alpha_composite(shallow);img.alpha_composite(land)
img.save('../site/img/relief.webp','WEBP',quality=80)
import os;print(os.path.getsize('../site/img/relief.webp'),ow,oh)
# peak info
iy,ix=np.unravel_index(np.argmax(e),e.shape);print('peak at',ix/S,iy/S)
