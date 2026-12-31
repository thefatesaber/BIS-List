#!/usr/bin/env node
// rotationdata.js: writes assets/rotations.js, the "Rotation" section the page
// shows under each list (2026-12-29).
//
//   node rotationdata.js            rebuild assets/rotations.js
//   node rotationdata.js --check    exit 1 when the file on disk is not what a
//                                   rebuild would write, or a line has no text
//   node rotationdata.js --dump     print every line that fires, record by
//                                   record, with its condition as simplified
//
// Where a rotation comes from. Every record of the page (a list's number, or a
// build beside it) has the report of its run in its list folder. A
// SimulationCraft report prints the action priority list the run used and, for
// each line, how many times a fight it was executed. The rotation shown is
// those lines, in the list's own order, that the run executed: nothing is
// written from a guide, and a line the level-30 character never reaches (a
// talent it cannot take, a hero tree) is not shown because its count is zero.
//
// What is read by hand. A line's condition is SimulationCraft's expression
// language, which a visitor cannot read, so each one has a sentence in TEXT
// below. Before it is looked up the expression is simplified with what the
// report itself says of the character: a talent it did not take is false, one
// enemy, no hero tree, no tier set, no movement. `rampage,if=buff.enrage.remains<gcd`
// stays as it is; `rampage,if=buff.recklessness.up&rage>=100` never fires and is
// never looked up. A line that fires and has no sentence is an error that names
// it: write the sentence, run again. A condition that simplifies to "never" on
// a line the report says did fire is an error too, since it means a rule here
// is wrong about the character.
//
// Not shown: the lines that are not a button (variables, list calls, auto
// attack, resource pooling, fragment pickup), the pre-combat list, and a line
// executed less than once in two fights.

const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PAGE = path.join(ROOT, "index.html");
const OUT = path.join(ROOT, "assets", "rotations.js");
const DIRS = { alltime: "All-time", obtainable: "Obtainable", herald: "Herald" };
const MIN_COUNT = 0.5;
const MODE = process.argv.includes("--check") ? "check" : process.argv.includes("--dump") ? "dump" : "write";

