"""sync.py <36|37>: checks each line's words against the audio of the finished films: cross-correlates each voice clip with the film's sound."""
import json,subprocess,sys,numpy as np
r=sys.argv[1];K=f'/home/user/work/r{r}/';SR=8000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
tl=json.load(open(K+'timeline.json'));w=json.load(open(K+'words.json'))
for O in 'LP':
    f=load(K+f'out/rec-{r}-v0.1-{O}.mp4');res=[]
    for l,L in tl['lines'].items():
        c=load(K+f'audio/{l}.mp3');a=max(0,int((L['s']-1)*SR));seg=f[a:a+len(c)+2*SR]
        n=len(seg)+len(c);x=np.fft.irfft(np.fft.rfft(seg,n)*np.conj(np.fft.rfft(c,n)),n);i=int(np.argmax(x[:3*SR]))
        res.append(round((a+i)/SR-L['s'],3))
    print(r,O,'voice minus timeline, s:',res)
    words=[(L['words'][0]['s'],L['s']) for L in tl['lines'].values()]
print('first word minus line start:',[round(a-b,2) for a,b in words],'captions end by',max(L['e'] for L in tl['lines'].values()))
