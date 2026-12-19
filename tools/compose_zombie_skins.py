#!/usr/bin/env python3
"""Put resource-pack skins on the in-game zombie/husk/drowned renders made by shoot_zombie_uv.py.
For every screen pixel the *_uv passes say which texel of which layer the game drew there, and the *_white passes
say how bright the game lit it. A skin is applied as: outer layer (drowned only), then the head overlay ("hat")
where the skin's texel is opaque, otherwise the base layer; color = texel color x lighting.
Usage: compose_zombie_skins.py <shots dir> <out png> <mob> <skin png> [<outer layer png>]
   or: compose_zombie_skins.py --check <shots dir> <mob> <real render name> <skin png> [<outer png>]"""
import sys
import numpy as np
from PIL import Image

THR = 10


def load(shots, name):
    a = np.asarray(Image.open(f'{shots}/raw/{name}.png').convert('RGB')).astype(np.int32)
    p = np.asarray(Image.open(f'{shots}/raw/{name}_plate.png').convert('RGB')).astype(np.int32)
    mask = np.abs(a - p).max(axis=2) > THR
    return a, mask


def layer(shots, region, mob):
    uv, m1 = load(shots, f'{region}_uv_{mob}')
    wh, m2 = load(shots, f'{region}_white_{mob}')
    shade = wh.astype(np.float64) / 255.0
    # the light isn't gray (night vision tints it), so undo it per color channel using the white pass
    sr, sg = np.maximum(shade[..., 0], 1e-3), np.maximum(shade[..., 1], 1e-3)
    u = np.clip(np.rint((uv[..., 0] / sr - 2) / 4), 0, 63).astype(np.int32)
    v = np.clip(np.rint((uv[..., 1] / sg - 2) / 4), 0, 63).astype(np.int32)
    return {'mask': m1 & m2, 'u': u, 'v': v, 'shade': shade}


def sample(skin, L):
    s = np.asarray(skin.convert('RGBA'))
    k = s.shape[0] // 64          # 128x128 skins: same layout at double resolution
    tex = s[L['v'] * k, L['u'] * k]
    return tex


def compose(shots, mob, skin_path, outer_path=None):
    skin = Image.open(skin_path)
    base, hat = layer(shots, 'base', mob), layer(shots, 'hat', mob)
    ref, _ = load(shots, f'base_white_{mob}')
    H, W = base['mask'].shape
    out = np.zeros((H, W, 4), np.float64)
    layers = [(base, skin), (hat, skin)]
    if mob == 'drowned' and outer_path:
        layers.append((layer(shots, 'outer', mob), Image.open(outer_path)))
    for L, img in layers:          # later layers sit on top
        t = sample(img, L)
        draw = L['mask'] & (t[..., 3] > 0)
        rgb = t[..., :3].astype(np.float64) * L['shade']
        out[draw, :3] = rgb[draw]
        out[draw, 3] = 255
    return Image.fromarray(np.clip(np.rint(out), 0, 255).astype(np.uint8), 'RGBA')


if __name__ == '__main__':
    if sys.argv[1] == '--check':
        shots, mob, real, skin = sys.argv[2:6]
        outer = sys.argv[6] if len(sys.argv) > 6 else None
        c = np.asarray(compose(shots, mob, skin, outer)).astype(np.int32)
        r, m = load(shots, real)
        both = m & (c[..., 3] > 0)
        diff = np.abs(c[..., :3] - r)[both].max(axis=1)
        print(mob, 'pixels', int(both.sum()), 'only-real', int((m & ~(c[..., 3] > 0)).sum()), 'only-composite', int((~m & (c[..., 3] > 0)).sum()),
              'mean diff', round(float(diff.mean()), 2), '>8:', round(float((diff > 8).mean() * 100), 2), '%')
    else:
        shots, out, mob, skin = sys.argv[1:5]
        compose(shots, mob, skin, sys.argv[5] if len(sys.argv) > 5 else None).save(out)