// ----------------------------------------------------------------- page data
function loadPage() {
  const html = fs.readFileSync(PAGE, "utf8");
  const blocks = html.match(/<script>([\s\S]*?)<\/script>/g) || [];
  const code = blocks.sort((a, b) => b.length - a.length)[0].replace(/^<script>/, "").replace(/<\/script>$/, "");
  const cut = code.search(/^(const|let|function)\s+\$\s*=|^function whLink/m);
  return new Function((cut > 0 ? code.slice(0, cut) : code) + "\nreturn { CLASSES };")().CLASSES;
}
const specOf = (x, list) => typeof x.spec === "string" ? x.spec : (x.spec && (x.spec[list] || x.spec.alltime || Object.values(x.spec)[0])) || "";
const slug = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const tok = t => String(t).toLowerCase().replace(/['\u2019:,.!]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const unesc = s => s.replace(/&#160;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

// The records of the page and the file of each: "<DPS> - <Class> <Spec>[ - <Build>]".
function records(CLASSES) {
  const out = [];
  for (const list of Object.keys(DIRS)) {
    const dir = path.join(ROOT, "list", DIRS[list]);
    const files = fs.readdirSync(dir).filter(f => f.endsWith(".html"));
    const find = (c, dps, label) => {
      const want = slug(`${c.name} ${specOf(c, list)}`);
      return files.filter(f => {
        const m = f.match(/^(\d+)\s*-\s*(.+)\.html$/);
        if (!m || +m[1] !== dps) return false;
        const parts = m[2].replace(/_/g, " ").match(/^(.+?)(?:\s+-\s+(.+))?$/);
        const name = slug(parts[1]);
        if (!(name === want || want.startsWith(name))) return false;
        return label ? !!parts[2] && slug(parts[2]) === slug(label) : !parts[2];
      });
    };
    for (const c of CLASSES) {
      if (!(c.lists || {})[list]) continue;
      const cc = c.consumables || {};
      const consOf = b => (b && b.consumables) || ((cc.potion || cc.flask || cc.food || cc.oil) ? cc : cc[list]) || {};
      out.push({ key: `${c.id}|${list}|`, c, list, build: null, files: find(c, (c.dpsByList || {})[list], null), cons: consOf(null), dir });
      for (const b of (c.builds || {})[list] || [])
        out.push({ key: `${c.id}|${list}|${b.id}`, c, list, build: b, files: find(c, b.dps, b.label), cons: consOf(b), dir });
    }
  }
  return out;
}

// -------------------------------------------------------------------- report
function readReport(fp) {
  const s = fs.readFileSync(fp, "utf8");
  // the action lists: a table a list, a row a line (marker, count, text)
  const lists = [];
  const tre = /<table class="sc[^"]*">\s*<thead>\s*<tr>\s*<th class="right"><\/th>\s*<th class="right"><\/th>\s*<th class="left">([\s\S]*?)<\/th>[\s\S]*?<\/thead>([\s\S]*?)<\/table>/g;
  let m;
  while ((m = tre.exec(s))) {
    const title = unesc(m[1].replace(/<[^>]+>/g, "")).trim();
    const name = /^Default action list/.test(title) ? "default" : /^precombat|^actions\.precombat/.test(title) ? "precombat" : title.replace(/^actions\./, "");
    const rows = []; let r;
    const rre = /<tr>\s*<td class="right">([\s\S]*?)<\/td>\s*<td class="left">([\s\S]*?)<\/td>\s*<td class="left">([\s\S]*?)<\/td>\s*<\/tr>/g;
    while ((r = rre.exec(m[2]))) rows.push({ mark: r[1].trim(), count: +r[2], text: unesc(r[3]).trim() });
    lists.push({ name, rows });
  }
  // the spell behind a line: an action's details name its spell, then the
  // lines that execute it ("slayer [U]:81.99")
  const spellOf = new Map(), byName = new Map();
  const parts = s.split("<h4>Spelldata</h4>");
  for (let i = 1; i < parts.length; i++) {
    const h = parts[i].match(/^\s*<ul class="label"><li><span>id:<\/span>(\d+)<\/li><li><span>name:<\/span>([\s\S]*?)<\/li>/);
    if (!h) continue;
    const sp = { id: +h[1], name: unesc(h[2]) };
    if (!byName.has(tok(sp.name))) byName.set(tok(sp.name), sp);
    const a = parts[i].match(/<h4>Action Priority List<\/h4>\s*<ul class="flex">([\s\S]*?)<\/ul>/);
    if (!a) continue;
    const ere = /<div class="flex label">([\s\S]*?)<\/div><div class="flex label short"><span class="mono">\[([\s\S]*?)\]<\/span>/g;
    let e;
    while ((e = ere.exec(a[1]))) spellOf.set(`${unesc(e[1]).trim()}|${unesc(e[2])}`, sp);
  }
  // the talents taken
  const talents = new Set();
  const tt = s.match(/<table class="sc talents">[\s\S]*?<\/table>/g) || [];
  for (const t of tt) { const are = /<a href="[^"]*spell=\d+">([\s\S]*?)<\/a>/g; let a; while ((a = are.exec(t))) talents.add(tok(unesc(a[1]))); }
  // the damage table: a source's share of the character's damage, pets' rows
  // included (a pet's Kill Command is the button's damage). A row that has
  // rows under it carries their total in brackets, and those rows are skipped.
  // A pet that is not out all fight (Nibelung's Val'kyr) is printed at its
  // damage while out, so the pets' rows can add up to more than their part:
  // they are then scaled to what the character's own rows leave of 100%.
  const dmg = new Map(), own = new Map(), pets = new Map();
  let inPet = false;
  const d0 = s.indexOf(">Damage Stats<"), d1 = s.indexOf("Simple Action Stats", d0);
  if (d0 > 0) {
    // row by row: a details row holds a table of its own
    for (const row of s.slice(d0, d1 > 0 ? d1 : undefined).split(/<tr(?=[\s>])/)) {
      const cl = (row.match(/^\s+class="([^"]*)"/) || [])[1] || "";
      if (!cl && /<t[dh][^>]*>\s*(?:<[^>]+>\s*)*pet - /.test(row.slice(0, 600))) inPet = true;
      if (!/\btoprow\b/.test(cl) || /\bchildrow\b/.test(cl)) continue;
      const cells = (row.match(/<t[dh][^>]*>[\s\S]*?<\/t[dh]>/g) || []).slice(0, 3).map(c => unesc(c.replace(/<[^>]+>/g, "")).trim());
      if (cells.length < 3) continue;
      const nm = cells[0].replace(/\s*\([^)]*\)\s*$/, "").trim();
      const pc = cells[2].match(/\(([\d.]+)%\)/) || cells[2].match(/^()([\d.]+)%/);
      if (nm && pc) { const m = inPet ? pets : own; m.set(nm, (m.get(nm) || 0) + +(pc[1] || pc[2])); }
    }
    const sum = m => [...m.values()].reduce((a, v) => a + v, 0);
    const k = sum(own) + sum(pets) > 100.5 && sum(pets) > 0 ? Math.max(0, 100 - sum(own)) / sum(pets) : 1;
    for (const [n, v] of own) dmg.set(n, v);
    for (const [n, v] of pets) dmg.set(n, (dmg.get(n) || 0) + v * k);
  }
  // the sample sequence: one fight of the run, cast by cast (time, the line's
  // marker, "action[list]"). The opener is read from its first casts.
  const seq = [];
  const q0 = s.indexOf("Sample Sequence Table");
  if (q0 > 0) {
    const qre = /<tr[^>]*>\s*<td[^>]*>([\s\S]*?)<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>/g;
    const t = s.slice(q0, q0 + 60000); let q;
    while ((q = qre.exec(t)) && seq.length < 80) {
      const c = [q[1], q[2], q[3]].map(x => unesc(x.replace(/<[^>]+>/g, "")).trim());
      const m = c[2].match(/^([a-z0-9_]+)\[([A-Za-z0-9_]+)\]$/);
      if (m) seq.push({ pre: c[0] === "Pre", time: c[0], mark: c[1], action: m[1], list: m[2] });
    }
  }
  return { lists, spellOf, byName, talents, dmg, seq };
}

