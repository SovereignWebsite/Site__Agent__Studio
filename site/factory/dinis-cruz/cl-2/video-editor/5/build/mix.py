"""Voice clips + the series music -> mix.wav at -16 LUFS (measured gain, then a peak limiter). Usage: mix.py <timeline.json> <words.json> <audio dir> <music.mp3> <mix.wav>"""
import json,re,subprocess,sys,numpy as np
tlp,wp,ad,music,out=sys.argv[1:6];SR=48000;tl=json.load(open(tlp));w=json.load(open(wp))
def load(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,dtype=np.float32)
N=int(tl['total']*SR);voice=np.zeros(N+SR,np.float32);act=np.zeros(N+SR,np.float32)
for lid,L in tl['lines'].items():
    a=load(f"{ad}/{w['_file'][lid]}");cs,ce=w['_clip'][lid];seg=a[int(cs*SR):int(ce*SR)].copy();n=int(.01*SR);seg[:n]*=np.linspace(0,1,n);seg[-n:]*=np.linspace(1,0,n)
    i=int(L['s']*SR);voice[i:i+len(seg)]+=seg;act[i:i+len(seg)]=1
voice,act=voice[:N],act[:N];m=load(music);assert len(m)>=N,'music is shorter than the film';m=m[:N]
rms=lambda x:float(np.sqrt(np.mean(np.square(x,dtype=np.float64))))
vr=rms(voice[act>0]);mr=rms(m);under,pause=vr/mr*10**(-20/20),vr/mr*10**(-11/20) # music 20 dB under the voice, 11 dB in pauses
env=np.where(act>0,under,pause);k=int(.6*SR);c=np.cumsum(np.concatenate([[0],env]));ix=np.arange(N);lo=np.clip(ix-k//2,0,N);hi=np.clip(ix+k//2,0,N);sm=(c[hi]-c[lo])/np.maximum(1,hi-lo)
t=np.arange(N)/SR;mix=(voice+m*sm*np.clip(t/1.5,0,1)*np.clip((tl['total']-t)/3,0,1)).astype(np.float32)
mix=np.repeat(mix[:,None],2,1).tobytes();src=['-f','f32le','-ar',str(SR),'-ac','2','-i','-']
def measure(p,inp=None):
    r=subprocess.run(['ffmpeg','-hide_banner',*p,'-af','ebur128=peak=true','-f','null','-'],input=inp,capture_output=True).stderr.decode()
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]),float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',r)[-1])
g=-16-measure(src,mix)[0]
for _ in range(3): # the limiter (at 192 kHz, for true peaks) takes a little loudness away: put it back
    subprocess.run(['ffmpeg','-y','-v','error',*src,'-af',f'volume={g}dB,aresample=192000,alimiter=limit=0.82:level=false:attack=3:release=60,aresample={SR}','-c:a','pcm_s16le',out],input=mix,check=True)
    I,pk=measure(['-i',out])
    if abs(I+16)<=.1:break
    g+=-16-I
assert abs(I+16)<=.3 and pk<=-1,(I,pk)
print('film',round(N/SR,2),'s; loudness',I,'LUFS; peak',pk,'dBFS; voice over music',round(20*np.log10(vr/rms((m*sm)[act>0])),1),'dB')
