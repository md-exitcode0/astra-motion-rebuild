"""Diffusion of the lights painted by the 3D shader. Input: our RGB+light pass.
No bitmap paintings, source footage, temporal dependencies or camera overlays.
"""
import numpy as np
from PIL import Image, ImageFilter


def diffuse(rgba, scale=1.):
    pixels = np.asarray(rgba).astype('f4')/255.
    size = rgba.size
    light = pixels[:,:,3:]
    rgb = pixels[:,:,:3]
    emit = np.uint8(np.clip((rgb * light)*255.+.5,0.,255.))
    image = Image.fromarray(emit)
    out = rgb.copy()
    for blur, mix, reduce in [(1.65,.41,2),(5.5,.35,3),(13.,.29,6),(33.,.19,12)]:
        thumb = image.resize((size[0]//reduce,size[1]//reduce),Image.Resampling.BOX)
        scatter = thumb.filter(ImageFilter.GaussianBlur(blur*scale/reduce))
        spread = np.asarray(scatter.resize(size,Image.Resampling.BILINEAR)).astype('f4')/255.
        out += spread*mix
    # A gentle shoulder, soft toe, and subpixel falloff. Work at plate size;
    # this also smooths very fine highlights on alternating truss diagonals.
    z=np.maximum(out-.84,0.)
    out=np.minimum(out,.84)+.16*(1.-np.exp(-z*6.25))
    picture=Image.fromarray(np.uint8(np.clip(out*255+.5,0.,255.)))
    return picture.filter(ImageFilter.GaussianBlur(radius=.43*scale))
