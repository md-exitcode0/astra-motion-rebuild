"""Render the local stems, using only the dialogue takes and original synthesis.
No original soundtrack, reference data, third party music loops or external services.
"""
from pathlib import Path
import numpy as np, soundfile as sf, pyloudnorm as pyln, json, os, argparse
from scipy import signal as sig, ndimage
R=48000; F=R//30; N=910*F; T=np.arange(N)/R; rng=np.random.default_rng(2127178039);folder=Path(__file__).parent
D=Path(os.environ.get('STUDIO_WORK','/tmp/studio-2127178039'))/'audio';D.mkdir(parents=True,exist_ok=True)
voice=np.zeros(N);pad=np.zeros((2,N));kit=np.zeros_like(pad);bass=np.zeros_like(pad)
vol=lambda x:10**(x/20);rms=lambda y:np.sqrt(np.mean(y*y)+1e-15);tau=2*np.pi

def balance(bus,start,x,pan=0):
    a=int(round(start*F));j=max(0,min(len(x),N-a));
    if not j:return
    bus[:,a:a+j]+=x[:j]*np.array([[np.sqrt(1-pan)],[np.sqrt(1+pan)]])

def env(y,db): return y*vol(db)/rms(y)
def bp(y,l,h): return sig.sosfilt(sig.butter(2,[l,h],btype='bandpass',fs=R,output='sos'),y)
def times(n):return np.arange(round(n*R))/R
for cue in json.loads((folder/'cues.json').read_text()):
    x,sr=sf.read(folder/'takes'/(cue['take']+'.flac'));x=sig.resample_poly(x,R,sr);x=bp(x,68,14400)
    # Keep breaths, gently compress close vowels; dip sibilance and add presence.
    x=sig.sosfiltfilt(sig.butter(2,8100,btype='lowpass',fs=R,output='sos'),x)
    x+=.13*sig.sosfiltfilt(sig.butter(2,410,btype='lowpass',fs=R,output='sos'),x)-.26*sig.sosfiltfilt(sig.butter(2,[900,2440],btype='bandpass',fs=R,output='sos'),x)
    x=env(x,cue['rms']); gain=np.maximum(ndimage.uniform_filter1d(x*x,1200),.001)**.5; x/=np.maximum(1,gain/.085)**.31
    x=env(x,cue['rms']); ix=round(cue['start']*F); voice[ix:ix+len(x)]+=x[:N-ix]
voice=.60*np.tanh(voice/.60)
# Per-frame short-time vocal energies feed the moving orb and bar groups.
band=[]
for tr in [voice,bp(voice,90,250),bp(voice,240,850),bp(voice,830,3200),bp(voice,3300,9500)]:
    e=np.sqrt(np.mean(tr.reshape(-1,F)**2,axis=1));e=ndimage.gaussian_filter1d(e,1.12);band.append(np.minimum(1,(e/(np.percentile(e,95)+1e-9))**.73).round(5).tolist())
(D/'envelope.json').write_text(json.dumps(band,separators=(',',':')))

# G6, Em7, Cmaj9, Am9, D6/9. Small inversions give a continuous top line.
notes={'G':(31,[47,50,57,59,62]),'g':(31,[43,50,55,59,64]),'E':(28,[47,52,55,59,62]),'C':(36,[43,48,52,59,62]),'A':(33,[45,52,55,60,64]),'D':(38,[45,50,54,59,64])}
chords=[(1,'g'),(81,'G'),(161,'E'),(241,'G'),(281,'C'),(321,'A'),(361,'D'),(401,'G'),(481,'g'),(521,'E'),(561,'G'),(641,'g'),(681,'E'),(721,'G'),(761,'C'),(801,'A'),(841,'D'),(881,'G')]
freq=lambda n:440*2**((n-69)/12)
for i,(start,voicing) in enumerate(chords):
    base,keys=notes[voicing];span=(chords+[(960,'G')])[i+1][0]-start
    t=times(span/30+1.24);rise=.25 if start<121 else .097
    swell=(1-np.exp(-t/rise))*(.75+.25*np.exp(-t*.9))*np.exp(-np.maximum(0,t-span/30)/.27)
    for j,n in enumerate(keys):
        h=freq(n);phase=rng.uniform(0,tau)
        for side in [-1,1]:
            a=tau*h*(1+side*(.00135+.00037*j))*t+phase+.04*np.sin(3.4*t+phase)
            y=(np.sin(a)+.16*np.sin(2*a)+.067*np.sin(3*a)+.021*np.sin(4*a))*swell
            balance(pad,start+j*.28,y*(.75 if j<3 else .46),side*.77)
        # Attacked electric keys under the softer air, finger release stagger.
        a=tau*h*t+.6*np.sin(2.011*tau*h*t)*np.exp(-t/.2)
        balance(pad,start+j*.30,.49*np.sin(a)*np.exp(-t/.58)*(1-np.exp(-t/.004)),(-.4 if j%2 else .36))
    # Bass notes are shorter than the pad, syncopate on the last eighth.
    for q in range(0,span,40):
        for shift,vel,det in [(0,.95,0),(15,.36,12),(25,.64,7),(35,.4,0)]:
            if shift+q>=span:continue
            t=times(.61); w=tau*freq(base+det)*t; y=vel*np.tanh(1.3*np.sin(w)+.22*np.sin(w*2)+.09*np.sin(w*3))*(1-np.exp(-t/.011))*np.exp(-t/.244)*np.minimum(1,(.61-t)/.046)
            balance(bass,start+q+shift,y)
