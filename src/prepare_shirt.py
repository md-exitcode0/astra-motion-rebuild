"""Re-register the screen print on a Flow-generated front-of-shirt photo.
Nothing from the comparison movie is sampled. Both the ink and the cloth
come from the original, editable independent front plate in wardrobe/.
"""
from pathlib import Path
import cv2 as cv, numpy as np
R=Path(__file__).resolve().parent
art=cv.imread(str(R/'wardrobe/cream-original.webp'))
assert art.shape==(756,1344,3)
b,g,r=cv.split(art.astype('f'))
y,x=np.indices(b.shape)
yellow=np.clip((r-b-30)/125.,0,1)*np.clip((g-b-16)/72.,0,1)
region=(x>311)&(x<1034)&(y>301)&(y<658)
mark01=(region&(yellow>.035)&(r>146)).astype('u1')
mask=cv.dilate(mark01,np.ones([11,11],'u1'))
# Keep contours and shadow values outside the screen print. Smooth low-frequency
# interior on a 1/2 resolution copy; high-frequency grain from adjacent cotton.
mini=cv.resize(art,(672,378),interpolation=cv.INTER_AREA)
base=cv.inpaint(mini,cv.resize(mask,(672,378),interpolation=cv.INTER_NEAREST),7,cv.INPAINT_NS)
base=cv.resize(base,(1344,756),interpolation=cv.INTER_CUBIC).astype('f')
sel=cv.GaussianBlur(cv.dilate(mask,np.ones((9,9),'u1')).astype('f'),(0,0),3)[:,:,None]
grain=art.astype('f')-cv.GaussianBlur(art.astype('f'),(0,0),1.25)
base=art*(1-sel)+(base+np.roll(grain,326,axis=0)*.41)*sel
# Re-use the printed word's colour difference as a physical ink mask.
word=np.clip(yellow[323:507,321:1013]*1.38,0,1)
ink=cv.resize(word,(393,112),interpolation=cv.INTER_AREA)[:,:,None]
area=base[439:551,475:868];tint=np.float32([.057,.827,1.038]);area*=1-ink+ink*tint
cv.imwrite(str(R/'assets/plates/cream.webp'),np.clip(base,0,255).astype('u1'),[cv.IMWRITE_WEBP_QUALITY,97])
