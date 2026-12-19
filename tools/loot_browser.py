import json
import re
from pathlib import Path
from html import escape

ROOT = Path(__file__).resolve().parents[1]
def load(file):
    return json.loads((ROOT / 'data' / file).read_text(encoding='utf-8-sig'))

names = {v['icon']: v['name'] for v in load('items.json').values() if v.get('icon')}
groups = [
    ('Common structures', 'Dungeons, mineshafts, supply and map shipwreck chests, igloos, underwater ruins, village weaponsmiths and toolsmiths'),
    ('Military / dangerous structures', 'Desert pyramids, jungle temples, pillager outposts, Nether fortresses, stronghold corridors, crossings and libraries, shipwreck treasure and other bastion chests'),
    ('High-tier structures', 'Bastion treasure, bridge and hoglin stable chests, woodland mansions, ancient cities and End City treasure'),
    ('Lost Cities buildings', 'Lost City chests on upper floors and in cellars'),
    ('Lost Cities rail dungeons', 'Rail dungeon chests along underground railways between cities')
]
items = {}
def add(raw, source, chance, count, detail, kind):
    match = re.search(r'(Ammo|Attachment|Gun)Id:"\w+:([^"]+)"', raw)
    path = raw.split('{')[0].replace(':','/')
    if match:
        path = 'tacz/' + match[1].lower() + '/' + match[2]
    icon = 'assets/icons/' + path + '.png'
    name = names.get(icon, path.split('/')[-1].replace('_',' ').title())
    book = re.search(r'id:"minecraft:(\w+)",lvl:(\d+)',raw)
    if book:
        name = 'Enchanted Book · ' + book[1].replace('_',' ').title() + ' ' + ['','I','II','III','IV','V'][int(book[2])]
    record = items.setdefault((icon,name),[])
    record.append((kind,source,chance,count,detail))

for table,(group,locations) in zip(load('chest_loot.json'),groups):
    for pool in table['pools']:
        total = sum(e['weight'] for e in pool['entries'])
        for e in pool['entries']:
            if not e.get('name'): continue
            attrs = {k:v for f in e.get('functions',[]) for k,v in f.items()}
            count = attrs.get('count',1)
            if isinstance(count,dict): count = f"{count['min']}–{count['max']}"
            p = e['weight']/total
            detail = locations
            if isinstance(pool['rolls'],dict):
                detail += f'. One or two rolls, {p:.2%} per roll. Quantity shown per hit'
                p = (p + 1-(1-p)**2)/2
            add(e['name']+attrs.get('tag',''),group,p,count,detail,'Chest')
for rule in load('mob_loot.json'):
    if 'item' not in rule: continue
    mobs = rule['mob'] if isinstance(rule['mob'],list) else [rule['mob']]
    for mob in mobs:
        add(rule['item'],mob.split(':')[1].replace('_',' ').title(),rule['random'],rule.get('itemcount',1),
            'Player kill required' if rule.get('player') else 'Any kill','Mob')

cards=[]
for (icon,name),rows in sorted(items.items(),key=lambda pair:pair[0][1].lower()):
    body=[]
    combined = {}
    for kind,source,p,count,detail in rows:
        key = (kind,source)
        if key in combined:
            previous = combined[key][2]
            detail += f'. Independent rolls of {previous:.3%} and {p:.3%}. Chance shown for at least one drop'
            p = 1-(1-previous)*(1-p)
            count = '1–2'
        combined[key] = (kind,source,p,count,detail)
    for kind,source,p,count,detail in sorted(combined.values(),key=lambda row:-row[2]):
        pct=f'{100*p:.5f}'.rstrip('0').rstrip('.')
        body.append(f'<li><strong>{escape(source)}</strong><b>{pct}%</b><span>×{count}</span><small>{escape(detail)}</small></li>')
    kinds=' + '.join(sorted({r[0] for r in rows}))
    img=f'<img src="../{icon}" alt="" width="48" height="48" loading="lazy">'
    cards.append(f'<button type="button" data-kind="{kinds}">{img}<span>{escape(name)}<small>{kinds}</small></span><template><h2 id="loot-title">{img}{escape(name)}</h2><ul>{"".join(body)}</ul></template></button>')
page=ROOT/'docs/world-loot.md'
text=page.read_text(encoding='utf8')
text=text[:text.index('<div class="loot-browser">')] + '<div class="loot-browser">\n' + '\n'.join(cards) + '\n</div>' + text[text.index('\n\n## Find a chest'):]
page.write_text(text,encoding='utf8')
print(len(items),sum(map(len,items.values())))

