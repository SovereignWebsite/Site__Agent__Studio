import json,subprocess,numpy as np
SR=48000
tl=json.load(open('timeline.json')); w=json.load(open('words.json'))
def load(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True)
    return np.frombuffer(r.stdout,dtype=np.float32)
N=int(tl['total']*SR)+SR
voice=np.zeros(N,np.float32); act=np.zeros(N,np.float32)
for lid,L in tl['lines'].items():
    a=load(f'audio/{lid}.mp3'); cs,ce=w['_clip'][lid]; seg=a[int(cs*SR):int(ce*SR)]
    i=int(L['s']*SR); voice[i:i+len(seg)]+=seg; act[i:i+len(seg)]=1
m=load('audio/music-175s.mp3'); mus=np.zeros(N,np.float32); mus[:min(N,len(m))]=m[:N]
# envelope: 0.08 under the voice, 0.24 in pauses; smoothed over 0.6 s
env=np.where(act>0,0.08,0.24).astype(np.float64); k=int(0.6*SR); c=np.cumsum(np.concatenate([[0],env]))
sm=np.empty_like(env); half=k//2
for_idx=np.arange(len(env)); lo=np.clip(for_idx-half,0,len(env)); hi=np.clip(for_idx+half,0,len(env))
sm=(c[hi]-c[lo])/np.maximum(1,hi-lo)
t=np.arange(N)/SR; fin=np.clip(t/1.5,0,1); fout=np.clip((tl['total']-t)/3.0,0,1)
mix=voice+mus*sm*fin*fout
mix=mix[:int(tl['total']*SR)].astype(np.float32); mix.tofile('audio/mix.f32')
print('ok',len(mix)/SR)
