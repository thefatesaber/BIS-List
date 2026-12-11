#!/usr/bin/env python3
"""Buff worth batch for every record of the page (27 specs on three lists and every build beside
them: 59 on 2026-12-09, the 27 Herald WotLK builds among them; since 2026-12-11 a spec is read on
the lists it has, Augmentation being listed on All-Time alone): one single-actor Batch Sim file an
entry and a leg, each the stored profile with one thing switched off or on, the option block ticked
as the stored header otherwise.

Augmentation's records are left out and named (NEEDS_MODE): BracketSim sims an Augmentation
profile in the mode its option block names ("# Augmentation mode: ...", lines it writes since
2026-12-11), and this script does not write that line yet. Its files are cut with the line by hand
until a batch has confirmed how Batch Sim reads it (PROJECT.md, the account of patch 386).

The entries are read off index.html (node is needed); the legs are those of README.md. The
manifest names, for every file, its entry, its leg and what the file switches.

Since 2026-12-07 a file carries the character Fate plays in its class (ROSTER, his list of that
day): the actor's name, region= and server=. A stored name that is the list's but for its case or a
stray space is kept as it is written, without the space; any other becomes the list's.

usage, from the repository's root: python3 "list/Buff worth/make_batch_all.py" <out dir> <manifest.json>
"""
import importlib.util, json, os, re, subprocess, sys
OUT, MAN = sys.argv[1:3]
REPO = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
DUMP = '''const fs=require("fs");const h=fs.readFileSync("index.html","utf8");const S=h.indexOf("const CLASSES = [");const E=h.indexOf("\\n];",S)+3;
const CONFIG={};const C=eval("("+h.slice(S,E).replace("const CLASSES = ","").replace(/;\\s*$/,"")+")");const out=[];
for(const c of C){if(c.hidden)continue;for(const L of ["alltime","obtainable","herald"]){if(c.dpsByList[L]==null)continue;out.push({id:c.id,cls:c.cls,name:c.name,spec:c.spec,list:L,build:null,label:null,dps:c.dpsByList[L]});
for(const b of ((c.builds||{})[L]||[]))out.push({id:c.id,cls:c.cls,name:c.name,spec:c.spec,list:L,build:b.id,label:b.label,dps:b.dps});}}
console.log(JSON.stringify(out));'''
spec = importlib.util.spec_from_file_location("make_batch", os.path.join(REPO, "list", "Buff worth", "make_batch.py"))
mb = importlib.util.module_from_spec(spec); spec.loader.exec_module(mb)
DIR = {"alltime": "All-time", "obtainable": "Obtainable", "herald": "Herald"}
TAG = {"alltime": "AT", "obtainable": "OB", "herald": "HE"}
OWN = {"mage": "Arcane Intellect", "warrior": "Battle Shout", "shaman": "Skyfury", "druid": "Mark of the Wild"}
OVERRIDE = {"Arcane Intellect": "override.arcane_intellect=0", "Battle Shout": "override.battle_shout=0", "Skyfury": "override.skyfury=0", "Mark of the Wild": "override.mark_of_the_wild=0"}
# the rotation's own Power Infusion line never fires at 30 on these (list/Buff worth/README.md)
PI_LINE_OUT = {"druid_balance", "hunter_survival", "monk", "warlock_demonology", "warrior", "evoker"}
# entries whose option block needs a line this script does not write yet (see the docstring)
NEEDS_MODE = {"evoker_augmentation"}
FOLDER = {"raid": "1 raid buffs", "cons": "2 consumables", "total": "3 total and power infusion", "armor": "4 armor"}
# Fate's characters, as he gave them on 2026-12-07 (class-name-realm; the region is us on all, and case does not matter)
ROSTER = {"shaman": ("Broadcasting", "us", "thrall"), "demonhunter": ("Fateberserkr", "us", "thrall"), "priest": ("Fateprayer", "us", "thrall"),
          "warrior": ("gilgammeshh", "us", "moonguard"), "mage": ("fateccaster", "us", "thrall"), "deathknight": ("Asimiir", "us", "thrall"),
          "druid": ("Promoting", "us", "thrall"), "hunter": ("Legacythirty", "us", "thrall"), "monk": ("Fateruler", "us", "thrall"),
          "rogue": ("Fatesneak", "us", "thrall"), "evoker": ("Fatedefile", "us", "thrall"), "warlock": ("Fatecastr", "us", "zuljin"),
          "paladin": ("Exhibiting", "us", "thrall")}
