#!/usr/bin/env python3
"""
Build the wiki's item / recipe data from the real mod JARs.

This is a maintainer tool. It is NOT needed to build the website; the website
only needs the generated files in data/ and docs/assets/icons/.

Inputs (paths set below or via environment variables):
  JARS_DIR     extracted mod JARs:   <JARS_DIR>/<modid>/{assets,data}
               plus vanilla client data (<JARS_DIR>/vanilla) and Forge (<JARS_DIR>/forge)
  ICONS_DIR    output of the Icon Exporter mod (/iconexporter export 128) run inside
               the real Minecraft 1.20.1 + Forge client with the pack's mods installed

Outputs:
  data/items.json      every item/block/fluid the wiki can show: name, mod, icon path
  data/recipes.json    every recipe from the documented mods, normalized
  docs/assets/icons/   64x64 icons (box-downscaled 2x from the 128px in-game renders)

Nothing here invents data: recipes are read from data/<modid>/recipes/*.json,
names from assets/<modid>/lang/en_us.json and icons from in-game renders.
"""
import json, os, re, sys, glob
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JARS = os.environ.get('JARS_DIR', '/home/claude/jars')
ICONS = os.environ.get('ICONS_DIR', '/home/claude/mc/icon-exports-x128')
OUT_DATA = os.path.join(ROOT, 'data')
OUT_ICONS = os.path.join(ROOT, 'docs', 'assets', 'icons')

DOC_MODS = ['petmod', 'bankaimc', 'create', 'sereneseasons', 'tacz', 'alexsmobs', 'marbledsapi', 'marbledsarsenal', 'sinisterarmory', 'cure_inc', 'car', 'supplycrates']          # mods whose recipes are documented
LOADED = {'minecraft', 'forge', 'create', 'flywheel', 'petmod', 'bankaimc', 'hordes', 'atlaslib', 'alexsmobs', 'citadel', 'sereneseasons', 'tacz', 'marbledsapi', 'marbledsarsenal', 'geckolib', 'sinisterarmory', 'k_turrets', 'satako', 'sophisticatedbackpacks', 'sophisticatedcore', 'cure_inc', 'car', 'supplycrates'}
SOURCES = ['vanilla', 'forge', 'create', 'petmod', 'bankaimc', 'hordes', 'alexsmobs', 'sereneseasons', 'tacz', 'marbledsapi', 'marbledsarsenal', 'sinisterarmory', 'k_turrets', 'sophisticatedbackpacks', 'sophisticatedcore', 'cure_inc', 'car', 'supplycrates']
TACZ_PACK = os.path.join(JARS, 'tacz', 'assets', 'tacz', 'custom', 'tacz_default_gun')

def load_json(p):
    with open(p, encoding='utf-8') as f:
        return json.load(f)

# ---------------------------------------------------------------- language
lang = {}
for src in SOURCES:
    for p in glob.glob(f'{JARS}/{src}/assets/*/lang/en_us.json'):
        try:
            lang.update(load_json(p))
        except Exception as e:
            print('lang fail', p, e)

NAME_OVERRIDES = {}
TACZ_LANG = {}
if os.path.exists(os.path.join(TACZ_PACK, 'assets/tacz/lang/en_us.json')):
    TACZ_LANG = {k: re.sub('\u00a7.', '', v).strip() for k, v in load_json(os.path.join(TACZ_PACK, 'assets/tacz/lang/en_us.json')).items()}
TACZ_KIND = {'gun': 'tacz.gun.{}.name', 'ammo': 'tacz.ammo.{}.name', 'attachment': 'tacz.attachment.{}.name'}
TACZ_NAMEKEY = {}   # the index files say which language key names each gun / ammo / attachment
for _kind, _dir in (('gun', 'guns'), ('ammo', 'ammo'), ('attachment', 'attachments')):
    for _p in glob.glob(os.path.join(TACZ_PACK, 'data', 'tacz', 'index', _dir, '*.json')):
        _m = re.search(r'"name"\s*:\s*"([^"]+)"', open(_p, encoding='utf-8').read())
        if _m:
            TACZ_NAMEKEY[f'tacz:{_kind}/' + os.path.basename(_p)[:-5]] = _m.group(1)
