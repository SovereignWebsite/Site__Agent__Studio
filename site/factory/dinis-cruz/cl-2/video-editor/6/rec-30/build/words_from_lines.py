import json,re,difflib
d=json.load(open('audio/lines-full.json'))
s=open('script.md').read()
lines=[(m.group(1),m.group(2)) for m in re.finditer(r'^(V\d\d) (.+)$',s,re.M)]
norm=lambda w:re.sub(r"[^a-z0-9]","",w.lower())
out={"_dur":{},"_clip":{}}
for i,(lid,txt) in enumerate(lines):
    L=d[str(i+1)]; ws=[w for w in L['words'] if w['type']=='word']; st=txt.split()
    a=[norm(x) for x in st]; b=[norm(w['text']) for w in ws]
    times=[None]*len(st)
    for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
        if tag=='equal':
            for k in range(i2-i1): times[i1+k]=(ws[j1+k]['start'],ws[j1+k]['end'])
        else:
            print(lid,tag,st[i1:i2],[w['text'] for w in ws[j1:j2]])
            if j2>j1:
                s0,e0=ws[j1]['start'],ws[j2-1]['end'];n=max(1,i2-i1)
                for k in range(i2-i1): times[i1+k]=(s0+(e0-s0)*k/n,s0+(e0-s0)*(k+1)/n)
    for k in range(len(times)):
        if times[k] is None: p=times[k-1][1] if k else 0; times[k]=(p,p+0.15)
    cs=max(0,ws[0]['start']-0.08); ce=min(L['duration_secs'],ws[-1]['end']+0.15)
    out["_clip"][lid]=[round(cs,3),round(ce,3)]; out["_dur"][lid]=round(ce-cs,3)
    out[lid]=[{"w":w,"s":round(x[0]-cs,3),"e":round(x[1]-cs,3)} for w,x in zip(st,times)]
json.dump(out,open('words.json','w'),indent=0)
print('voice',round(sum(out['_dur'].values()),1))