def identity(lines, stored):
    """the three lines that say whose profile it is, set to the character of the class"""
    out = []; who = None; seen = {"actor": 0, "region": 0, "server": 0}
    for l in lines:
        m = re.match(r'^(\w+)="([^"]*)"$', l)
        if m:
            who = ROSTER[m.group(1)]; cur = m.group(2).strip(); seen["actor"] += 1
            out.append(f'{m.group(1)}="{cur if cur.lower() == who[0].lower() else who[0]}"')
        elif l.startswith("region="): seen["region"] += 1; out.append("region=" + who[1])
        elif l.startswith("server="): seen["server"] += 1; out.append("server=" + who[2])
        else: out.append(l)
    assert seen == {"actor": 1, "region": 1, "server": 1}, (stored, seen)
    return out
full = lambda short, names: next(n for n in names if n == short or n.startswith(short))
hit = lambda x, names: any(n == x or n.startswith(x) for n in names)
slug = lambda t: re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", t.lower()))
entries = json.loads(subprocess.run(["node", "-e", DUMP], cwd=REPO, check=True, capture_output=True, text=True).stdout); man = []; counts = {}
files = {L: [f[:-5] for f in os.listdir(os.path.join(REPO, "list", D)) if f.endswith(".simc")] for L, D in DIR.items()}
used = set()
left = [e for e in entries if e["id"] in NEEDS_MODE]; entries = [e for e in entries if e["id"] not in NEEDS_MODE]
for e in entries:
    L = e["list"]
    # the stored record of this entry
    c = []
    for st in files[L]:
        m = re.match(r"^(\d+) - (.+)$", st); title = m.group(2)
        if int(m.group(1)) != e["dps"] or not title.lower().startswith(e["name"].lower() + " "): continue
        rest = title[len(e["name"]) + 1:]; bm = re.match(r"^(.+?)\s+-\s+(.+)$", rest); sp, bn = (bm.group(1), bm.group(2)) if bm else (rest, None)
        if not (e["spec"].lower() == sp.lower() or e["spec"].lower().startswith(sp.lower())): continue
        if (bn is None) != (e["build"] is None): continue
        if bn and not (slug(bn) == slug(e["label"]) or slug(bn) == e["build"]): continue
        c.append((st, title))
    assert len(c) == 1, (e, c)
    stored, title = c[0]; assert (L, stored) not in used; used.add((L, stored))
    src = open(os.path.join(REPO, "list", DIR[L], stored + ".simc"), encoding="utf-8").read()
    head = src.split("\n\n")[0]
    on = {x.strip() for x in re.findall(r"\[x\] ([^\[\n]+?)(?=  +\[|\s*$)", head, flags=re.M)}
    off = {x.strip() for x in re.findall(r"\[ \] ([^\[\n]+?)(?=  +\[|\s*$)", head, flags=re.M)}
    raid = {full(x, mb.RAID) for x in on if hit(x, mb.RAID)}; world = {full(x, mb.WORLD) for x in on if hit(x, mb.WORLD)}
    assert len({x for x in on | off if hit(x, mb.RAID + mb.WORLD)}) == len(mb.RAID) + len(mb.WORLD), stored
    assert "Power Infusion" not in raid and "Teammate armor reduction: none" in head and world <= {"Flame Cap"}, stored
    base = [l for l in src.split("\n") if l.strip() and not l.startswith("#") and "bracketsim_trinket_fallback" not in l]
    if not any(l.startswith("actions=") for l in base) and any(l.startswith("actions+=/") for l in base):   # an injected line opened the list
        k = next(i for i, l in enumerate(base) if l.startswith("actions+=/")); base[k] = "actions=" + base[k][len("actions+=/"):]
    assert not any(l.startswith("override.") for l in base), stored
    primary = mb.primary_of(e["id"], e["cls"]); own = OWN.get(e["cls"])
    assert {"Skyfury", "Mark of the Wild", "Drums of Fury", "Hunter's Mark", primary} <= raid, (stored, primary, raid)
    name = f"{TAG[L]} - {title}"
    cval = lambda lines, k: next((l.split("=", 1)[1] for l in lines if l.startswith(k + "=")), "disabled")
    has = {k: cval(base, k) != "disabled" for k in ("potion", "flask", "elixir", "food", "temporary_enchant")}
    assert has["potion"] and has["food"] and (has["flask"] != has["elixir"]), (stored, has)
    def without_own(lines, buff):
        """the character's own cast of the buff, forced off in the file"""
        out = list(lines)
        if buff == "Arcane Intellect":
            a = [l for l in out if re.match(r"^actions\.precombat(\+=/|=)arcane_intellect$", l)]; assert len(a) == 1, (stored, a)
            i = out.index(a[0]); out.pop(i)
            if a[0].startswith("actions.precombat="):
                assert out[i].startswith("actions.precombat+=/"), out[i]; out[i] = "actions.precombat=" + out[i][len("actions.precombat+=/"):]
        return out + [OVERRIDE[buff]]
    def emit(family, leg, lines, raid_on, world_on, armor="none"):
        lines = identity(lines, stored)
        te = cval(lines, "temporary_enchant"); wb = "none"
        if te != "disabled":
            parts = dict(x.split(":") for x in te.split("/")); wb = parts.get("main_hand") or parts.get("off_hand") or "none"
        el = cval(lines, "elixir")
        cons = {"Flask": cval(lines, "flask"), "Elixir": "none" if el == "disabled" else el, "Food": cval(lines, "food"), "Potion": cval(lines, "potion"), "Augment Rune": "none", "Weapon": wb}
        block = mb.block(raid_on, world_on, cons)
        a = "# Teammate armor reduction: none"; assert block.count(a) == 1; block = block.replace(a, "# Teammate armor reduction: " + armor)
        top = [f"# Legacy Thirty BiS - Buff worth - {name} - {leg}", f"# The record as stored ({DIR[L]}/{stored}) with this one change; the option block below sets the boxes.",
               "# Anything set here wins over the options below: the fight and the precision of the lists.",
               "iterations=20000", "target_error=0", "max_time=300", "fixed_time=1", "vary_combat_length=0", "fight_style=Patchwerk", ""]
        d = os.path.join(OUT, FOLDER[family]); os.makedirs(d, exist_ok=True)
        fn = f"{name} - {leg}.simc"; assert not os.path.exists(os.path.join(d, fn)), fn
        open(os.path.join(d, fn), "wb").write(("\n".join(top + lines) + "\n\n" + block).encode("utf-8"))
        man.append({"file": f"{FOLDER[family]}/{fn}", "entry": name, "leg": leg, "id": e["id"], "list": L, "build": e["build"], "stored": stored, "dps": e["dps"],
                    "temp": te, "raid": sorted(raid_on), "world": sorted(world_on), "armor": armor})
        counts[leg] = counts.get(leg, 0) + 1
    dis = lambda lines, keys: [(l.split("=", 1)[0] + "=disabled" if l.split("=", 1)[0] in keys else l) for l in lines]
    # 1. baseline and the raid buffs, one off at a time
    emit("raid", "baseline", base, raid, world)
    for b in ["Skyfury", "Mark of the Wild", primary, "Drums of Fury"]:
        emit("raid", "no " + b, without_own(base, b) if own == b else base, raid - {b}, world)
    if "Flame Cap" in world: emit("raid", "no Flame Cap", base, raid, set())
    # 2. the consumables, one off at a time and all together
    emit("cons", "no Potion", dis(base, {"potion"}), raid, world)
    emit("cons", "no Flask" if has["flask"] else "no Elixir", dis(base, {"flask", "elixir"}), raid, world)
    emit("cons", "no Food", dis(base, {"food"}), raid, world)
    if has["temporary_enchant"]: emit("cons", "no Weapon Buff", dis(base, {"temporary_enchant"}), raid, world)
    emit("cons", "no Consumables", dis(base, {"potion", "flask", "elixir", "food", "temporary_enchant"}), raid, world)
    # 3. everything off together, and an external Power Infusion on the baseline
    bare = dis(base, {"potion", "flask", "elixir", "food", "temporary_enchant"})
    if own: bare = without_own(bare, own)
    emit("total", "bare", bare, set(), set())
    emit("total", "with Power Infusion", base, raid | {"Power Infusion"}, world)
    if e["id"] in PI_LINE_OUT:
        pl = [l for l in base if "invoke_external_buff,name=power_infusion" in l]; assert len(pl) == 1 and not re.match(r"^actions(\.\w+)?=", pl[0]), (stored, pl)
        emit("total", "with Power Infusion, rotation line out", [l for l in base if l not in pl], raid | {"Power Infusion"}, world)
    # 4. a teammate's armor debuff on the target
    for label, val in (("armor Annihilator + Phantom Blade", "Annihilator, Phantom Blade"), ("armor Annihilator", "Annihilator"), ("armor Phantom Blade", "Phantom Blade")):
        emit("armor", label, base, raid, world, val)
json.dump(man, open(MAN, "w", encoding="utf-8"), indent=1)
print(len(man), "files for", len(used), "records"); print(json.dumps(counts, indent=0).replace("\n", " "))
for e in left: print("left out, its option block needs the Augmentation mode line:", e["id"], e["list"], e["build"] or "", e["dps"])
