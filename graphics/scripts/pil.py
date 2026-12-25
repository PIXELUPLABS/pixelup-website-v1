import os;GFX=os.path.dirname(os.path.abspath(__file__))
import os,subprocess
from concurrent.futures import ThreadPoolExecutor
exec(open(GFX+'/iconic.py').read().split('for k,(n,h,css,js) in art.items()')[0])
D=TMP+'/../pillars';os.makedirs(D+'/png',exist_ok=True)
IC=art['2-icons'][3].split('T.forEach')[0].replace("const B=","const Bx=").replace("'#2436ff',D=","'#2436ff',Dx=").replace(",B]",",Bx]").replace(",D]",",Dx]").replace("[B,","[Bx,").replace("[D,","[Dx,")
HEAD=art['1-mind'][3].split('pixels(')[0]
LIB=IC+HEAD+'''
const W0=1600,H0=720,bg=f=>{c.fillStyle=f;c.fillRect(0,0,W0,H0)},box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const txt=(x,y,s,z=44,f='#0c0c0c',a='center')=>{c.font=`500 ${z}px "Inter Display"`;c.letterSpacing=(-.03*z)+'px';c.textAlign=a;c.fillStyle=f;c.fillText(s,x,y)};
const cells=(x0,y0,w,h,s,fn)=>{for(let y=0;y<h;y+=s)for(let x=0;x<w;x+=s){const f=fn(x+s/2,y+s/2);if(f)box(x0+x,y0+y,s-1,s-1,f)}};
const recol=(ls,cs)=>ls.map(([p],i)=>[p,cs[i]]);
const BOT=P('M42 0H58V22C60 32 71 36 71 49C71 58 64 60 64 66C64 74 71 78 70 89C70 97 65 100 60 100H40C35 100 30 97 30 89C29 78 36 74 36 66C36 60 29 58 29 49C29 36 40 32 42 22Z');
const STR=P('M42 0H58V22C60 28 68 30 68 40V94C68 98 65 100 61 100H39C35 100 32 98 32 94V40C32 30 40 28 42 22Z');
const seg=(x,y,a,b,d,e)=>{const l=(d-a)**2+(e-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(d-a)+(y-b)*(e-b))/l));return Math.hypot(x-a-t*(d-a),y-b-t*(e-b))};
const RUN=[[62,13,62,13,10],[56,30,47,62,8],[55,33,70,45,4.6],[70,45,84,35,4.4],[53,33,36,42,4.6],[36,42,28,58,4.4],[48,62,70,72,6.4],[70,72,66,97,5.4],[66,97,77,98,4],[46,62,35,84,6.4],[35,84,11,88,5.2],[11,88,6,78,4]];
const runner=(x0,y0,k,s,f)=>cells(x0,y0,100*k,106*k,s,(x,y)=>RUN.some(([a,b,d,e,r])=>seg(x/k,y/k,a,b,d,e)<r)?f:null);
const RB=['#61bb46','#fdb827','#f5821f','#e03a3e','#963d97','#009ddc'];
const mac=(x,y,k,s,f,scr='#fff')=>pixels(recol(T[0][1],[f,'#fff','#1d1d1f',scr,f]),x,y,100*k,100*k,k,s);
'''
RED,DR='#f40009','#b80007'
A={
'1-notice-odd-one-out':('1. Notice','Odd one out',"bg('#f40009');let x=27;for(let i=0;i<8;i++){const o=i==5,k=o?6:4.4,w=(o?42:36)*k;pixels([[o?BOT:STR,o?'#fff':'#bf0007']],x-(o?29:32)*k,660-100*k,100*k,100*k,k,o?10:8);x+=w+27}"),
'1-notice-dark-test':('1. Notice','The dark test',"""bg('#fff');box(0,0,800,720,'#0c0c0c');
cells(130,60,540,540,10,(x,y)=>{const i=probe.isPointInPath(BOT,x/5.4,y/5.4);if(!i)return null;const e=[[14,0],[-14,0],[0,14],[0,-14]].some(([a,b])=>!probe.isPointInPath(BOT,(x+a)/5.4,(y+b)/5.4));return e?'#f40009':'#2a0a0b'});
const pcs=[[0,33,.3,950,320],[33,64,-.2,1185,395],[64,101,.16,1435,335]];
cells(800,60,800,540,10,(x,y)=>{for(const[a,b,r,cx,cy]of pcs){const dx=(x+800-cx)/4.8,dy=(y+60-cy)/4.8,v=dx*Math.cos(r)+dy*Math.sin(r)+(a+b)/2,u=-dx*Math.sin(r)+dy*Math.cos(r)+50,j=(Math.abs(((u/7)%2+2)%2-1)-.5)*9;if(v>a+(a?j:0)&&v<b+(b<101?j:0)&&probe.isPointInPath(BOT,u,v))return '#f40009'}return null});
txt(400,665,'By touch in the dark',44,'#fff');txt(1200,665,'Broken on the ground',44)"""),
'2-trust-four-boxes':('2. Trust','Four boxes',"""bg('#fff');
for(let r=0;r<5;r++)for(let k=0;k<6;k++)pixels([[rect(14,8,72,56),'#d2d2d7'],[rect(24,18,52,34),'#f5f5f7'],[rect(40,64,20,10),'#d2d2d7'],[rect(24,74,52,10),'#d2d2d7']],70+k*92,110+r*100,84,84,.84,6);
txt(338,670,'Dozens of computers',44,'#86868b');
box(760,110,680+80,2+2,'#1d1d1f');box(760,110,4,500,'#1d1d1f');box(1518,110,4,504,'#1d1d1f');box(760,610,760,4,'#1d1d1f');box(1138,110,4,500,'#1d1d1f');box(760,360,760,4,'#1d1d1f');
txt(950,82,'Consumer');txt(1330,82,'Pro');
mac(850,136,2,8,RB[5]);
pixels([[P('M26 6H74L80 14V92H20V14Z'),RB[4]],[rect(32,18,36,8),'#fff'],[rect(32,32,36,8),'#fff'],[P('M50 58m-12 0a12 12 0 1 0 24 0a12 12 0 1 0-24 0'),'#fff']],1230,136,200,200,2,8);
pixels([[P('M22 14C22 8 26 6 32 6H68C74 6 78 8 78 14V56H22Z'),RB[2]],[rect(30,14,40,34),'#1d1d1f'],[P('M20 60H80L92 80C92 86 88 88 82 88H18C12 88 8 86 8 80Z'),RB[2]],[rect(30,64,40,10),'#fff']],850,386,200,200,2,8);
pixels([[rect(18,10,64,48),'#1d1d1f'],[rect(24,16,52,36),RB[0]],[P('M14 62H86L96 82H4Z'),'#1d1d1f'],[rect(28,66,44,8),RB[0]]],1230,386,200,200,2,8);
c.save();c.translate(738,235);c.rotate(-Math.PI/2);txt(0,0,'Desktop');c.restore();c.save();c.translate(738,486);c.rotate(-Math.PI/2);txt(0,0,'Portable');c.restore();"""),
'2-trust-confidence-tax':('2. Trust','The confidence tax',"""bg('#fff');
[[70,0],[830,1]].forEach(([x,m])=>{box(x,70,700,500,'#d2d2d7');box(x+4,74,692,492,'#fff');box(x+4,74,692,40,'#f5f5f7');[0,1,2].forEach(i=>box(x+24+i*26,86,16,16,'#d2d2d7'));
if(m)mac(x+190,166,3.2,10,RB[5]);else{const g=[[20,130,300,90],[340,130,160,150],[520,130,160,60],[520,210,160,130],[20,240,140,160],[180,240,140,70],[180,330,320,90],[340,300,160,20],[520,360,160,90],[20,420,240,120],[280,440,220,40],[280,500,100,40],[400,500,100,40],[520,470,160,70]];
g.forEach(([a,b,w,h],i)=>cells(x+a,b,w,h,10,()=>RB[i%6]))}});
txt(420,650,'Every extra costs trust',44,'#86868b');txt(1180,650,'One product, one message',44,'#1d1d1f')"""),
'3-belong-mirror-rule':('3. Belong','The mirror rule',"""bg('#fa5400');
pixels(recol(T[1][1],['#111','#fff','#fa5400']),90,240,400,400,4,10);
txt(290,655,'The product',44,'#111');
box(700,40,840,640,'#fff');box(716,56,808,608,'#111');
runner(840,66,5.6,10,'#fff');
for(let i=0;i<8;i++)box(740,140+i*62,40+((i*53)%60),9,'#fa5400');
box(540,360,110,12,'#111');c.beginPath();c.moveTo(620,325);c.lineTo(664,366);c.lineTo(620,407);c.fillStyle='#111';c.fill()"""),
'3-belong-the-group':('3. Belong','The group',"""bg('#fff');box(0,560,1600,160,'#111');
for(let i=0;i<5;i++)runner(20+i*290,130+(i%2)*14,3.9,8,i==4?'#fa5400':'#111');
txt(610,655,'The kind of person who wears them',44,'#fff');txt(1400,655,'You',52,'#fa5400')"""),
'4-stand-dont-buy':('4. Stand for something','The ad',"""
const sky=['#2b2a63','#4a3a86','#7a4a9a','#b9578f','#e8705f','#f58a3c','#fbb040'];
const ridge=x=>{const p=[[0,470],[140,400],[260,440],[420,300],[500,350],[600,220],[680,300],[760,190],[850,330],[960,270],[1080,390],[1220,320],[1380,430],[1600,360]];for(let i=1;i<p.length;i++)if(x<=p[i][0]){const[a,b]=p[i-1],[d,e]=p[i];return b+(e-b)*(x-a)/(d-a)}};
cells(0,0,1600,720,16,(x,y)=>y>ridge(x)+150+40*Math.sin(x/90)?'#141433':y>ridge(x)?'#23346b':sky[Math.min(6,Math.floor(y/62))]);
box(480,40,640,640,'#f7f3ea');txt(800,128,'Don’t buy this jacket',62,'#141433');
pixels(recol(T[3][1],['#1f7a8c','#f58a3c','#fbb040','#141433']),560,165,480,480,4.8,10)"""),
'4-stand-costly-signal':('4. Stand for something','Costly signal',"""bg('#f7f3ea');
const PC=['#23346b','#1f7a8c'],bird=(cx,cy,k,s,f,b)=>cells(cx-60*k,cy-60*k,120*k,120*k,s,(x,y)=>{x=x/k-60;y=y/k-60;if(Math.hypot(x+27,y+25)<3)return '#fff';if(seg(x,y,-26,-24,-26,-24)<12||seg(x,y,-20,-8,14,14)<18)return f;if(seg(x,y,16,14,46,6)<6)return f;if(seg(x,y,-38,-22,-46,-20)<3)return b;if(seg(x,y,0,30,0,46)<2.5||seg(x,y,12,30,12,46)<2.5)return b});
bird(290,430,2.6,8,'#b9b3a6','#8a8477');
const cx=1010,cy=560,R=500;
cells(470,40,1080,600,10,(x,y)=>{x+=470-cx;y+=40-cy;const r=Math.hypot(x,y),a=Math.atan2(-y,x);
if(seg(x,y,0,20,0,-150)<38-Math.max(0,-y)*.08||Math.hypot(x,y+170)<34){if(Math.hypot(Math.abs(x)-13,y+176)<7)return '#fff';if(Math.abs(x)<8&&y>-168&&y<-146)return '#fbb040';return '#23346b'}
if(y<-200&&y>-245&&Math.abs(Math.abs(x)-(-200-y)*.5)<6)return '#23346b';
if(a<-.05&&x>0||a<0&&x<0||r>R)return null;
for(const[q,n,o]of[[.9,13,0],[.68,12,.5],[.46,9,0]]){const st=Math.PI/(n-1+(o?1:0)),i=Math.round(a/st-o),b=(i+o)*st,d=Math.hypot(x-q*R*Math.cos(b),y+q*R*Math.sin(b))/(q*.55+.45);if(b<0||b>Math.PI+.01)continue;if(d<13)return '#141433';if(d<27)return '#f58a3c';if(d<40)return '#fbb040'}
return Math.floor(a/(Math.PI/26))%2?'#1f7a8c':'#2b93a6'});
txt(290,680,'Easy to say',44,'#8a8477');txt(1010,680,'Expensive to fake',44,'#23346b')"""),
'5-feel-smell-memory':('5. Feel','Smell to memory',"""bg('#e6dfcf');
pixels([[head,'#00704a']],880,10,600,720,5.95,10);
cells(1080,90,340,340,10,(x,y)=>{const d=Math.hypot(x-170,y-170);return d<50?'#fff':d<95?'#f0d9a8':d<140?'#cba258':null});
pixels(recol(T[4][1],['#fff','#1e3932','#1e3932','#00704a']),70,290,400,400,4,10);
const bz=t=>{const q=[[270,270],[270,20],[640,40],[640,270],[640,470],[760,420],[880,396]],i=t<.5?0:3,u=t<.5?t*2:t*2-1,m=(k)=>(1-u)**3*q[i][k]+3*(1-u)**2*u*q[i+1][k]+3*(1-u)*u*u*q[i+2][k]+u**3*q[i+3][k];return[m(0),m(1)]},pt=[...Array(121)].map((_,i)=>bz(i/120));
cells(150,40,760,480,10,(x,y)=>{x+=150;y+=40;let m=1e9,k=0;pt.forEach(([a,b],i)=>{const d=Math.hypot(x-a,y-b);if(d<m){m=d;k=i}});const w=30-k*.12;return m<w?(Math.floor(k/6)%2?'#cba258':'#dcc08a'):null});"""),
'5-feel-third-place':('5. Feel','The third place',"""bg('#f2f0eb');box(0,600,1600,120,'#1e3932');
pixels([[P('M4 46L50 8L96 46H86V100H14V46Z'),'#b9b5aa'],[rect(42,66,18,34),'#f2f0eb'],[rect(22,56,14,14),'#f2f0eb'],[rect(66,56,14,14),'#f2f0eb']],90,280,320,320,3.2,10);
const win=[];for(let r=0;r<5;r++)for(let k=0;k<3;k++)win.push([rect(26+k*18,14+r*16,10,9),'#f2f0eb']);
pixels([[rect(18,4,62,96),'#b9b5aa'],...win],1190,200,400,400,4,10);
cells(540,140,520,460,10,(x,y)=>{if(y<70)return '#1e3932';if(y<140)return Math.floor(x/52)%2?'#fff':'#00704a';if(x<20||x>500)return '#00704a';if(x>350&&x<470&&y>190)return x>450&&0?null:(y<430&&x>365&&x<455&&y>205?'#f0d9a8':'#1e3932');if(x>40&&x<320&&y>180&&y<390)return '#f0d9a8';return '#00704a'});
pixels(recol(T[4][1],['#fff','#1e3932','#1e3932','#00704a']),630,340,180,180,1.8,6);
txt(250,675,'Home',48,'#b9b5aa');txt(800,675,'The third place',48,'#fff');txt(1390,675,'Work',48,'#b9b5aa')"""),
'6-tldr':('TL;DR','Five steps',"""
[['#f40009','Notice'],['#f5f5f7','Trust'],['#fa5400','Belong'],['#2b2a63','Stand for','something'],['#00704a','Feel']].forEach(([f,a,b],i)=>{const x=i*320,t=i==1?'#1d1d1f':'#fff';box(x,0,320,720,f);txt(x+32,b?610:660,a,54,t,'left');if(b)txt(x+32,664,b,54,t,'left')});
pixels([[BOT,'#fff']],-40,120,400,400,4,10);mac(350,190,2.6,10,RB[5]);runner(660,180,2.7,8,'#fff');
pixels(recol(T[3][1],['#fbb040','#e8705f','#1f7a8c','#141433']),990,190,260,260,2.6,10);
pixels(recol(T[4][1],['#fff','#1e3932','#1e3932','#cba258']),1310,190,260,260,2.6,10)"""),
}
for k,(g,n,js) in A.items():
    open(f'{D}/{k}.html','w').write(f'<!doctype html><html lang="en"><meta charset="utf-8"><title>{n}</title><style>@font-face{{font-family:"Inter Display";src:url(../assets/InterDisplay-Medium.ttf);font-weight:500}}body{{margin:0}}canvas{{display:block;width:1600px;height:720px}}</style><body><canvas width="3200" height="1440"></canvas><script>document.fonts.load(\'500 40px "Inter Display"\').then(()=>{{{JS}{LIB}{js}}})</script></body></html>')
