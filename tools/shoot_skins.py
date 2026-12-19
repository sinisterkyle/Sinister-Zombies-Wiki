#!/usr/bin/env python3
"""Render each alternate Mutant Zombie skin from Tissou's Mutants Addon Pack in game.
A folder resource pack (zz_variant, loaded above the TZP pack) holds mutantmonsters:textures/entity/mutant_zombie.png;
for every skin N the script copies mutant_zombieN.png into it, reloads resources with F3+T and photographs the
mob exactly like shoot_mobs.py. Usage: shoot_skins.py <tzp unzipped dir> <first> <last>"""
import sys, os, time, shutil, re
sys.path.insert(0, os.path.dirname(__file__))
import shoot_mobs as S
from Xlib import X as XX, XK
from Xlib.ext import xtest
X = S.X
PACK = '/home/claude/mc/resourcepacks/zz_variant/assets/mutantmonsters/textures/entity/mutant_zombie.png'
LOG = '/home/claude/mc/logs/latest.log'
def f3t():
    d = X.d
    f3 = d.keysym_to_keycode(XK.string_to_keysym('F3')); t = d.keysym_to_keycode(XK.string_to_keysym('t'))
    xtest.fake_input(d, XX.KeyPress, f3); d.sync(); time.sleep(0.1)
    xtest.fake_input(d, XX.KeyPress, t); d.sync(); time.sleep(0.1)
    xtest.fake_input(d, XX.KeyRelease, t); d.sync(); time.sleep(0.05)
    xtest.fake_input(d, XX.KeyRelease, f3); d.sync()

def reload_done(before):
    # wait for a new "Reloading ResourceManager" line, then for the log to go quiet
    t0 = time.time()
    while time.time() - t0 < 240:
        txt = open(LOG, errors='ignore').read()
        if txt.count('Reloading ResourceManager') > before:
            break
        time.sleep(1)
    last = os.path.getsize(LOG); quiet = 0
    while quiet < 8 and time.time() - t0 < 300:
        time.sleep(1)
        sz = os.path.getsize(LOG)
        quiet = quiet + 1 if sz == last else 0
        last = sz

def main():
  for n in range(int(sys.argv[2]), int(sys.argv[3]) + 1):
    src_dir = os.path.join(sys.argv[1], 'assets/minecraft/optifine/random/entity')
    shutil.copy(os.path.join(src_dir, f'mutant_zombie{n}.png'), PACK)
    before = open(LOG, errors='ignore').read().count('Reloading ResourceManager')
    f3t(); reload_done(before); time.sleep(3)
    S.capture('mutantmonsters:mutant_zombie', 3.2, 1.8, f'rp_mutant_zombie_skin{n}', extent=4.4)
    print('skin', n, 'done', flush=True)


if __name__ == '__main__':
    main()
