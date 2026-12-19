#!/usr/bin/env python3
"""Crop/resize the in-game mob screenshots produced by tools/shoot_mobs.py into docs/assets/mobs/."""
import os, sys, glob
from PIL import Image
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/shots'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'docs', 'assets', 'mobs')
MAP = {'pet_': 'pets', 'hollow_': 'hollows', 'mob_': 'vanilla', 'hordes_': 'hordes', 'am_': 'alexsmobs', 'rp_': 'resourcepacks', 'ars_': 'arsenal', 'sa_': 'sinisterarmory', 'sah_': 'sinisterarmory/heads', 'sap_': 'sinisterarmory/packs', 'sad_': 'sinisterarmory/drones'}
for f in sorted(glob.glob(os.path.join(SRC, '*.png'))):
    name = os.path.basename(f)[:-4]
    pre = next((p for p in MAP if name.startswith(p)), None)
    if not pre:
        continue
    im = Image.open(f).convert('RGBA')
    if pre == 'sad_':
        # K-Turrets draws a health label above every drone; drop everything above the first empty row under it
        import numpy as np
        px = np.array(im)
        h0 = int(px.shape[0] * 0.3)
        txt = (px[:h0, :, 1] > 180) & (px[:h0, :, 0] < 140) & (px[:h0, :, 2] < 140) & (px[:h0, :, 3] > 0)
        if txt.sum() > 50:   # the label's green text (and its dark shadow box, which sits on the same rows)
            rows_t = np.where(txt.any(axis=1))[0]
            cols_t = np.where(txt.any(axis=0))[0]
            px[rows_t.min():rows_t.max() + 3, max(0, cols_t.min() - 3):cols_t.max() + 4, 3] = 0
            im = Image.fromarray(px, 'RGBA')
        a = np.asarray(im.getchannel('A')) > 0
        rows = a.any(axis=1)
        top = int(np.argmax(rows))
        gap = top + int(np.argmax(~rows[top:]))
        if gap > top and gap < a.shape[0] * 0.35:
            im = im.crop((0, gap, im.width, im.height))
    bbox = im.getchannel('A').getbbox()
    im = im.crop(bbox)
    pad = 4
    canvas = Image.new('RGBA', (im.width + 2 * pad, im.height + 2 * pad), (0, 0, 0, 0))
    canvas.paste(im, (pad, pad))
    maxh = 360
    if canvas.height > maxh or canvas.width > 480:
        s = min(maxh / canvas.height, 480 / canvas.width)
        canvas = canvas.resize((max(1, round(canvas.width * s)), max(1, round(canvas.height * s))), Image.LANCZOS)
    d = os.path.join(OUT, MAP[pre])
    os.makedirs(d, exist_ok=True)
    canvas.save(os.path.join(d, name[len(pre):] + '.png'), optimize=True)
    print(MAP[pre], name[len(pre):], canvas.size)
