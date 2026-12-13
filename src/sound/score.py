"""Studio score. From dry dialogue takes + individual VCSL instruments only.
Offline. Run with Python 3.12, numpy, scipy, soundfile, pyloudnorm and FFmpeg.
The monophonic ADR edit drives the TL orbs and bars. All tracks are zero-based.
An optional alternate cast is a mix test, not a different picture edit.
"""
import argparse, functools, os, json, math, subprocess as sp
from pathlib import Path
import numpy as np
from scipy import signal as sig, ndimage
import pyloudnorm as pyln
import soundfile as sf

R=48000; F=1600; N=910*F; tau=np.pi*2; FRAMES=np.arange(N)/F
ROOT=Path(__file__).resolve().parent
rms=lambda y:np.sqrt(np.mean(y*y)+1e-15)
vol=lambda d:10**(d/20.)
level=lambda y,d:y*vol(d)/rms(y)
curve=lambda pts:np.interp(FRAMES,*zip(*pts))
def band(y,lo,hi,order=2):return sig.sosfilt(sig.butter(order,[lo,hi],btype='bandpass',fs=R,output='sos'),y)
def soft(y,hz,order=2):return sig.sosfiltfilt(sig.butter(order,hz,fs=R,output='sos'),y)
def region(y,l,h):return sig.sosfiltfilt(sig.butter(2,[l,h],btype='bandpass',fs=R,output='sos'),y)
def source(path):
    y,r=sf.read(path,dtype='float64');assert y.ndim==1 and np.isfinite(y).all()
    if r!=R:
        d=math.gcd(R,r);y=sig.resample_poly(y,R//d,r//d)
    return y

def stretch(y,t,pitch=1.):
    need=round(t*F);ratio=len(y)/need
    if abs(ratio-1)<.002 and pitch==1:return y[:need].copy()
    # Rubber Band time domain transients, no synthetic pause inside a word.
    raw=sp.check_output(['ffmpeg','-v','error','-nostdin','-f','f32le','-ar',str(R),'-ac','1','-i','-','-af',f'rubberband=tempo={ratio}:pitch={pitch}:pitchq=quality:formant=preserved:transients=mixed:window=short','-f','f32le','-'],input=np.asarray(np.pad(y,(0,R//4)),'<f4').tobytes())
    z=np.frombuffer(raw,'<f4').copy().astype('f8')[:need];assert len(z)==need
    return z

def cast(name,position):
    # Source: original Qwen CustomVoice performances. Keep the two sides of
    # the natural break and align the entrance of 'this', not a global speed-up.
    edit={'Aiden19':(1.73,13.5,31.45,68.33),'Aiden83':(1.76,13.6,21.63,60.9),'Serena53':(1.77,15.7,17.57,66.2)}
    x=source(ROOT/'guest'/(name+'.flac'))
    a,b,c,d=edit[name];pre=x[round(a*F):round(b*F)].copy();post=x[round(c*F):round(d*F)].copy()
    hold,tail={'first':(15.8,31.6),'second':(19.,32.),'third':(30.3,43.5)}[position]
    # The initial breath rises ~55 ms before the vowel in these takes.
    y=stretch(post,tail);n=round((hold+tail)*F);res=np.zeros(n)
    for v in [pre,y]:
        v[:96]*=np.linspace(0,1,96);v[-288:]*=np.linspace(1,0,288)
    res[:len(pre)]=pre;res[round(hold*F):]=y;return res

def voices(lead='Aiden19',third='studio'):
    voice=np.zeros(N);cue_list=[]
    for cue in json.loads((ROOT/'cues.json').read_text()):
        name=cue['take'];x=source(ROOT/'takes'/(name+'.flac'));origin='Kokoro'
        if name=='first' and lead!='studio':x=cast(lead,name);origin=lead
        if name=='third' and third!='studio':x=cast(third,name);origin=third
        x=band(x,68,14400)
        # Shave some closed-mic nasal buildup; a touch of chest and breath.
        if name in ('wait','hear'):
            x=soft(x,8100);x+=.13*soft(x,410)-.26*region(x,900,2440)
        else:
            top={'third':8240,'composed':11300,'relaxed':8070,'from':7500}.get(name,9700)
            x=soft(x,top); x+=.16*soft(x,400)-.29*region(x,890,2370)
            if name in ('first','second','composed'):
                x+=.17*region(x,3250,6850)+(.61 if name=='composed' else .38)*region(x,6700,10700)
            if name in ('third','relaxed'):
                x+=.16*soft(x,305)-.10*region(x,1820,4650)
            if name=='first' and origin=='Aiden19':
                # The new performance is darker. Leave the low vowel intact,
                # give consonants a little room above the piano and handclap.
                x-=.15*soft(x,253);x+=.22*region(x,2150,5150)
        db=cue['rms']+{'wait':.2,'models':.25,'action':.3,'first':1.12,'second':1.3,'third':.63,'relaxed':-.38,'composed':.5,'create':-.32,'from':-.18}.get(name,0.)
        # Half-bar rides leave more space in the setup; bring the quiet
        # answers back into the pocket as each new reader takes the mic.
        db+={'wait':-.18,'hear':-.97,'models':.18,'voice':-1.19,'first':-.17,'second':.64,'third':.66,'relaxed':.33,'composed':.39,'create':-.68,'from':-.72}.get(name,0.)
        x=level(x,db)
        # Do not lift room tone in the rests. One gentle continuous curve
        # catches a hot vowel without flattening a word's contour.
        power=np.maximum(ndimage.uniform_filter1d(x*x,1200),.001)**.5
        x/=np.maximum(1,power/.085)**.31;x=level(x,db)
        ix=round(cue['start']*F);voice[ix:ix+len(x)]+=x[:N-ix]
        cue_list.append(dict(take=name,start=cue['start'],end=round((ix+len(x))/F,2),source=origin,script=cue['words'],gain_dbfs=round(db,2)))
    return .60*np.tanh(voice/.60),cue_list

# Concert C4 = MIDI 60. Different sample houses use different octave numbers,
# so the root pitch here is measured rather than inferred from the file name.
@functools.lru_cache(maxsize=128)
def sample(take,note=0,detune=0):
    y=source(ROOT/'room'/(take+'.flac'))
    if note:
        root=int(take[-2:]); ratio=2**((note-root+detune/100)/12)
        y=sig.resample(y,round(len(y)/ratio))
    return y

def room(voice):
    rng=np.random.default_rng(2127178039)
    def bus():return np.zeros((2,N))
    piano=bus();chimes=bus();pad=bus();low=bus();drums=bus();highs=bus();hands=bus()
    def lay(b,f,y,g=1.,pan=0):
        j=int(round(f*F));n=min(N-j,len(y))
        if n<=0:return
        b[:,j:j+n]+=g*np.array([[np.sqrt(1.-pan)],[np.sqrt(1.+pan)]])*y[:n]
    def play(b,f,take,note=0,g=1.,pan=0,length=1.45,ring=.52,tune=0,att=.004):
        y=sample(take,note,tune);v=y[:round((length+ring*4)*R)];t=np.arange(len(v))/R
        env=np.exp(-np.maximum(t-length,0.)/ring)*np.minimum(1,t/att)
        lay(b,f,v*env,g,pan)
    # Add-nine voicings, high G as a quiet signal under the first word, sparse
    # answers under new clauses. Offbeat keys are live notes, never a music loop.
    chords={'G':(31,[43,50,55,57,59,62]),'g':(31,[43,50,55,59,62,64]),'E':(28,[40,47,52,55,59,62]),'C':(36,[43,48,52,55,59,62]),'A':(33,[45,48,52,55,60,64]),'D':(38,[45,50,54,57,59,64])}
    score=[(1,'g'),(81,'G'),(161,'E'),(241,'G'),(281,'C'),(321,'A'),(361,'D'),(401,'G'),(481,'g'),(521,'E'),(561,'G'),(641,'g'),(681,'E'),(721,'G'),(761,'C'),(801,'A'),(841,'D'),(881,'G')]
    for i,(start,ident) in enumerate(score):
        bass,keys=chords[ident];span=(score+[(961,'G')])[i+1][0]-start
        sustain=span/30
        for j,n in enumerate(keys):
            gain=(.72,.92,.66,.48,.51,.43)[j]
            if i==0:gain*=.34
            pan=(-.36,.28,-.08,.41,-.37,.14)[j]
            play(piano,start+j*.21,'felt48' if n<55 else 'felt60',n,gain*.68,pan,sustain*.71,.215)
            play(pad,start+.06*j,'key52' if n<57 else 'key60',n,gain,-pan,sustain,.228,i%2*3-1,.12 if i else .25)
            # Detune two copies of a slow attack around the centre line.
            for sd in (-1,1):
                play(pad,start+.14*j+.52,'key60',n,gain*.56,sd*.91,sustain,.33,sd*(6+j%2*2),.3)
        if i and start>220:
            play(piano,start+14.95,'key60',keys[4],.32,-.33,.25,.14)
            play(piano,start+25.32,'felt60',keys[3]+12,.205,.38,.24,.13)
        for beat in range(0,span,40):
            for shift,off,g in [(0,0,.9),(15,12,.36),(25,7,.67),(35,0,.34)]:
                if shift+beat>=span:continue
                play(low,start+beat+shift,'bass36',bass+off,g,0,.187 if shift else .39,.093,0,.009)
    for f,n,g,pan in [(1,79,.75,-.19),(2,67,.54,.15),(3,74,.39,.57),(8,71,.32,-.54),(36,67,.21,.16),(117,62,.31,.3),(159,67,.25,-.3),(185,66,.21,.18),(219,62,.25,-.34),(241,67,.31,.2),(275,64,.35,-.26),(297,60,.22,.43),(332,64,.18,-.39),(361,66,.19,.26),(397,62,.2,.12),(441,67,.26,-.5),(503,64,.23,.3),(569,71,.15,.41),(619,67,.21,-.32),(681,59,.18,.3),(730,67,.18,-.4),(759,64,.19,.3),(801,69,.21,-.36),(841,66,.17,.32),(881,67,.56,-.21),(882,79,.36,.26)]:
        play(chimes,f,'vibe67',n,g,pan,.94,.45,0,.044 if f<100 else .009)
    for f in range(1,910,5):
        phase=(f-1)%40;odd=((f-1)//40)%2
        if phase in (0,25):
            play(drums,f,'kick'+str(1+odd),g=.93 if not phase else .55,length=.117,ring=.059,att=.001)
        if f>=41 and phase==0:
            play(hands,f,'snare'+str(odd+1),g=.89,length=.072,ring=.066,att=.0006)
            play(hands,f+.05,'clap'+str(2-odd),g=.50,pan=-.27,length=.062,ring=.069,att=.001)
            play(hands,f+.27,'clap3',g=.30,pan=.34,length=.051,ring=.052,att=.001)
        if f>=196 or f in (161,176,181,186):
            g=(.79,.39,.64,.32,.78,.44,.67,.31)[phase//5]*rng.uniform(.89,1.1)
            off=f+(.15 if phase%10 else 0)
            play(highs,off,'hat'+str(1+int(rng.random()>.48)),g=g,pan=rng.uniform(-.31,.31),length=.019,ring=.018 if phase!=30 else .039,att=.001)
            play(highs,off+.21,'down' if phase%10==0 else 'up',g=g*.39,pan=.39 if odd else -.39,length=.035,ring=.038,att=.001)
    # Rounded, short bass, quiet answers at the sides, alternate right/left room.
    for stem,delays in [(piano,[.016,.049,.11,.24]),(hands,[.012,.023,.047,.08]),(chimes,[.024,.074,.22,.36,.51]),(pad,[.104,.231,.32])]:
        for k,d in enumerate(delays):
            for j in range(2):
                delay=round((d+.0023*j)*R);stem[j,delay:]+=stem[1-j,:-delay]*(.143/(1+k*.31))
    vel=curve([(0,0),(9,.12),(48,.265),(75,.36),(87,.75),(118,1.28),(136,1.1),(161,1.08),(216,.98),(227,.39),(230,.26),(238,.245),(241,.94),(264,1.02),(306,1),(401,.95),(449,.94),(570,.97),(681,1.02),(742,.83),(818,.90),(882,.99),(910,1)])
    beat=curve([(0,0),(41,.013),(81,.072),(121,.16),(153,.39),(161,.96),(179,.85),(200,1),(220,1),(227,.14),(238,.12),(241,1.04),(250,1),(430,.96),(490,.84),(650,.86),(708,1.03),(835,.85),(881,1),(910,.97)])
    harp=curve([(0,.67),(11,.65),(48,.58),(74,.24),(140,.18),(181,.44),(224,.55),(237,.18),(242,.82),(334,.58),(556,.68),(681,.66),(842,.47),(880,.59),(909,.72)])
    # Dips follow syllables with a short release, not a visible pumping grid.
    dip=1-.15*np.minimum(1,ndimage.uniform_filter1d(voice**2,9400)/.006)
    # A high, held glint in the first space; warm the gap before 'We' and
    # keep a quiet harmonic footprint across the f227–238 drop, not silence.
    space=curve([(0,1),(56,1.07),(91,1),(113,1.29),(118,1.86),(131,1.86),(138,1.05),(176,1),(219,1),(227,2.48),(234,3.18),(237,2.18),(240,1.03),(241,1),(909,1)])
    keys=space*(vel*(level(soft(pad,3400),-34.45)+level(band(piano,90,4900),-38.7))+harp*level(soft(chimes,6200),-40.7))
    bassline=beat*level(band(low,33,470),-35.05)
    drum_gain=curve([(0,1),(156,1),(161,1.18),(212,1),(225,1.1),(230,2.3),(237,2.3),(240,1.02),(241,1.33),(244,.99),(252,1),(895,1)])
    kit=drum_gain*beat*(level(band(drums,35,2290),-36.95)+level(band(hands,148,13700),-37.2)+level(band(highs,3400,16900),-46.6))
    # The early room opens towards the second breath. Carry the high
    # partials on a quiet brushed hat, not a fabricated UI click.
    air=bus()
    play(air,34.65,'up',g=.17,pan=-.18,length=.043,ring=.033,att=.019)
    play(air,41,'hat2',g=.57,pan=.11,length=.105,ring=.095,att=.025)
    play(air,45.7,'down',g=.18,pan=.32,length=.063,ring=.024,att=.024)
    keys*=curve([(0,.023),(4,.635),(15,.906),(31,.712),(39,1.46),(45,2.63),(53,2.25),(59,1.57),(65,1),(114,1),(119,1.06),(130,1.03),(161,1),(230,1.11),(237,1.1),(241,1),(909,1)])
    kit+=band(air,1800,13400)*.032
    music=(keys+bassline+kit)*dip
    return music,dict(keys=keys*dip,bass=bassline*dip,drums=kit*dip)

def print_mix(dest,lead='Aiden19',third='studio'):
    dest.mkdir(parents=True,exist_ok=True)
    voice,cues=voices(lead,third);music,stems=room(voice)
    side=(music[0]-music[1])*.5;mid=music.mean(0)
    # Leave more room in the last reading, and less in the two option gaps.
    side*=curve([(0,.84),(61,.82),(119,.64),(240,.71),(432,.72),(585,.8),(654,1.25),(700,1.42),(841,1.14),(909,1.26)])
    # Bound S at bass frequencies for mono downmix. Trim *after* filtering;
    # the first pass lost 1.9 dB of width by calibrating before the high-pass.
    side=band(side,146,13600,1)
    side*=min(3.9,vol(-14.3)*rms(voice+mid)/rms(side))
    backing=np.stack([mid+side,mid-side]);mix=backing+voice
    meter=pyln.Meter(R);gain=vol(-22.4-meter.integrated_loudness(mix.T))
    assert np.abs(mix*gain).max()<.9
    features=[]
    intro=json.loads((ROOT/'intro-bands.json').read_text())
    for i,part in enumerate([voice,band(voice,90,250),band(voice,240,850),band(voice,830,3200),band(voice,3300,9500)]):
        e=ndimage.gaussian_filter1d(np.sqrt(np.mean(part.reshape(-1,F)**2,axis=1)),1.12)
        features.append(intro[i]+np.minimum(1,(e/(np.percentile(e,95)+1.e-9))**.73).round(5)[133:].tolist())
    (dest/'envelope.json').write_text(json.dumps(features,separators=(',',':'))+'\n')
    (dest/'edit.json').write_text(json.dumps(cues,indent=2)+'\n')
    # Voice + backing null against the mix, to quantisation noise. Instrument
    # groups are pre-width/pre-master audition busses, not substitutes for backing.
    for key,s in [('mix',mix),('voice',voice),('backing',backing),*stems.items()]:
        sf.write(dest/(key+'.wav'),gain*s.T,R,subtype='PCM_24')
    print(dest.name,'LUFS',round(meter.integrated_loudness(mix.T*gain),3),'peak',round(20*np.log10(abs(mix).max()*gain),2),'S/M',round(20*np.log10(rms(side)/rms(voice+mid)),2),'gain dB',round(20*np.log10(gain),3))
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('dir',type=Path);p.add_argument('--lead',choices=['Aiden19','Aiden83','studio'],default='Aiden19');p.add_argument('--third',choices=['Serena53','studio'],default='studio');o=p.parse_args();print_mix(o.dir,o.lead,o.third)
