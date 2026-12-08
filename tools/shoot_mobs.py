import sys, time, math, json, os
sys.path.insert(0,'/home/claude/tools')
import xinput as X
import numpy as np
from PIL import Image
from scipy import ndimage
OUT = os.environ.get('SHOTS_DIR', '/home/claude/shots'); os.makedirs(OUT + '/raw', exist_ok=True)
def cutout(name, thr=10, min_px=40):
    """Cut the mob out by comparing the shot with the empty-room plate taken from the same spot."""
    plate = np.asarray(Image.open(f'{OUT}/raw/{name}_plate.png').convert('RGB')).astype(int)
    img = np.asarray(Image.open(f'{OUT}/raw/{name}.png').convert('RGB')).astype(int)
    m = np.abs(img - plate).max(axis=2) > thr
    lab, n = ndimage.label(m)
    if n == 0:
        print(name, 'EMPTY'); return None
    sizes = ndimage.sum(m, lab, range(1, n + 1))
    keep = np.isin(lab, [i + 1 for i, sz in enumerate(sizes) if sz >= max(min_px, sizes.max() * 0.002)])
    ys, xs = np.where(keep)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    edge = y0 <= 2 or x0 <= 2 or y1 >= img.shape[0] - 3 or x1 >= img.shape[1] - 3
    rgba = np.dstack([img.astype(np.uint8), (keep * 255).astype(np.uint8)])
    pad = 8
    Image.fromarray(rgba[max(0, y0 - pad):y1 + pad + 1, max(0, x0 - pad):x1 + pad + 1], 'RGBA').save(f'{OUT}/{name}.png')
    print(name, 'bbox', x1 - x0, y1 - y0, 'EDGE' if edge else '', flush=True)
    return edge

def capture(eid, h, w, name, yaw=145, extent=None, nbt='', pitch=15.0, settle=2.0):
    E = extent or max(h, w*1.6) + 0.4
    d = E * 3.2
    p = math.radians(pitch)
    mx, my = 0.5, -60.0
    cz = 5.0 + d*math.cos(p)
    mz = min(cz, 100.0)
    if mz < cz: d = (mz-5.0)/math.cos(p)
    cy = my + h/2
    eye_y = cy + d*math.sin(p); cam_z = mz - d*math.cos(p)
    X.cmd('/kill @e[type=!player]')
    time.sleep(1.2)
    X.cmd('/kill @e[type=!player]')
    X.cmd(f'/tp @s {mx} {eye_y-1.62:.3f} {cam_z:.3f} 0 {pitch}')
    time.sleep(1.5)
    X.shot(f'{OUT}/raw/{name}_plate.png')
    tag = '{NoAI:1b,Silent:1b,PersistenceRequired:1b,Rotation:[%sf,0f]%s}' % (yaw, (','+nbt) if nbt else '')
    X.cmd(f'/summon {eid} {mx} {my} {mz:.3f} {tag}')
    time.sleep(settle)
    X.shot(f'{OUT}/raw/{name}.png')
    edge = cutout(name)
    return edge
if __name__ == '__main__':
    jobs = json.load(open(sys.argv[1]))
    for j in jobs:
        e = capture(**j)
        tries = 0
        while e and tries < 2:
            tries += 1
            j = dict(j); j['extent'] = (j.get('extent') or max(j['h'], j['w']*1.6)+0.4) * 1.6
            e = capture(**j)
    X.cmd('/kill @e[type=!player]')
