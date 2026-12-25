import os;GFX=os.path.dirname(os.path.abspath(__file__))
S=GFX+''
src=open(S+'/ex2.py').read()
exec(src.split('# ---- shift')[0])
D=D.replace('/explainers','/frameworks');os.makedirs(D+'/png',exist_ok=True)
G=[];
def add(g,f,n,o):G.append((g,f,n,o))
def spark(x,y,s,c):return f'<path transform="translate({x} {y}) scale({s})" d="M0-42C5-12 12-5 42 0C12 5 5 12 0 42C-5 12-12 5-42 0C-12-5-5-12 0-42Z" fill="{c}"/>'
# 1
o=''
steps=[('The shift',),('Winners','and losers'),('The promised','land'),('Your','product'),('Proof',)]
for i,ls in enumerate(steps):
    n=2+2*i
    for c in range(8):
        for r in range(n):o+=R((i*8+c)*40,900-(r+1)*40,38,38,mix(.6+.4*(r+1)/n) if i==0 else mix(.1+.2*(r+1)/n))
    top=900-n*40
    for j,l in enumerate(ls):o+=T(i*320+24,top-28-(len(ls)-1-j)*48,l,46,BLUE if i==0 else INK)
add('1. Shift','1-five-steps','Strategic narrative, 5 steps',o)
o=O(80,280,1440,104,BLUE,5)+T(116,347,'Shortlist the best tools for us',48)+R(1424,304,56,56,BLUE)+'<path d="M1437 332H1467M1455 320L1467 332L1455 344" fill="none" stroke="#fff" stroke-width="4"/>'
o+=R(80,430,340,300,BLUE)+T(250,570,'The brand',50,'#fff','middle')+T(250,628,'they know',50,'#fff','middle')
for r in range(2):
    for c in range(8):
        x,y=444+c*136,430+r*156;o+=R(x,y,124,144,PALE)+T(x+62,y+92,'$',60,SOFT,'middle')
o+=T(80,800,'Gets picked',48,BLUE)+T(444,800,'Everyone else gets compared on price',48,GREY)
add('1. Shift','1-winners-losers','Winners and losers',o)
# 2
o=T(80,380,'Our brand is the only',88)+L(80,520,1520,520,BLUE,8)+R(80,424,8,80,BLUE)+T(80,650,'that',88)+L(270,654,1520,654,BLUE,8)
o+=T(80,790,'If a competitor can finish it the same way, it’s a category',48,GREY)
add('2. Enemy','2-onliness','Onliness statement',o)
def zz(y,flip,c,w):
    p=[(80+i*120,y+(-30 if (i%2==0)!=flip else 30)) for i in range(13)]
    return f'<polyline points="{" ".join(f"{a},{b}" for a,b in p)}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="miter"/>'
o=''.join(zz(300+i*98,i==2,BLUE if i==2 else LINE,20 if i==2 else 10) for i in range(5))
o+=T(80,820,'Everyone zigs',52,GREY)+T(1520,820,'You zag',52,BLUE,'end')
add('2. Enemy','2-zag','Zig and zag',o)
# 3
o='';cells=[(80,280,330,'Hero','Your customer',BLUE,'#fff'),(450,280,330,'Problem','',PALE,INK),(820,280,330,'Guide','Your brand',INK,'#fff'),(1190,280,330,'Plan','',PALE,INK),(80,560,330,'Call to action','',PALE,INK),(450,560,330,'Avoid failure','',PALE,INK),(820,560,700,'Success','',BLUE,'#fff')]
for i,(x,y,w,a,b,f,c) in enumerate(cells):
    o+=R(x,y,w,240,f)+T(x+24,y+58,str(i+1),42,c)+T(x+24,y+(160 if b else 208),a,50,c)+(T(x+24,y+208,b,42,c) if b else '')
add('3. Hero','3-seven-parts','Hero and guide, 7 parts',o)
o=R(80,420,250,250,INK)+T(205,540,'You',52,'#fff','middle')+T(205,594,'the guide',42,'#fff','middle')
o+=arrow(330,545,590)+T(458,518,'Empathy',42,INK,'middle')+T(458,600,'Authority',42,INK,'middle')
o+=R(590,395,300,300,BLUE)+T(740,535,'Champion',56,'#fff','middle')+T(740,592,'the hero',42,'#fff','middle')
o+=arrow(890,545,1156,BLUE)+T(1022,518,'One sentence',42,BLUE,'middle')
o+=O(1160,325,360,440,SOFT,4,PALE,'stroke-dasharray="16 12"')+T(1520,295,'The next room',42,GREY,'end')
for i,n in enumerate(('CFO','Security','Procurement')):o+=box(1190,357+i*130,300,112,n,'#fff',INK,42)
add('3. Hero','3-next-room','What the champion carries',o)
# 4
heart=[".##.##.","#######","#######",".#####.","..###..","...#..."]
ic=[lambda x,y:R(x,y+20,130,130,BLUE),
 lambda x,y:''.join(R(x+i*56,y+j*56,46,46,SOFT) for i in range(3) for j in range(3) if (i,j)!=(1,1))+f'<g transform="rotate(45 {x+79} {y+79})">'+R(x+52,y+52,54,54,BLUE)+'</g>',
 lambda x,y:facade(x,y+4,160,152),
 lambda x,y:f'<path d="M{x+14} {y+84}L{x+62} {y+130}L{x+148} {y+30}" fill="none" stroke="{BLUE}" stroke-width="26"/>',
 lambda x,y:pix(x,y+12,23,heart,{'#':BLUE}),
 lambda x,y:''.join(R(x+i*23,y+160-(r+1)*23,21,21,mix(.3+.7*(r+1)/n)) for i,n in enumerate([1,2,3,2,5,7,4]) for r in range(n))]
