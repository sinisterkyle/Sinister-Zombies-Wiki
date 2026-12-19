#!/usr/bin/env python3
"""Pick a small, varied set of the wildest-looking skins per mob from the renders made by build_zombie_gallery.py:
rank by colourfulness + contrast, keep the top half, then take the most different from each other (farthest-point).
Deletes the renders that weren't picked and rewrites data/tzp_zombies.json. Usage: pick_zombie_skins.py [per mob]"""
import sys, os, json
import numpy as np
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N = int(sys.argv[1]) if len(sys.argv) > 1 else 30
man = json.load(open(os.path.join(ROOT, 'data/tzp_zombies.json')))
for mob, keys in man.items():
    d = os.path.join(ROOT, 'docs/assets/mobs/tzp', mob)
    feats, score = [], []
    for k in keys:
        a = np.asarray(Image.open(f'{d}/{k}.webp').convert('RGBA').resize((24, 48), Image.BILINEAR)).astype(float)
        m = a[..., 3] > 128
        rgb = a[..., :3][m]
        sat = (rgb.max(1) - rgb.min(1)).mean()
        score.append(sat + rgb.std())
        feats.append(np.where(m[..., None], a[..., :3], 0).ravel() / 255)
    feats, score = np.array(feats), np.array(score)
    pool = [i for i in np.argsort(-score)[:max(N * 2, len(keys) // 2)] if keys[i] != 'main']
    chosen = [keys.index('main')]
    dist = np.linalg.norm(feats[pool] - feats[chosen[0]], axis=1)
    while len(chosen) < min(N, len(keys)):
        j = int(np.argmax(dist)); chosen.append(pool[j])
        dist = np.minimum(dist, np.linalg.norm(feats[pool] - feats[pool[j]], axis=1)); dist[j] = -1
    picked = [keys[i] for i in chosen]
    picked = ['main'] + sorted(picked[1:], key=int)
    for k in keys:
        if k not in picked:
            os.remove(f'{d}/{k}.webp')
    man[mob] = picked
    print(mob, len(picked), picked)
json.dump(man, open(os.path.join(ROOT, 'data/tzp_zombies.json'), 'w'))
