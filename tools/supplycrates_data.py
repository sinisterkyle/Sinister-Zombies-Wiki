#!/usr/bin/env python3
"""data/supplycrates.json from the pack's Supply Drops & Radio Tower config (config/supplycrates/).
Item stacks with NBT (TaCZ guns and ammo, potions) are given the wiki item id that shows them, and every item id
used is added to data/extra_items.json so build_data.py gives it a name and an icon.

Usage: supplycrates_data.py <pack config/supplycrates folder>"""
import sys, os, json, re

SRC = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'data')
POTIONS = {'strong_healing': 'Healing II', 'healing': 'Healing', 'long_regeneration': 'Regeneration (long)',
           'regeneration': 'Regeneration', 'strong_regeneration': 'Regeneration II'}


def load(name):
    with open(os.path.join(SRC, name), encoding='utf-8') as f:
        return json.load(f)


def wiki_id(item_id, nbt):
    """The wiki item that shows this stack, and a label suffix for NBT the icon can't show."""
    nbt = nbt or ''
    m = re.search(r'GunId:"tacz:([^"]+)"', nbt)
    if m:
        return f'tacz:gun/{m.group(1)}', ''
    m = re.search(r'AmmoId:"tacz:([^"]+)"', nbt)
    if m:
        return f'tacz:ammo/{m.group(1)}', ''
    m = re.search(r'Potion:"minecraft:([^"]+)"', nbt)
    if m:
        kind = {'minecraft:potion': 'Potion', 'minecraft:splash_potion': 'Splash Potion'}.get(item_id, 'Potion')
        return item_id, f'{kind} of {POTIONS.get(m.group(1), m.group(1))}'
    return item_id, ''


cfg = load('supplycrates_config.json')
catalog = load('catalog.json')['airdrop_catalog']
loot = load('loot.json')
waves = load('waves.json')
recipes = load('recipes.json')['recipes']

used = set()


def stack(e, extra=()):
    iid, label = wiki_id(e['item_id'], e.get('nbt'))
    used.add(iid)
    out = {'id': iid}
    if label:
        out['label'] = label
    for k in extra:
        if k in e:
            out[k] = e[k]
    return out


out = {
    'config': cfg,
    'catalog': {k: v for k, v in catalog.items() if k != 'entries'},
    'catalog_entries': [dict(stack(e), name=e['display_name'], category=e['category'], points=e['points'],
                             per_unit=e['amount_per_unit'], max_units=e['max_units']) for e in catalog['entries']],
    'loot': {k: [stack(e, ('min_count', 'max_count', 'chance')) for e in v]
             for k, v in loot.items() if isinstance(v, list)},
    'waves': waves['locked_airdrop'],
    'medical_waves': waves.get('medical_drop', []),
    'recipes': recipes,
}
for w in out['waves']:
    for z in w['zombie_types']:
        used.add(z['entity_id'])
with open(os.path.join(DATA, 'supplycrates.json'), 'w', encoding='utf-8') as f:
    json.dump(out, f, indent=1, ensure_ascii=False)

extra_path = os.path.join(DATA, 'extra_items.json')
extra = json.load(open(extra_path)) if os.path.exists(extra_path) else []
items = sorted(set(extra) | {i for i in used if not i.startswith('minecraft:') or ':' in i} - {z['entity_id'] for w in out['waves'] for z in w['zombie_types']})
with open(extra_path, 'w') as f:
    json.dump(items, f, indent=1)
print(len(out['catalog_entries']), 'catalog entries;', {k: len(v) for k, v in out['loot'].items()}, 'loot;', len(out['waves']), 'waves;',
      len(items) - len(extra), 'item ids added')
