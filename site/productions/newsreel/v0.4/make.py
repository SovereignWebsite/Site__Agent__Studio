import json, os, subprocess, sys, hashlib
ROOT='/home/user/Site__Agent__Studio/site/productions'; ver=f'{ROOT}/newsreel/v0.4'; work='/tmp/claude-0/-home-user/c33f0b66-f464-5fbd-98b4-9e92d266ebbd/scratchpad/voice04'; os.makedirs(work,exist_ok=True)
tts=f'{ROOT}/../accounts/c/update/mistral_tts.py'; SPEED=1.15; LEAD=0.08; TAIL=0.25
src=json.load(open(f'{ROOT}/newsreel/v0.2/scenes.json')); B={s['id']:s for s in src['scenes']}
plan={
 'desk':[(0,3.15,''),(3.15,6.55,"Portugal's bid for an EU AI gigafactory."),(6.55,8.5,'Europe will support up to seven.'),(8.5,12.35,'In June, the government said Portugal would join an Iberian bid.'),(12.35,14.9,"Portugal's share may reach two hundred million."),(14.9,20,'The EuroHPC call closed on the twelfth of November, and a decision is expected in early twenty twenty-seven.')],
 'weather':[(0,1.0,''),(1.0,3.2,'The weather, from IPMA.'),(3.2,8.0,'No warnings anywhere in Portugal today.'),(8.0,14.1,"Today's highs: Bragança fifteen, Porto sixteen and a half, where rain is all but certain, Lisbon eighteen, and Faro almost twenty-one, with little chance of rain."),(14.1,18.0,'Faro stays near eighteen for the next two days.'),(18.0,24,'And the London check? No verdict today: our London forecast is a day old.')],
 'overnight':[(0,0.8,''),(0.8,3.0,'Good morning.'),(3.0,9.0,'Eight decisions are waiting for you, from a skills folder in every agent to a talk-to-your-music cell.'),(9.0,15.0,'Overnight, your agents made a hundred and forty commits.'),(15.0,20.0,'Two were settled at half past one: approval is the download, and the name is Agile Cells.')]}
SAY={'The weather, from IPMA.':'The weather, from I P M A.'}
out=[];n=0
for bid in ['desk','weather','overnight']:
    base=B[bid]
    for k,(a,b,text) in enumerate(plan[bid]):
        n+=1; s={'id':f'{bid}-{k}','kind':'component','component':base['component'],'span':[a,b],'title':base['title'],'narration':text,'sources':base['sources'],'on_screen':base['on_screen'] if k==0 else ''}
        L=round(b-a,2)
        if text:
            say=SAY.get(text,text); h=hashlib.sha256((say).encode()).hexdigest()[:10]; wav=f'{work}/{h}.wav'
            if not os.path.exists(wav):
                open(wav+'.txt','w').write(say); subprocess.run([sys.executable,tts,'voxtral-mini-tts-3','voice_3150',wav+'.txt',wav],check=True,stdout=subprocess.DEVNULL)
            name=f'audio/{n:02d}-{s["id"]}.mp3'; mp3=f'{ver}/{name}'
            subprocess.run(['ffmpeg','-v','error','-y','-i',wav,'-af',f'atempo={SPEED},loudnorm=I=-18:TP=-2:LRA=11,aresample=44100','-ac','1','-c:a','libmp3lame','-b:a','96k','-map_metadata','-1','-fflags','+bitexact','-flags:a','+bitexact','-id3v2_version','0','-write_xing','0',mp3],check=True)
            d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',mp3],capture_output=True,text=True,check=True).stdout)
            need=round(LEAD+d+TAIL,2); sec=max(L,need)
            s.update(audio=name,lead=LEAD,tail=round(sec-LEAD-d,2),seconds=sec)
            print(f'{s["id"]:12s} span {L:5.2f}s voice {d:5.2f}s -> {sec:5.2f}s {"STRETCH x%.2f"%(sec/L) if sec>L else ""}')
        else:
            s['seconds']=L
        out.append(s)
end=dict(B['end']); end.pop('audio',None); n+=1
text=end['narration']; h=hashlib.sha256(text.encode()).hexdigest()[:10]; wav=f'{work}/{h}.wav'
if not os.path.exists(wav):
    open(wav+'.txt','w').write(text); subprocess.run([sys.executable,tts,'voxtral-mini-tts-3','voice_3150',wav+'.txt',wav],check=True,stdout=subprocess.DEVNULL)
name=f'audio/{n:02d}-end.mp3'; subprocess.run(['ffmpeg','-v','error','-y','-i',wav,'-af',f'atempo={SPEED},loudnorm=I=-18:TP=-2:LRA=11,aresample=44100','-ac','1','-c:a','libmp3lame','-b:a','96k','-map_metadata','-1','-fflags','+bitexact','-flags:a','+bitexact','-id3v2_version','0','-write_xing','0',f'{ver}/{name}'],check=True)
d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{ver}/{name}'],capture_output=True,text=True,check=True).stdout)
end.update(audio=name,lead=0.25,tail=1.0,seconds=round(0.25+d+1.0,2)); out.append(end)
P={k:v for k,v in src.items() if k!='scenes'}; P=dict([('player',2)]+list(P.items())); P['version']='v0.4'; P['voice']=dict(P['voice'],speed=SPEED); P['scenes']=out
json.dump(P,open(f'{ver}/scenes.json','w'),indent=1,ensure_ascii=False); open(f'{ver}/scenes.json','a').write('\n')
print('total',round(sum(s['seconds'] for s in out),1),'s,',len(out),'scenes')
