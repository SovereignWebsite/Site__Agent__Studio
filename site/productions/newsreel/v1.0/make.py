import json, os, subprocess, sys, hashlib
ROOT='/home/user/Site__Agent__Studio/site/productions'; VER=sys.argv[1]; FMT=sys.argv[2]
ver=f'{ROOT}/newsreel/{VER}'; os.makedirs(f'{ver}/audio',exist_ok=True)
work='/tmp/claude-0/-home-user/c33f0b66-f464-5fbd-98b4-9e92d266ebbd/scratchpad/voice10'; os.makedirs(work,exist_ok=True)
tts=f'{ROOT}/../accounts/c/update/mistral_tts.py'; SPEED=1.15; LEAD=0.08; TAIL=0.25
ART='https://promptugal.news/articles/'
SRC={'desk':[{"claim":"The Iberian bid, up to seven gigafactories, up to 200 million euros (first stage, the government's figures, not checked), the EuroHPC call closed 12 November, selection early 2027; not confirmed whether the bid was submitted.","url":ART+"portugal-ai-gigafactory-plan-eu-call.html","title":"Portugal's AI gigafactory plan and where the EU call stands","publisher":"PrompTugal.news, 29 Nov 2026 (citing the Portuguese Government, 25 Jun 2026, and EuroHPC, 30 Jul 2026)"}],
'headlines':[{"claim":"Venture capital in Portugal: 910 million dollars estimated for 2026, against 320 million in 2025; expected to enter Europe's top ten (Atomico, via AICEP).","url":ART+"portugal-tech-investment-top-10-atomico-estimate.html","title":"Portugal's tech investment is set to enter Europe's top ten","publisher":"PrompTugal.news, 26 Nov 2026"},
 {"claim":"Of firms that considered AI and did not adopt it, 60.4% in Portugal and 38.4% across the EU said it cost too much (Eurostat, 2025).","url":ART+"cost-holds-back-portuguese-firms-from-ai.html","title":"Cost holds back Portuguese firms from AI more than EU peers","publisher":"PrompTugal.news, 26 Nov 2026"},
 {"claim":"COCUS builds engineering hubs in Vila Nova de Gaia and transfers them to firms setting up in Portugal (a trade-agency profile, not an audit).","url":ART+"cocus-vila-nova-de-gaia-tech-hubs.html","title":"COCUS sells Porto-region engineering hubs to firms setting up in Portugal","publisher":"PrompTugal.news, 26 Nov 2026"}],
'weather':[{"claim":"City forecasts for 30 Nov to 2 Dec (Faro 18.4, 17.7, 18.5 °C, rain 40, 0, 0 %; Lisboa 16.1; Porto 14.7; Bragança 11.5), read 30 Nov 07:08 UTC.","url":"https://data.promptugal.news/api/v1/ipma-city-forecasts/latest.json","title":"IPMA city forecasts, via data.promptugal.news","publisher":"IPMA (non-commercial use, IPMA named)"},
 {"claim":"Two yellow warnings for rain, both in the Azores (central group 30 Nov 15:00 to 1 Dec 08:00, eastern group 1 Dec 03:00 to 21:00, local time); none on the mainland or in Madeira; read 30 Nov 07:10 UTC.","url":"https://data.promptugal.news/api/v1/ipma-warnings/latest.json","title":"IPMA warnings, via data.promptugal.news","publisher":"IPMA"}]}
