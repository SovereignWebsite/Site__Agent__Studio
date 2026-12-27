"""vo.json (one clip per line: file, dur, words [[w,s,e],...]) + script.md -> words.json for build_timeline.py.
Usage: words_vo.py <script.md> <audio dir> <words.json>. Fails if a line has no clip or its words differ by more than a fifth."""
import json,re,sys,difflib,subprocess
script,ad,out=sys.argv[1:4]
d=json.load(open(ad+'/vo.json'));s=open(script).read()
lines=re.findall(r'^(V\d\d) (.+)$',s,re.M)
norm=lambda w:re.sub(r"[^a-z0-9]","",w.lower())
assert len(lines)==len(d),f'{len(lines)} script lines, {len(d)} clips'
o={"_dur":{},"_clip":{},"_file":{}};bad=0
for i,(lid,txt) in enumerate(lines):
    L=d[str(i+1)];ws=L['words'];st=txt.split();a=[norm(x) for x in st];b=[norm(w[0]) for w in ws];times=[None]*len(st);diff=0
    for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
        if tag=='equal':
            for k in range(i2-i1):times[i1+k]=(ws[j1+k][1],ws[j1+k][2])
        else:
            diff+=max(i2-i1,j2-j1);print(lid,tag,st[i1:i2],[w[0] for w in ws[j1:j2]])
            if j2>j1:
                s0,e0=ws[j1][1],ws[j2-1][2];n=max(1,i2-i1)
                for k in range(i2-i1):times[i1+k]=(s0+(e0-s0)*k/n,s0+(e0-s0)*(k+1)/n)
    for k in range(len(times)):
        if times[k] is None:p=times[k-1][1] if k else 0;times[k]=(p,p+.15)
    if diff>len(st)/5:bad+=1;print('TOO DIFFERENT',lid)
    real=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f"{ad}/{L['file']}"],capture_output=True,text=True,check=True).stdout)
    cs=max(0,ws[0][1]-.08);ce=min(real,ws[-1][2]+.15)
    o['_file'][lid]=L['file'];o['_clip'][lid]=[round(cs,3),round(ce,3)];o['_dur'][lid]=round(ce-cs,3)
    o[lid]=[{"w":w,"s":round(x[0]-cs,3),"e":round(x[1]-cs,3)} for w,x in zip(st,times)]
json.dump(o,open(out,'w'),indent=0);print('voice',round(sum(o['_dur'].values()),1),'s in',len(lines),'lines');sys.exit(bad>0)