function readProfile(fp) {
  const gear = {}, ids = new Set(), names = new Set(), lists = new Map();
  let potion = "";
  for (const l of fs.readFileSync(fp, "utf8").split(/\r?\n/)) {
    // the action lists as written: the report leaves out a list none of whose
    // own lines executed, and such a list may be the one that calls the others
    const a = l.match(/^actions(?:\.([A-Za-z0-9_]+))?\+?=\/?(.+)$/);
    if (a) { const n = a[1] || "default"; if (!lists.has(n)) lists.set(n, []); lists.get(n).push({ mark: "", count: 0, text: a[2].trim() }); }
    const g = l.match(/^(head|neck|shoulders?|back|chest|wrists?|hands|waist|legs|feet|finger[12]|trinket[12]|main_hand|off_hand)=([^,]*),id=(\d+)/);
    if (g) { gear[g[1]] = { name: g[2], id: +g[3] }; ids.add(g[3]); names.add(g[2]); }
    const p = l.match(/^potion=(.+)$/); if (p) potion = p[1].trim();
  }
  return { gear, ids, names, potion, lists };
}

// ------------------------------------------------ SimulationCraft expressions
// Lowest first: | ^ & comparisons + - * % %% <? >? then unary.
const BIN = [["|"], ["^"], ["&"], ["=", "==", "!=", "<=", ">=", "<", ">"], ["+", "-"], ["*", "%%", "%"], ["<?", ">?"]];
function lex(src) {
  const out = []; let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === " ") { i++; continue; }
    let m;
    if ((m = /^[A-Za-z_][A-Za-z0-9_.]*/.exec(src.slice(i)))) { out.push({ t: "id", v: m[0] }); i += m[0].length; continue; }
    if ((m = /^\d+(\.\d+)?/.exec(src.slice(i)))) { out.push({ t: "num", v: +m[0] }); i += m[0].length; continue; }
    if ((m = /^(<\?|>\?|%%|==|!=|<=|>=|[|^&=<>+\-*%!()@])/.exec(src.slice(i)))) { out.push({ t: "op", v: m[0] }); i += m[0].length; continue; }
    throw new Error(`cannot read "${src.slice(i, i + 12)}" in ${src}`);
  }
  return out;
}
function parse(src) {
  const T = lex(src); let p = 0;
  const peek = () => T[p], isOp = v => T[p] && T[p].t === "op" && T[p].v === v;
  const bin = lvl => {
    if (lvl === BIN.length) return unary();
    let l = bin(lvl + 1);
    while (T[p] && T[p].t === "op" && BIN[lvl].includes(T[p].v)) { const op = T[p++].v; l = { op: op === "==" ? "=" : op, a: l, b: bin(lvl + 1) }; }
    return l;
  };
  const unary = () => {
    if (isOp("!")) { p++; return { op: "!", a: unary() }; }
    if (isOp("-")) { p++; return { op: "neg", a: unary() }; }
    if (isOp("+") || isOp("@")) { p++; return unary(); }
    if (isOp("(")) { p++; const e = bin(0); if (!isOp(")")) throw new Error(`missing ) in ${src}`); p++; return { op: "()", a: e }; }
    const t = T[p++];
    if (!t || t.t === "op") throw new Error(`unexpected ${t ? t.v : "end"} in ${src}`);
    if (t.t === "id" && isOp("(")) { p++; const e = bin(0); p++; return { fn: t.v, a: e }; }
    return t.t === "num" ? { num: t.v } : { id: t.v };
  };
  const e = bin(0);
  if (p < T.length) throw new Error(`left over "${T[p].v}" in ${src}`);
  return e;
}
const isNum = e => e && e.num !== undefined;
function fold(e, known) {
  if (e.num !== undefined) return e;
  if (e.id) { const v = known(e.id); return v === undefined ? e : { num: v }; }
  if (e.fn) { const a = fold(e.a, known); return isNum(a) && Math[e.fn] ? { num: Math[e.fn](a.num) } : { fn: e.fn, a }; }
  if (e.op === "()") { const a = fold(e.a, known); return (isNum(a) || a.id || a.fn || a.op === "()") ? a : { op: "()", a }; }
  if (e.op === "!") { const a = fold(e.a, known); return isNum(a) ? { num: a.num ? 0 : 1 } : { op: "!", a }; }
  if (e.op === "neg") { const a = fold(e.a, known); return isNum(a) ? { num: -a.num } : { op: "neg", a }; }
  const a = fold(e.a, known), b = fold(e.b, known);
  const strip = x => x.op === "()" ? x.a : x;
  if (e.op === "&") {
    if ((isNum(a) && !a.num) || (isNum(b) && !b.num)) return { num: 0 };
    if (isNum(a)) return isNum(b) ? { num: 1 } : strip(b);
    if (isNum(b)) return strip(a);
  } else if (e.op === "|") {
    if ((isNum(a) && a.num) || (isNum(b) && b.num)) return { num: 1 };
    if (isNum(a)) return isNum(b) ? { num: 0 } : strip(b);
    if (isNum(b)) return strip(a);
  } else if (isNum(a) && isNum(b)) {
    const x = a.num, y = b.num;
    switch (e.op) {
      case "^": return { num: (!!x) !== (!!y) ? 1 : 0 };
      case "=": return { num: x === y ? 1 : 0 }; case "!=": return { num: x !== y ? 1 : 0 };
      case "<": return { num: x < y ? 1 : 0 }; case "<=": return { num: x <= y ? 1 : 0 };
      case ">": return { num: x > y ? 1 : 0 }; case ">=": return { num: x >= y ? 1 : 0 };
      case "+": return { num: x + y }; case "-": return { num: x - y }; case "*": return { num: x * y };
      case "%": return { num: y ? x / y : 0 }; case "%%": return { num: y ? x % y : 0 };
      case "<?": return { num: Math.min(x, y) }; case ">?": return { num: Math.max(x, y) };
    }
  } else if (e.op === "*") {
    if ((isNum(a) && a.num === 0) || (isNum(b) && b.num === 0)) return { num: 0 };
    if (isNum(a) && a.num === 1) return b;
    if (isNum(b) && b.num === 1) return a;
  } else if (e.op === "+") {
    if (isNum(a) && a.num === 0) return b;
    if (isNum(b) && b.num === 0) return a;
  } else if (e.op === "-") {
    if (isNum(b) && b.num === 0) return a;
  }
  return { op: e.op, a, b };
}
const LVL = op => BIN.findIndex(g => g.includes(op));
function show(e, outer = -1) {
  if (e.num !== undefined) return String(+e.num.toFixed(4));
  if (e.id) return e.id;
  if (e.fn) return `${e.fn}(${show(e.a)})`;
  if (e.op === "()") return (e.a.op && e.a.op !== "()" && e.a.op !== "!" && LVL(e.a.op) <= outer) ? `(${show(e.a)})` : show(e.a, outer);
  if (e.op === "!") return "!" + show(e.a, 99);
  if (e.op === "neg") return "-" + show(e.a, 99);
  const l = LVL(e.op), s = `${show(e.a, l - 1)}${e.op}${show(e.b, l)}`;
  return l <= outer ? `(${s})` : s;
}

