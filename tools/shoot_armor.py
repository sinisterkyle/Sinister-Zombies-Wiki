#!/usr/bin/env python3
"""Photograph armor sets on an invisible armor stand (same studio and cut-out as shoot_mobs.py).
Chat commands are limited to 256 characters, so the armor is put on with /item replace after summoning.
Usage: shoot_armor.py jobs.json  (each job: name, slots {head,chest,legs,feet: item id})"""
import sys, json, time, math
sys.path.insert(0, __import__('os').path.dirname(__file__))
import shoot_mobs as S
X = S.X
for j in json.load(open(sys.argv[1])):
    h, pitch, yaw = 2.0, 15.0, j.get('yaw', 145)
    E = j.get('extent', 2.6); d = E * 3.2; p = math.radians(pitch)
    mx, my = 0.5, -60.0; mz = 5.0 + d * math.cos(p)
    eye_y = my + h / 2 + d * math.sin(p); cam_z = mz - d * math.cos(p)
    X.cmd('/kill @e[type=!player]'); time.sleep(1.2); X.cmd('/kill @e[type=!player]')
    X.cmd(f'/tp @s {mx} {eye_y-1.62:.3f} {cam_z:.3f} 0 {pitch}'); time.sleep(1.5)
    X.shot(f'{S.OUT}/raw/{j["name"]}_plate.png')
    X.cmd(f'/summon armor_stand {mx} {my} {mz:.3f} {{Invisible:1b,NoGravity:1b,Rotation:[{yaw}f,0f]}}'); time.sleep(0.8)
    for slot, item in j['slots'].items():
        X.cmd(f'/item replace entity @e[type=armor_stand,limit=1] armor.{slot} with {item}'); time.sleep(0.6)
    time.sleep(1.5)
    X.shot(f'{S.OUT}/raw/{j["name"]}.png')
    S.cutout(j['name'])
X.cmd('/kill @e[type=!player]')
