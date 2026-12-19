#!/usr/bin/env python3
"""Default keybinds of the whole pack, read from the options.txt that a fresh client writes on first start
(every installed mod registered, nothing rebound) and labeled from the mods' own language files.
Usage: keybinds_data.py <instance dir with mods/ and a freshly written options.txt> <vanilla en_us.json>
Writes data/keybinds.json: [{mod, id, label, key}]"""
import sys, os, re, json, glob, zipfile
inst, vanilla = sys.argv[1], sys.argv[2]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
lang, owner = {}, {}
for j in sorted(glob.glob(os.path.join(inst, 'mods', '*.jar'))):
    z = zipfile.ZipFile(j)
    try:
        name = re.findall(r'^\s*displayName\s*=\s*"([^"]+)"', z.read('META-INF/mods.toml').decode('utf-8', 'ignore'), re.M)[0]
    except (KeyError, IndexError):
        name = os.path.basename(j)
    for n in z.namelist():
        if re.match(r'assets/[^/]+/lang/en_us\.json$', n):
            t = z.read(n).decode('utf-8-sig', 'ignore')
            try:
                d = json.loads(t)
            except ValueError:   # a few lang files have comments or trailing commas: pull the pairs out directly
                d = dict(re.findall(r'"([^"]+)"\s*:\s*"((?:[^"\\]|\\.)*)"', t))
            for k, v in d.items():
                lang.setdefault(k, v); owner.setdefault(k, name)
VL = json.load(open(vanilla))
# key ids some mods register with a literal (untranslated) name, so no language file names their mod
LITERAL = {'Highlight drone locations': 'K-Turrets'}
out = []
for line in open(os.path.join(inst, 'options.txt')):
    if not line.startswith('key_'):
        continue
    k, v = line.rstrip('\n')[4:].split(':', 1)
    if k in VL:
        mod, label = 'Minecraft', VL[k]
    else:
        mod, label = LITERAL.get(k) or owner.get(k, '?'), lang.get(k, k)
    out.append({'mod': mod, 'id': k, 'label': label, 'key': v})
json.dump(out, open(os.path.join(ROOT, 'data', 'keybinds.json'), 'w'), indent=0)
print(len(out), 'keybinds;', sum(1 for o in out if o['mod'] == '?'), 'without a known mod')
