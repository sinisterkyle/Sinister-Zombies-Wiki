#!/usr/bin/env python3
"""Crop/resize the in-game mob screenshots produced by tools/shoot_mobs.py into docs/assets/mobs/."""
import os, sys, glob
from PIL import Image
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/shots'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'docs', 'assets', 'mobs')
MAP = {'pet_': 'pets', 'hollow_': 'hollows', 'mob_': 'vanilla', 'hordes_': 'hordes', 'am_': 'alexsmobs', 'rp_': 'resourcepacks', 'ars_': 'arsenal'}
for f in sorted(glob.glob(os.path.join(SRC, '*.png'))):
    name = os.path.basename(f)[:-4]
    pre = next((p for p in MAP if name.startswith(p)), None)
    if not pre:
        continue
    im = Image.open(f).convert('RGBA')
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
