"""Verify the encoded plate. Optional --frames checks all corresponding PNGs.
No source or study media are needed. python verify.py ../race.mp4
"""
import argparse
import hashlib
import json
import math
from fractions import Fraction as F
from pathlib import Path
import subprocess as sp
import numpy as np
from PIL import Image


def check(movie,frames=None,review=None):
    raw=sp.check_output(['ffprobe','-v','error','-show_streams','-show_frames',
        '-show_entries','stream=codec_name,codec_type,pix_fmt,r_frame_rate,avg_frame_rate,'
        'time_base,start_time,duration,nb_frames,width,height,color_range,color_space,'
        'color_transfer,color_primaries,display_aspect_ratio,sample_aspect_ratio:frame=pts,duration',
        '-of','json',str(movie)])
    raw=json.loads(raw)
    assert len(raw['streams'])==1,'Only the clean video stream belongs here'
    info=raw['streams'][0]
    width,height=info['width'],info['height']
    assert info['codec_name']=='h264' and info['codec_type']=='video'
    assert (width,height)==(1152,648) and info['display_aspect_ratio']=='16:9'
    assert info['sample_aspect_ratio']=='1:1'
    assert F(info['avg_frame_rate'])==F(info['r_frame_rate'])==30
    assert abs(float(info['duration'])-110/30)<1.e-5
    assert float(info['start_time'])==0. and int(info['nb_frames'])==len(raw['frames'])==110
    assert all(info[t]=='bt709' for t in ('color_space','color_transfer','color_primaries'))
    assert info['color_range']=='tv'
    base=F(info['time_base'])
    assert all(base*frame['pts']==F(i,30) for i,frame in enumerate(raw['frames']))
    if review:review.mkdir(parents=True,exist_ok=True)
    cmd=['ffmpeg','-v','error','-xerror','-nostdin','-threads','1','-filter_threads','1',
         '-i',str(movie),'-map','0:v:0','-vf','scale=in_color_matrix=bt709:in_range=tv:out_range=full:flags=accurate_rnd+full_chroma_int',
         '-f','rawvideo','-pix_fmt','rgb24','-threads','1','-']
    hashes=set();deltas=[];means=[];borders=[];old=None;elapsed=[]
    n=width*height*3
    with sp.Popen(cmd,stdout=sp.PIPE) as dec:
        try:
            for index in range(230,340):
                blob=dec.stdout.read(n);assert len(blob)==n
                hashes.add(hashlib.sha256(blob).hexdigest())
                a=np.frombuffer(blob,dtype=np.uint8).reshape(height,width,3)
                est=a.astype('f4');small=est[::3,::3]
                means.append(float(small.mean()))
                borders.append(float(min(np.mean(v) for v in (est[:2],est[-2:],est[:,:2],est[:,-2:]))))
                if old is not None:deltas.append(float(abs(small-old).mean()))
                old=small.copy()
                if frames:
                    path=frames/f'{index:04}.png'
                    with Image.open(path) as saved:
                        orig=np.asarray(saved.convert('RGB'),dtype='f4')
                    assert orig.shape==a.shape
                    err=orig-est;elapsed.append([float(abs(err).mean()),float((err**2).mean())])
                if review and index in {245,263,271,284,303,310,313,315,326}:
                    Image.fromarray(a).save(review/f'f{index}.jpg',quality=97,subsampling=0)
            assert not dec.stdout.read(1)
            assert dec.wait(timeout=15)==0
        finally:
            if dec.poll() is None:dec.terminate()
    assert len(hashes)==110 and min(deltas)>.35 and min(means)>15 and min(borders)>7
    checks={'stream':info,'sha256':hashlib.sha256(movie.read_bytes()).hexdigest(),
            'bytes':movie.stat().st_size,'uniqueDecodedFrames':len(hashes),
            'pts':'exact i/30 from 0 to 109 inclusive','mapping':'film frame = i + 230',
            'outerTwoPixelMinMean':round(min(borders),3),
            'downsampledInterframeRGBRange':[round(min(deltas),3),round(max(deltas),3)],
            'largestMoveIntoFrame':int(np.argmax(deltas))+231,
            'noAudio':True}
    if elapsed:
        data=np.asarray(elapsed)
        checks['encodeVsPNG']={'framesChecked':len(elapsed),
             'meanAbsoluteRGBErrorOn255':round(data[:,0].mean(),4),
             'worstFrameMeanAbsoluteRGBErrorOn255':round(data[:,0].max(),4),
             'aggregatePSNRdB':round(10*math.log10(255**2/data[:,1].mean()),3)}
        assert data[:,0].max()<4.,'Inspect the encode and the color range'
    return checks


if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('movie',type=Path)
    ap.add_argument('--frames',type=Path);ap.add_argument('--review',type=Path)
    ap.add_argument('--report',type=Path);args=ap.parse_args()
    report=json.dumps(check(args.movie,args.frames,args.review),indent=2)+'\n'
    print(report)
    if args.report:
        with args.report.open('x') as fp:fp.write(report)