TACZ_SPECIAL = {'tacz:ammo_workbench': 'tacz.block.ammo_workbench.name', 'tacz:attachment_workbench': 'tacz.block.attachment_workbench.name'}

def name_of(item_id):
    if item_id.startswith('tacz:') and '/' in item_id:
        kind, rid = item_id[5:].split('/', 1)
        if kind in TACZ_KIND:
            return TACZ_LANG.get(TACZ_NAMEKEY.get(item_id, TACZ_KIND[kind].format(rid)))
        if kind == 'ammo_box':
            return lang.get('item.tacz.ammo_box.' + rid)
    if item_id in TACZ_SPECIAL:
        return TACZ_LANG.get(TACZ_SPECIAL[item_id]) or lang.get(TACZ_SPECIAL[item_id])
    ns, path = item_id.split(':', 1)
    m = re.match(r'(\w+)_upgrade_smithing_template$', path) if ns == 'minecraft' else None
    if m and f'upgrade.minecraft.{m.group(1)}_upgrade' in lang:
        return lang['item.minecraft.smithing_template'] + ' (' + lang[f'upgrade.minecraft.{m.group(1)}_upgrade'] + ')'
    for k in (f'item.{ns}.{path}', f'block.{ns}.{path}', f'fluid.{ns}.{path}', f'fluid_type.{ns}.{path}'):
        if k in lang:
            return lang[k]
    return None

# ---------------------------------------------------------------- icons
icon_files = {}
for f in os.listdir(ICONS):
    if not f.endswith('.png'):
        continue
    base = f[:-4]
    parts = base.split('__')
    if parts[0] == 'fluid':
        key = 'fluid:' + parts[1] + ':' + parts[2]
        icon_files.setdefault(key, f)
        continue
    key = parts[0] + ':' + parts[1]
    if parts[0] == 'tacz' and len(parts) > 2:
        nb = '__'.join(parts[2:])
        m = None
        for k in ('GunId', 'AmmoId', 'BlockId', 'AttachmentId'):   # guns can carry attachment NBT too
            m = m or re.search(r"(" + k + r")__'tacz__([a-z0-9_]+)'", nb)
        lv = re.search(r"\{Level__(\d)\}", nb)
        if m:
            kind = {'GunId': 'gun', 'AmmoId': 'ammo', 'AttachmentId': 'attachment', 'BlockId': None}[m.group(1)]
            key = f'tacz:{kind}/{m.group(2)}' if kind else f'tacz:{m.group(2)}'
        elif lv:
            key = 'tacz:ammo_box/' + ['iron', 'gold', 'diamond'][int(lv.group(1))]
        else:
            continue
        icon_files[key] = (f, 0)
        continue
    # prefer the plain render, then the undamaged render
    prio = 0 if len(parts) == 2 else (1 if parts[2] in ('{Damage__0}',) else 2)
    if key not in icon_files or prio < icon_files[key][1]:
        icon_files[key] = (f, prio)
icon_files = {k: (v[0] if isinstance(v, tuple) else v) for k, v in icon_files.items()}
registry = sorted(k for k in icon_files if not k.startswith('fluid:'))

used_icons = set()
def icon_rel(item_id):
    """Return docs-relative icon path for an item id (and remember to export it)."""
    if item_id not in icon_files:
        return None
    used_icons.add(item_id)
    if item_id.startswith('fluid:'):
        _, ns, path = item_id.split(':')
        return f'assets/icons/fluid/{ns}/{path}.png'
    ns, path = item_id.split(':')
    return f'assets/icons/{ns}/{path}.png'

