# crops.py: cuts the 2x page captures to the main area of each layout (L 4:3, P 9:10), boxes in page pixels
from PIL import Image
import glob,shutil
R='/home/user/work/'
RECT={'36':{},'37':{}}
V=R+'v2/'
def cut(film,src,name,L,P,hl=None,end=None):
    im=Image.open(src).convert('RGB')
    if end: im.paste('#22112F',(0,round(end*2),im.width,im.height))  # below the page section: the film's own background
    for o,(x,y,w),a in (('L',L,.75),('P',P,1/.9)):
        h=w*a; assert x>=0 and y>=0 and x+w<=1280 and y+h<=im.height/2,(name,o,y+h)
        if hl: RECT[str(film)][f'{name}-{o}']=[round(v,4) for v in ((hl[0]-x)/w,(hl[1]-y)/h,hl[2]/w,hl[3]/h)]
        c=im.crop([round(v*2) for v in (x,y,x+w,y+h)]); W=1240 if o=='L' else 1080
        c.resize((W,round(W*a)),Image.LANCZOS).save(f'{R}r{film}/cap/{name}-{o}.png')
g=lambda d:sorted(glob.glob(V+d+'/*.png'))
s=g('sender/cap36'); form=(130,415,1020); 
for i,n in enumerate(s):
    P=(130,525,525) if i<15 else (645,440,560)
    cut(36,n,f'n{i:02d}',form if i<15 else (130,400,1020),P,(912,921,190,54) if i==len(s)-1 else None)
o=g('receiver/cap36open'); cut(36,o[1],'opened',(60,60,1160),(668,70,544),(706,572,480,62))
shutil.copy(V+'passed/note.png',R+'r36/cap/note.png')
k=g('receiver/cap37key'); cut(37,k[0],'key0',(60,60,1160),(584,0,616),(619,254,135,44)); cut(37,k[1],'key1',(585,235,625),(585,85,625)); cut(37,g('receiver/cap37tall')[0],'key2',(585,1212,625),(585,1192,625),(619,1329,462,20),1805.0)
s=g('sender/cap37'); cut(37,s[1],'cmp',(585,300,625),(585,150,625),(619,657,460,20))
for i in range(2,9): cut(37,s[i],f's{i}',(585,95,625),(585,95,625))
cut(37,s[11],'res',(585,110,625),(585,110,625))
f=g('sender/cap37refused'); cut(37,f[1],'refused',(585,490,625),(585,75,625),(634,688,524,50))
p=g('receiver/cap37open'); cut(37,p[0],'opened',(585,440,625),(585,190,625),(619,647,550,112)); cut(37,p[0],'sender',(585,500,625),(585,330,625),(619,837,525,46))
for n in ('public-key','secret'): shutil.copy(V+f'passed/{n}.png',R+f'r37/cap/{n}.png')
import json
for f in RECT: open(R+f'r{f}/rects.js','w').write('const RECTS='+json.dumps(RECT[f])+';\n'); print(f,RECT[f])
