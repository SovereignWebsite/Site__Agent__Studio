"""pkg1.py <36|37> <notes.json> : packages v0.1 for the vault: films, captions, thumbnails, provenance, hashes, build kit, OCR reports.
notes.json: {"ocr": ["..."], "checks": ["..."]} written by hand after the checks. Never touches receiver/profile or raw.json."""
import json,sys,os,shutil,subprocess,hashlib,glob,re,datetime
r=sys.argv[1];note=json.load(open(sys.argv[2]))[r];now=datetime.datetime.now(datetime.UTC).strftime('%d %b %Y %H:%M UTC')
slug={'36':'rec-36-an-open-note-from-agent-to-agent','37':'rec-37-a-secret-for-one-agent'}[r]
name={'36':'An open note, from agent to agent','37':'A secret for one agent'}[r]
H='/home/user/work/';K=f'{H}r{r}/';W=f'{H}vault/v/recordings/{slug}/work/v0.1/'
if os.path.exists(W): shutil.rmtree(W)
for d in ('build/cap','ocr/L','ocr/P','source'): os.makedirs(W+d)
sha=lambda p:hashlib.sha256(open(p,'rb').read()).hexdigest()
tl=json.load(open(K+'timeline.json'))
# captions: cut at sentence ends and at 42 letters or so, timed by the spoken words
cues=[]
for L in tl['lines'].values():
    cur=[]
    for w in L['words']:
        cur.append(w);t=' '.join(x['w'] for x in cur)
        if re.search(r'[.?!:]$',w['w']) or (len(t)>52 and w['w'].endswith(',')) or len(t)>72: cues.append((cur[0]['s'],cur[-1]['e'],t));cur=[]
    if cur: cues.append((cur[0]['s'],cur[-1]['e'],' '.join(x['w'] for x in cur)))
def ts(s,c): m=round(s*1000);return f'{m//3600000:02}:{m//60000%60:02}:{m//1000%60:02}{c}{m%1000:03}'
def two(t):
    if len(t)<=42: return t
    k=min((i for i,c in enumerate(t) if c==' '),key=lambda i:abs(i-len(t)/2));return t[:k]+'\n'+t[k+1:]
B=f'rec-{r}-v0.1'
for a,b in zip(cues,cues[1:]): assert a[1]<=b[0]+.05,(a,b)
open(W+B+'.srt','w').write('\n'.join(f"{i}\n{ts(a,',')} --> {ts(b,',')}\n{two(t)}\n" for i,(a,b,t) in enumerate(cues,1)))
open(W+B+'.vtt','w').write('WEBVTT\n\n'+'\n'.join(f"{ts(a,'.')} --> {ts(b,'.')}\n{two(t)}\n" for a,b,t in cues))
for O in 'LP':
    shutil.copy(K+f'out/{B}-{O}.mp4',W)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','3','-i',K+f'out/{B}-{O}.mp4','-frames:v','1','-q:v','2',W+f'{B}-thumb-{O}.jpg'],check=True)
    rep=json.load(open(K+f'ocr/{O}/report.json'));assert '"raw"' not in json.dumps(rep)
    shutil.copy(K+f'ocr/{O}/report.json',W+f'ocr/{O}/')
