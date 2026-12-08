#!/usr/bin/env python3
"""Read Marbled's Arsenal item stats from the decompiled ModItems/ArmorMaterialsMAPI sources (Vineflower output)
and write data/arsenal.json. Usage: arsenal_stats.py <decompiled arsenal dir> <decompiled api dir>"""
import re, json, sys, os
ars, api = sys.argv[1], sys.argv[2]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
mat_src = open(os.path.join(api, 'marblednull/marbledsapi/custom/ArmorMaterialsMAPI.java')).read()
mats = {}
for m in re.finditer(r'(\w+)\("(\w+)", (\d+), \(EnumMap<Type, Integer>\)Util\.\w+\(new EnumMap\(Type\.class\), \w+ -> \{(.*?)\}\), (\d+), SoundEvents\.\w+, ([\d.]+)F, ([\d.]+)F', mat_src, re.S):
    enum, _, dur, body, ench, tough, kb = m.groups()
    prot = {t.lower(): int(v) for t, v in re.findall(r'Type\.(\w+), (\d+)\)', body)}
    mats[enum] = {'durability_mult': int(dur), 'protection': prot, 'toughness': float(tough), 'knockback_resistance': float(kb)}
BASE = {'helmet': 11, 'chestplate': 16, 'leggings': 15, 'boots': 13}
src = re.sub(r'\s+', ' ', open(os.path.join(ars, 'marblednull/marbledsarsenal/init/ModItems.java')).read())
items = {}
for m in re.finditer(r'ITEMS\.register\( ?"(\w+)", \(\) -> new (\w+)\((.*?)\) ?\);', src):
    iid, cls, args = m.groups()
    d = {'class': cls}
    a = re.match(r'ArmorMaterialsMAPI\.(\w+), Type\.(\w+)', args)
    if a:
        mat, slot = a.group(1), a.group(2).lower()
        M = mats[mat]
        d.update(kind='armor', slot=slot, material=mat, armor=M['protection'].get(slot, 0), toughness=M['toughness'],
                 knockback_resistance=M['knockback_resistance'], durability=M['durability_mult'] * BASE[slot])
    w = re.match(r'Tiers\.(\w+), ([\d.]+)F?, (-?[\d.]+)F, new Properties\(\)\.\w+\((\d+)\)', args)
    if w and cls in ('SwordItem', 'AxeItem'):
        bonus = float(w.group(2)); speed = float(w.group(3))
        # vanilla iron tier: +2 attack damage; players have 1 base damage and 4 base attack speed
        d.update(kind='weapon', damage=1 + 2 + bonus, attack_speed=round(4 + speed, 2), durability=int(w.group(4)), tool=cls)
    dur = re.search(r'\.\w+\((\d+)\)', args)
    if cls not in ('SwordItem', 'AxeItem') and 'kind' not in d:
        d['kind'] = 'other'
        if dur: d['durability'] = int(dur.group(1))
    items['marbledsarsenal:' + iid] = d
wa = os.path.join(os.environ.get('JARS_DIR', '/home/claude/jars'), 'marbledsarsenal/data/marbledsarsenal/weapon_attributes')
for f in sorted(os.listdir(wa)) if os.path.isdir(wa) else []:
    k = 'marbledsarsenal:' + f[:-5]
    if k in items:
        items[k]['bettercombat'] = json.load(open(os.path.join(wa, f)))['parent'].split(':')[1]
json.dump({'materials': mats, 'items': items}, open(os.path.join(ROOT, 'data', 'arsenal.json'), 'w'), indent=1)
print(len(mats), 'materials', len(items), 'items')
for k, v in items.items():
    if v['kind'] != 'armor': print(k, v)
