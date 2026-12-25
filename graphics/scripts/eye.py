import os;GFX=os.path.dirname(os.path.abspath(__file__))
import os,subprocess
from concurrent.futures import ThreadPoolExecutor
exec(open(GFX+'/iconic.py').read().split('for k,(n,h,css,js) in art.items()')[0])
D=TMP+'/../eye';os.makedirs(D+'/png',exist_ok=True)
IC=art['2-icons'][3].split('T.forEach')[0]
EYE='''
const hash=n=>{const v=Math.sin(n*127.1)*43758.5;return v-Math.floor(v)};
function eye(g,cx,cy,hw,hh,s,o={}){const{ri=hh*.8,rp=ri*.45,open=1,look=[0,0],sq=0,scl='#dcdeff',round=0,glint=1,n=48,solid=0}=o;
 const N=Math.ceil(hw/s),M=Math.ceil(hh/s);
 for(let j=-M;j<=M;j++)for(let i=-N;i<=N;i++){const x=i*s,y=j*s,e=round?Math.sqrt(Math.max(0,hh*hh-x*x)):hh*open*(1-(x/hw)**2)-s*.3;
  if(Math.abs(y)>Math.max(e,Math.abs(x)<hw*.96&&!round?s*.6:0))continue;
  const dx=x-look[0],dy=y-look[1],d=sq?Math.max(Math.abs(dx),Math.abs(dy)):Math.hypot(dx,dy);let f=scl;
  if(open<.2)f='#1b2bd9';
  else if(d<rp)f='#0c0c0c';
  else if(d<ri){if(sq)f=Math.floor((d-rp)/(s*2))%2?'#dcdeff':'#2436ff';
   else{const a=Math.floor((Math.atan2(dy,dx)/Math.PI+1)/2*n),t=(d-rp)/(ri-rp);f=t>.86?'#1b2bd9':mix(.34+.42*t+(hash(a)-.5)*.34)}}
  if(glint&&open>.2){const q=rp*.42,gx=dx-rp*.42,gy=dy+rp*.42;if(Math.abs(gx)<q*.62&&Math.abs(gy)<q*.62)f='#fff'}
  g.fillStyle=f;const z=solid&&d<rp?s:s-1;g.fillRect(cx+x-s/2,cy+y-s/2,z,z)}}
'''
A={
'1-close-up':('Close-up','eye(c,1270,300,480,300,10,{ri:235,rp:95});'),
'2-reflection':('Reflection',IC+"eye(c,1165,300,335,262,10,{ri:215,rp:158,glint:0});pixels([[P('M42 0H58V22C60 32 71 36 71 49C71 58 64 60 64 66C64 74 71 78 70 89C70 97 65 100 60 100H40C35 100 30 97 30 89C29 78 36 74 36 66C36 60 29 58 29 49C29 36 40 32 42 22Z'),'#fff']],1165-130,300-130,260,260,2.6,10);"),
'3-audience':('Audience',"for(let r=0;r<5;r++)for(let k=0;k<4;k++)eye(c,905+k*168,68+r*116,76,46,4,{ri:34,rp:16,look:[-26,(2-r)*6]});"),
'4-hypnotic':('Hypnotic',"eye(c,1165,300,335,275,10,{ri:165,rp:45,sq:1,glint:0});"),
'5-blink':('Blink',"for(let i=-24;i<=24;i++){const y=60+Math.round(4*(1-(i/24)**2))*10;c.fillStyle='#1b2bd9';c.fillRect(1160+i*10,y,9,9);c.fillRect(1160+i*10,y+10,9,9);if(i%6==0)for(let k=2;k<5;k++)c.fillRect(1160+i*10+Math.sign(i)*(k-1)*(Math.abs(i)>8?5:0),y+k*10,9,9)}eye(c,1165,232,245,130,10,{open:.5,ri:100,rp:45});eye(c,1165,435,245,130,10,{ri:105,rp:46});"),
}
SHORT='Iconic<br>Brands';LONG='Psychology<br>Behind Iconic<br>Brands'
pages={}
for k,(n,js) in A.items():
    pages[k+'-short']=(n,SHORT,'h1{font-size:196px;line-height:.98;left:52px}',js)
    pages[k+'-long']=(n,LONG,'h1{font-size:122px}',js)
inside="eye(c,750,300,748,420,12,{ri:292,rp:236,glint:0,scl:'#e4e6ff',n:72,solid:1});"
ctr='h1{left:0;right:0;text-align:center;color:#fff;'
pages['6-pupil-short']=('In the pupil',SHORT,ctr+'font-size:124px}',inside)
pages['6-pupil-long']=('In the pupil',LONG,ctr+'font-size:68px;line-height:1.06}',inside)
o='<canvas class="o" width="600" height="600"></canvas>'
ocss='canvas.o{position:static;display:inline-block;width:.6em;height:.6em;vertical-align:-.035em;margin:0 .045em 0 .05em}h1{left:0;right:0;text-align:center;'
ojs="document.querySelectorAll('canvas.o').forEach(v=>{const g=v.getContext('2d');eye(g,300,300,290,290,24,{round:1,ri:300,rp:140,n:30})});"
pages['7-letter-short']=('Letter O',f'Ic{o}nic Brands',ocss+'font-size:226px}',ojs)
pages['7-letter-long']=('Letter O',f'Psych{o}l{o}gy Behind<br>Ic{o}nic Brands',ocss+'font-size:164px}',ojs)
for k,(n,h,css,js) in pages.items():
    open(f'{D}/{k}.html','w').write(f'<!doctype html><html lang="en"><meta charset="utf-8"><title>{n}</title><style>{CSS}{css}</style><body><canvas width="3000" height="1200"></canvas><h1>{h}</h1><script>{JS}{EYE}{js}</script></body></html>')
def shot(j):
    k,s=j;subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless','--disable-gpu','--allow-file-access-from-files','--hide-scrollbars',f'--user-data-dir=/tmp/gfx-prof/ey-{k}{s}',f'--force-device-scale-factor={s}','--window-size=1500,600','--virtual-time-budget=2500',f'--screenshot={D}/png/{k}{"@2x" if s==2 else ""}.png',f'file://{D}/{k}.html'],stderr=subprocess.DEVNULL,timeout=50)
with ThreadPoolExecutor(5) as p:list(p.map(shot,[(k,s) for k in pages for s in(1,2)]))
def lab(k,v):return f'{k[0]}{"A" if k.endswith("short") else "B"}. {v[0]}'
open(D+'/index.html','w').write('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Eye covers</title><style>@font-face{font-family:"Inter Display";src:url(../assets/InterDisplay-Medium.ttf)}body{margin:0;padding:32px;background:#cfcfcf;color:#0c0c0c;font:500 16px "Inter Display";display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,640px),1fr));gap:32px}p{display:flex;gap:20px;margin:0 0 12px}a{color:#1b2bd9}img{display:block;width:100%}</style><body>'+''.join(f'<section><p><span>{lab(k,v)}</span><a href="png/{k}.png" download>PNG 1500 × 600</a><a href="png/{k}@2x.png" download>PNG 2x</a></p><img src="png/{k}@2x.png" alt="{lab(k,v)}"></section>' for k,v in pages.items())+'</body></html>')
