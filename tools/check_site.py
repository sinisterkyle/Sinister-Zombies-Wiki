#!/usr/bin/env python3
"""
Quality checks on the BUILT site (run `mkdocs build` first).

1. Every internal link (<a href>) points to an existing page, and its #anchor exists.
2. Every <img src> and CSS url() exists.
3. Every recipe panel matches the recipe JSON inside the mod JAR (independent re-read):
   - crafting grids: each ingredient sits in the slot the pattern says,
   - outputs and counts match.
4. No "missing" markers or unknown-icon placeholders are left on any page.

Usage: python tools/check_site.py [site_dir] [jars_dir]
"""
import os, re, sys, json, glob
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'site')
JARS = sys.argv[2] if len(sys.argv) > 2 else os.environ.get('JARS_DIR', '/home/claude/jars')

class P(HTMLParser):
    def __init__(self):
        super().__init__(); self.links = []; self.imgs = []; self.ids = set(); self.stack = []
        self.recipes = []; self.cur = None; self.slot = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a: self.ids.add(a['id'])
        if tag == 'a' and 'href' in a: self.links.append(a['href'])
        if tag == 'img' and 'src' in a: self.imgs.append(a['src'])
        cls = a.get('class', '')
        if tag == 'div' and 'mc-recipe' in cls.split():
            self.cur = {'id': None, 'slots': []}; self.recipes.append(self.cur)
        if self.cur is not None and 'mc-slot' in cls.split():
            st = a.get('style', '')
            m = re.search(r'left:(\d+)px;top:(\d+)px', st)
            self.slot = {'pos': (int(m.group(1)), int(m.group(2))) if m else None, 'imgs': [], 'count': '', 'cls': cls}
            self.cur['slots'].append(self.slot)
        if self.cur is not None and tag == 'img' and self.slot is not None:
            self.slot['imgs'].append(a.get('src'))
        if tag == 'span' and 'mc-count' in cls:
            self._count = True
        if self.cur is not None and tag == 'div' and 'mc-recipe-src' in cls:
            self._src = True
    def handle_data(self, data):
        if getattr(self, '_count', False) and self.slot is not None:
            self.slot['count'] += data; self._count = False
        if getattr(self, '_src', False) and self.cur is not None:
            self.cur['id'] = data.strip(); self._src = False

problems = []
pages = {}
for p in glob.glob(os.path.join(SITE, '**', '*.html'), recursive=True):
    parser = P(); parser.feed(open(p, encoding='utf-8').read())
    pages[os.path.normpath(p)] = parser

def resolve(page, href):
    u = urlparse(href)
    if u.scheme or href.startswith('//') or href.startswith('mailto:'):
        return None, None
    path = unquote(u.path)
    base = os.path.dirname(page)
    target = os.path.normpath(os.path.join(base, path)) if path else page
    if os.path.isdir(target):
        target = os.path.join(target, 'index.html')
    return target, u.fragment

n_links = n_imgs = 0
for page, pr in pages.items():
    rel = os.path.relpath(page, SITE)
    if rel == '404.html':
        continue  # uses absolute site_url paths by design
    for h in pr.links:
        t, frag = resolve(page, h)
        if t is None:
            continue
        n_links += 1
        if not os.path.exists(t):
            problems.append(f'{rel}: broken link {h}')
        elif frag and t.endswith('.html') and os.path.normpath(t) in pages and frag not in pages[os.path.normpath(t)].ids:
            problems.append(f'{rel}: missing anchor {h}')
    for s in pr.imgs:
        t, _ = resolve(page, s)
        if t is None:
            continue
        n_imgs += 1
        if not os.path.exists(t):
            problems.append(f'{rel}: missing image {s}')
    html = open(page, encoding='utf-8').read()
    if 'mc-missing' in html.replace('.mc-missing', '') or 'mc-noicon' in html:
        problems.append(f'{rel}: contains a missing-recipe or missing-icon marker')

# CSS url() references
for css in glob.glob(os.path.join(SITE, 'stylesheets', '*.css')):
    for u in re.findall(r'url\(([^)]+)\)', open(css).read()):
        u = u.strip('\'"')
        if u.startswith('data:') or u.startswith('http'):
            continue
        if not os.path.exists(os.path.normpath(os.path.join(os.path.dirname(css), u))):
            problems.append(f'{os.path.relpath(css, SITE)}: missing css url {u}')

# ---- recipe panels vs. the JSON inside the JARs
tags = json.load(open(os.path.join(ROOT, 'data', 'tags.json')))
def icon_ids(srcs):
    out = []
    for s in srcs:
        m = re.search(r'assets/icons/(?:fluid/)?([^/]+)/(.+)\.png$', s or '')
        out.append(f'{m.group(1)}:{m.group(2)}' if m else None)
    return out
def ing_items(ing):
    if isinstance(ing, list):
        r = []
        for x in ing: r += ing_items(x)
        return r
    if 'item' in ing:
        if ing['item'] == 'tacz:ammo_box' and not ing.get('nbt'):
            return ['tacz:ammo_box/iron', 'tacz:ammo_box/gold', 'tacz:ammo_box/diamond']
        return [ing['item']]
    if 'tag' in ing: return tags.get(ing['tag'], [])
    return []
def result_id(res):
    """Item id the wiki uses for a recipe result (TaCZ tells workbenches and ammo boxes apart by NBT)."""
    nbt = res.get('nbt') or {}
    if isinstance(nbt, str):
        m = re.search(r'BlockId:\s*"([^"]+)"', nbt); nbt = {'BlockId': m.group(1)} if m else {}
    if 'BlockId' in nbt: return nbt['BlockId']
    if 'Level' in nbt: return 'tacz:ammo_box/' + ['iron', 'gold', 'diamond'][nbt['Level']]
    if res.get('item') == 'tacz:ammo_box': return 'tacz:ammo_box/iron'
    return res['item']
