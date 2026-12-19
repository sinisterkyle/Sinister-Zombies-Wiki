#!/usr/bin/env python3
"""Extract player-facing facts from the Sinister Zombies pack folder (CurseForge instance) into data/pack.json:
custom mob drops (In Control! loot.json), the starter kit, and XP changes.
Usage: pack_data.py <path to the SinisterZombies instance folder>"""
import json, os, re, sys
inst = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg = os.path.join(inst, 'config')

def item_id(raw):
    """'tacz:ammo{AmmoId:"tacz:9mm"}' -> ('tacz:ammo/9mm', extra label)"""
    m = re.match(r'([\w:]+)(\{.*\})?$', raw.strip())
    iid, nbt = m.group(1), m.group(2) or ''
    label = ''
    for key, kind in (('GunId', 'gun'), ('AmmoId', 'ammo'), ('AttachmentId', 'attachment')):
        k = re.search(key + r':\\?"([\w:]+)\\?"', nbt)
        if k:
            return f'tacz:{kind}/{k.group(1).split(":")[1]}', ''
    e = re.search(r'id:\\?"([\w:]+)\\?",lvl:(\d+)', nbt)
    if e:
        label = f'{e.group(1).split(":")[1].replace("_", " ").title()} {e.group(2)}'
    return iid, label

drops = []
for r in json.load(open(os.path.join(cfg, 'incontrol/loot.json'))):
    mobs = r['mob'] if isinstance(r['mob'], list) else [r['mob']]
    if 'remove' in r:
        drops.append({'mobs': mobs, 'remove': r['remove']})
        continue
    iid, label = item_id(r['item'])
    drops.append({'mobs': mobs, 'item': iid, 'label': label, 'chance': r.get('random', 1.0),
                  'count': str(r.get('itemcount', '1')), 'player_only': bool(r.get('player'))})

kit = {}
for line in open(os.path.join(cfg, 'starterkit/starterkit.txt')):
    m = re.match(r"'(\w+)' : '(.*)',?$", line.strip())
    if m and m.group(2):
        nbt = m.group(2)
        iid = re.search(r'id:"([\w:]+)"', nbt).group(1)
        cnt = int(re.search(r'Count:(\d+)b', nbt).group(1))
        gid = re.search(r'GunId:"([\w:]+)"', nbt)
        aid = re.search(r'AmmoId:"([\w:]+)"', nbt)
        if gid: iid = 'tacz:gun/' + gid.group(1).split(':')[1]
        if aid: iid = 'tacz:ammo/' + aid.group(1).split(':')[1]
        kit[m.group(1)] = {'item': iid, 'count': cnt}

xp = json.load(open(os.path.join(cfg, 'incontrol/experience.json')))
json.dump({'drops': drops, 'starter_kit': kit, 'experience': xp}, open(os.path.join(ROOT, 'data', 'pack.json'), 'w'), indent=1)
print(len(drops), 'drop rules,', len(kit), 'kit slots')