# ---------------------------------------------------------------- tags
tags = {}
def add_tag(tag, values, replace=False):
    if replace or tag not in tags:
        tags[tag] = []
    for v in values:
        if isinstance(v, dict):
            if not v.get('required', True) and v['id'].lstrip('#').split(':')[0] not in LOADED:
                continue
            v = v['id']
        tags[tag].append(v)
for src in SOURCES:
    for p in glob.glob(f'{JARS}/{src}/data/*/tags/items/**/*.json', recursive=True):
        m = re.search(r'/data/([^/]+)/tags/items/(.+)\.json$', p)
        tag = m.group(1) + ':' + m.group(2)
        d = load_json(p)
        add_tag(tag, d.get('values', []), d.get('replace', False))

def resolve_tag(tag, seen=None):
    seen = seen or set()
    if tag in seen:
        return []
    seen.add(tag)
    out = []
    for v in tags.get(tag, []):
        if v.startswith('#'):
            out += resolve_tag(v[1:], seen)
        elif v in icon_files:          # only items that exist in this install
            out.append(v)
    seen_items, res = set(), []
    for x in out:
        if x not in seen_items:
            seen_items.add(x); res.append(x)
    return res

# ---------------------------------------------------------------- conditions
def cond_ok(conds):
    for c in conds or []:
        t = c.get('type')
        if t == 'forge:mod_loaded':
            if c['modid'] not in LOADED:
                return False
        elif t == 'forge:not':
            if cond_ok([c['value']]):
                return False
        elif t == 'forge:and':
            if not cond_ok(c['values']):
                return False
        elif t == 'forge:or':
            if not any(cond_ok([x]) for x in c['values']):
                return False
        elif t == 'forge:item_exists':
            if c['item'] not in icon_files:
                return False
        elif t == 'forge:tag_empty':
            if resolve_tag(c['tag']):
                return False
        elif t == 'forge:true':
            pass
        elif t == 'forge:false':
            return False
        else:
            # Unknown condition type: be conservative and skip the recipe
            return False
    return True

# ---------------------------------------------------------------- ingredients
unresolved = []
def ingredient(raw):
    """Normalize an ingredient into {'items': [...], 'tag': str|None, 'count': n}."""
    if raw is None:
        return None
    if isinstance(raw, list):           # list = any of these
        items, tagname = [], None
        for r in raw:
            sub = ingredient(r)
            if sub:
                items += sub['items']
                tagname = tagname or sub.get('tag')
        return {'items': items, 'tag': tagname if len(raw) == 1 else None, 'count': 1}
    if 'fluid' in raw or 'fluidTag' in raw:
        if 'fluid' in raw:
            fid = raw['fluid']
            items = ['fluid:' + fid] if ('fluid:' + fid) in icon_files else []
            return {'fluid': fid, 'items': items, 'amount': raw.get('amount', 0), 'nbt': raw.get('nbt')}
        ft = raw['fluidTag']
        # Map fluid tags to known fluids (forge:milk etc.)
        guess = {'forge:milk': 'minecraft:milk', 'minecraft:water': 'minecraft:water', 'minecraft:lava': 'minecraft:lava',
                 'forge:honey': 'create:honey', 'forge:chocolate': 'create:chocolate', 'forge:tea': 'create:tea'}.get(ft)
        items = ['fluid:' + guess] if guess and ('fluid:' + guess) in icon_files else []
        return {'fluid_tag': ft, 'items': items, 'amount': raw.get('amount', 0)}
    count = raw.get('count', 1)
    if 'item' in raw:
        it = raw['item']
        if it == 'tacz:ammo_box':   # any ammo box (the level lives in NBT)
            return {'items': ['tacz:ammo_box/iron', 'tacz:ammo_box/gold', 'tacz:ammo_box/diamond'], 'tag': None, 'count': count}
        if it not in icon_files:
            unresolved.append(it)
        return {'items': [it], 'tag': None, 'count': count, 'nbt': raw.get('nbt')}
    if 'tag' in raw:
        t = raw['tag']
        items = resolve_tag(t)
        if not items:
            unresolved.append('#' + t)
        return {'items': items, 'tag': t, 'count': count}
    if raw.get('type') == 'forge:nbt' or 'nbt' in raw:
        return {'items': [raw['item']], 'tag': None, 'count': count, 'nbt': raw.get('nbt')}
    print('?? ingredient', raw)
    return None

