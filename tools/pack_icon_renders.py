#!/usr/bin/env python3
"""Backpack pictures for the Tactical Backpacks page, from the Icon Exporter's 256 px export
(/iconexporter export 256 mod sinisterarmory, run in the game with Sinister Armory 1.2.3).

Static pictures: the 3D inventory model of each pack, trimmed.

Animated pictures (Prismatic, Stormcaller): the game draws an item as texture x tint x shading, and these two
packs change only their tint over time, with the formulas in Sinister Armory's FxColors class
(rainbow: hue = (ms % 6000) / 6000, saturation 0.75; lightning: a flash curve picked per 2.5 s window).
One export is split into the untinted pixels, the cloth pixels (tint 0) and the border pixels (tint 1); each
tinted pixel's texture x shading factor is recovered by dividing by the tint it was exported with, and the
frames re-apply the tints the mod would use at each moment.

Usage: pack_icon_renders.py [export dir]"""
import sys, os, glob, colorsys
import numpy as np
from PIL import Image

SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/mc/icon-exports-x256'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'docs', 'assets', 'mobs', 'sinisterarmory', 'packs')
PACKS = ['shadow', 'woodland', 'olive', 'coyote', 'slate', 'crimson', 'steel', 'void_operator',
         'sakura', 'spring_wisp', 'briar_rose', 'cotton_candy', 'stormcaller', 'prismatic']
# BackpackSkin colors (cloth, border) for the two animated packs
STORM = (0x142048, 0x8FD6FF)
PRISM_BORDER = 0xC3C8D0


def load(n):
    f = sorted(glob.glob(f'{SRC}/sinisterarmory__{n}_pack__*.png') + glob.glob(f'{SRC}/sinisterarmory__{n}_pack.png'))[0]
    return np.asarray(Image.open(f).convert('RGBA')).astype(float)


def rgb(c):
    return np.array([(c >> 16) & 255, (c >> 8) & 255, c & 255], float)


def bbox(a, pad=4):
    ys, xs = np.where(a[..., 3] > 0)
    return (max(0, xs.min() - pad), max(0, ys.min() - pad), min(a.shape[1], xs.max() + pad + 1), min(a.shape[0], ys.max() + pad + 1))


def to_img(a, box):
    return Image.fromarray(np.clip(np.rint(a), 0, 255).astype(np.uint8), 'RGBA').crop(box)


# ------------------------------------------------------------------ static pictures
for n in PACKS:
    a = load(n)
    to_img(a, bbox(a)).save(f'{OUT}/{n}_pack.png', optimize=True)

# ------------------------------------------------------------------ split the tinted pixels
P, S = load('prismatic'), load('stormcaller')
alpha = P[..., 3] > 0
same = alpha & (np.abs(P[..., :3] - S[..., :3]).max(axis=2) <= 1)          # untinted parts shared by both packs
hsv = np.apply_along_axis(lambda c: colorsys.rgb_to_hsv(*(c / 255)), 2, P[..., :3])
cloth = alpha & ~same & (hsv[..., 1] > 0.5)                                 # tint 0: the only saturated pixels on Prismatic
# hue the Prismatic pack had when it was exported, from its brightest cloth pixels
bright = cloth & (hsv[..., 2] > np.percentile(hsv[..., 2][cloth], 90))
h0 = float(np.median(hsv[..., 0][bright]))
Tb = rgb(PRISM_BORDER)


def along(img, tint, mask):
    """Pixels in `mask` whose color is a multiple of `tint` (texture x shading x tint), and that multiple."""
    c = img[..., :3]
    cos = (c @ tint) / (np.linalg.norm(c, axis=2) * np.linalg.norm(tint) + 1e-9)
    return mask & (cos > 0.995), (c @ tint) / (tint @ tint)


def split(img, cloth_tint, border_tint):
    k_c = (img[..., :3] @ cloth_tint) / (cloth_tint @ cloth_tint)
    bmask, k_b = along(img, border_tint, alpha & ~same & ~cloth)
    return img, k_c, bmask, k_b