// What the report and the fight say of the character, as values of names.
function knower(rep, prof) {
  return id => {
    let m;
    if ((m = id.match(/^talent\.([a-z0-9_]+)(\.enabled|\.rank)?$/))) return rep.talents.has(m[1]) ? 1 : 0;
    if (/^(active_enemies|spell_targets(\.[a-z_]+)?)$/.test(id)) return 1;
    if (/^(set_bonus|hero_tree|apex)\./.test(id)) return 0;
    if (/^fight_style\./.test(id)) return id === "fight_style.patchwerk" ? 1 : 0;
    if (/^raid_event\.[a-z_]+\.(exists|up|remains|distance)$/.test(id)) return 0;
    if (/^raid_event\.[a-z_]+\.in$/.test(id)) return 9999;
    if (id === "raid_event.pull.has_boss") return 1;
    if (id === "movement.distance") return 0;
    if (id === "level") return 30;
    if ((m = id.match(/^equipped\.([a-z0-9_]+)$/))) return prof.ids.has(m[1]) || prof.names.has(m[1]) ? 1 : 0;
    if ((m = id.match(/^trinket\.([12])\.is\.([a-z0-9_]+)$/))) return (prof.gear["trinket" + m[1]] || {}).name === m[2] ? 1 : 0;
    if ((m = id.match(/^potion\.([a-z0-9_]+)$/))) return prof.potion.startsWith(m[1]) ? 1 : 0;
    return undefined;
  };
}
const simplify = (src, known) => { const e = fold(parse(src), known); return isNum(e) ? (e.num ? "" : "0") : show(e); };