o=''
for i,n in enumerate(['Simple','Unexpected','Concrete','Credible','Emotional','A story']):
    x,y=80+(i%3)*490,270+(i//3)*300;o+=R(x,y,460,275,PALE)+ic[i](x+30,y+24)+T(x+30,y+246,n,50)
add('4. Idea','4-six-traits','6 traits of a sticky idea',o)
o=''
for i,s in enumerate(['Innovative','Trusted','Bold']):o+=T(80,400+i*110,s,96,GREY)
o+=T(80,800,'Three values, zero pictures',48,GREY)+L(780,280,780,820,LINE,3)+facade(880,285,600,430)+T(860,800,'One concept you can draw',48,BLUE)
add('4. Idea','4-zero-pictures','Values vs concept',o)
# 5
o='';q=[(0,0,'Unique, not famous','Keep repeating it',PALE,INK),(1,0,'Famous and unique','A distinctive asset',BLUE,'#fff'),(0,1,'Neither','Not an asset yet','#fff',GREY),(1,1,'Famous, not unique','Buyers think of a rival too',PALE,INK)]
for c,r,a,b,f,t in q:
    x,y=230+c*650,260+r*262;o+=O(x,y,640,252,SOFT if f=='#fff' else f,3,f)+T(x+36,y+120,a,54,t)+T(x+36,y+182,b,42,t)
o+=arrow(230,812,1520)+T(230,868,'Fame: do buyers link it to you?',42)
o+=L(196,774,196,264)+f'<path d="M180 282L196 262L212 282" fill="none" stroke="{INK}" stroke-width="4"/>'
o+=f'<g transform="rotate(-90 160 774)">'+T(160,774,'Uniqueness: only you?',42)+'</g>'
add('5. Repeat','5-fame-uniqueness','Fame and uniqueness test',o)
o='';hs=[40,90,150,70,170,110,50]
g=[lambda x:R(x+60,320,200,150,BLUE),lambda x:f'<path d="M{x+160} 310L{x+250} 475H{x+70}Z" fill="{BLUE}"/>',lambda x:''.join(R(x+62+i*29,395-h/2,20,h,BLUE) for i,h in enumerate(hs)),lambda x:f'<path d="M{x+60} 315H{x+260}V435H{x+140}L{x+100} 475V435H{x+60}Z" fill="{BLUE}"/>'+R(x+90,350,140,12,'#fff')+R(x+90,384,90,12,'#fff')]
for i,n in enumerate(['Colour','Shape','Sound','Voice']):
    x=80+i*373.33;o+=R(x,270,320,300,PALE)+g[i](x)+T(x+160,540,n,46,INK,'middle')+L(x+160,570,x+160,690,BLUE)
o+=R(80,690,1440,140,BLUE)+T(800,779,'The brand that comes to mind first',60,'#fff','middle')
add('5. Repeat','5-brand-assets','Distinctive brand assets',o)
# tldr
o=''
for i,(a,b) in enumerate((('Shift','The change your buyer already feels'),('Enemy','We’re the only ___ that ___'),('Hero','The one line your champion repeats'),('Idea','One concept you can draw'),('Repeat','Same assets, every channel, every time'))):
    y=300+i*120;o+=T(80,y+38,a,68,BLUE)+T(440,y+36,b,56)+(L(80,y+80,1520,y+80,LINE,3) if i<4 else '')
add('TL;DR','6-tldr','Your story in 5 lines',o)

tail=src.split("jobs=[];secs=''")[1]
tpl=tail[tail.index("f'''")+4:tail.index("''')")]
CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
jobs=[];secs='';last=None
for g,f,nm,a in G:
    n,h=g,nm
    open(f'{D}/{f}.html','w').write(eval("f'''"+tpl+"'''"))
    jobs+=[(f,1),(f,2)]
    if g!=last:secs+=('</div>' if last else '')+f'<h2>{g}</h2><div>';last=g
    secs+=f'<section><p><span>{nm}</span><a href="png/{f}.png" download>PNG 1600 × 720</a><a href="png/{f}@2x.png" download>PNG 2x</a></p><img src="png/{f}@2x.png" alt="{nm}"></section>'
secs+='</div>'
exec(tail[tail.index('def shot'):].replace('Explainers: 5 beats','Framework graphics'))
