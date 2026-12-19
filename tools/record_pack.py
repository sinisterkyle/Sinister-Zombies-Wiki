#!/usr/bin/env python3
"""Record an animated in-game render of a worn Sinister backpack (the Prismatic color cycle, the Stormcaller
lightning flashes) and save it as a looping animated WebP.
The stand doesn't move, so one cut-out mask (every pixel that differs from the empty-room plate in any frame)
is applied to every frame of an ffmpeg x11grab recording.
Usage: record_pack.py <name> <item with NBT> <seconds> [fps]   (SHOTS_DIR as for shoot_mobs.py)"""
import sys, os, glob, math, time, subprocess, shutil
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
import shoot_mobs as S
X = S.X
name, item, secs = sys.argv[1], sys.argv[2], float(sys.argv[3])
fps = int(sys.argv[4]) if len(sys.argv) > 4 else 20
cy, E, pitch, yaw = 1.2, 1.8, 12.0, 330
d = E * 3.2; p = math.radians(pitch)
mx, my = 0.5, -60.0; mz = 5.0 + d * math.cos(p)
X.cmd('/kill @e[type=!player]'); time.sleep(1.2); X.cmd('/kill @e[type=!player]')
X.cmd(f'/tp @s {mx} {my + cy + d * math.sin(p) - 1.62:.3f} {mz - d * math.cos(p):.3f} 0 {pitch}'); time.sleep(1.5)
X.shot(f'{S.OUT}/raw/{name}_plate.png')
X.cmd(f'/summon armor_stand {mx} {my} {mz:.3f} {{Invisible:1b,NoGravity:1b,ShowArms:1b,Rotation:[{yaw}f,0f]}}'); time.sleep(0.8)
X.cmd(f'/item replace entity @e[type=armor_stand,limit=1] armor.chest with {item}'); time.sleep(2.0)
fd = f'{S.OUT}/raw/{name}_frames'
shutil.rmtree(fd, ignore_errors=True); os.makedirs(fd)
subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'x11grab', '-framerate', str(fps), '-video_size', '1600x900',
                '-i', os.environ.get('DISPLAY', ':99'), '-t', str(secs), f'{fd}/f%04d.png'], check=True)
X.cmd('/kill @e[type=!player]')
plate = np.asarray(Image.open(f'{S.OUT}/raw/{name}_plate.png').convert('RGB')).astype(int)
files = sorted(glob.glob(f'{fd}/f*.png'))
mask = np.zeros(plate.shape[:2], bool)
for f in files:
    mask |= np.abs(np.asarray(Image.open(f).convert('RGB')).astype(int) - plate).max(axis=2) > 10
from scipy import ndimage
lab, n = ndimage.label(mask)
sizes = ndimage.sum(mask, lab, range(1, n + 1))
mask = np.isin(lab, [i + 1 for i, sz in enumerate(sizes) if sz >= max(40, sizes.max() * 0.002)])
mask = ndimage.binary_fill_holes(mask)
ys, xs = np.where(mask); pad = 8
box = (max(0, xs.min() - pad), max(0, ys.min() - pad), xs.max() + pad + 1, ys.max() + pad + 1)
frames = []
for f in files:
    rgb = np.asarray(Image.open(f).convert('RGB'))
    frames.append(Image.fromarray(np.dstack([rgb, (mask * 255).astype(np.uint8)]), 'RGBA').crop(box))
frames[0].save(f'{S.OUT}/{name}_frames.webp', save_all=True, append_images=frames[1:], duration=round(1000 / fps), loop=0, lossless=False, quality=88, method=4)
print(name, len(frames), 'frames', box)