// "rampage,if=buff.enrage.remains<gcd" -> the action, and the options that say when
function readLine(text) {
  const bits = text.split(",");
  const o = { action: bits[0], opt: {} };
  for (const b of bits.slice(1)) { const i = b.indexOf("="); if (i > 0) o.opt[b.slice(0, i)] = b.slice(i + 1); }
  return o;
}
const SKIP = new Set(["variable", "snapshot_stats", "auto_attack", "auto_shot", "call_action_list", "run_action_list",
  "pool_resource", "pick_up_fragment", "invoke_external_buff", "cancel_buff", "wait", "retarget_auto_attack", "cancel_action"]);

// A record's lines in priority order: the default list from the top, a called
// list read where it is first called by a line that can be true.
function rotationOf(rep, prof, known) {
  // the player's lists come first in a report; a pet's of the same name after
  const byName = new Map();
  for (const l of rep.lists) if (!byName.has(l.name)) byName.set(l.name, l);
  for (const [n, rows] of prof.lists) if (!byName.has(n)) byName.set(n, { name: n, rows });
  const seen = new Set(), out = [], errs = [], gated = new Map();
  const walk = name => {
    const L = byName.get(name);
    if (!L || seen.has(name)) return;
    seen.add(name);
    for (const row of L.rows) {
      const ln = readLine(row.text);
      let cond = ln.opt.if !== undefined ? simplify(ln.opt.if, known) : "";
      if (ln.action === "call_action_list" || ln.action === "run_action_list") {
        // a list called under a condition: its lines are all read under it (TEXT's "@list")
        if (cond !== "0") { if (cond) { if (!gated.has(ln.opt.name)) gated.set(ln.opt.name, new Set()); gated.get(ln.opt.name).add(cond); } walk(ln.opt.name); }
        continue;
      }
      if (SKIP.has(ln.action) || row.count < MIN_COUNT) continue;
      // a target_if that is not a choice of target is a condition
      const tif = ln.opt.target_if;
      if (tif && !/^(max|min|first):/.test(tif)) { const t = simplify(tif, known); cond = cond && t ? `${cond}&&${t}` : (cond || t); }
      if (cond === "0" || /(^|&&)0($|&&)/.test(cond)) errs.push(`"${row.text}" fired ${row.count} times, and its condition simplifies to never`);
      const extra = ["empower_to", "line_cd"].filter(k => ln.opt[k] !== undefined).map(k => `${k}=${ln.opt[k]}`).join(",");
      out.push({ list: name, mark: row.mark, action: ln.action, opt: ln.opt, cond, id: `${ln.action}${extra ? "," + extra : ""}|${cond}`, count: row.count, raw: row.text });
    }
  };
  walk("default");
  // a list with lines that fired, and no line found to call it: a rule above is wrong
  for (const L of new Set(byName.values())) if (L.name !== "precombat" && !seen.has(L.name)
    && L.rows.some(r => r.count >= MIN_COUNT && !SKIP.has(readLine(r.text).action)))
    errs.push(`the list "${L.name}" has lines that fired, and no call to it can be true`);
  return { lines: out, errs, gated };
}

