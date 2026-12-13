"""Read the supplied Kenney kit parts, retaining their groups, axes, palette and normals.

A deliberately small loader: triangle meshes, no animation, only the layouts in
these CC0 files. All inputs are read as data. No arbitrary texture URI handling.
"""
from pathlib import Path
import json
import struct
import numpy as np
from PIL import Image


def unit(a):
    return a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-9)


def rotation(x, y, z, w):
    return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)],
                     [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)],
                     [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])


def read_parts(path, ignore_root=False):
    path = Path(path)
    buf = path.read_bytes()
    magic, version, length, n, kind = struct.unpack_from('<4sIII4s', buf)
    assert (magic, version, length, kind) == (b'glTF', 2, len(buf), b'JSON')
    gl = json.loads(buf[20:20+n])
    assert buf[24+n:28+n] == b'BIN\0'
    palette = None
    if gl.get('images'):
        assert [i['uri'] for i in gl['images']] == ['Textures/colormap.png']
        palette = np.asarray(Image.open(path.parent/'Textures/colormap.png').convert('RGB'))

    def attr(i):
        val = gl['accessors'][i]
        view = gl['bufferViews'][val['bufferView']]
        width = {'VEC2': 2, 'VEC3': 3, 'SCALAR': 1}[val['type']]
        typ = np.dtype({5126: '<f4', 5125: '<u4', 5123: '<u2', 5121: 'u1'}[val['componentType']])
        offset = 28 + n + view.get('byteOffset', 0) + val.get('byteOffset', 0)
        stride = view.get('byteStride', width*typ.itemsize)
        return np.ndarray((val['count'], width), typ, buf, offset, (stride, typ.itemsize))

    def model(i, axis, org, root):
        item = gl['nodes'][i]
        if not (root and ignore_root):
            org = org + axis @ item.get('translation', [0, 0, 0])
            axis = axis @ rotation(*item.get('rotation', [0, 0, 0, 1])) * item.get('scale', [1, 1, 1])
        if 'mesh' in item:
            for prim in gl['meshes'][item['mesh']]['primitives']:
                assert prim.get('mode', 4) == 4
                attrs = prim['attributes']
                raw = attr(attrs['POSITION'])
                p = raw @ axis.T + org
                norm = unit(attr(attrs['NORMAL']) @ np.linalg.inv(axis))
                ind = attr(prim['indices']).reshape(-1, 3)
                mat = gl['materials'][prim['material']]
                if palette is None:
                    rgb = np.tile(mat['pbrMetallicRoughness']['baseColorFactor'][:3], (len(p), 1))
                else:
                    uv = attr(attrs['TEXCOORD_0']) % 1
                    x, y = np.floor(uv * palette.shape[:2][::-1]).astype(int).T
                    rgb = palette[y, x].astype(float) / 255
                yield (item['name'], mat['name'], org.copy(), p[ind], norm[ind], rgb[ind])
        for j in item.get('children', []):
            yield from model(j, axis, org, False)

    for i in gl['scenes'][gl.get('scene', 0)]['nodes']:
        yield from model(i, np.eye(3), np.zeros(3), True)