def frame(parts, cloth_tint, border_tint):
    base, k_c, bmask, k_b = parts
    out = base.copy()
    out[cloth, :3] = k_c[cloth][:, None] * cloth_tint[None, :]
    out[bmask, :3] = k_b[bmask][:, None] * border_tint[None, :]
    return out


PRISM = split(P, np.array(colorsys.hsv_to_rgb(h0, 0.75, 1.0)) * 255, Tb)
STORMP = split(S, rgb(STORM[0]), rgb(STORM[1]))
# check: rebuild each export from the other one's tint factors
err = np.abs(frame((S,) + PRISM[1:], rgb(STORM[0]), rgb(STORM[1]))[..., :3] - S[..., :3])[cloth | (PRISM[2] & STORMP[2])]
print(f'prismatic hue at export {h0:.3f}; stormcaller tinted pixels rebuilt from prismatic: mean error {err.mean():.2f}, max {err.max():.0f} (0-255)')
box = bbox(P)


def save_anim(name, frames, durations):
    frames[0].save(f'{OUT}/{name}.webp', save_all=True, append_images=frames[1:], duration=durations, loop=0,
                   lossless=True, method=6)
    print(name, len(frames), 'frames', sum(durations), 'ms', os.path.getsize(f'{OUT}/{name}.webp') // 1024, 'KB')


# ------------------------------------------------------------------ Prismatic: full rainbow every 6 s
fr = []
for i in range(60):
    t = np.array(colorsys.hsv_to_rgb(i / 60, 0.75, 1.0)) * 255
    fr.append(to_img(frame(PRISM, t, Tb), box))
save_anim('prismatic_pack', fr, [100] * 60)


# ------------------------------------------------------------------ Stormcaller: FxColors.lightning(seed 0)
M = (1 << 64) - 1


def s64(x):
    x &= M
    return x - (1 << 64) if x >> 63 else x


def lightning(now, seed=0):
    now += seed * 7919
    window = now // 2500
    h = s64(window * -7046029254386353131 + seed)
    h ^= (h & M) >> 31; h = s64(h)
    h = s64(h * -4658895280553007687)
    h ^= (h & M) >> 29; h = s64(h)
    if (h & 255) > 120:
        return 0.0
    t = (now % 2500) - (((h & M) >> 8) & 1023)
    if t < 0: return 0.0
    if t < 70: return 1.0
    if t < 130: return 0.25
    if t < 210: return 0.9
    return 0.9 * (1.0 - (t - 210) / 290.0) if t < 500 else 0.0


def mix(a, b, f):
    return np.array([int(x + (y - x) * f) for x, y in zip(rgb(a), rgb(b))], float)


# pick 4 windows (10 s) with 2 or 3 flashes, starting at a window boundary so the loop is seamless
start = None
for w in range(1_000_000, 1_000_400):
    flashes = sum(any(lightning((w + i) * 2500 + ms) > 0 for ms in range(0, 2500, 10)) for i in range(4))
    if flashes in (2, 3) and lightning(w * 2500) == 0 and lightning((w + 4) * 2500 - 10) == 0:
        start = w * 2500; break
vals = [lightning(start + ms) for ms in range(0, 10000, 10)]
fr, dur, prev, run = [], [], None, 0
for i, v in enumerate(vals + [None]):
    # hold a value while it doesn't change; in the fade, step every 30 ms
    if v is not None and prev is not None and (v == prev or (0 < v < 0.9 and run < 30 and 0 < prev < 0.9)):
        run += 10; continue
    if prev is not None:
        fr.append(to_img(frame(STORMP, mix(STORM[0], 0xCFEBFF, prev), mix(STORM[1], 0xFFFFFF, prev)), box)); dur.append(run)
    prev, run = v, 10
save_anim('stormcaller_pack', fr, dur)
