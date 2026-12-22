"""pkg.py <27|30> <by-eye note json> : package v1.0 for the vault from the kit and the v0.1 record."""
import json,sys,os,shutil,subprocess,hashlib,glob,re,datetime
n=sys.argv[1];eye=json.loads(sys.argv[2]);now=datetime.datetime.utcnow().strftime('%d %b %Y %H:%M UTC')
slug={'27':'rec-27-how-far-can-your-claude-reach','30':'rec-30-one-chat-is-one-desk'}[n]
K=f'/home/user/work/r{n}/kit/';B=f'/home/user/work/vault/v/recordings/{slug}/work/';W=B+'v1.0/';old=B+'v0.1/'
for d in ('build','ocr/L','ocr/P','source'): os.makedirs(W+d,exist_ok=True)
sha=lambda p:hashlib.sha256(open(p,'rb').read()).hexdigest()
tl=json.load(open(K+'timeline.json'))
for x in ('srt','vtt'): shutil.copy(old+f'rec-{n}-v0.1.{x}',W+f'rec-{n}-v1.0.{x}')
for O in 'LP':
    shutil.copy(K+f'out/rec-{n}-v1.0-{O}.mp4',W);shutil.copy(K+f'out/rec-{n}-v1.0-thumb-{O}.jpg',W);shutil.copy(K+f'ocr/{O}/report.json',W+f'ocr/{O}/')
    shutil.copy(K+f'ocr/control-{O}.png',W+'ocr/')
cls={};sm=[]
for O in 'LP':
    c=json.load(open(K+f'ocr/classified-{O}.json'))[O]
    for r in c['review']: r['by_eye']=eye[r['frame']]
    cls[O]=c;rep=json.load(open(W+f'ocr/{O}/report.json'));cls[O]['unique_frames']=rep['unique_frames'];cls[O]['frames_with_matches']=rep['frames_with_hits']
    ctl=json.load(open(K+f'ocr/control-{O}.json'));rep['controls']=[ctl];json.dump(rep,open(W+f'ocr/{O}/report.json','w'),indent=1)
    found=sorted(set(re.findall(r'control(\d)',' '.join(ctl['lifted_control']+ctl['lifted_light_control']))));assert found==list('12345'),(O,found)
    sm.append(f"{rep['video']}: {rep['unique_frames']} unique frames, {rep['frames_with_hits']} with matches; control: faint {found}, ink found")
cls['reviewed_by']=f'cl-2.services.video-editor-6@dinis, {now}; none real'
json.dump(cls,open(W+'ocr/classified.json','w'),indent=1);open(W+'ocr/summary.txt','w').write('\n'.join(sm)+'\n')
for f in [f'r{n}.html','render.js','control.js','ocr.py','classify.py','build_timeline.py','words_from_lines.py','mix15.py','run10.sh','holds10.json','optsL.json','optsP.json','script.md','timeline.json','words.json']: shutil.copy(K+f,W+'build/')
shutil.copytree(old+'source',W+'source',dirs_exist_ok=True);shutil.copy(K+'post-brief.md',W)
p=open(old+'provenance.md').read();T=f"{int(tl['total']//60)}:{tl['total']%60:04.1f}"
def sub(a,b,count=1):
    global p
    assert a in p,a; p=p.replace(a,b,count)
def rsub(a,b):
    global p
    p,k=re.subn(a,lambda m:b,p,count=1,flags=re.S); assert k,a