def result(raw):
    if isinstance(raw, str):
        return {'items': [raw], 'count': 1}
    if 'fluid' in raw:
        return {'fluid': raw['fluid'], 'items': ['fluid:' + raw['fluid']] if 'fluid:' + raw['fluid'] in icon_files else [],
                'amount': raw.get('amount', 0)}
    it = raw['item']
    nbt = raw.get('nbt') or {}
    if isinstance(nbt, dict) and it.startswith('tacz:'):
        if 'BlockId' in nbt:
            it = nbt['BlockId']
        elif 'Level' in nbt:
            it = 'tacz:ammo_box/' + ['iron', 'gold', 'diamond'][nbt['Level']]
    raw = dict(raw, item=it)
    d = {'items': [raw['item']], 'count': raw.get('count', 1)}
    if 'chance' in raw:
        d['chance'] = raw['chance']
    if raw['item'] not in icon_files:
        unresolved.append(raw['item'])
    return d

# ---------------------------------------------------------------- recipes
def parse_recipe(rid, d):
    t = d.get('type')
    r = {'id': rid, 'type': t}
    if t in ('minecraft:crafting_shaped', 'create:mechanical_crafting', 'sophisticatedbackpacks:backpack_upgrade'):
        pat = d['pattern']
        key = {k: ingredient(v) for k, v in d['key'].items()}
        w = max(len(row) for row in pat)
        r['grid'] = [[(key.get(ch) if ch != ' ' else None) for ch in row.ljust(w)] for row in pat]
        r['width'], r['height'] = w, len(pat)
        r['output'] = result(d['result'])
        if t == 'create:mechanical_crafting':
            r['mirrored'] = d.get('acceptMirrored', True)
        if t == 'sophisticatedbackpacks:backpack_upgrade':
            # an ordinary shaped recipe that carries the backpack's contents and upgrades over to the result
            r['type'] = 'minecraft:crafting_shaped'
            r['keeps_contents'] = True
    elif t == 'minecraft:crafting_shapeless':
        r['ingredients'] = [ingredient(x) for x in d['ingredients']]
        r['output'] = result(d['result'])
    elif t in ('minecraft:smelting', 'minecraft:blasting', 'minecraft:smoking', 'minecraft:campfire_cooking'):
        r['ingredients'] = [ingredient(d['ingredient'])]
        r['output'] = result(d['result'])
        r['time'] = d.get('cookingtime', {'minecraft:smelting': 200}.get(t, 100))
        r['xp'] = d.get('experience', 0)
    elif t == 'minecraft:stonecutting':
        r['ingredients'] = [ingredient(d['ingredient'])]
        r['output'] = {'items': [d['result']], 'count': d.get('count', 1)}
    elif t in ('minecraft:smithing_transform', 'sophisticatedbackpacks:smithing_backpack_upgrade'):
        r['template'] = ingredient(d['template']); r['base'] = ingredient(d['base']); r['addition'] = ingredient(d['addition'])
        r['output'] = result(d['result'])
        if t != 'minecraft:smithing_transform':
            r['type'] = 'minecraft:smithing_transform'
            r['keeps_contents'] = True
    elif t == 'create:sequenced_assembly':
        r['ingredients'] = [ingredient(d['ingredient'])]
        r['transitional'] = d['transitionalItem']['item']
        r['loops'] = d.get('loops', 1)
        r['steps'] = []
        for s in d['sequence']:
            st = s['type']
            extra = [ingredient(x) for x in s.get('ingredients', [])[1:]]
            res = s.get('results', [])
            r['steps'].append({'type': st, 'extra': extra})
        r['outputs'] = [result(x) for x in d['results']]
    elif t in ('car:oil_mill', 'car:blast_furnace'):
        # Ultimate Car Mod machines: one item in, one item out, plus a fixed fluid into the machine's tank
        # (the Oil Mill always makes Canola Oil, the Blast Furnace Methanol: TileEntityOilMill / TileEntityBlastFurnace)
        fluid = 'canola_oil' if t == 'car:oil_mill' else 'methanol'
        r['ingredients'] = [ingredient(d['ingredient'])]
        r['outputs'] = [result(d['result']), {'items': [f'fluid:car:{fluid}'], 'fluid': f'car:{fluid}', 'amount': d['fluidamount']}]
        r['time'] = d['duration']
        r['energy'] = d['energy']
    elif t == 'create:toolbox_dyeing':
        return None   # special recipe with no ingredients in JSON (toolbox + any dye), described in prose
    elif t.startswith('create:'):
        r['ingredients'] = [ingredient(x) for x in d.get('ingredients', [])]
        r['outputs'] = [result(x) for x in d.get('results', [])]
        if 'processingTime' in d:
            r['time'] = d['processingTime']
        if 'heatRequirement' in d:
            r['heat'] = d['heatRequirement']
        if d.get('keepHeldItem'):
            r['keepHeld'] = True
    else:
        return None
    return r