plan=[('desk','newsreel-desk-no1',"Story 1: Portugal's AI gigafactory plan",[(0,3.15,''),(3.15,6.55,"Portugal's bid for an EU AI gigafactory."),(6.55,8.5,'Europe will support up to seven.'),(8.5,12.35,'In June, the government said Portugal would join an Iberian bid.'),(12.35,14.9,"Portugal's share may reach two hundred million."),(14.9,20,'The EuroHPC call closed on the twelfth of November, and a decision is expected in early twenty twenty-seven.')]),
('headlines','newsreel-headlines','Stories 2 to 4: investment, cost, COCUS',[(0,0.3,''),(0.3,9.55,"Investment: an Atomico estimate puts Portugal's venture capital at nine hundred and ten million dollars this year, up from three hundred and twenty million."),(9.55,12.95,"That would put Portugal in Europe's top ten."),(12.95,25.7,"But cost is holding firms back. Of Portuguese companies that considered AI and did not adopt it, sixty per cent said it cost too much, against thirty-eight per cent across the EU."),(25.7,33.25,'And in Vila Nova de Gaia, COCUS builds engineering hubs and hands them over to firms setting up in Portugal.'),(33.25,36.5,'That was the latest from PrompTugal.news.')]),
('weather','newsreel-weather-pt','The weather: Portugal, from IPMA',[(0,1.0,''),(1.0,3.2,'The weather, from IPMA.'),(3.2,8.0,'No warnings on the mainland or in Madeira today.'),(8.0,14.1,"Today's highs: Bragança eleven and a half, Porto fifteen, Lisbon sixteen, and Faro eighteen, with a forty per cent chance of rain."),(14.1,18.2,'Faro stays near eighteen for the next two days.'),(18.2,24,'In the Azores, two yellow warnings for rain, heavy at times, from this afternoon to tomorrow evening.')])]
SAYS={'The weather, from IPMA.':'The weather, from I P M A.'}
def voice(text,name):
    say=SAYS.get(text,text); h=hashlib.sha256(say.encode()).hexdigest()[:10]; wav=f'{work}/{h}.wav'
    if not os.path.exists(wav):
        open(wav+'.txt','w').write(say); subprocess.run([sys.executable,tts,'voxtral-mini-tts-3','voice_3150',wav+'.txt',wav],check=True,stdout=subprocess.DEVNULL)
    mp3=f'{ver}/{name}'
    subprocess.run(['ffmpeg','-v','error','-y','-i',wav,'-af',f'atempo={SPEED},loudnorm=I=-18:TP=-2:LRA=11,aresample=44100','-ac','1','-c:a','libmp3lame','-b:a','96k','-map_metadata','-1','-fflags','+bitexact','-flags:a','+bitexact','-id3v2_version','0','-write_xing','0',mp3],check=True)
    return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',mp3],capture_output=True,text=True,check=True).stdout)
out=[];n=0
for bid,comp,title,segs in plan:
    for k,(a,b,text) in enumerate(segs):
        n+=1; s={'id':f'{bid}-{k}','kind':'component','component':comp,'span':[a,b],'title':title,'narration':text,'sources':SRC[bid]}
        L=round(b-a,2)
        if text:
            name=f'audio/{n:02d}-{s["id"]}.mp3'; d=voice(text,name); sec=max(L,round(LEAD+d+TAIL,2))
            s.update(audio=name,lead=LEAD,tail=round(sec-LEAD-d,2),seconds=sec)
            print(f'{s["id"]:12s} span {L:5.2f} voice {d:5.2f} -> {sec:5.2f} {"STRETCH x%.2f"%(sec/L) if sec>L+0.01 else ""}')
        else: s['seconds']=L
        out.append(s)
n+=1; end={'id':'end','kind':'credits','shape':'spine','title':'PrompTugal.news','narration':'Every line has a source, on the page.','lines':['PrompTugal.news · the latest','Powered by RiskMandate, and not independent of it','Synthetic presenters, made by code, no real person · voice made by AI','Every line has a source: on the page below'],'sources':[{"claim":"PrompTugal.news's own disclosure.","url":"https://promptugal.news/about/","title":"About PrompTugal.news","publisher":"PrompTugal.news"}],'on_screen':'PrompTugal.news · the latest. Powered by RiskMandate, and not independent of it. Synthetic presenters, made by code, no real person · voice made by AI.'}
d=voice(end['narration'],f'audio/{n:02d}-end.mp3'); end.update(audio=f'audio/{n:02d}-end.mp3',lead=0.25,tail=1.2,seconds=round(0.25+d+1.2,2)); out.append(end)
w,h=(720,1280) if FMT=='portrait' else (1280,720)
P={'player':2,'id':'newsreel','version':VER,'title':'PrompTugal.news: the latest, No. 1','theme':'ink','format':{'w':w,'h':h},
 'label':'Synthetic presenters · voice made by AI','label_end_only':True,
 'voice':{'made_by_ai':True,'provider':'Mistral','model':'voxtral-mini-tts-3','voice':'voice_3150 (a stock preset)','speed':SPEED},
 'from':{'what':"Newsreel No. 1 (30 Nov 2026), at Dinis Cruz's word; scripts by journalist@newsroom",'page':'https://github.com/SovereignWebsite/AgileCell__Video__Newsreel/blob/dev/docs/no1/brief.md','data':'https://github.com/SovereignWebsite/AgileCell__Video__Newsreel/blob/dev/docs/sources.md'},'scenes':out}
json.dump(P,open(f'{ver}/scenes.json','w'),indent=1,ensure_ascii=False); open(f'{ver}/scenes.json','a').write('\n')
print('total',round(sum(s['seconds'] for s in out),1),'s,',len(out),'scenes')
