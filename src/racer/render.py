"""Desk Run, a local picture-only insert. Run with Python 3.12 and EGL.

python render.py /new/scratch/frames --movie /new/scratch/race.mp4
python render.py /new/scratch/samples --frames 263,285,310,314,326

One integer shot frame per 1/30 s. Film input, UI and audio are not needed.
"""
import argparse
import os
from pathlib import Path
import subprocess
import time

# Do not change the system's graphics configuration. These are per-process
# defaults; a suitably equipped EGL workstation can opt into hardware.
for key, value in [('OMP_NUM_THREADS','1'),('OPENBLAS_NUM_THREADS','1'),
                   ('EGL_PLATFORM','surfaceless'),('LP_NUM_THREADS','2')]:
    os.environ.setdefault(key,value)
if os.environ.get('DESK_HARDWARE') != '1':
    os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE','1')
    os.environ.setdefault('GALLIUM_DRIVER','llvmpipe')
    mesa=Path('/usr/share/glvnd/egl_vendor.d/50_mesa.json')
    if mesa.is_file():
        os.environ.setdefault('__EGL_VENDOR_LIBRARY_FILENAMES',str(mesa))

from PIL import Image
from bench import Stage


def plate(stage, f, shutter):
    """Short centred shutter keeps the head and timing cue sharp. Weighted
    flank samples integrate the rush past the outside of a bend, not frames
    borrowed from the previous/next integer. The still is seek-independent.
    """
    center=stage.image(f)
    if shutter==0.:
        return center
    pair=Image.blend(stage.image(f-shutter*.40),stage.image(f+shutter*.40),.5)
    return Image.blend(center,pair,.50)


def encode(directory, movie, chroma):
    movie=Path(movie).resolve()
    if movie.suffix.lower()!='.mp4':
        raise ValueError('Movie must be an .mp4')
    movie.parent.mkdir(parents=True,exist_ok=True)
    cmd=['ffmpeg','-hide_banner','-nostdin','-v','error','-n','-threads','1',
         '-filter_threads','1','-framerate','30','-start_number','230',
         '-i',str(directory/'%04d.png'),'-frames:v','110','-an','-c:v','libx264',
         '-crf','10','-preset','slow','-threads','2','-g','30','-pix_fmt',chroma,
         '-vf','scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,'
               'setsar=1,setparams=range=limited:color_primaries=bt709:color_trc=bt709:colorspace=bt709',
         '-x264-params','colorprim=bt709:transfer=bt709:colormatrix=bt709',
         '-colorspace','bt709','-color_range','tv','-color_primaries','bt709',
         '-color_trc','bt709','-movflags','+faststart+write_colr','-video_track_timescale','30000',str(movie)]
    subprocess.run(cmd,check=True)


def run():
    parser=argparse.ArgumentParser(description='Render only the tabletop chase.')
    parser.add_argument('out',type=Path,help='New directory for 0230.png through 0339.png')
    parser.add_argument('--width',type=int,default=1152)
    parser.add_argument('--aa',type=int,choices=(0,2,4,8),default=4)
    parser.add_argument('--shutter',type=float,default=.155,help='Exposure in frames, 0 for single-sample')
    parser.add_argument('--frames',help='Comma-separated subset of integer frames, for stills only')
    parser.add_argument('--movie',type=Path,help='Encode the whole pass, without audio')
    parser.add_argument('--chroma',choices=['yuv444p','yuv420p'],default='yuv444p')
    args=parser.parse_args()
    if not (320<=args.width<=3840 and args.width%32==0):
        parser.error('Use a width between 320 and 3840, divisible by 32')
    if not 0<=args.shutter<=1:
        parser.error('Shutter must be in [0,1]')
    if args.frames and args.movie:
        parser.error('Use --frames for stills only; --movie requires the full run')
    frames=list(map(int,args.frames.split(','))) if args.frames else list(range(230,340))
    if len(set(frames))!=len(frames) or not set(frames)<=set(range(230,340)):
        parser.error('Frame IDs must be unique integers in [230,339]')
    if args.movie and (args.movie.exists() or args.movie.suffix.lower()!='.mp4'):
        parser.error('Choose a new .mp4 path, not an existing file')
    args.out.mkdir(exist_ok=True,parents=True)
    if any(args.out.iterdir()):
        parser.error('Choose an empty output directory to avoid overwriting frames')
    start=time.monotonic()
    stage=Stage(args.width,args.aa)
    try:
        for f in frames:
            im=plate(stage,f,args.shutter)
            with (args.out/f'{f:04}.png').open('xb') as dst:
                im.save(dst,format='PNG',compress_level=2)
            if args.frames or f%10==0 or f==339:
                print('f%d %dx%d elapsed %.1fs'%(f,*im.size,time.monotonic()-start),flush=True)
    finally:
        stage.close()
    if args.movie:
        encode(args.out,args.movie,args.chroma)
        print('Encoded',args.movie,flush=True)


if __name__=='__main__':
    run()
