#!/usr/bin/env python3
"""Photograph the zombie, husk and drowned models once per 'pass' with special textures, so that any skin from a
resource pack can be put on the in-game render afterwards (tools/compose_zombie_skins.py):
  *_uv    every texel stores its own (u, v) as color  -> which texel ends up on which screen pixel
  *_white every texel is white                        -> the game's lighting/shading for each pixel
Passes are split per layer (base, hat, drowned outer layer) because a skin's transparent hat texels show the base.
The textures go into the zz_variant folder pack and the game's resources are reloaded (F3+T) for every pass.
With 'real <zombieN> <huskN> <drownedN>' it instead renders real skins from the TZP pack, to check the method.
Usage: shoot_zombie_uv.py <unzipped TZP zombie pack> [real z h d]"""
import sys, os, time, shutil
sys.path.insert(0, os.path.dirname(__file__))
import shoot_mobs as S
from shoot_skins import f3t, reload_done, LOG
from PIL import Image

TZP = sys.argv[1]
TEX = '/home/claude/mc/resourcepacks/zz_variant/assets/minecraft/textures/entity/zombie'
os.makedirs(TEX, exist_ok=True)
HAT = (32, 0, 64, 16)            # head overlay ("hat") area of a 64x64 humanoid texture
NBT = 'HandItems:[{},{}],ArmorItems:[{},{},{},{}],IsBaby:0b,LeftHanded:0b'
MOBS = {'zombie': 'minecraft:zombie', 'husk': 'minecraft:husk', 'drowned': 'minecraft:drowned'}


def tex(kind, region):
    """kind uv|white|clear; region base|hat|all"""
    im = Image.new('RGBA', (64, 64), (0, 0, 0, 0))
    px = im.load()
    for v in range(64):
        for u in range(64):
            in_hat = HAT[0] <= u < HAT[2] and HAT[1] <= v < HAT[3]
            on = region == 'all' or (region == 'hat') == in_hat
            if kind == 'clear' or not on:
                continue
            px[u, v] = (u * 4 + 2, v * 4 + 2, 252, 255) if kind == 'uv' else (255, 255, 255, 255)
    return im


def run_pass(name, textures, mobs):
    for fn, im in textures.items():
        (im if isinstance(im, Image.Image) else Image.open(im)).save(os.path.join(TEX, fn))
    before = open(LOG, errors='ignore').read().count('Reloading ResourceManager')
    f3t(); reload_done(before); time.sleep(3)
    for m in mobs:
        S.capture(MOBS[m], 1.95, 0.6, f'{name}_{m}', extent=2.6425, nbt=NBT)
        print(name, m, 'done', flush=True)


if len(sys.argv) > 2 and sys.argv[2] == 'real':
    z, h, d = sys.argv[3:6]
    R = os.path.join(TZP, 'assets/minecraft/optifine/random/entity/zombie')
    run_pass(f'real_{z}_{h}_{d}', {'zombie.png': f'{R}/zombie{z}.png', 'husk.png': f'{R}/husk{h}.png', 'drowned.png': f'{R}/drowned{d}.png',
             'drowned_outer_layer.png': os.path.join(TZP, 'assets/minecraft/textures/entity/zombie/drowned_outer_layer.png')}, list(MOBS))
else:
    clear = tex('clear', 'all')
    for kind in ('uv', 'white'):
        for region in ('base', 'hat'):
            t = tex(kind, region)
            run_pass(f'{region}_{kind}', {'zombie.png': t, 'husk.png': t, 'drowned.png': t, 'drowned_outer_layer.png': clear}, list(MOBS))
        run_pass(f'outer_{kind}', {'zombie.png': clear, 'husk.png': clear, 'drowned.png': clear,
                                   'drowned_outer_layer.png': tex(kind, 'all')}, ['drowned'])