const TEXT = require("./rotationtext.js");
// a sentence that follows a list's own loses its capital, unless it opens on a name
const LOWER = /^(At|When|Whenever|With|During|Out|Outside|In|On|Below|Above|From|Once|Under|Just|Right|Within|Not|No|Its|About|Filler|Off|For|Fewer|Every|Between|Target) /;
const NAMES = { use_items: "On-use trinkets", potion: "Potion" };
// The Cooldowns block (2026-12-30, Fate's rule): a potion, an on-use item, a
// racial, and an ability the run casts fewer than 10 times in the 300-second
// fight over all of its lines (about once in 30 seconds). The rest is the
// priority list.
const RACIALS = new Set(["blood_fury", "berserking", "fireblood", "ancestral_call", "arcane_torrent", "lights_judgment",
  "bag_of_tricks", "shadowmeld", "arcane_pulse", "haymaker", "rocket_barrage", "war_stomp", "stoneform", "quaking_palm"]);
const CD_CASTS = 10;
const OPEN_STEPS = 8;
const PREPULL = new Set(["stealth", "prowl"]);
// Fate, 2026-12-30: "Wrecking throw va dans les priorités". An ability named
// here stays in the priority list whatever its casts.
const PRIORITY_ALWAYS = new Set(["Wrecking Throw"]);
const ICONS = JSON.parse(fs.readFileSync(path.join(ROOT, "rotationicons.json"), "utf8"));
// what a damage row that is no button is called under the table
const restName = n => /^(auto_attack.*|melee_(main|off)_hand|cat_melee|main_hand|off_?hand|auto attack)$/i.test(n) ? "Auto attack"
  : n === "melee" ? "Pet melee" : n === "smite" ? "Nibelung's Val'kyr"
  : /^[a-z_]+$/.test(n) ? n.split("_").map((w, i) => i ? w : w[0].toUpperCase() + w.slice(1)).join(" ") : n;
const title = t => t.split("_").map(w => w ? w[0].toUpperCase() + w.slice(1) : w).join(" ");