# Kicks, two loose clap hands, 16th-note brushed hats.
for i in range(1,910,5):
    if (i-1)%40 in (0,25):
        t=times(.38);y=np.sin(tau*(48*t+2.1*(1-np.exp(-t*45))))*np.exp(-t*13)*(1-np.exp(-t*650));balance(kit,i+.08,y*.8)
    if i>=41 and (i-1)%40==0:
        t=times(.215);y=np.sin(tau*(173*t+.23*(1-np.exp(-t/.03))))*np.exp(-t*42);
        balance(kit,i,.32*y)
        for f,pan in [(0,-.28),(.34,.34),(.63,-.08)]:
            noise=bp(rng.standard_normal(len(t)),850,9150);balance(kit,i+f,.185*noise*np.exp(-t*31)*(1-np.exp(-t*1200)),pan)
    if i>=196 or (i-1)%20==0:
        t=times(.14); y=bp(rng.standard_normal(len(t)),7100,16400)*np.exp(-t*(33 if i%20==11 else 76));
        balance(kit,i+(.22 if (i-1)%10 else 0),.073*y*[.94,.39,.79,.38][(i//5)%4],rng.uniform(-.49,.49))
# A little stereo room around drums, gentle chorus around pads; keep voice dry.
for j in range(2):
    for stem,delays in [(kit,[.013,.021,.039,.062,.109]),(pad,[.019,.104,.304])]:
        for k,delay in enumerate(delays):
            a=int(R*(delay+j*.0023));stem[j,a:]+=stem[1-j,:-a]*.095/(1+.19*k)
level=lambda keys:np.interp(T*30,*zip(*keys))
music=env(pad,-31.7)*level([(0,0),(7,.36),(80,.53),(125,.82),(165,1),(223,.9),(230,.32),(238,.27),(249,1),(407,.91),(437,.85),(453,.87),(645,.87),(722,.78),(844,.86),(909,.82)])
groove=level([(0,0),(50,.02),(111,.12),(151,.35),(160,.66),(186,.92),(221,.89),(229,.09),(238,.07),(241,.97),(284,1),(431,.93),(460,.85),(675,.93),(831,.86),(909,1)])
music+=groove*(env(bass,-34.5)+env(kit,-32.7));music*=1-.14*np.minimum(1,ndimage.uniform_filter1d(voice**2,7200)/.004)
# Centre/side balance is independent of the delivery gain.
mid=music.mean(0);side=(music[0]-music[1])*.5
width=vol(-14.5)*rms(mid+voice)/rms(side);print('Side trim',round(width,3));side*=min(1.65,width)
stereo=np.stack((mid+side,mid-side));mix=stereo+voice;meter=pyln.Meter(R)
for _ in range(2):
    mix*=vol(-22.4-meter.integrated_loudness(mix.T));mix=np.clip(mix,-.91,.91)
print('Integrated',round(meter.integrated_loudness(mix.T),3),'Peak dBFS',round(20*np.log10(np.max(abs(mix))),3),'S/M dB',round(20*np.log10(rms(mix[0]-mix[1])/rms(mix[0]+mix[1])),2))
for key,s in [('mix',mix.T),('voice',voice),('backing',stereo.T)]:sf.write(D/f'{key}.wav',s,R,subtype='PCM_24')