def has_empty_ingredient(r):
    ings = list(r.get('ingredients') or [])
    for row in r.get('grid') or []:
        ings += [c for c in row if c]
    for k in ('template', 'base', 'addition'):
        if r.get(k):
            ings.append(r[k])
    return any(i is not None and not i.get('items') and not i.get('fluid') and not i.get('fluid_tag') for i in ings)

recipes = []
for mod in DOC_MODS:
    for p in sorted(glob.glob(f'{JARS}/{mod}/data/{mod}/recipes/**/*.json', recursive=True)):
        rel = os.path.relpath(p, f'{JARS}/{mod}/data/{mod}/recipes')[:-5]
        d = load_json(p)
        if not cond_ok(d.get('conditions')):
            continue
        rid = f'{mod}:{rel}'
        if isinstance(d.get('type'), str) and ':' not in d['type']:
            d['type'] = 'minecraft:' + d['type']   # vanilla accepts un-namespaced types
        n_unres = len(unresolved)
        r = parse_recipe(rid, d)
        missing = [u for u in unresolved[n_unres:] if not u.startswith('#') and u.split(':')[0] in LOADED]
        if r and missing:
            # an item id that its own (loaded) mod never registers: the game rejects the whole recipe
            print('skip (refers to unregistered item, fails to load in game):', rid, missing)
            del unresolved[n_unres:]
            continue
        if r and has_empty_ingredient(r):
            print('skip (ingredient matches no item in this install):', rid)
            continue
        if r:
            r['mod'] = mod
            recipes.append(r)
        else:
            print('skip type', d.get('type'), rid)

# ---------------------------------------------------------------- TaCZ gun pack (JSON with comments)
def jsonc(path):
    t = open(path, encoding='utf-8').read()
    out, i, ins = [], 0, False
    while i < len(t):
        c = t[i]
        if ins:
            out.append(c)
            if c == '\\':
                out.append(t[i + 1]); i += 2; continue
            if c == '"':
                ins = False
        elif c == '"':
            ins = True; out.append(c)
        elif t.startswith('//', i):
            while i < len(t) and t[i] != '\n':
                i += 1
            continue
        elif t.startswith('/*', i):
            i = t.index('*/', i) + 2; continue
        else:
            out.append(c)
        i += 1
    return json.loads(re.sub(r',(\s*[}\]])', r'\1', ''.join(out)))

