"""Trim the licensed instrument recordings once. Offline rendering uses the bundled cuts.
Use a clean directory with verified VCSL wave files at NAME/NAME.wav and sources.json.
"""
import os,hashlib,json,sys
from pathlib import Path
import numpy as np,soundfile as sf
from scipy import signal as sig
from math import gcd
p=Path(os.environ['STUDIO_WORK'])/'pool';out=Path(__file__).parent/'room';out.mkdir(exist_ok=True)
names={'GPiano_sus_C2_v1_rr1_Player':'felt48','GPiano_sus_C3_v1_rr1_Player':'felt60','FMPiano_C2_vl1':'bass36','FMPiano_E3_vl1':'key52','FMPiano_C4_vl2':'key60','Vibes_soft_G3_v1_rr1_Main':'vibe67','HiHat_HitC_v1_rr1_Mid':'hat1','HiHat_HitC_v1_rr2_Mid':'hat2','Mid_ShakerDouble_Down_rr1':'down','Mid_ShakerDouble_Up_rr2':'up','BDrumNew_hit_v3_rr1_Sum':'kick1','BDrumNew_hit_v3_rr2_Sum':'kick2','Snare2_HitNS_v2_rr1_Mid':'snare1','Snare2_HitNS_v2_rr2_Mid':'snare2','Clap_rr1':'clap1','Clap_rr3':'clap2','SoloClap_vl2':'clap3'}
book={}
for hint in json.loads((p/'sources.json').read_text()):
 src=hint['name'];label=Path(src).stem
 if label not in names:continue
 f=p/label/src;assert hashlib.sha256(f.read_bytes()).hexdigest()==hint['sha256']
 y,sr=sf.read(f,always_2d=True);y=y.mean(1);name=names[label];h=48000;d=gcd(sr,h);y=sig.resample_poly(y,h//d,sr//d);n=np.flatnonzero(abs(y)>.008*max(abs(y)));y=y[max(0,n[0]-87):];
 cut=4.7 if name.startswith(('key','felt','vibe')) else 1.25 if name.startswith('bass')else .49
 y=y[:int(cut*h)];y/=max(abs(y))*1.25;y[:35]*=np.linspace(0,1,35);y[-2200:]*=np.linspace(1,0,2200)
 sf.write(out/(name+'.flac'),y,h,subtype='PCM_16');book[name]=hint
assert len(book)==len(names)
(out/'VCSL.json').write_text(json.dumps({'library':'Versilian Community Sample Library / Versilian Studios','license':'CC0-1.0','readme':'https://github.com/sgossner/VCSL/blob/c1ea7bcc3c7309650ab0da9d15c9cd1fbc4a4c7e/README.md','edits':'Mono, resampled, normalised, trimmed with short release. Original files identified by SHA-256.','samples':book},indent=2)+'\n')
