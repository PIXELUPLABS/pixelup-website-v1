import os;GFX=os.path.dirname(os.path.abspath(__file__))
from concurrent.futures import ThreadPoolExecutor
S=GFX+''
exec(open(S+'/ex.py').read().split("CH='/App")[0])
LINE='#cfcfcf'
H={k:(v[0],v[1]) for k,v in art.items()}
V={k:[('a',v[2])] for k,v in art.items()}
def add(k,l,o):V[k].append((l,o))
def box(x,y,w,h,s,f=INK,c='#fff',size=44):return R(x,y,w,h,f)+T(x+w/2,y+h/2+size*.34,s,size,c,'middle')
def O(x,y,w,h,c=SOFT,sw=4,f='#fff',x2=''):return R(x,y,w,h,f,f'stroke="{c}" stroke-width="{sw}" {x2}')
def facade(x,y,w,h):
    s=f'<path d="M{x} {y+h*.3}L{x+w/2} {y}L{x+w} {y+h*.3}Z" fill="{BLUE}"/><path d="M{x+w*.17} {y+h*.255}L{x+w/2} {y+h*.07}L{x+w*.83} {y+h*.255}Z" fill="{SOFT}"/>'
    s+=R(x+w*.03,y+h*.32,w*.94,h*.06,DEEP);cw=w*.1
    for i in range(5):
        cx=x+w*.07+i*(w*.86-cw)/4
        s+=R(cx-cw*.15,y+h*.4,cw*1.3,h*.035,BLUE)+R(cx,y+h*.435,cw,h*.4,BLUE)+R(cx-cw*.15,y+h*.835,cw*1.3,h*.035,BLUE)
        for j in(1,2):s+=R(cx+cw*j/3-1.5,y+h*.45,3,h*.37,SOFT)
    return s+R(x+w*.03,y+h*.885,w*.94,h*.05,MID)+R(x,y+h*.945,w,h*.055,DEEP)
def pix(x,y,s,rows,m):return ''.join(R(x+i*s,y+j*s,s-2,s-2,m[ch]) for j,r in enumerate(rows) for i,ch in enumerate(r) if ch in m)

# ---- shift
k='1-shift'
o=T(80,370,'Most startups open with',44,GREY)+T(80,452,'We’re an AI-powered platform for…',76,GREY)+L(72,428,1176,428,BLUE,10)
o+=T(80,640,'Open with the shift',44,BLUE)+T(80,730,'Buyers now ask an AI',92)+T(80,824,'for the best tool',92)
add(k,'b',o)
o=O(80,300,1440,110,BLUE,5)+T(120,370,'What’s the best tool for this?',48)+R(1420,325,60,60,BLUE)
o+=f'<path d="M1435 355H1465M1453 343L1465 355L1453 367" fill="none" stroke="#fff" stroke-width="4"/>'
for r in range(2):
    for c in range(10):
        x,y=80+c*146,460+r*160;o+=R(x,y,126,140,PALE)+R(x+18,y+20,36,36,SOFT)+R(x+18,y+76,90,12,SOFT)+R(x+18,y+100,60,12,SOFT)
o+=T(80,840,'The shift: 20 answers that all look the same')
add(k,'c',o)
o=O(80,300,800,460,SOFT)+L(80,350,880,350,SOFT)+''.join(R(104+i*30,318,16,16,SOFT) for i in range(3))
o+=box(130,400,560,96,'The shift',BLUE,'#fff',52)+T(130,570,'Then your product',44,GREY)
for i in range(3):o+=R(130+i*240,620,220,100,PALE)
for d in(48,24):o+=O(1000+d,420-d,472,300,SOFT)
o+=R(1000,420,472,300,BLUE)+T(1236,588,'The shift',60,'#fff','middle')
o+=T(80,830,'Homepage: your first line')+T(1000,830,'Deck: slide one')
add(k,'d',o)

# ---- enemy
k='2-enemy'
import math,random
random.seed(4);cx,cy=400,520;o=''
for i in range(72):
    a=i*math.pi/36;r1=60+random.random()*50;r2=150+random.random()*90
    o+=f'<line x1="{cx+r1*math.cos(a):.1f}" y1="{cy+r1*math.sin(a):.1f}" x2="{cx+r2*math.cos(a):.1f}" y2="{cy+r2*math.sin(a):.1f}" stroke="{[SOFT,BLUE,INK,LINE][i%4]}" stroke-width="{6+i%3*3}"/>'
o+=R(1000,320,400,400,BLUE)
o+=T(400,830,'Loud, bright, futuristic',44,GREY,'middle')+T(1200,830,'Calm, safe, here in 20 years',44,INK,'middle')+L(800,310,800,840,LINE,3)
add(k,'b',o)
o=''
for i in range(9,-1,-1):
    t=i/9;col='#%02x%02x%02x'%tuple(round(a+(b-a)*(t**.55)) for a,b in zip((36,54,255),(243,243,255)))
    o+=R(80+i*122,350,342,342,col,'stroke="#fff" stroke-width="5"')
