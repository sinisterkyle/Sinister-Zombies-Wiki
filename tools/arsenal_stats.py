#!/usr/bin/env python3
"""Read Marbled's Arsenal (and Sinister Armory) item stats from decompiled sources (Vineflower output)
and write data/arsenal.json. Usage: arsenal_stats.py <decompiled arsenal dir> <decompiled api dir> [<decompiled sinisterarmory dir>]"""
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
if len(sys.argv) > 3:
    # Sinister Armory: one ArmorTier enum (defense listed helmet, chest, legs, boots) shared by every ArmorSet
    sd = os.path.join(sys.argv[3], 'xky9kx/sinisterarmory/item')
    tier = open(os.path.join(sd, 'ArmorTier.java')).read()
    m = re.search(r'MILITARY\("military", (\d+), new int\[\]\{(\d+), (\d+), (\d+), (\d+)\}, \d+, ([\d.]+)F, ([\d.]+)F', tier)
    mult = int(m.group(1)); dfn = dict(zip(['helmet', 'chestplate', 'leggings', 'boots'], map(int, m.group(2, 3, 4, 5))))
    tough, kb = float(m.group(6)), float(m.group(7))
    base = dict(zip(['boots', 'leggings', 'chestplate', 'helmet'], map(int, re.search(r'BASE_DURABILITY = new int\[\]\{(\d+), (\d+), (\d+), (\d+)\}', tier).groups())))
    for sid, glow, epic in re.findall(r'\w+\("(\w+)", ArmorTier\.MILITARY, (true|false)(?:, (true|false))?\)', open(os.path.join(sd, 'ArmorSet.java')).read()):
        for slot in ('helmet', 'chestplate', 'leggings', 'boots'):
            items[f'sinisterarmory:{sid}_{slot}'] = {'class': 'TacticalArmorItem', 'kind': 'armor', 'slot': slot, 'material': 'sinisterarmory:military',
                'set': sid, 'glow': glow == 'true', 'epic': epic == 'true', 'armor': dfn[slot], 'toughness': tough, 'knockback_resistance': kb,
                'durability': base[slot] * mult}

    def material(cls):
        t = open(os.path.join(sd, cls + '.java')).read()
        return {'durability': int(re.search(r'm_266425_\(Type type\) \{\s*return (\d+);', t).group(1)),
                'armor': int(re.search(r'Type\.HELMET \? (\d+) : 0', t).group(1)),
                'toughness': float(re.search(r'm_6651_\(\) \{\s*return ([\d.]+)F;', t).group(1)),
                'knockback_resistance': float(re.search(r'm_6649_\(\) \{\s*return ([\d.]+)F;', t).group(1))}
    gm, nm = material('GoggleMaterial'), material('NvgMaterial')
    # goggles (night vision while worn) and gas masks (block Poison) share one helmet-slot material
    for style, glow, epic in re.findall(r'\w+\("(\w+)", (true|false), (true|false)\)', open(os.path.join(sd, 'GoggleStyle.java')).read()):
        items[f'sinisterarmory:{style}_goggles'] = dict(gm, **{'class': 'GogglesItem', 'kind': 'armor', 'subkind': 'goggles', 'slot': 'helmet',
            'material': 'sinisterarmory:goggles', 'glow': glow == 'true', 'epic': epic == 'true', 'effects': ['night_vision']})
    for style, glow, epic in re.findall(r'\w+\("(\w+)", (true|false), (true|false)\)', open(os.path.join(sd, 'MaskStyle.java')).read()):
        items[f'sinisterarmory:{style}'] = dict(gm, **{'class': 'GasMaskItem', 'kind': 'armor', 'subkind': 'mask', 'slot': 'helmet',
            'material': 'sinisterarmory:goggles', 'glow': glow == 'true', 'epic': epic == 'true', 'blocks': ['poison']})
    items['sinisterarmory:night_vision_goggles'] = dict(nm, **{'class': 'NightVisionGogglesItem', 'kind': 'armor', 'subkind': 'nvg', 'slot': 'helmet',
        'material': 'sinisterarmory:night_vision', 'epic': True, 'fireproof': True, 'effects': ['night_vision', 'haste:2', 'strength:1']})
    reg = re.sub(r'\s+', ' ', open(os.path.join(sd, 'ModItems.java')).read())
    for sid, props in re.findall(r'ITEMS\.register\("(\w+_shield)", \(\) -> new SinisterShieldItem\(new Properties\(\)(.*?)\)\);', reg):
        items[f'sinisterarmory:{sid}'] = {'class': 'SinisterShieldItem', 'kind': 'shield', 'durability': int(re.search(r'm_41503_\((\d+)\)', props).group(1)),
            'epic': 'EPIC' in props, 'fireproof': 'm_41486_' in props, 'repair': 'forge:ingots/steel'}
    # K-Turrets drones (only registered when K-Turrets is installed): each is a reskin of a K-Turrets drone type
    kt = os.path.join(os.path.dirname(sd), 'compat/kturrets')
    base_of = {}
    for f in ('VoidDrone', 'ReconDrone', 'AshwingDrone', 'CakeDrone'):
        base_of[f] = re.search(r'extends (\w+)', open(os.path.join(kt, f + '.java')).read()).group(1)
    ktsrc = re.sub(r'\s+', ' ', open(os.path.join(kt, 'KTCompat.java')).read())
    for iid, ent, rarity in re.findall(r'ITEMS\.register\( "(\w+_drone_item)", \(\) -> new ContainerItem\((\w+), \d+, \d+, new Properties\(\)\.m_41497_\(Rarity\.(\w+)\)', ktsrc):
        cls = ''.join(w.capitalize() for w in ent.lower().split('_'))
        items[f'sinisterarmory:{iid}'] = {'class': 'ContainerItem', 'kind': 'drone', 'entity': 'sinisterarmory:' + ent.lower(),
            'based_on': base_of[cls], 'rarity': rarity.lower(),
            # the entity is built with K-Turrets' own drone type, so it gets K-Turrets' drone attributes: turret health x0.83,
            # armor x0.34, range -5 (pack config: 60 health, 3 armor, 32 range); 49.8 health confirmed in game
            'health': 49.8, 'armor': 1.0, 'range': 27}
    # Sophisticated Backpacks skins: every skin in Iron / Gold / Diamond / Netherite, special skins Netherite only
    sb = os.path.join(os.path.dirname(sd), 'compat/sb')
    for sid, special, eff, cloth, border in re.findall(r'\w+\("(\w+)", (true|false), BackpackSkin\.Effect\.(\w+), (\d+), (\d+)\)', open(os.path.join(sb, 'BackpackSkin.java')).read()):
        tiers = ['netherite'] if special == 'true' else ['iron', 'gold', 'diamond', 'netherite']
        for t in tiers:
            iid = sid if (t == 'iron' or special == 'true') else f'{sid}_{t}'
            items[f'sinisterarmory:{iid}'] = {'class': 'SinisterBackpackItem', 'kind': 'backpack', 'skin': sid, 'tier': t, 'special': special == 'true',
                'effect': eff.lower(), 'cloth': int(cloth), 'border': int(border), 'fireproof': special == 'true' or t == 'netherite'}
json.dump({'materials': mats, 'items': items}, open(os.path.join(ROOT, 'data', 'arsenal.json'), 'w'), indent=1)
print(len(mats), 'materials', len(items), 'items')
for k, v in items.items():
    if v['kind'] not in ('armor', 'backpack'): print(k, v)
