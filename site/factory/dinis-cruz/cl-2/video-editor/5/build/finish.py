"""finish.py <r34|r35|r38> <version> <notes.json> : captions (srt, vtt), ingredients.sha256 and provenance.md for one film, in <film>/pack/.
Every figure comes from the files; notes.json holds what a person wrote after looking. A missing value stops it."""
import glob,hashlib,json,os,shutil,subprocess,sys
r,V,notes=sys.argv[1:4];n='rec-'+r[1:];n_=json.load(open(notes));K=os.path.dirname(os.path.abspath(__file__));R=f'{K}/{r}';P=f'{R}/pack';shutil.rmtree(P,ignore_errors=True)
for d in('out','build','ocr','cap'):os.makedirs(f'{P}/{d}')
tl=json.load(open(R+'/timeline.json'))
def ts(x,c):
    ms=round(x*1000);return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d}{c}{ms%1000:03d}'
cue=[(p['s'],p['hide'],' '.join(w['w'] for w in p['words'])) for p in tl['pages']]
open(f'{P}/out/{n}-{V}.srt','w').write('\n'.join(f"{i}\n{ts(a,',')} --> {ts(b,',')}\n{t}\n" for i,(a,b,t) in enumerate(cue,1)))
open(f'{P}/out/{n}-{V}.vtt','w').write('WEBVTT\n\n'+'\n'.join(f"{ts(a,'.')} --> {ts(b,'.')}\n{t}\n" for a,b,t in cue))
info={}
for O in 'LP':
    f=f'{R}/out/{n}-{V}-{O}.mp4';shutil.copy(f,P+'/out');j=json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','stream=width,height,codec_name:format=duration','-of','json',f],capture_output=True,text=True,check=True).stdout)
    v=j['streams'][0];info[O]=(v['width'],v['height'],float(j['format']['duration']));rep=json.load(open(f'{R}/ocr/{O}/report.json'));info[O]+=(rep['unique_frames'],rep['frames_with_hits'],{c['frame']:{k:len(c[k+'_control']) for k in('plain','lifted','lifted_light')} for c in rep['controls']})
    shutil.copy(f'{R}/ocr/{O}/report.json',f'{P}/ocr/report-{O}.json')
    for m in('dark','light'):shutil.copy(f'{R}/ocr/{m}-{O}.png',P+'/ocr')
for f in(*(('frames.sh','card.png') if r=='r38' else ('cap.js','rects.js')),'film.js','script.md','holds.json','timeline.json','words.json','optsL.json','optsP.json','series.html','render.js','control.js'):shutil.copy(f'{R}/{f}',P+'/build')
for f in('cap.js','build_timeline.py','words_vo.py','mix.py','ocr.py','run.sh','finish.py'):shutil.copy(f'{K}/{f}',P+'/build/'+('shared-cap.js' if f=='cap.js' else f))
for f in glob.glob(R+'/cap/*.png')+glob.glob(R+'/cap/rects.json'):shutil.copy(f,P+'/cap')
sha=lambda f:hashlib.sha256(open(f,'rb').read()).hexdigest()
rows=[(sha(f),os.path.relpath(f,P)) for f in sorted(glob.glob(P+'/**/*',recursive=True)) if os.path.isfile(f)]
rows+=[(sha(f),'studio:'+os.path.relpath(f,n_['studio'])) for f in sorted(glob.glob(n_['audio']+'/*'))+[n_['music']]]+[(sha(f),'source recording:'+os.path.basename(f)) for f in n_.get('source',[])]+[(sha(R+'/out/mix.wav'),'mix.wav (not kept; made by build/mix.py)')]
open(P+'/ingredients.sha256','w').write(''.join(f'{a}  {b}\n' for a,b in rows))
t=open(f'{K}/provenance-{r}.md').read();fill=dict(n_['text'],V=V,W=f"{info['L'][2]:.1f}",count=str(len(rows)),shaL=sha(f"{P}/out/{n}-{V}-L.mp4"),shaP=sha(f"{P}/out/{n}-{V}-P.mp4"),
 ocrL=f"{info['L'][3]:,} unique frames, {info['L'][4]} with a match",ocrP=f"{info['P'][3]:,} unique frames, {info['P'][4]} with a match",controls='; '.join(f"{c[:-4]}: plain {x['plain']}, lifted {x['lifted']}, dark-lifted {x['lifted_light']}" for O in 'LP' for c,x in info[O][5].items()))
for k,v in fill.items():t=t.replace('{'+k+'}',v)
import re
left=re.findall(r'\{[A-Za-z]+\}',t);assert not left,left
open(P+'/provenance.md','w').write(t);print(n,V,info['L'][:3],info['P'][:3],len(rows),'files listed')
