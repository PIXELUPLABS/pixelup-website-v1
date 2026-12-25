import os;GFX=os.path.dirname(os.path.abspath(__file__))
src=open(GFX+'/pil.py').read()
a,b=src.split('for k,(g,n,js) in A.items():',1)
exec(a);old=set(A)
LIB+='''
const STAND=[[50,12,50,12,9],[50,29,50,56,8.5],[43,28,57,28,5],[41,30,38,56,4],[59,30,62,56,4],[46,58,45,96,5.2],[54,58,55,96,5.2]];
const fig=(S,x0,y0,k,s,f)=>cells(x0,y0,100*k,106*k,s,(x,y)=>S.some(([a,b,d,e,r])=>seg(x/k,y/k,a,b,d,e)<r)?f:null);
const steam=(x0,y0,w,h,n,f,s=10,r=11)=>cells(x0,y0,w,h,s,(x,y)=>{for(let i=0;i<n;i++)if(Math.abs(x-(w*(i+.5)/n+16*Math.sin(y/26+i)))<r)return typeof f=='string'?f:f[i%f.length]});
const BARS=[60,140,240,170,320,220,120,190,80],sound=(cx,cy,k,s,f)=>BARS.forEach((h,i)=>{const n=Math.round(h*k/s/2)*2,w=Math.max(1,Math.round(26*k/s));for(let r=0;r<n;r++)for(let j=0;j<w;j++)box(cx+(i-4.5)*44*k+j*s,cy-n*s/2+r*s,s-1,s-1,f)});
'''
N={
'1-notice-one-of-each':('1. Notice','Colour, shape, sound',"""box(0,0,534,720,'#fff');box(534,0,533,720,'#f40009');box(1067,0,533,720,'#0c0c0c');
cells(127,180,280,280,10,()=>'#f40009');pixels([[BOT,'#fff']],580,90,440,440,4.4,10);sound(1340,320,1,10,'#f40009');
txt(267,650,'One colour',52);txt(800,650,'One shape',52,'#fff');txt(1333,650,'One sound',52,'#fff')"""),
'1-notice-any-resolution':('1. Notice','Any resolution',"""bg('#f40009');[[45,'#ff8086',220],[30,'#ffb3b7',600],[15,'#ffdcde',985],[6,'#fff',1375]].forEach(([s,f,x])=>pixels([[BOT,f]],x-270,90,540,540,5.4,s))"""),
'1-notice-what-they-remembered':('1. Notice','What they remembered',"""bg('#fff');box(798,60,4,600,'#d2d2d7');
for(let p=0;p<2;p++)for(let r=0;r<3;r++)for(let k=0;k<4;k++){const o=r==1&&k==2;pixels([[o?BOT:STR,o?'#f40009':p?'#f4f4f4':'#b4b4b8']],p*800+70+k*165,40+r*180,165,165,1.65,o?5:5)}
txt(400,665,'What people saw');txt(1200,665,'What people remembered',44,'#f40009')"""),
'2-trust-easy-to-read':('2. Trust','Easy to read feels true',"""bg('#fff');box(798,60,4,600,'#d2d2d7');
cells(60,110,680,420,20,(x,y)=>hash(x*3+y*7)>.5?'#fdf0c8':'#fff6dc');txt(400,300,'This statement',92,'#f8dc92');txt(400,400,'is true',92,'#f8dc92');
box(860,110,680,420,'#f5f5f7');txt(1200,300,'This statement',92,'#1d1d1f');txt(1200,400,'is true',92,'#1d1d1f');
txt(400,640,'Hard to read, feels less true',44,'#86868b');txt(1200,640,'Easy to read, feels true',44,'#009ddc')"""),
'2-trust-untangled':('2. Trust','Untangled',"""bg('#fff');const Q=[[70,0],[95,1.3],[120,2.4],[83,3.6],[108,4.7],[62,5.6]];
cells(0,0,1600,720,10,(x,y)=>{if(x>1190)return null;const A=x<900?265*Math.pow(1-x/900,.7):0;for(let i=0;i<6;i++){const[f,p]=Q[i],v=360+A*Math.sin(x/f+p),sl=A/f*Math.cos(x/f+p);if(Math.abs(y-v)/Math.sqrt(1+sl*sl)<(x<900?11:16))return x>900?RB[5]:RB[i]}});
mac(1180,180,3.6,10,RB[5])"""),
'2-trust-every-extra':('2. Trust','Every extra thing',"""bg('#fff');[22,15,10,7,4,2].forEach((n,i)=>{cells(110+i*236,570-n*21,200,n*21,21,()=>RB[[5,0,1,2,3,4][i]]);txt(210+i*236,632,String(i+1),52,'#1d1d1f')});
txt(1490,90,'Trust drops with every extra',52,'#1d1d1f','right');txt(800,695,'Things on the page',40,'#86868b')"""),
'3-belong-who-they-become':('3. Belong','Who they become',"""bg('#fa5400');fig(STAND,190,196,4.2,10,'#111');runner(880,46,5.6,10,'#fff');box(0,612,1600,108,'#111');
txt(400,682,'Who they are',48,'#fff');txt(1160,682,'Who they become',48,'#fa5400');box(640,396,130,14,'#111');c.beginPath();c.moveTo(752,356);c.lineTo(806,403);c.lineTo(752,450);c.fillStyle='#111';c.fill()"""),
'3-belong-in-the-box':('3. Belong','In the box',"""bg('#fff');runner(560,14,4.7,10,'#111');cells(430,440,740,220,10,(x,y)=>y<50?'#d94800':'#fa5400');box(430,490,740,170,'#fa5400');
txt(800,596,'Contains: who you become',52,'#fff')"""),
'3-belong-two-ads':('3. Belong','Two ads',"""bg('#efefef');[[80,0],[860,1]].forEach(([x,m])=>{box(x+140,480,20,110,'#111');box(x+500,480,20,110,'#111');box(x,40,660,450,'#111');box(x+14,54,632,422,m?'#fa5400':'#fff');
if(m)runner(x+140,62,3.9,8,'#fff');else{pixels(recol(T[1][1],['#111','#bbb','#fff']),x+50,30,380,380,3.8,10);[0,1,2,3].forEach(i=>cells(x+450,160+i*56,[150,110,140,90][i],20,10,()=>'#bbb'))}});
box(0,590,1600,130,'#111');txt(410,670,'Shows the shoe',48,'#bbb');txt(1190,670,'Shows the buyer',48,'#fa5400')"""),
'4-stand-price-tag':('4. Stand for something','The price tag',"""bg('#2b2a63');pixels(recol(T[3][1],['#1f7a8c','#f58a3c','#fbb040','#141433']),70,80,580,580,5.8,10);
cells(440,200,460,200,10,(x,y)=>Math.abs(y-(130-90*Math.sin(x/460*Math.PI)))<9?'#f58a3c':null);
const tg=P('M0 30L14 4H100V56H14Z');cells(820,150,740,420,10,(x,y)=>probe.isPointInPath(tg,x/7.4,y/7.4)?(Math.hypot(x-96,y-222)<24?'#2b2a63':'#f7f3ea'):null);box(960,200,590,340,'#f7f3ea');
txt(1255,300,'The price of a belief',44,'#7a4a9a');txt(1255,400,'Your biggest',76,'#2b2a63');txt(1255,480,'sales day',76,'#2b2a63')"""),
'4-stand-black-friday':('4. Stand for something','Black Friday',"""bg('#f7f3ea');for(let r=0;r<2;r++)for(let k=0;k<5;k++){const x=36+k*308,y=30+r*336,o=r==0&&k==2;if(o)continue;box(x,y,296,324,'#e6dfd0');
cells(x+18,y+32,260,260,10,(u,v)=>{const a=Math.atan2(v-130,u-130);return Math.hypot(u-130,v-130)<108+14*Math.cos(a*12)?'#b9b3a6':null});txt(x+148,y+184,'SALE',68,'#fff')}
box(622,0,356,384,'#2b2a63');pixels(recol(T[3][1],['#1f7a8c','#f58a3c','#fbb040','#141433']),675,30,250,250,2.5,10);txt(800,340,'Don’t buy this',50,'#fbb040')"""),
'4-stand-what-it-weighs':('4. Stand for something','What it weighs',"""bg('#f7f3ea');const bm=x=>260+(x-200)*.19;
cells(180,200,1240,340,10,(x,y)=>Math.abs(y+200-bm(x+180))<15?'#23346b':null);cells(690,370,220,220,10,(x,y)=>Math.abs(x-110)<y*.5?'#f58a3c':null);
cells(220,60,360,190,10,(x,y)=>y<150||(x>90&&x<90+(190-y)*1.1)?'#d8d2c4':null);txt(400,152,'We care',60,'#6d675b');
pixels(recol(T[3][1],['#1f7a8c','#f58a3c','#fbb040','#141433']),1060,130,320,320,3.2,10);
txt(400,668,'Costs nothing',48,'#8a8477');txt(1220,668,'Costs something',48,'#23346b')"""),
'5-feel-walk-in':('5. Feel','The walk-in moment',"""bg('#16302a');
cells(0,0,1600,720,10,(x,y)=>{if(y>570)return Math.abs(x-800)<180+(y-570)*1.7?(hash(Math.floor(y/10))>.5?'#cba258':'#dcc08a'):'#12241f';if(x>600&&x<1000&&y>50){if(x<620||x>980||y<70)return '#0d1a16';const d=Math.hypot(x-800,y-330);return d<130?'#fff6df':d<210?'#f6e3b8':'#ecd193'}
if(x>380&&x<=600&&y>50-(600-x)*.16&&y<570+(600-x)*.2){const e=x<395||x>585;return x>430&&x<560&&y>130&&y<330?'#ecd193':'#00704a'}return '#1e3932'});
pixels(recol(T[4][1],['#fff','#1e3932','#1e3932','#00704a']),660,290,280,280,2.8,7);steam(740,170,120,120,3,'#cba258',7,7)"""),
'5-feel-burnt-cheese':('5. Feel','Burnt cheese vs coffee',"""box(0,0,800,720,'#d9d4c8');box(800,0,800,720,'#00704a');
steam(150,20,500,330,6,['#8f897c','#a59f92'],10,24);
pixels([[P('M10 44C10 26 28 18 50 18C72 18 90 26 90 44Z'),'#b98a4e'],[rect(6,46,88,8),'#8a5a3a'],[P('M4 54H96V60L84 72L74 60H40L30 68L20 60H4Z'),'#f0b429'],[rect(10,62,80,1),'#f0b429'],[P('M10 66H90V76C90 84 86 86 80 86H20C14 86 10 84 10 76Z'),'#b98a4e'],[P('M4 54H96V60L84 72L74 60H40L30 68L20 60H4Z'),'#f0b429']],210,240,380,380,3.8,10);
steam(1080,40,240,200,3,['#cba258','#dcc08a'],10,12);pixels(recol(T[4][1],['#fff','#1e3932','#1e3932','#cba258']),1020,240,360,360,3.6,10);
txt(400,668,'What customers smelled',44,'#5f5a4f');txt(1200,668,'What they came for',44,'#fff')"""),
'5-feel-strongest-sense':('5. Feel','The strongest sense',"""bg('#1e3932');
const glow=(cx,cy,R,cs)=>cells(cx-R,cy-R,2*R,2*R,10,(x,y)=>{const d=Math.hypot(x-R,y-R)/R;return d<1?cs[Math.floor(d*cs.length)]:null});
glow(230,330,130,['#2f5a4f','#28493f']);glow(620,330,130,['#2f5a4f','#28493f']);glow(1210,320,310,['#fff6df','#f0d9a8','#dcc08a','#cba258','#7f8a55','#3f6148']);
cells(134,274,192,112,8,(x,y)=>{x-=96;y-=56;const d=Math.hypot(x,y);return Math.abs(y)>54*(1-(x/94)**2)?null:d<16?'#1e3932':d<38?'#cba258':'#fff'});sound(620,330,.36,8,'#fff');
pixels(recol(T[4][1],['#fff','#1e3932','#1e3932','#00704a']),1060,200,300,300,3,10);
txt(230,668,'Sight',48,'#a9bdb5');txt(620,668,'Sound',48,'#a9bdb5');txt(1210,690,'Smell',60,'#fff')"""),
}
# eye helper + hash come from the eye covers
ey=open(TMP+'/eye.py').read();LIB+=ey[ey.index("const hash="):ey.index("'''\nA={")]
A.update(N);A=dict(sorted(A.items(),key=lambda kv:kv[0][0]))
b=b.replace('for k in A for s in(1,2)','for k in A if k not in old for s in(1,2)')
exec('for k,(g,n,js) in A.items():'+b)