// ---------------------------------------------------------------------- main
const CLASSES = loadPage();
const errs = [], data = {}, missing = new Map(), used = new Set(), noIcon = new Map();
let nrec = 0, nlines = 0;
for (const r of records(CLASSES)) {
  if (r.files.length !== 1) { errs.push(`${r.key}: ${r.files.length} reports in ${path.relative(ROOT, r.dir)} for this record`); continue; }
  const fp = path.join(r.dir, r.files[0]);
  const rep = readReport(fp), prof = readProfile(fp.replace(/\.html$/, ".simc"));
  if (!rep.lists.length) { errs.push(`${fp}: no action priority list in the report`); continue; }
  const rot = rotationOf(rep, prof, knower(rep, prof));
  for (const e of rot.errs) errs.push(`${path.relative(ROOT, fp)}: ${e}`);
  nrec++;
  const texts = TEXT[r.c.id] || {};
  // what a line shows: its kind (s spell, i item), Wowhead id, name and icon
  const show1 = (action, opt, list, mark) => {
    let kind = "s", id = 0, name;
    const sp = rep.spellOf.get(`${list}|${mark}`) || rep.byName.get(action);
    // the sample sequence writes an item's line as use_item_<item name>
    const itemName = action.startsWith("use_item_") ? action.slice(9) : opt.name;
    if (action === "use_item" || action.startsWith("use_item_")) {
      const g = opt.slot && !action.startsWith("use_item_") ? prof.gear[opt.slot] : Object.values(prof.gear).find(x => x.name === itemName);
      const row = g && [...(r.build ? r.build.rows : r.c.lists[r.list])].find(x => x.wowhead === g.id);
      kind = "i"; id = g ? g.id : 0; name = row ? row.item : g ? title(g.name) : "On-use item";
    } else if (action === "potion") {
      const p = r.cons.potion; kind = "i"; id = p ? p.wowhead : 0; name = p ? p.item : "Potion";
    } else if (sp) { id = sp.id; name = sp.name; }
    else { name = NAMES[action] || title(action); }
    const icon = id ? (ICONS[kind === "i" ? "item" : "spell"][id] || "") : "";
    if (id && !icon) noIcon.set(`${kind === "i" ? "item" : "spell"} ${id}`, name);
    return [kind, id, name, icon];
  };
  if (MODE === "dump") console.log(`\n## ${r.key}  (${r.files[0]})`);
  const rows = [];
  for (const ln of rot.lines) {
    // The sentence of a line: its own, or the one written for its action under
    // any condition ("action|*"); a line with no condition needs none, and may
    // still have one. A list called under a condition has a sentence of its own
    // ("@list"), which goes in front.
    used.add(`${r.c.id}\t${ln.id}`); used.add(`${r.c.id}\t${ln.action}|*`); used.add(`${r.c.id}\t@${ln.list}`);
    let txt = texts[ln.id] !== undefined ? texts[ln.id] : texts[ln.action + "|*"] !== undefined ? texts[ln.action + "|*"] : ln.cond === "" ? "" : undefined;
    if (rot.gated.has(ln.list)) {
      const ctx = texts["@" + ln.list];
      if (ctx === undefined) { const k = `${r.c.id}\t@${ln.list}`; if (!missing.has(k)) missing.set(k, `called when: ${[...rot.gated.get(ln.list)].join("   or   ")}   (${r.files[0]})`); }
      else if (ctx && txt !== undefined) txt = txt ? `${ctx}; ${LOWER.test(txt) ? txt[0].toLowerCase() + txt.slice(1) : txt}` : ctx;
    }
    if (MODE === "dump") console.log(`  ${String(ln.count.toFixed(1)).padStart(6)}  ${ln.id}${txt === undefined ? "    <- NO TEXT" : ""}`);
    if (txt === undefined) { const k = `${r.c.id}\t${ln.id}`; if (!missing.has(k)) missing.set(k, `${ln.raw}   (${r.files[0]})`); txt = ""; }
    const [kind, id, name, icon] = show1(ln.action, ln.opt, ln.list, ln.mark);
    rows.push([kind, id, name, txt, Math.round(ln.count), kind === "i" || ln.action === "use_items" || RACIALS.has(ln.action) ? 1 : 0, icon, 0]);
    nlines++;
  }
  // the same button on two lines running with the same sentence is one row
  const merged = [];
  for (const x of rows) { const p = merged[merged.length - 1]; if (p && p[1] === x[1] && p[2] === x[2] && p[3] === x[3]) p[4] += x[4]; else merged.push(x); }
  // the block of each row, by its button's casts over all of its lines
  const casts = new Map();
  for (const x of merged) casts.set(x[2], (casts.get(x[2]) || 0) + x[4]);
  for (const x of merged) if (casts.get(x[2]) < CD_CASTS && !PRIORITY_ALWAYS.has(x[2])) x[5] = 1;
  // a button's share of damage goes on the line that casts it most
  const taken = new Set();
  for (const x of [...merged].sort((a, b) => b[4] - a[4])) {
    if (x[0] !== "s" || taken.has(x[2]) || !rep.dmg.has(x[2])) continue;
    taken.add(x[2]); x[7] = +rep.dmg.get(x[2]).toFixed(1);
  }
  // the damage no row shows: the three largest sources by name, and the rest
  const rest = new Map();
  for (const [n, v] of rep.dmg) if (!taken.has(n)) rest.set(restName(n), (rest.get(restName(n)) || 0) + v);
  const top = [...rest].filter(x => x[1] >= 1).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => [x[0], +x[1].toFixed(1)]);
  const shown = merged.reduce((a, x) => a + x[7], 0) + top.reduce((a, x) => a + x[1], 0);
  const all = [...rep.dmg.values()].reduce((a, v) => a + v, 0);
  if (Math.abs(all - 100) > 1.5) errs.push(`${path.relative(ROOT, fp)}: the damage table adds up to ${all.toFixed(1)}%`);
  // The opener: the first OPEN_STEPS steps of the sample fight, a step the
  // buttons pressed at one instant. Before the pull, only a button the rotation
  // shows or one of PREPULL is kept (not a stance, a poison, a pet, a flask).
  const optOf = new Map();
  for (const L of rep.lists) for (const row of L.rows) optOf.set(`${L.name}|${row.mark}`, readLine(row.text).opt);
  const shownActions = new Set(rot.lines.map(l => l.action));
  const open = [];
  for (const q of rep.seq) {
    if (SKIP.has(q.action)) continue;
    const list = q.list === "default" ? "default" : q.list;
    if (q.pre && !shownActions.has(q.action) && !PREPULL.has(q.action) && !q.action.startsWith("use_item_")) continue;
    const cell = show1(q.action, optOf.get(`${list}|${q.mark}`) || {}, list, q.mark);
    const last = open[open.length - 1];
    // one step for all that is done before the pull, and one for an instant
    if (last && (q.pre ? last.pre : !last.pre && last.time === q.time)) { if (!last.cells.some(c => c[2] === cell[2])) last.cells.push(cell); }
    else { if (open.length === OPEN_STEPS) break; open.push({ time: q.time, pre: q.pre ? 1 : 0, cells: [cell] }); }
  }
  if (!open.length) errs.push(`${path.relative(ROOT, fp)}: no sample sequence to read an opener from`);
  data[r.key] = { rows: merged, rest: top, other: Math.max(0, +(all - shown).toFixed(1)), open: open.map(o => [o.pre, o.cells]) };
}
for (const [k, v] of missing) errs.push(`no text for ${k.replace("\t", ": ")}\n      ${v}`);
for (const [k, v] of noIcon) errs.push(`rotationicons.json has no icon for ${k} (${v})`);
// a sentence no record reads has outlived its line
for (const sp of Object.keys(TEXT)) for (const k of Object.keys(TEXT[sp])) if (!used.has(`${sp}\t${k}`)) errs.push(`rotationtext.js: ${sp}: "${k}" is the sentence of a line no record has any more`);