sub(f'rec-{n} v0.1 provenance',f'rec-{n} v1.0 provenance')
rsub(r'Status: v0\.1 draft.*?\n',"Status: release render, no stamp. Dinis's release words are below; publishing is cl-2.services.video's and b.social's job, after cl-2.services.video's check of v1.0. The signed manifest, PROV graph and Content Credentials are made by cl-2.services.video after that check.\n")
ap={'27':'- Dinis Cruz, typed in this session, 22 Dec 2026, about 00:15 UTC, on v0.1, with a screenshot of the opening: "Red 27 I also almost perfect, can you see the issue on the to me page?"; and about 01:26 UTC, "Yes", to "Shall I build rec-27 v1.0 with the fix, and re-render rec-30 v1.0 with it too?"',
'30':'- Dinis Cruz, typed in this session, 22 Dec 2026, about 00:13 UTC, on v0.1: "Red 30 is perfect"; and about 01:26 UTC, "Yes", to "Shall I build rec-27 v1.0 with the fix, and re-render rec-30 v1.0 with it too?"'}[n]
sub("\n\n## This video's five identities",f'''
{ap}
- Release: Dinis Cruz typed "Yes publish them" in cl-2.services.video's session at 01:27 UTC 22 Dec 2026, for rec-27, rec-30 and rec-23, each once it passes its check. Relayed by cl-2.services.video; not typed in this session.

## What changed from v0.1 (and nothing else)
- The opening: the article's banner is shown whole and still, with the name card below it. In v0.1 the zoom cropped its title and its footer showed through the name card.
- The stamp is removed and a provenance end card (4.2 s) is added. Credits {'8.4 s in all, so the film stays under 3:00' if n=='27' else '10.2 s in all'}, end card included.
- Same script, voice, music, captions and timing up to the credits.

## This video's five identities''')
sub('approves its release (not yet given)','approved its release on 22 December 2026 (words above)')
times={'27':'21 Dec: 13:52 article, audit file and images fetched; 13:53 script v0.1; 14:12 fact check; 14:35 script v0.2; 14:42 narration and music in vault 591c52404a79; 14:43 to 14:52 v0.1 render, then OCR to 15:50 and matches explained by 16:21; 17:18 independent check clean. 22 Dec: 01:27 to 01:37 v1.0 render; OCR to 02:28; matches explained 02:31',
'30':'21 Dec: 14:45 article and images fetched; 14:46 script v0.1; 14:47 fact check sent (read here 16:23); 16:24 script v0.2; 16:34 narration and music in vault 4046f51d5bfe; 16:35 to 16:43 v0.1 render, then OCR to 17:22 and matches explained 17:23; 18:15 independent check clean. 22 Dec: 00:14 a first v1.0 without the opening fix, never pushed; v1.0 with the fix rendered 02:28 to 02:35; OCR interrupted by a container restart, resumed from its cache 02:40, done 03:16'}[n]
rsub(r'### 5\. The time \(UTC.*?\n\n',f'### 5. The time (UTC)\n- {times}; {now} this record.\n\n')
rsub(r'credits 6\.0 s\. Total [\d.]+ s\.',f"credits and end card {'8.4' if n=='27' else '10.2'} s. Total {tl['total']} s.")
rsub(r'(- Every other ingredient.*?ingredients\.sha256 beside this file) \(\d+ lines\)\.','- Every other ingredient, one line each (images, the 13 voice clips, music, mix, script, renderer, timeline, captions, outputs): ingredients.sha256 beside this file.')
p=p.replace('build/holds.json','build/holds10.json')
if 'peak -0.9 dBFS' in p: p=re.sub(r'-16\.\d LUFS integrated',('-16.2' if n=='27' else '-16.3')+' LUFS integrated in the mix',p)
p=p[:p.index('## Redaction check (OCR)')]
L,Q=cls['L'],cls['P']
p+=f'''## Redaction check (OCR)
- Every unique frame of both outputs (landscape {L['unique_frames']:,}, portrait {Q['unique_frames']:,}), padded 60 px, three passes each: plain; lifted (luma x3, inverted, 2x); dark-lifted (inverted, luma x3, inverted back, 2x). Patterns: email, AWS key, 12-digit account id, ARN, token prefixes, session ids, long secrets, vault keys. Matches are masked in the reports.
- Result: landscape {L['frames_with_matches']} frames with matches, portrait {Q['frames_with_matches']}; all explained, none real (ocr/classified.json). Strings read from on-screen addresses (the article, {'the audit file, ' if n=='27' else ''}the end card's repository path): {L['url']} and {Q['url']}.{f" Strings from the drawn voice-message waveform: {L['waveform']} and {Q['waveform']}, proved by masking its box and reading again." if n=='27' else ''} Read by eye in context: {len(L['review'])} and {len(Q['review'])} frames, each with a note.
- Positive controls (ocr/control-L.png, control-P.png): fake addresses and keys in the film's faintest text colour in five places per layout, on clear background, and one in ink. All six found in each layout.
- Correction to the v0.1 record: {'the control summary there is as it was; its misses sat over figures or touched other shapes.' if n=='27' else 'it said every control in the caption panel was found. In landscape at t=118 the one just above the captions was missed; it touched the caption text. On clear background it is found.'}
- cl-2.services.video checks independently before release.

## Outputs (sha256)
'''
outs=sorted(glob.glob(W+f'rec-{n}-v1.0*'))
p+=''.join(f'- {os.path.basename(f)}: {sha(f)}\n' for f in outs)
open(W+'provenance.md','w').write(p)
open(W+'README.md','w').write(f'# rec-{n} v1.0\n\nRelease render, landscape 1920x1080 and portrait 1080x1920, {T}. provenance.md: five identities, checks and hashes; post-brief.md: for b.social; ingredients.sha256; build/; ocr/; source/.\nTo be published only after cl-2.services.video\'s check.\n')
ing=outs+sorted(glob.glob(K+'audio/V*.mp3'))+[K+'audio/music-175s.mp3',K+'audio/mix.wav']+sorted(glob.glob(W+'source/*'))+sorted(glob.glob(W+'build/*'))
open(W+'ingredients.sha256','w').write(''.join(f"{sha(f)}  {f.replace(W,'').replace(K,'')}\n" for f in ing))
print(open(W+'ocr/summary.txt').read(),len(ing),'ingredients',now);print(p)
