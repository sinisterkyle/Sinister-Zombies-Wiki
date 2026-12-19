#!/usr/bin/env python3
"""Render every zombie, husk and drowned skin in Tissou's Zombie Pack onto the in-game model (compose_zombie_skins.py)
and write docs/assets/mobs/tzp/<mob>/<n>.webp plus data/tzp_zombies.json for the gallery.
Usage: build_zombie_gallery.py <shots dir> <unzipped TZP zombie pack>"""
import sys, os, re, json, hashlib
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
import compose_zombie_skins as C

shots, tzp = sys.argv[1], sys.argv[2]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RND = os.path.join(tzp, 'assets/minecraft/optifine/random/entity/zombie')
MAIN = os.path.join(tzp, 'assets/minecraft/textures/entity/zombie')
OUTER = os.path.join(MAIN, 'drowned_outer_layer.png')
H = 260
manifest = {}
for mob in ('zombie', 'husk', 'drowned'):
    layers = [C.layer(shots, r, mob) for r in ('base', 'hat')] + ([C.layer(shots, 'outer', mob)] if mob == 'drowned' else [])
    union = np.zeros_like(layers[0]['mask'])
    for L in layers:
        union |= L['mask']
    ys, xs = np.where(union)
    box = (xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3)
    skins = [('main', os.path.join(MAIN, f'{mob}.png'))]
    nums = sorted(int(m.group(1)) for f in os.listdir(RND) for m in [re.fullmatch(mob + r'(\d+)\.png', f)] if m)
    skins += [(str(n), os.path.join(RND, f'{mob}{n}.png')) for n in nums]
    out_dir = os.path.join(ROOT, 'docs/assets/mobs/tzp', mob)
    os.makedirs(out_dir, exist_ok=True)
    seen, entries = set(), []
    outer = Image.open(OUTER).convert('RGBA') if mob == 'drowned' else None
    for key, path in skins:
        img = Image.open(path).convert('RGBA')
        h = hashlib.md5(img.tobytes()).hexdigest()
        if h in seen:
            continue
        seen.add(h)
        dst = os.path.join(out_dir, f'{key}.webp')
        if os.path.exists(dst) and os.path.getsize(dst) > 0:
            entries.append(key)
            continue
        H_, W_ = union.shape
        out = np.zeros((H_, W_, 4), np.float64)
        for i, L in enumerate(layers):
            t = C.sample(outer if i == 2 else img, L)
            draw = L['mask'] & (t[..., 3] > 0)
            out[draw, :3] = (t[..., :3].astype(np.float64) * L['shade'])[draw]
            out[draw, 3] = 255
        im = Image.fromarray(np.clip(np.rint(out), 0, 255).astype(np.uint8), 'RGBA').crop(box)
        im = im.resize((round(im.width * H / im.height), H), Image.LANCZOS)
        im.save(dst + '.tmp', 'WEBP', quality=82, method=4); os.replace(dst + '.tmp', dst)
        entries.append(key)
    manifest[mob] = entries
    print(mob, len(entries), 'unique skins of', len(skins))
json.dump(manifest, open(os.path.join(ROOT, 'data/tzp_zombies.json'), 'w'))
