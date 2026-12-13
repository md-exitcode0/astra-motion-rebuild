#!/usr/bin/env python3
"""One command, local pictures. python3 src/build.py [--ref original.mp4] [--remix]
The two production processes draw only the authored frames and encode only our mix.
The optional comparison pass reads the local reference *after* the master is closed.
"""
import argparse, hashlib, json, os, shutil, subprocess as sp, sys, tempfile
from fractions import Fraction
from pathlib import Path

SRC=Path(__file__).resolve().parent
PROJECT=SRC.parent
PRINT=SRC/'sound/print'
SINGLE='markknd-rebuild.mp4'
PAIR='markknd-side-by-side.mp4'
DURATION=Fraction(910,30)
BASE=['ffmpeg','-v','error','-nostdin','-hide_banner','-n','-filter_complex_threads','2','-filter_threads','2']
MP4=['-map_metadata','-1','-map_chapters','-1','-fps_mode','passthrough','-c:v','libx264','-preset','slow','-threads:v','4','-g','60','-pix_fmt','yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','30000','-movie_timescale','48000','-movflags','+faststart']

def call(*cmd,env=None,cwd=SRC):
    sp.run([str(v) for v in cmd],cwd=cwd,env=env,check=True)

def probe(file):
    return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(file)]))['streams']

def check(file,width):
    streams=probe(file)
    if len(streams)!=2:raise ValueError(f'{file} should contain one picture and one sound stream')
    v,a=streams
    if (v['codec_name'],v['width'],v['height'],v['pix_fmt'],v['avg_frame_rate'],v['nb_frames'])!=('h264',width,720,'yuv420p','30/1','910'):
        raise ValueError(f'{file}: wrong raster or timing')
    if (a['codec_name'],a['channels'],a['sample_rate'])!=('aac',2,'48000'):raise ValueError(f'{file}: unexpected audio')
    for t in (v,a):
        if int(t['start_pts'])!=0 or abs(int(t['duration_ts'])*Fraction(t['time_base'])-DURATION)>Fraction(1,48000):
            raise ValueError(f"{file} {t['codec_type']} does not occupy [0, 910/30)")

def encode(frames,mix,out):
    if any(not (frames/f'{i:04}.png').is_file() for i in range(910)):
        raise ValueError('Supply all 910 frames in order')
    filt='scale=1280:720:flags=lanczos+accurate_rnd+full_chroma_int:in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p,setsar=1'
    call(*BASE,'-threads','3','-framerate','30','-start_number','0','-i',frames/'%04d.png','-i',mix,
         '-map','0:v:0','-map','1:a:0','-vf',filt,*MP4,'-crf','12','-c:a','aac','-ar','48000','-b:a','256k',out)
    check(out,1280)

def compare(reference,master,out):
    v=next(s for s in probe(reference) if s['codec_type']=='video')
    if (v['width'],v['height'],v['avg_frame_rate'],v['nb_frames'])!=(1280,720,'30/1','910'):
        raise ValueError('Expected the original 1280x720, 910-picture 30p reference')
    # The library H.264 has no matrix tags. Use the same untagged 601 decode
    # as the original study, then encode the whole comparison in Rec.709.
    matrix='bt709' if v.get('color_space')=='bt709' else 'bt601'
    graph=(f'[0:v:0]scale=iw:ih:in_color_matrix={matrix}:out_range=pc:flags=lanczos,format=gbrp,'
           'scale=iw:ih:in_range=pc:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv420p,'
           'setsar=1,settb=1/30,setpts=N[left];[1:v:0]setsar=1,settb=1/30,setpts=N[right];'
           '[left][right]hstack=inputs=2:shortest=1[both]')
    call(*BASE,'-threads','2','-an','-i',reference,'-threads','2','-i',master,'-filter_complex',graph,
         '-map','[both]','-map','1:a:0',*MP4,'-crf','11','-c:a','copy',out)
    check(out,2560)

def env_for(work):
    env=dict(os.environ,STUDIO_WORK=str(work),SCALE='2',TMPDIR=str(work),PYTHONDONTWRITEBYTECODE='1',OPENBLAS_NUM_THREADS='1',OMP_NUM_THREADS='2')
    env.pop('ROUGH',None)
    checkver="if(require('@napi-rs/canvas/package.json').version!=='1.2.1')process.exit(1)"
    if sp.call(['node','-e',checkver],env=env,cwd=SRC,stderr=sp.DEVNULL):
        # Only the two npm manifests are staged. No private media goes to the registry.
        for file in ('package.json','package-lock.json'):shutil.copy2(SRC/file,work/file)
        call('npm','ci','--no-fund','--no-audit','--ignore-scripts','--prefer-offline','--cache',work/'npm-cache',cwd=work,env=env)
        env['NODE_PATH']=str(work/'node_modules');call('node','-e',checkver,env=env)
    return env