o+=T(80,780,'The leader',52,BLUE)+T(1520,780,'Everyone who copied it',52,GREY,'end')
add(k,'c',o)
o=T(80,420,'We refuse to be',92)+L(80,570,1520,570,BLUE,8)+R(80,470,8,84,BLUE)
o+=T(80,690,'For example',44,GREY)+T(80,770,'one more startup that looks like the rest',64,GREY)
add(k,'d',o)

# ---- hero
k='3-hero'
names=['Team lead','CFO','Security','Procurement'];o=''
for y,lab,hs,c in((440,'Nothing to repeat',(6,3,1,0),SOFT),(690,'One sentence',(6,6,6,6),BLUE)):
    o+=T(80,y-6,lab,48,GREY if c==SOFT else BLUE)
    for i,n in enumerate(hs):
        x=560+i*248
        for r in range(6):o+=R(x,y+76-(r+1)*32,216,28,c if r<n else PALE)
for i,n in enumerate(names):o+=T(668+i*248,840,n,40,INK,'middle')
o=f'<g transform="translate(0 -4)">{o}</g>'
add(k,'b',o)
o=T(80,340,'Most brands',44,GREY)+box(80,380,400,400,'Product',LINE,INK,64)+box(500,620,220,160,'Champion',PALE,INK,42)
o+=L(800,310,800,840,LINE,3)
o+=T(880,340,'Your brand',44,BLUE)+box(880,620,220,160,'Product',INK,'#fff',42)+box(1120,380,400,400,'Champion',BLUE,'#fff',64)
o+=T(80,845,'The product is the hero',42,GREY)+T(880,845,'The champion is the hero',42)
add(k,'c',o)
o=''
for i in range(40):
    if 14<=i<26:continue
    for r in range(7):o+=R(i*40,900-(r+1)*40,38,38,mix(.1+.75*((r+1)/7)**1.5))
o+=R(520,580,560,76,INK)+T(800,634,'One sentence',52,'#fff','middle')
o+=T(280,540,'Saw your demo',48,INK,'middle')+T(1320,540,'Never saw it',48,INK,'middle')
o+=T(280,480,'Champion',60,BLUE,'middle')+T(1320,480,'CFO',60,BLUE,'middle')
add(k,'d',o)

# ---- idea
k='4-idea'
o=T(80,340,'A list of values',44,GREY)
for i,s in enumerate(['Innovative','Trusted','Bold','Human','Smart']):o+=T(80,430+i*88,s,72,GREY)
o+=L(740,310,740,840,LINE,3)+T(820,340,'A concept',44,BLUE)+facade(860,380,620,460)
add(k,'b',o)
turtle=["......######.........","....##########.......","...##o###o###o##..ss.",".###############.sses",".################ssss","#################sss.","sssssssssssssssssss..","..sss.......sss......","..sss.......sss......"]
bolt=["......###",".....###.","....###..","...###...","..#######",".#######.","....###..","...###...","..###....",".###.....",".#......."]
o=T(80,340,'The promise: speed',52)
o+=pix(80,410,34,turtle,{'#':LINE,'o':'#ffffff','s':GREY,'e':INK})+pix(1090,360,36,bolt,{'#':BLUE})
o+=L(900,310,900,840,LINE,3)+T(80,820,'Wrong picture',52,GREY)+T(1080,820,'Right picture',52,BLUE)
add(k,'c',o)
o=''
for i,(a,b) in enumerate((('What you do','AI for banks'),('What buyers trust','Banks'),('What you draw',''))):
    x=80+i*500
    o+=T(x,350,a,44,BLUE if i==2 else GREY)
    if i<2:o+=O(x,400,400,400,SOFT,4,PALE)+T(x+200,618,b,60,INK,'middle')+arrow(x+415,600,x+488)
    else:o+=facade(x+0,410,440,390)
add(k,'d',o)

# ---- repeat
k='5-repeat'
o='';tp=['Site','Deck','Email','Ad','Product']
shapes=[lambda x,y:R(x-44,y-44,88,88,LINE),lambda x,y:f'<circle cx="{x}" cy="{y}" r="46" fill="{SOFT}"/>',lambda x,y:f'<path d="M{x} {y-50}L{x+54} {y+44}H{x-54}Z" fill="{INK}"/>',lambda x,y:f'<path transform="translate({x} {y}) scale(1.25)" d="M0-42C5-12 12-5 42 0C12 5 5 12 0 42C-5 12-12 5-42 0C-12-5-5-12 0-42Z" fill="{GREY}"/>',lambda x,y:f'<circle cx="{x}" cy="{y}" r="38" fill="none" stroke="{SOFT}" stroke-width="16"/>']
for i,n in enumerate(tp):
    x=500+i*208
    o+=O(x,300,188,210,LINE,3)+shapes[i](x+94,405)+O(x,550,188,210,BLUE,4,PALE)+R(x+50,611,88,88,BLUE)+T(x+94,828,n,42,INK,'middle')