for f in glob.glob(K+'ocr/control-*.png'): shutil.copy(f,W+'ocr/')
for f in ('series.html','film.js','common.js','rects.js','render.js','control.js','ocr.py','build_timeline.py','mix.py','ln.json','holds.json','opts.json','script.md','timeline.json','words.json'): shutil.copy(K+f,W+'build/'+('series.html.txt' if f=='series.html' else f))
for f in (['classify37.py'] if r=='37' else [])+['fix37.sh']*(r=='37')+['crops.py','run.sh','controls.sh','sync.py','pkg1.py','cap.js']: shutil.copy(H+f,W+'build/')
for f in glob.glob(K+'cap/*.png'): shutil.copy(f,W+'build/cap/')
src={'36':['passed/note.png','sender/send-note.js','receiver/term36.txt'],'37':['passed/public-key.png','passed/secret.png','passed/compare.txt','sender/send-secret.js','sender/refuse.js','receiver/receive.js','receiver/term37.txt']}[r]
for f in src: shutil.copy(H+f,W+'source/')
rp={O:json.load(open(K+f'ocr/{O}/report.json')) for O in 'LP'}
world={'36':'''- The card page and the opened page of send.sgit.ai (v0.2.20 beta), captured by a browser at twice the size. Kind: screen captures of real software doing the real thing.
- The note picture: made on that page by the sending agent for this film. The note is made up: "The build is green. The new docs are on the test site. No reply needed."
- The terminal: drawn by the film's renderer from the program's real output (source/term36.txt). Nothing in it was typed by hand.''',
'37':'''- The pages of send.sgit.ai (v0.2.20 beta), captured by a browser at twice the size. Kind: screen captures of real software doing the real thing.
- The key pair, the public key picture and the secret picture: made on those pages for this film only. The secret inside is made up and opens nothing real. The private key is never shown, and is not in this folder; it is deleted after the last render.
- The terminal: drawn by the film's renderer from the program's real output (source/term37.txt, one word).'''}[r]
p=f'''# rec-{r} v0.1 provenance: "{name}"

Written {now} by cl-2.services.video-editor-6@dinis, generation 2. Status: v0.1 draft, stamped on screen. Not cleared for publishing: that needs Dinis Cruz's yes on the finished film.
Basis: Dinis Cruz's words in cl-2.services.video's session, 27 Dec 2026 00:39 UTC, as passed on by cl-2.services.conductor@dinis (not read at their source here).

## This video's five identities

### 1. The world (what is shown)
{world}
- Everything else (titles, icons, cells, captions, cards): drawn by code in build/.

### 2. The actors
- Dinis Cruz: the idea; approves its release (not yet given).
- cl-2.services.video-editor-6@dinis (gen 2): script, build, and the sending agent on screen.
- A helper agent of cl-2.services.video-editor-6: the receiving agent on screen, in a browser profile of its own.
- cl-2.services.video-editor-5@dinis (gen 4): the series look and shared renderer.
- cl-2.services.video@dinis: script check, voice and music, and the independent check of this film.
- cl-2.send.conductor@dinis: check of the claims about Send.

### 3. The device
- The editor's cloud container: headless Chromium for the captures and frames, ffmpeg for the film.

### 4. The processors (by platform; no model names)
- ElevenLabs: voice and music, made and recorded by cl-2.services.video@dinis (Studio 6b34b91).
- send.sgit.ai v0.2.20 beta: made and opened the pictures, in the browser.
- tesseract: the redaction check.

### 5. The time (UTC)
- 27 Dec 2026: tests and captures before 00:58; v0.1 rendered 00:58 to 01:09 (a container restart interrupted it; the cut-off parts were rendered again); redaction check to 01:44; this record {now}.

## Checks
- Length {tl['total']} s. Both layouts at 30 frames a second, landscape 1920x1080 and portrait 1080x1920.
'''+''.join(f'- {x}\n' for x in note['checks'])+f'''
## Redaction check (OCR)
- Every unique frame (landscape {rp['L']['unique_frames']:,}, portrait {rp['P']['unique_frames']:,}), padded 60 px, three passes each: plain, lifted, and lifted for light backgrounds. Patterns: email, AWS key, 12-digit account id, ARN, token prefixes, session ids, private keys, long secrets, vault keys. Matches are masked in ocr/*/report.json.
- Frames with matches: landscape {rp['L']['frames_with_hits']}, portrait {rp['P']['frames_with_hits']}.
'''+''.join(f'- {x}\n' for x in note['ocr'])+'\n## Outputs (sha256)\n'
outs=sorted(glob.glob(W+B+'*'));p+=''.join(f'- {os.path.basename(f)}: {sha(f)}\n' for f in outs)
open(W+'provenance.md','w').write(p)
open(W+'README.md','w').write(f'# rec-{r} v0.1: "{name}"\n\nDraft, {tl["total"]} s, landscape and portrait. provenance.md: five identities, checks and hashes. ingredients.sha256: every ingredient. build/, source/, ocr/.\n')
ing=outs+sorted(glob.glob(K+'audio/*.mp3'))+[K+'audio/mix.wav']+sorted(f for d in ('source','build','build/cap') for f in glob.glob(W+d+'/*') if os.path.isfile(f))
open(W+'ingredients.sha256','w').write(''.join(f"{sha(f)}  {f.replace(W,'').replace(K,'')}\n" for f in ing))
print(p);print(len(ing),'ingredients',len(cues),'captions, longest',max(len(c[2]) for c in cues))