STATION = {'gun': 'tacz:gun_smith_table', 'ammo': 'tacz:ammo_workbench', 'attachment': 'tacz:attachment_workbench'}
tacz_guns, tacz_ammo, tacz_att = [], [], []
if os.path.isdir(TACZ_PACK):
    base = os.path.join(TACZ_PACK, 'data', 'tacz')
    for p in sorted(glob.glob(os.path.join(base, 'recipes', '*', '*.json'))):
        d = jsonc(p)
        res = d['result']
        rid = 'tacz:' + os.path.relpath(p, os.path.join(base, 'recipes'))[:-5]
        out_id = f"tacz:{res['type']}/{res['id'].split(':')[1]}"
        mats = []
        for m in d['materials']:
            ing = ingredient(m['item']); ing['count'] = m.get('count', 1); mats.append(ing)
        r = {'id': rid, 'type': 'tacz:workbench', 'mod': 'tacz', 'station': STATION[res['type']], 'group': res.get('group'),
             'ingredients': mats, 'output': {'items': [out_id], 'count': res.get('count', 1)}}
        if out_id not in icon_files:
            unresolved.append(out_id)
        if not has_empty_ingredient(r):
            recipes.append(r)
        else:
            print('skip tacz recipe (empty ingredient):', rid)
    for p in sorted(glob.glob(os.path.join(base, 'index', 'guns', '*.json'))):
        gid = os.path.basename(p)[:-5]
        idx = jsonc(p)
        dp = os.path.join(base, 'data', 'guns', gid + '_data.json')
        if not os.path.exists(dp):
            continue
        g = jsonc(dp)
        b = g.get('bullet', {})
        ex = b.get('extra_damage', {}) or {}
        tacz_guns.append({'id': gid, 'item': 'tacz:gun/' + gid, 'name': name_of('tacz:gun/' + gid) or gid,
            'desc': TACZ_LANG.get(f'tacz.gun.{gid}.desc', ''), 'type': idx.get('type'), 'sort': idx.get('sort', 0),
            'ammo': g.get('ammo'), 'mag': g.get('ammo_amount'), 'xmag': g.get('extended_mag_ammo_amount'),
            'rpm': g.get('rpm'), 'damage': b.get('damage'), 'pellets': b.get('bullet_amount', 1),
            'headshot': ex.get('head_shot_multiplier'), 'armor_ignore': ex.get('armor_ignore'),
            'falloff': ex.get('damage_adjust'), 'speed': b.get('speed'), 'pierce': b.get('pierce'),
            'fire_mode': g.get('fire_mode'), 'bolt': g.get('bolt'), 'weight': g.get('weight'), 'aim_time': g.get('aim_time'),
            'reload': (g.get('reload') or {}).get('feed'), 'reload_type': (g.get('reload') or {}).get('type'),
            'explosion': (b.get('explosion') or {}).get('explode', False) if isinstance(b.get('explosion'), dict) else False})
    for p in sorted(glob.glob(os.path.join(base, 'index', 'ammo', '*.json'))):
        aid = os.path.basename(p)[:-5]
        idx = jsonc(p)
        tacz_ammo.append({'id': aid, 'item': 'tacz:ammo/' + aid, 'name': name_of('tacz:ammo/' + aid) or aid, 'stack': idx.get('stack_size')})
    for p in sorted(glob.glob(os.path.join(base, 'index', 'attachments', '*.json'))):
        aid = os.path.basename(p)[:-5]
        idx = jsonc(p)
        tacz_att.append({'id': aid, 'item': 'tacz:attachment/' + aid, 'name': name_of('tacz:attachment/' + aid) or aid,
                         'type': idx.get('type'), 'desc': TACZ_LANG.get(f'tacz.attachment.{aid}.desc', ''), 'sort': idx.get('sort', 0)})
    json.dump({'guns': tacz_guns, 'ammo': tacz_ammo, 'attachments': tacz_att,
               'types': {k[10:-5]: v for k, v in TACZ_LANG.items() if k.startswith('tacz.type.') and k.endswith('.name')}},
              open(os.path.join(OUT_DATA, 'tacz.json'), 'w'), indent=0)