const body = "// Written by rotationdata.js from the reports in list/. Do not edit by hand.\n"
  + "// A record (spec|list|build) -> rows: kind (s spell, i item), id, name, when, casts a fight, block\n"
  + "// (1 cooldowns, 0 priority), icon, share of damage in %; rest: the largest sources no row shows; other;\n"
  + "// open: the opener's steps, [before the pull (1) or not, the buttons pressed together as kind, id, name, icon].\n"
  + "window.ROTATIONS = {\n" + Object.keys(data).map(k => JSON.stringify(k) + ":" + JSON.stringify(data[k])).join(",\n") + "\n};\n"
  + "window.drawRotation && window.drawRotation();\n";
if (MODE === "dump") { console.log(`\n${nrec} records, ${nlines} lines, ${missing.size} without text`); for (const e of errs) console.error("ERROR " + e); process.exit(0); }
if (errs.length) { for (const e of errs) console.error("ERROR " + e); console.error(`\n${errs.length} error(s); assets/rotations.js not written`); process.exit(1); }
if (MODE === "check") {
  // a Windows checkout with core.autocrlf has the file with CRLF line ends
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8").replace(/\r\n/g, "\n") : "";
  if (cur !== body) { console.error("assets/rotations.js is not what the reports give: run node rotationdata.js"); process.exit(1); }
  console.log(`rotations: ${nrec} records, ${nlines} lines, file up to date`);
} else { fs.writeFileSync(OUT, body); console.log(`rotations: ${nrec} records, ${nlines} lines written to assets/rotations.js`); }
