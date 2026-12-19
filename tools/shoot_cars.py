#!/usr/bin/env python3
"""Photograph Ultimate Car Mod cars. A car is an entity whose parts are an inventory, which doesn't fit in a
256-character chat command, so each car is a function in the world's 'wikicars' datapack
(saves/wiki/datapacks/wikicars/data/wiki/functions/<name>.mcfunction, a /summon car:car with its parts list).
Usage: shoot_cars.py name[:extent[:height]] ...   (SHOTS_DIR as for shoot_mobs.py)"""
import sys, os, math, time
sys.path.insert(0, os.path.dirname(__file__))
import shoot_mobs as S
X = S.X
for arg in sys.argv[1:]:
    name, *rest = arg.split(':')
    E = float(rest[0]) if rest else 4.0
    h = float(rest[1]) if len(rest) > 1 else 1.6
    pitch = 18.0; d = E * 3.2; p = math.radians(pitch)
    mx, my = 0.5, -60.0; mz = 5.0 + d * math.cos(p)
    X.cmd('/kill @e[type=!player]'); time.sleep(1.2); X.cmd('/kill @e[type=!player]')
    X.cmd(f'/tp @s {mx} {my + h / 2 + d * math.sin(p) - 1.62:.3f} {mz - d * math.cos(p):.3f} 0 {pitch}'); time.sleep(1.5)
    X.shot(f'{S.OUT}/raw/car_{name}_plate.png')
    X.cmd(f'/execute positioned {mx} {my} {mz:.3f} run function wiki:{name}'); time.sleep(3.0)
    X.shot(f'{S.OUT}/raw/car_{name}.png')
    S.cutout(f'car_{name}')
X.cmd('/kill @e[type=!player]')
