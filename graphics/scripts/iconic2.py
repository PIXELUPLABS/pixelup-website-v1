import os;GFX=os.path.dirname(os.path.abspath(__file__))
import os,subprocess
from concurrent.futures import ThreadPoolExecutor
TMP=GFX+'';D=TMP+'/../iconic';os.makedirs(D+'/png',exist_ok=True)
TITLE='A Masterclass on the Psychology Behind Iconic Brands'
CSS='''@font-face{font-family:"Inter Display";src:url(../assets/InterDisplay-Medium.ttf);font-weight:500}*{margin:0;box-sizing:border-box}body{width:1500px;height:600px;overflow:hidden;position:relative;background:#fff;color:#0c0c0c;font-family:"Inter Display";-webkit-font-smoothing:antialiased}h1{position:absolute;left:60px;top:50%;transform:translateY(-52%);font-size:106px;line-height:1.04;font-weight:500;letter-spacing:-.05em;white-space:nowrap}canvas{position:absolute;inset:0;width:1500px;height:600px}'''
JS='''const c=document.querySelector('canvas').getContext('2d');c.scale(2,2);
const RP=[[243,243,255],[154,161,255],[47,66,255],[36,54,255],[27,43,217]];
const mix=t=>{t=Math.max(0,Math.min(.999,t))*4;const i=t|0,f=t-i;return 'rgb('+RP[i].map((v,k)=>Math.round(v+(RP[i+1][k]-v)*f))+')'};
const probe=document.createElement('canvas').getContext('2d');
// sample vector layers onto a pixel grid; the last layer covering a cell wins
function pixels(layers,x0,y0,w,h,scale,s){for(let y=0;y<h;y+=s)for(let x=0;x<w;x+=s){let f=null;for(const[p,col]of layers)if(probe.isPointInPath(p,(x+s/2)/scale,(y+s/2)/scale))f=typeof col=='function'?col(x/w,y/h):col;if(f){c.fillStyle=f;c.fillRect(x0+x,y0+y,s-1,s-1)}}}
const P=d=>new Path2D(d),rect=(x,y,w,h)=>P(`M${x} ${y}h${w}v${h}h${-w}Z`);
'''
H3='A Masterclass on the<br>Psychology Behind<br>Iconic Brands'
art={
'1-mind':('1. Mind',H3,'','''
const head=P('M86 120L84 98C96 84 100 64 98 46C95 18 75 3 52 3C30 3 17 15 16 34C16 40 15 44 13 48L2 64C1 67 3 69 10 70L11 74L6 78L12 81.5L7 86L13 90C10 98 15 105 26 104L42 100L44 120Z');
pixels([[head,(x,y)=>mix(.95-.62*y)]],990,0,500,600,5,10);
// the five levers, inside the head
[9,15,7,20,12].forEach((n,i)=>{for(let r=0;r<n;r++)for(let k=0;k<4;k++){c.fillStyle=r>=n-2?'#fff':mix(.12);c.fillRect(990+(16+i*6+k)*10,(33-r)*10,9,9)}});'''),
'2-icons':('2. Icons','A Masterclass on the Psychology<br>Behind Iconic Brands','h1{top:36px;transform:none;font-size:104px}','''
const B='#2436ff',D='#1b2bd9',S='#9aa1ff',L='#f3f3ff',K='#0c0c0c',W='#fff';
const T=[
[L,[[P('M14 20C14 8 24 4 50 4C76 4 86 8 86 20L92 68C92 82 84 86 50 86C16 86 8 82 8 68Z'),B],[rect(22,18,56,44),L],[rect(27,23,46,34),K],[rect(38,71,24,5),L],[rect(28,88,44,7),D]]],
[B,[[P('M7 40C7 33 14 31 18 35C24 42 32 42 39 35C42 32 46 33 49 36C58 48 72 54 86 58C96 61 99 68 98 76L6 76Z'),W],[rect(4,76,95,10),K],[P('M44 46L54 40L57 44L47 50Z M54 54L64 48L67 52L57 58Z'),S]]],
[S,[[P('M43 4H57V10H56V24C58 34 67 38 67 50C67 58 61 60 61 66C61 74 67 78 66 88C66 97 62 99 58 99H42C38 99 34 97 34 88C33 78 39 74 39 66C39 60 33 58 33 50C33 38 42 34 44 24V10H43Z'),D],[rect(42,0,16,7),K],[P('M44 30H48V94H44Z'),L]]],
[D,[[P('M38 8L62 8L70 14L88 24L98 70L84 74L76 44L76 94L24 94L24 44L16 74L2 70L12 24L30 14Z'),L],[rect(48,8,4,86),B],[rect(58,38,14,11),S],[P('M38 8L62 8L56 18L44 18Z'),K]]],
[L,[[P('M24 20L76 20L69 98L31 98Z'),S],[rect(19,12,62,9),K],[rect(26,4,48,8),K],[P('M27 42L73 42L70.5 72L29.5 72Z'),B]]]];
T.forEach(([bg,ls],i)=>{c.fillStyle=bg;c.fillRect(i*300,280,300,320);pixels(ls,i*300+20,310,260,260,2.6,10)});'''),
'3-levers':('3. Levers',H3,'','''
[8,13,6,18,10].forEach((n,i)=>{const x=1030+i*88;for(let r=0;r<18;r++)for(let k=0;k<2;k++){c.fillStyle=r<n?mix(.12+.6*r/18):'#f3f3ff';c.fillRect(x+k*24,540-(r+1)*27,23,26)}
c.fillStyle=n==18?'#2436ff':'#0c0c0c';c.fillRect(x-14,540-n*27-6,75,38)});'''),
'4-tunnel':('4. Tunnel',H3,'h1{left:0;right:0;text-align:center;font-size:110px}','''
['#1b2bd9','#2436ff','#2f42ff','#6571ff','#9aa1ff','#c6caff','#f3f3ff','#ffffff'].forEach((f,i)=>{c.fillStyle=f;c.fillRect(i*32,i*13,1500-i*64,600-i*26)});'''),
}
def pages():
  for k,(n,h,css,js) in art.items():
    open(f'{D}/{k}.html','w').write(f'<!doctype html><html lang="en"><meta charset="utf-8"><title>{TITLE}</title><style>{CSS}{css}</style><body><canvas width="3000" height="1200"></canvas><h1>{h}</h1><script>{JS}{js}</script></body></html>')