def shot(j):
  for _ in range(3):
    k,s=j;f=f'{D}/png/{k}{"@2x" if s==2 else ""}.png';t=__import__('time').time();subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless','--disable-gpu','--allow-file-access-from-files','--hide-scrollbars',f'--user-data-dir=/tmp/gfx-prof/pl-{k}{s}',f'--force-device-scale-factor={s}','--window-size=1600,720','--virtual-time-budget=3000',f'--screenshot={D}/png/{k}{"@2x" if s==2 else ""}.png',f'file://{D}/{k}.html'],stderr=subprocess.DEVNULL,timeout=50)
    if os.path.exists(f) and os.path.getmtime(f)>=t-1:return
  print('FAILED',j)
with ThreadPoolExecutor(5) as p:list(p.map(shot,[(k,s) for k in A for s in(1,2)]))
sec='';last=None
for k,(g,n,_) in A.items():
    if g!=last:sec+=('</div>' if last else '')+f'<h2>{g}</h2><div>';last=g
    sec+=f'<section><p><span>{n}</span><a href="png/{k}.png" download>PNG 1600 × 720</a><a href="png/{k}@2x.png" download>PNG 2x</a></p><img src="png/{k}@2x.png" alt="{n}"></section>'
open(D+'/index.html','w').write('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Pillar graphics: Iconic Brands</title><style>@font-face{font-family:"Inter Display";src:url(../assets/InterDisplay-Medium.ttf)}body{margin:0;padding:32px;background:#cfcfcf;color:#0c0c0c;font:500 16px "Inter Display"}h2{font-size:32px;font-weight:500;margin:40px 0 20px}h2:first-child{margin-top:0}div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,640px),1fr));gap:32px}p{display:flex;gap:20px;margin:0 0 12px}a{color:#1b2bd9}img{display:block;width:100%}</style><body>'+sec+'</div></body></html>')