o+=T(80,400,'Five brands',56,GREY)+T(80,450,'Memory resets',40,GREY)+T(80,650,'One brand',56,BLUE)+T(80,700,'Memory builds',40)
add(k,'b',o)
o=''
for i,(l,r) in enumerate((('Website','Ads'),('Deck','Emails'),('Product','Social'))):
    y=370+i*200
    o+=f'<path d="M620 570H510V{y}H400M980 570H1090V{y}H1200" fill="none" stroke="{BLUE}" stroke-width="4"/>'
    o+=O(80,y-65,320,130,SOFT,4,PALE)+T(240,y+15,l,46,INK,'middle')+O(1200,y-65,320,130,SOFT,4,PALE)+T(1360,y+15,r,46,INK,'middle')
o+=R(620,390,360,360,BLUE)+T(800,555,'One',68,'#fff','middle')+T(800,625,'source',68,'#fff','middle')
add(k,'c',o)
o='';x=80
for i in range(7):
    t=i/6;s=170;col=mix(.75-.65*t) if i else BLUE
    cx=165+i*206;cy=530+[0,2,-8,16,-26,34,46][i];rot=[0,3,-8,15,-24,33,-47][i]
    if i==6:o+=f'<g transform="rotate({rot} {cx} {cy})">'+O(cx-80,cy-80,160,160,LINE,4,'#fff','stroke-dasharray="14 10"')+'</g>'
    else:o+=f'<g transform="rotate({rot} {cx} {cy})">'+R(cx-85,cy-85,s,s,col)+'</g>'
o+=T(80,760,'Launch day',52,BLUE)+T(1520,760,'Last thing you shipped',52,GREY,'end')
add(k,'d',o)

CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
jobs=[];secs=''
for k,vs in V.items():
    n,h=H[k];secs+=f'<h2>{n}</h2><div>'
    for l,a in vs:
        f=k if l=='a' else f'{k}-{l}'
        open(f'{D}/{f}.html','w').write(f'''<!doctype html><html lang="en"><meta charset="utf-8"><title>{n}</title><style>@font-face{{font-family:"Inter Display";src:url(../assets/InterDisplay-Medium.ttf);font-weight:500}}body{{margin:0;background:#fff}}svg{{display:block}}text{{font-family:"Inter Display";font-weight:500;letter-spacing:-.03em}}</style><body><svg width="1600" height="720" viewBox="0 180 1600 720" role="img" aria-label="{n}: {h}">{a}</svg><script>/* centre the art; ground-based pieces stay on the bottom edge */
document.fonts.load('500 40px "Inter Display"').then(()=>{{const s=document.querySelector('svg'),b=s.getBBox(),y=b.y+b.height>890?180:b.y+b.height/2-360;s.setAttribute('viewBox',`0 ${{y}} 1600 720`)}})</script></body></html>''')
        jobs+=[(f,1),(f,2)]
        secs+=f'<section><p><span>{n[0]}{l.upper()}</span><a href="png/{f}.png" download>PNG 1600 × 720</a><a href="png/{f}@2x.png" download>PNG 2x</a></p><img src="png/{f}@2x.png" alt="{n}: {h}"></section>'
    secs+='</div>'
def shot(j):
    f,s=j;subprocess.run([CH,'--headless','--disable-gpu','--allow-file-access-from-files','--hide-scrollbars',f'--user-data-dir=/tmp/gfx-prof/{f}{s}',f'--force-device-scale-factor={s}','--window-size=1600,720','--virtual-time-budget=3000',f'--screenshot={D}/png/{f}{"@2x" if s==2 else ""}.png',f'file://{D}/{f}.html'],stderr=subprocess.DEVNULL,timeout=60)
with ThreadPoolExecutor(5) as p:list(p.map(shot,jobs))
open(D+'/index.html','w').write('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Explainers: 5 beats</title><style>@font-face{font-family:"Inter Display";src:url(../assets/InterDisplay-Medium.ttf)}body{margin:0;padding:32px;background:#cfcfcf;color:#0c0c0c;font:500 16px "Inter Display"}h2{font-size:32px;font-weight:500;margin:40px 0 20px}h2:first-child{margin-top:0}div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,640px),1fr));gap:32px}p{display:flex;gap:20px;margin:0 0 12px}a{color:#1b2bd9}img{display:block;width:100%}</style><body>'+secs+'</body></html>')
