"""Cast, direct and cut new dialogue. No reference audio or voice cloning.
Kokoro-ONNX 0.6.1, model-files-v1.0 release. The working directory can be removed after producing the takes.
"""
import os,sys,json,subprocess as sp,hashlib
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy import signal as sig, ndimage
import onnxruntime as ort
from kokoro_onnx import Kokoro
D=Path(os.environ['STUDIO_WORK']);M=D/'models/kokoro';A=Path(__file__).resolve().parent/'takes';A.mkdir(parents=True,exist_ok=True)
R=24000
# These are performance windows, not subtitle boundaries. Source's initial
# consonant is quiet until F5, and 'Did' starts well inside the ASR window.
N={'af_heart':.65,'af_bella':.35}
lines=[
('wait',4,14,'Wait!',N,1.09,-21.3),
('hear',61,117,'Did you hear the audio news from Google?',N,1.15,-22.4),
('models',133,227,'We recently launched two new text to speech models.',N,1.02,-22.6),
('action',238,272,"Let's hear them in action.",N,1.10,-22.3),
('voice',296,397,'Just describe the voice you want to generate, and our models do the work.',N,1.16,-23.1),
('first',449,501,'Well, this could get interesting.',{'am_fenrir':.75,'am_michael':.25},1.00,-25.5),
('second',517,567,'Well, this could get interesting.',{'am_onyx':.69,'am_echo':.31},1.06,-22.5),
('third',583,658,'Well... this could get interesting.',{'bf_emma':.72,'af_kore':.28},.83,-20.8),
('relaxed',661,707,'I stepped into the living room.',{'bm_fable':.57,'am_puck':.43},1.04,-22.4),
('composed',724,836,'Sunlight filled the space with a warm, brilliant glow.',{'am_michael':.76,'am_onyx':.24},.85,-20.9),
('create',838,890,'You can also create a voice',N,1.02,-23.2),
('from',896,912,'from your',N,1.03,-23.7)]

def voice_session():
    for n,sha in [('model.onnx','7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5'),('voices.bin','bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d')]:
        with (M/n).open('rb') as fd:assert hashlib.file_digest(fd,'sha256').hexdigest()==sha
    opts=ort.SessionOptions(); opts.intra_op_num_threads=3;opts.inter_op_num_threads=1;opts.add_session_config_entry('session.intra_op.allow_spinning','0');opts.add_session_config_entry('session.inter_op.allow_spinning','0');opts.graph_optimization_level=ort.GraphOptimizationLevel.ORT_ENABLE_ALL
    sess=ort.InferenceSession(str(M/'model.onnx'),sess_options=opts,providers=['CPUExecutionProvider']);return Kokoro.from_session(sess,str(M/'voices.bin'))

def fit(y,length):
    # FFmpeg's rubberband keeps consonants distinct and preserves formants.
    ratio=len(y)/length
    if abs(ratio-1)<.012:return sig.resample(y,length)
    y=np.pad(y,(0,R//4))
    raw=sp.check_output(['ffmpeg','-v','error','-nostdin','-f','f32le','-ar',str(R),'-ac','1','-i','-','-af',f'rubberband=tempo={ratio}:pitchq=quality:formant=preserved:transients=mixed','-f','f32le','-'],input=np.asarray(y,'<f4').tobytes());return np.frombuffer(raw,'<f4').copy()[:length]

def perform():
    k=voice_session();print('Phone data',k.has_timings,flush=True);cuts=[]
    for label,start,end,text,cast,speed,level in lines:
        voice=sum(w*k.get_voice_style(v) for v,w in cast.items());lang='en-gb' if next(iter(cast))[0]=='b' else 'en-us';target=round((end-start)*R/30)
        # Upper bound actual silence while retaining unvoiced fricatives. An
        # isolated 'Well' has a very different pause in each performance.
        slates={'first':(455,466,471,502),'second':(517,526,536,568),'third':(584,596,615,658)}
        def read(speed):
            y,sr=k.create(text,voice,speed=float(speed),lang=lang,trim=False,clause_pause=.02,sentence_pause=.11);assert sr==R
            peaks=ndimage.maximum_filter1d(np.abs(y),size=400);nonzero=np.where(peaks>max(.0018,np.max(peaks)*.014))[0]
            return y[max(0,nonzero[0]-135):nonzero[-1]+285]
        a=read(speed);original=len(a)
        if not .91<len(a)/target<1.09:
            speed=np.clip(speed*(len(a)/target)**.88,.76,1.43);a=read(speed)
        if label in slates:
            # Preserve the natural cadence in the tail; direct 'well' as a separate pickup.
            front,off,on,stop=slates[label]; start=front; end=stop
            def word_group(words,frames,pace):
                nonlocal text
                saved,text=text,words; piece=read(pace); duration=round(frames*R/30)
                if abs(len(piece)-duration)>.1*duration:piece=read(np.clip(pace*(len(piece)/duration)**.79,.72,1.47))
                group=fit(piece,duration);text=saved;group[:110]*=np.linspace(0,1,110);group[-250:]*=np.linspace(1,0,250);return group
            b=word_group('Well,',off-front,1.04 if label!='third' else .92)
            tail=word_group('This could get interesting.',stop-on,1.22 if label!='third' else 1.00)
            y=np.r_[b,np.zeros(round((on-off)*R/30)),tail]
        else:y=fit(a,target)
        y=y.astype(float);y[:90]*=np.linspace(0,1,90);y[-270:]*=np.linspace(1,0,270);peak=max(abs(y));y/=peak*1.04
        sf.write(A/(label+'.flac'),y,R,subtype='PCM_24')
        cuts.append(dict(take=label,start=start,end=end,words=text,voice=cast,speed=round(float(speed),5),rms=level));print(label,'frames',round(30*original/R,2),round(30*len(a)/R,2),'->',round(len(y)*30/R,2),'speed',round(speed,3),'stretch',round(target/len(a),2),flush=True)
    (A.parent/'cues.json').write_text(json.dumps(cuts,indent=2)+'\n')
if __name__=='__main__': perform()