IC=art['2-icons'][3].split('T.forEach')[0]
HEAD=art['1-mind'][3].split('pixels(')[0]
H2='A Masterclass on the Psychology<br>Behind Iconic Brands';TOP='h1{top:36px;transform:none;font-size:104px}'
art['5-recognition']=('5. Recognition',H3,'',IC+"""
const b=P('M43 0H57V24C58 34 67 38 67 50C67 58 61 60 61 66C61 74 67 78 66 88C66 97 62 100 58 100H42C38 100 34 97 34 88C33 78 39 74 39 66C39 60 33 58 33 50C33 38 42 34 43 24Z');
[[30,'#c6caff',1035],[15,'#6571ff',1215],[9,'#1b2bd9',1395]].forEach(([s,f,x])=>pixels([[b,f]],x-225,75,450,450,4.5,s));""")
art['6-top-of-mind']=('6. Top of mind',H3,'',HEAD+IC+"""
pixels([[head,(x,y)=>mix(.24-.2*y)]],990,0,500,600,5,10);
pixels(T[1][1].map(([p,f],i)=>[p,['#2436ff','#0c0c0c','#fff'][i]]),1110,100,320,320,3.2,10);""")
art['7-lineup']=('7. Line-up',H2,TOP,IC+"""
c.fillStyle='#f3f3ff';c.fillRect(0,560,1500,40);
const base=[95,86,99,94,98],col=['#1b2bd9','#2436ff','#1b2bd9','#2436ff','#1b2bd9'];
T.forEach(([,ls],i)=>{const n=col[i],w='#fff',u=2.8,m=[[n,w,n,w,n],[n,n,w],[n,n,w],[n,w,n,w],[n,n,n,'#9aa1ff']][i],y=560-Math.round(base[i]*u/10)*10;pixels(ls.map(([p],k)=>[p,m[k]]),i*285+40,y,280,280,u,10)});""")
art['8-your-turn']=('8. Your turn',H3,'h1{font-size:98px}',IC+"""
T.forEach(([bg,ls],i)=>{const x=900+(i%3)*200,y=(i/3|0)*300;c.fillStyle=bg;c.fillRect(x,y,200,300);pixels(ls,x+10,y+60,180,180,1.8,6)});
c.fillStyle='#fff';c.fillRect(1300,300,200,300);c.strokeStyle='#2436ff';c.lineWidth=5;c.setLineDash([16,12]);c.strokeRect(1322,322,156,256);""")
art['9-eye']=('9. Eye',H3,'',"""
const lid=P('M0 50C18 18 36 8 50 8C64 8 82 18 100 50C82 82 64 92 50 92C36 92 18 82 0 50Z'),circ=r=>{const p=new Path2D();p.arc(50,50,r,0,7);return p};
pixels([[lid,'#c6caff'],[circ(33),(x,y)=>mix(.3+.65*y)],[circ(16),'#0c0c0c'],[rect(54,34,9,9),'#fff']],970,55,500,500,5,10);""")
art['10-iceberg']=('10. Iceberg',H3,'h1{top:215px;transform:none}',"""
c.fillStyle='#f3f3ff';c.fillRect(0,190,1500,410);
const tip=P('M34 38L44 18L51 24L60 6L69 22L74 20L82 38Z'),mass=P('M22 38L92 38L99 56L90 74L82 92L66 104L58 118L46 104L32 96L26 78L15 62Z');
pixels([[tip,'#9aa1ff'],[mass,(x,y)=>mix(.42+.6*y)]],960,0,520,600,5,10);""")
def shot(j):
    k,s=j;subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless','--disable-gpu','--allow-file-access-from-files','--hide-scrollbars',f'--user-data-dir=/tmp/gfx-prof/ic-{k}{s}',f'--force-device-scale-factor={s}','--window-size=1500,600','--virtual-time-budget=2500',f'--screenshot={D}/png/{k}{"@2x" if s==2 else ""}.png',f'file://{D}/{k}.html'],stderr=subprocess.DEVNULL,timeout=50)
pages()
with ThreadPoolExecutor(5) as p:list(p.map(shot,[(k,s) for k in art for s in(1,2)]))
open(D+'/index.html','w').write('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Covers: Iconic Brands</title><style>@font-face{font-family:"Inter Display";src:url(../assets/InterDisplay-Medium.ttf)}body{margin:0;padding:32px;background:#cfcfcf;color:#0c0c0c;font:500 16px "Inter Display"}section{max-width:1500px;margin:0 auto 40px}p{display:flex;gap:20px;margin:0 0 12px}a{color:#1b2bd9}img{display:block;width:100%}</style><body>'+''.join(f'<section><p><span>{v[0]}</span><a href="png/{k}.png" download>PNG 1500 × 600</a><a href="png/{k}@2x.png" download>PNG 2x</a></p><img src="png/{k}@2x.png" alt="{TITLE}"></section>' for k,v in art.items())+'</body></html>')