def prepare(work,env,remix=False):
    audio=work/'audio';audio.mkdir()
    if remix:
        call(sys.executable,'-I',SRC/'sound/score.py',audio,env=env)
        mix=audio/'mix.wav'
    else:
        shutil.copy2(PRINT/'envelope.json',audio/'envelope.json');mix=PRINT/'mix.flac'
    race=work/'race';race.mkdir()
    call(*BASE,'-threads','2','-i',SRC/'assets/race.mp4','-map','0:v:0','-vf',
         'scale=in_color_matrix=bt709:out_range=full:flags=accurate_rnd+full_chroma_int',
         '-fps_mode','passthrough','-pix_fmt','rgb24','-threads','1','-start_number','230',race/'%04d.png',env=env)
    if len(list(race.glob('*.png')))!=110 or not (race/'0339.png').is_file():raise ValueError('Incomplete Desk Run plate')
    return mix

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--out',type=Path,default=PROJECT/'reprint',help='new folder, or existing folder with no conflicting files')
    p.add_argument('--scratch',type=Path,default=Path(os.getenv('MARKKND_SCRATCH',tempfile.gettempdir())))
    p.add_argument('--ref',type=Path,help='your own copy of the original reel, adds a side-by-side')
    p.add_argument('--standalone',action='store_true',help='never look for a reference file')
    p.add_argument('--remix',action='store_true',help='render the score and ADR from individual takes instead of the lossless print')
    p.add_argument('--frames',help='export selected 2x PNGs instead of movies, e.g. 0,75,292,909')
    p.add_argument('--fingerprints',action='store_true',help='keep frame SHA-256 for per-frame verification without retaining temporary images')
    o=p.parse_args();o.standalone=o.standalone or o.ref is None;out=o.out.expanduser().resolve();out.mkdir(exist_ok=True,parents=True)
    indices=[int(x)for x in o.frames.split(',')] if o.frames else []
    if any(not 0<=n<910 for n in indices) or len(set(indices))!=len(indices):p.error('Use distinct frames 0 to 909')
    names=[f'{i:04}.png'for i in indices] if indices else [SINGLE]+([] if o.standalone else [PAIR])
    if o.fingerprints:names.append('frame-hashes.json')
    if any((out/f).exists() for f in names):p.error('Refusing to replace a print. Choose a different --out folder.')
    if PAIR in names and not o.ref.is_file():p.error('Need the local reference for the comparison. Set --ref or use --standalone.')
    tmp=o.scratch.expanduser().resolve();tmp.mkdir(exist_ok=True,parents=True)
    if shutil.disk_usage(tmp).free<((1 if indices else 5)<<30) or shutil.disk_usage(out).free<(512<<20):raise RuntimeError('Choose a larger --scratch or --out volume')
    if shutil.which('free'):call('free','-h')
    if shutil.which('df'):call('df','-h',tmp,out)
    with tempfile.TemporaryDirectory(prefix='markknd-render-',dir=tmp) as ws:
        work=Path(ws);env=env_for(work);mix=prepare(work,env,o.remix);frames=work/'pictures'
        if indices:call('node',SRC/'render.cjs',frames,','.join(map(str,indices)),env=env)
        else:
            for a in range(0,910,130):call('node',SRC/'render.cjs',frames,a,a+129,env=env)
            encode(frames,mix,work/SINGLE)
            if not o.standalone:compare(o.ref.expanduser().resolve(),work/SINGLE,work/PAIR)
        if o.fingerprints:
            hashes={str(i):hashlib.sha256((frames/f'{i:04}.png').read_bytes()).hexdigest() for i in (indices or range(910))}
            (work/'frame-hashes.json').write_text(json.dumps(hashes,indent=1)+'\n')
        for name in names:
            src=(frames if indices and name.endswith('.png') else work)/name
            with src.open('rb') as f,(out/name).open('xb')as g:shutil.copyfileobj(f,g)
            print(hashlib.sha256((out/name).read_bytes()).hexdigest(),out/name,flush=True)
if __name__=='__main__':main()