# ---------------------------------------------------------------- items
def collect_ids(obj, acc):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k == 'items':
                acc.update(v)
            else:
                collect_ids(v, acc)
    elif isinstance(obj, list):
        for v in obj:
            collect_ids(v, acc)
# Cure Inc. registers its one brewing recipe in code (MakeitmoreBrewingRecipe.class), not as a JSON file:
# Filtered Standard Anti-Z + Fermented Spider Eye in a Brewing Stand -> Filtered Quality Anti-Z
if 'cure_inc' in DOC_MODS:
    recipes.append({'id': 'cure_inc:brewing/filtered_quality_anti', 'mod': 'cure_inc', 'type': 'minecraft:brewing',
                    'ingredients': [{'items': ['cure_inc:filtered_standard_anti']}, {'items': ['minecraft:fermented_spider_eye']}],
                    'output': {'items': ['cure_inc:filtered_quality_anti'], 'count': 1},
                    'code': 'net/mcreator/cureinc/recipes/brewing/MakeitmoreBrewingRecipe'})
ids = set()
collect_ids(recipes, ids)
for r in recipes:
    if r.get('transitional'):
        ids.add(r['transitional'])
# every item of the documented mods
for k in registry:
    if k.split(':')[0] in ('petmod', 'bankaimc', 'create', 'tacz', 'sereneseasons', 'car', 'cure_inc', 'supplycrates'):
        ids.add(k)
# items needed by other generated tables (pet foods / dig drops, machines)
extra = json.load(open(os.path.join(OUT_DATA, 'extra_items.json'))) if os.path.exists(os.path.join(OUT_DATA, 'extra_items.json')) else []
ids.update(extra)

items = {}
for i in sorted(ids):
    if i.startswith('fluid:'):
        _, ns, path = i.split(':')
        nm = name_of(f'{ns}:{path}') or lang.get(f'block.{ns}.{path}') or path.replace('_', ' ').title()
        items[i] = {'name': nm, 'mod': ns, 'icon': icon_rel(i), 'fluid': True}
        continue
    nm = name_of(i)
    items[i] = {'name': nm or i, 'mod': i.split(':')[0], 'icon': icon_rel(i)}
    if nm is None:
        print('no name', i)

# ---------------------------------------------------------------- write
os.makedirs(OUT_DATA, exist_ok=True)
json.dump(items, open(os.path.join(OUT_DATA, 'items.json'), 'w'), indent=0, sort_keys=True)
json.dump(recipes, open(os.path.join(OUT_DATA, 'recipes.json'), 'w'), indent=0)
json.dump({t: resolve_tag(t) for t in sorted(tags)}, open(os.path.join(OUT_DATA, 'tags.json'), 'w'), indent=0)

n = 0
for i in sorted(used_icons):
    src = os.path.join(ICONS, icon_files[i])
    dst = os.path.join(os.path.dirname(OUT_ICONS), '..', icon_rel(i))
    dst = os.path.normpath(os.path.join(ROOT, 'docs', icon_rel(i)))
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im = Image.open(src).convert('RGBA')
    im = im.resize((64, 64), Image.BOX)
    im.save(dst, optimize=True)
    n += 1
# full-size (128 px) renders for TaCZ gun cards
for i in sorted(used_icons):
    if i.startswith('tacz:gun/'):
        d = os.path.join(ROOT, 'docs', 'assets', 'icons-hd', 'tacz')
        os.makedirs(d, exist_ok=True)
        Image.open(os.path.join(ICONS, icon_files[i])).convert('RGBA').save(os.path.join(d, i.split('/')[1] + '.png'), optimize=True)
print(f'{len(items)} items, {len(recipes)} recipes, {n} icons written')
from collections import Counter
print(Counter(r['type'] for r in recipes))
print('unresolved:', sorted(set(unresolved))[:50])
