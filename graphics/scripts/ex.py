import os;GFX=os.path.dirname(os.path.abspath(__file__))
import os,subprocess,sys
D=GFX+'/../explainers'
os.makedirs(D+'/png',exist_ok=True)
INK,BLUE,DEEP,MID,SOFT,PALE,GREY='#0c0c0c','#2436ff','#1b2bd9','#2f42ff','#9aa1ff','#f3f3ff','#7a7a7a'
RAMP=[(243,243,255),(154,161,255),(47,66,255),(36,54,255),(27,43,217)]
def mix(t):
    t=max(0,min(.999,t))*4;i=int(t);f=t-i
    return '#%02x%02x%02x'%tuple(round(a+(b-a)*f) for a,b in zip(RAMP[i],RAMP[i+1]))
def R(x,y,w,h,f,x2=''):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}" {x2}/>'
def T(x,y,s,size=44,f=INK,a='start'):return f'<text x="{x}" y="{y}" font-size="{size}" fill="{f}" text-anchor="{a}">{s}</text>'
def L(x1,y1,x2,y2,c=INK,w=4):return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"/>'
def arrow(x1,y,x2,c=INK):return L(x1,y,x2-4,y,c)+f'<path d="M{x2-22} {y-16}L{x2-2} {y}L{x2-22} {y+16}" fill="none" stroke="{c}" stroke-width="4"/>'
art={}
# 1 shift: the ground steps up, the story opens on the step
o='';S=40
for i in range(40):
    n=3 if i<19 else min(9,3+2*(i-18)) 
    for r in range(n):o+=R(i*S,900-(r+1)*S,S-2,S-2,mix(.12+.88*((r+1)/n)**1.5*(.35+.65*n/9)))
o+=T(80,750,'The old way',44,GREY)
o+=T(300,590,'Open your story here',52,BLUE)+arrow(300,622,784,BLUE)
o+=T(920,505,'The new way')
o+=R(1400,418,120,120,INK)+T(1460,493,'You',44,'#fff','middle')
art['1-shift']=('1. Shift','Name the shift before you name yourself',o)
# 2 enemy: identical sparkles, one that refused
o=''
for r in range(4):
    for c in range(12):
        x,y=80+c*120+60,290+r*120+60
        if (r,c)==(1,8):o+=R(x-60,y-60,120,120,BLUE)+T(x,y+15,'You',44,'#fff','middle')
        else:o+=f'<path transform="translate({x} {y})" d="M0-42C5-12 12-5 42 0C12 5 5 12 0 42C-5 12-12 5-42 0C-12-5-5-12 0-42Z" fill="{SOFT}"/>'
o+=T(80,840,'The enemy: looking like one more startup')
art['2-enemy']=('2. Enemy','Write down what your brand refuses to be',o)
# 3 hero: the sentence travels into the room
o=R(80,490,200,200,INK)+T(180,605,'You',44,'#fff','middle')
o+=arrow(280,590,580)+T(428,560,'One sentence',42,INK,'middle')
o+=R(580,430,320,320,BLUE)+T(740,582,'Your',52,'#fff','middle')+T(740,640,'champion',52,'#fff','middle')
o+=f'<rect x="1040" y="360" width="480" height="460" fill="{PALE}" stroke="{SOFT}" stroke-width="4" stroke-dasharray="16 12"/>'
o+=T(1520,330,"The room you’re never in",42,GREY,'end')
for y,n in((450,'CFO'),(590,'Security'),(730,'Procurement')):
    o+=f'<path d="M900 590H970V{y}H1080" fill="none" stroke="{BLUE}" stroke-width="4"/>'
    o+=R(1080,y-55,400,110,'#fff')+R(1068,y-12,24,24,BLUE)+T(1280,y+15,n,44,INK,'middle')
art['3-hero']=('3. Hero','Give your champion one sentence to retell',o)
# 4 idea: spec vs picture; the pocket holds exactly 1,000 squares
o=T(80,400,'A spec',44,GREY)+T(80,464,'5GB portable audio player',56,GREY)
o+=T(80,640,'A picture',44,BLUE)+T(80,730,'1,000 songs',92)+T(80,824,'in your pocket',92)
o+=f'<path d="M900 280H1500V760L1200 860L900 760Z" fill="{PALE}" stroke="{BLUE}" stroke-width="6"/>'
o+=f'<path d="M900 350H1500" stroke="{BLUE}" stroke-width="6"/><path d="M918 368H1482V747L1200 841L918 747Z" fill="none" stroke="{SOFT}" stroke-width="3" stroke-dasharray="14 9"/>'
for r in range(25):
    for c in range(40):o+=R(940+c*13,398+r*13,11,11,mix(.35+.65*r/24))
art['4-idea']=('4. Idea',"If you can’t draw it, it isn’t a concept",o)
# 5 repeat: recognition builds or resets
o=''
def bars(x0,hs,col):
    s=''
    for i,n in enumerate(hs):
        for r in range(n):s+=R(x0+i*80,720-(r+1)*52,76,48,col(r,n))
    return s
o+=bars(80,range(1,9),lambda r,n:mix(.15+.85*(r+1)/n*(.4+.6*n/8)))
o+=bars(884,[1,2,3,1,2,1,2,1],lambda r,n:SOFT if n>1 else '#cfcfcf')
o+=T(80,785,'Same story every time')+T(80,838,'Recognition builds',40,BLUE)
o+=T(884,785,'Story keeps changing')+T(884,838,'Recognition resets',40,GREY)
art['5-repeat']=('5. Repeat','Say it the same way, everywhere',o)
CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
for k,(n,h,a) in art.items():
    open(f'{D}/{k}.html','w').write(f'''<!doctype html><html lang="en"><meta charset="utf-8"><title>{n}</title><style>@font-face{{font-family:"Inter Display";src:url(../assets/InterDisplay-Medium.ttf);font-weight:500}}body{{margin:0;background:#fff}}svg{{display:block}}text{{font-family:"Inter Display";font-weight:500;letter-spacing:-.03em}}</style><body><svg width="1600" height="900" viewBox="0 0 1600 900" role="img" aria-label="{n}: {h}">{T(76,128,n,76,BLUE)}{T(76,212,h,76)}{a}</svg></body></html>''')
    for s in(1,2):subprocess.run([CH,'--headless','--disable-gpu','--allow-file-access-from-files','--hide-scrollbars',f'--force-device-scale-factor={s}','--window-size=1600,900','--virtual-time-budget=3000',f'--screenshot={D}/png/{k}{"@2x" if s==2 else ""}.png',f'file://{D}/{k}.html'],stderr=subprocess.DEVNULL)
open(D+'/index.html','w').write('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Explainers: 5 beats</title><style>@font-face{font-family:"Inter Display";src:url(../assets/InterDisplay-Medium.ttf)}body{margin:0;padding:32px;background:#cfcfcf;color:#0c0c0c;font:500 16px "Inter Display";display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,640px),1fr));gap:32px}p{display:flex;gap:20px;margin:0 0 12px}a{color:#1b2bd9}img{display:block;width:100%}</style><body>'+''.join(f'<section><p><span>{n}</span><a href="png/{k}.png" download>PNG 1600 × 900</a><a href="png/{k}@2x.png" download>PNG 2x</a></p><img src="png/{k}@2x.png" alt="{n}: {h}"></section>' for k,(n,h,a) in art.items())+'</body></html>')