TACZ_PACK = os.path.join(JARS, 'tacz', 'assets', 'tacz', 'custom', 'tacz_default_gun', 'data', 'tacz', 'recipes')
def load_jsonc(path):
    t = open(path, encoding='utf-8').read()
    t = re.sub(r'("(?:\\.|[^"\\])*")|//[^\n]*|/\*.*?\*/', lambda m: m.group(1) or '', t, flags=re.S)
    return json.loads(t)
checked = 0
seen = set()
for page, pr in pages.items():
    for r in pr.recipes:
        rid = r['id']
        if not rid or rid in seen:
            continue
        seen.add(rid)
        ns, path = rid.split(':', 1)
        if rid == 'cure_inc:brewing/filtered_quality_anti':
            # registered in code (MakeitmoreBrewingRecipe), checked by hand against the decompiled class
            got = [set(icon_ids(x['imgs'])) for x in r['slots']]
            want = [{'cure_inc:filtered_standard_anti'}, {'minecraft:fermented_spider_eye'}, {'cure_inc:filtered_quality_anti'}]
            if [g & w for g, w in zip(got, want)] != want:
                problems.append(f'{rid}: brewing slots {got}')
            continue
        f = os.path.join(JARS, ns, 'data', ns, 'recipes', path + '.json')
        if r.get('kind') == 'workbench' or (ns == 'tacz' and not os.path.exists(f)):
            f = os.path.join(TACZ_PACK, path + '.json')
            if not os.path.exists(f):
                problems.append(f'{rid}: recipe file not found for verification'); continue
            d = load_jsonc(f)
            ins = [x for x in r['slots'] if 'mc-out' not in x['cls'] and x['imgs']]
            outs = [x for x in r['slots'] if 'mc-out' in x['cls']]
            if len(ins) != len(d['materials']):
                problems.append(f'{rid}: {len(ins)} material slots != {len(d["materials"])}')
            for m_, sl in zip(d['materials'], ins):
                want = set(ing_items(m_['item']))
                # the workbench icon after the last slot is picked up by the simple HTML parser
                got = set(icon_ids(sl['imgs'])) - ({'tacz:gun_smith_table', 'tacz:ammo_workbench', 'tacz:attachment_workbench'} - want)
                if not got <= want:
                    problems.append(f'{rid}: material slot shows {got - want}')
                if str(m_.get('count', 1)) != (sl['count'].strip() or '1'):
                    problems.append(f'{rid}: material count {sl["count"].strip() or 1} != {m_.get("count", 1)}')
            res = d['result']
            want_out = f"tacz:{res['type']}/{res['id'].split(':')[1]}"
            if not outs or icon_ids(outs[0]['imgs'])[0] != want_out:
                problems.append(f'{rid}: output is not {want_out}')
            elif str(res.get('count', 1)) != (outs[0]['count'].strip() or '1'):
                problems.append(f'{rid}: output count {outs[0]["count"].strip() or 1} != {res.get("count", 1)}')
            checked += 1
            continue
        if not os.path.exists(f):
            problems.append(f'{rid}: recipe file not found for verification'); continue
        d = json.load(open(f))
        t = d['type'] if ':' in d['type'] else 'minecraft:' + d['type']
        if t == 'sophisticatedbackpacks:backpack_upgrade':
            t = 'minecraft:crafting_shaped'
        if t == 'minecraft:crafting_shaped':
            expect = {}
            for j, row in enumerate(d['pattern']):
                for i, ch in enumerate(row):
                    if ch != ' ':
                        expect[((6 + 18 * i) * 2, (6 + 18 * j) * 2)] = set(ing_items(d['key'][ch]))
            got = {s['pos']: set(icon_ids(s['imgs'])) for s in r['slots'] if s['pos'] and 'mc-in' in s['cls']}
            if set(got) != set(expect):
                problems.append(f'{rid}: slot layout differs from pattern')
            for pos, items in expect.items():
                if pos in got and not got[pos] <= items:
                    problems.append(f'{rid}: slot {pos} shows {got[pos] - items}')
        elif t == 'minecraft:crafting_shapeless':
            want = sorted(tuple(sorted(set(ing_items(x)))) for x in d['ingredients'])
            got = sorted(tuple(sorted(set(icon_ids(s['imgs'])))) for s in r['slots'] if 'mc-in' in s['cls'])
            # shown items are a subset (the first 16) of each ingredient's options
            if len(want) != len(got):
                problems.append(f'{rid}: shapeless ingredient count {len(got)} != {len(want)}')
        res = d.get('result')
        if isinstance(res, dict) and 'item' in res:
            outs = [s for s in r['slots'] if 'mc-out' in s['cls']]
            if outs and not outs[0]['imgs']:
                problems.append(f'{rid}: output has no icon')
            elif outs:
                oid = icon_ids(outs[0]['imgs'])[0]
                if oid != result_id(res):
                    problems.append(f'{rid}: output icon {oid} != {result_id(res)}')
                cnt = res.get('count', 1)
                shown = outs[0]['count'].strip() or '1'
                if str(cnt) != shown:
                    problems.append(f'{rid}: output count {shown} != {cnt}')
        checked += 1

print(f'{len(pages)} pages, {n_links} internal links, {n_imgs} images, {checked} recipe panels verified against the JARs')
for p in problems[:200]:
    print('PROBLEM', p)
print('OK' if not problems else f'{len(problems)} problem(s)')
sys.exit(1 if problems else 0)
