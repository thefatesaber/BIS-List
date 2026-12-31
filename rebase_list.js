#!/usr/bin/env node
// Rebases one list of one spec on a BracketSim run: the profile the site's
// Advanced tab ran and the report it wrote become the page's number, talents,
// stat panel and gear rows for that list.
//
//   node rebase_list.js --spec shaman --list alltime \
//        --profile "list/All-time/5487 - Shaman Restoration.simc" \
//        --report  "list/All-time/5487 - Shaman Restoration.html" [--page index.html] [--dry]
//
// What it reads: the profile's header (DPS, sim date, engine), its talents=
// line and every gear line; the report's gear table (the item level each
// slot ran at) and its raid-buffed stat table. What it writes: dpsByList,
// dps (on All-Time), talents, prov ("simmed <date> · BracketSim"), stats
// and the list's rows, then the whole CLASSES block in its canonical layout.
// A row's name and quality come from gamedata.json; its source line, its
// enchant's spell and its badges (hm) are carried from a row the page already
// has for the item, on a list or on a build; a helm, bracers, a neck or a ring
// one gem over its item's sockets is badged Socket Proc. An item the page has
// never shown gets "SOURCE?" and the run says so: write the source by hand
// before landing (validate.js fails the row until it is). A report BracketSim
// split in parts is held to the number its banner gives for all parts
// together. Alternates are not carried: a re-run
// list has no sweep of record until one is read on it. Nor does a new build
// take its record's row notes. A row's note stays with its item: the run
// names every note it carries, to be read against the new list, and every
// note that went with an item the run no longer wears. The profile's potion, flask, elixir and food
// are read against the Consumables panel, and a difference is said: a build
// whose run differs from its list's takes a panel of its own, by hand. Run
// the two gates after it.

const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const PAGE = opt("--page", "index.html"), SPEC = opt("--spec"), LIST = opt("--list");
const PROFILE = opt("--profile"), REPORT = opt("--report"), DRY = args.includes("--dry");
// --build <id> --label "<name>" [--tag "<what the number measures>"]: the run
// goes on an alternative build of the list, beside the number of record, not
// in its place. --record-label names the record build's pill the first time.
const BUILD = opt("--build"), BUILD_LABEL = opt("--label"), BUILD_TAG = opt("--tag"), RECORD_LABEL = opt("--record-label");
if (!SPEC || !LIST || !PROFILE || !REPORT) {
  console.error("usage: node rebase_list.js --spec <page id> --list alltime|obtainable|herald --profile <.simc> --report <.html> [--build <id> --label <name> [--tag <text>] [--record-label <name>]] [--page index.html] [--dry]");
  process.exit(2);
}
const GD = require("./gamedata.js").load();

// ---------------------------------------------------------------- page
let html = fs.readFileSync(PAGE, "utf8");
const S = html.indexOf("const CLASSES = [");
const E = html.indexOf("\n];", S) + 3;
const CONFIG = { patch: "x", heraldRule: "y" };
const CLASSES = eval("(" + html.slice(S, E).replace("const CLASSES = ", "").replace(/;\s*$/, "") + ")");
const c = CLASSES.find((x) => x.id === SPEC);
if (!c) { console.error(`no page entry with id "${SPEC}"`); process.exit(2); }
if (!["alltime", "obtainable", "herald"].includes(LIST)) { console.error(`unknown list "${LIST}"`); process.exit(2); }

// ---------------------------------------------------------------- profile
const prof = fs.readFileSync(PROFILE, "utf8");
const lines = prof.split(/\r?\n/);
const hdr = (re) => { const m = prof.match(re); return m ? m[1].trim() : null; };
const engine = hdr(/^#\s*Engine of record\s*:\s*([A-Za-z]+)/m);
const simDate = hdr(/^#\s*Simmed\s*:\s*(\d{4}-\d{2}-\d{2})/m);
const resultDps = hdr(/^#\s*Result\s*:\s*([\d,]+)\s*DPS/m);
if (engine !== "BracketSim") { console.error(`profile header names no "Engine of record : BracketSim"`); process.exit(2); }
if (!simDate || !resultDps) { console.error(`profile header lacks "Simmed : YYYY-MM-DD" or "Result : N DPS"`); process.exit(2); }
const dps = +resultDps.replace(/,/g, "");
const fname = path.basename(PROFILE).match(/^(\d+)\s*-/);
if (!fname || +fname[1] !== dps) console.error(`warning: filename DPS ${fname && fname[1]} differs from the header's ${dps}`);
const talents = (lines.find((l) => /^talents=/.test(l)) || "").slice(8);
if (!talents) { console.error("no talents= line"); process.exit(2); }

const SLOT_NAME = { head: "Head", neck: "Neck", shoulders: "Shoulders", shoulder: "Shoulders", back: "Back", chest: "Chest",
  wrists: "Wrist", wrist: "Wrist", hands: "Hands", waist: "Waist", legs: "Legs", feet: "Feet", finger1: "Ring 1", finger2: "Ring 2",
  trinket1: "Trinket 1", trinket2: "Trinket 2", main_hand: "Main Hand", off_hand: "Off Hand" };
const ORDER = ["Head", "Neck", "Shoulders", "Back", "Chest", "Wrist", "Hands", "Waist", "Legs", "Feet", "Ring 1", "Ring 2", "Trinket 1", "Trinket 2", "Main Hand", "Off Hand"];
const gear = [];
for (const l of lines) {
  const m = l.match(/^([a-z_0-9]+)=(.*)$/);
  if (!m || !SLOT_NAME[m[1]]) continue;
  const kv = {};
  for (const p of m[2].split(",")) { const j = p.indexOf("="); if (j > 0) kv[p.slice(0, j)] = p.slice(j + 1); }
  if (!kv.id) { console.error(`${m[1]}= line has no id=`); process.exit(2); }
  gear.push({ slot: SLOT_NAME[m[1]], id: +kv.id, ilvl: kv.ilevel ? +kv.ilevel : null, enchant: kv.enchant_id ? +kv.enchant_id : null,
    gems: (kv.gem_id || "").split("/").filter((g) => g && g !== "0").map(Number) });
}

// ---------------------------------------------------------------- report
const rep = fs.readFileSync(REPORT, "utf8");
const text = rep.replace(/<[^>]+>/g, "|").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'")
  .replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\|+/g, "|").replace(/\s+/g, " ");
// gear table: "|Local| |Head| |Helm of Desolation| | | | |ilevel: 33, stats: ..."
const ilvlAt = {};
const SLOT_REPORT = { Head: "Head", Neck: "Neck", Shoulders: "Shoulders", Back: "Back", Chest: "Chest", Wrists: "Wrist", Hands: "Hands",
  Waist: "Waist", Legs: "Legs", Feet: "Feet", Finger1: "Ring 1", Finger2: "Ring 2", Trinket1: "Trinket 1", Trinket2: "Trinket 2",
  "Main Hand": "Main Hand", "Off Hand": "Off Hand" };
// (a trinket with no stats of its own reads "ilevel: 39" and nothing after it)
for (const m of text.matchAll(/\|(Head|Neck|Shoulders|Back|Chest|Wrists|Hands|Waist|Legs|Feet|Finger1|Finger2|Trinket1|Trinket2|Main Hand|Off Hand)\| \|([^|]+)\|[ |]*ilevel: (\d+)(?!\d)/g))
  ilvlAt[SLOT_REPORT[m[1]]] = { ilvl: +m[2 + 1], name: m[2].trim() };
// raid-buffed stat table: "|Intellect|65|-1|337|308|230 (52)|" (buffed, unbuffed, gear)
// the stat table follows its "Raid-Buffed" head; the first table after it
const statText = (() => { const i = text.indexOf("Raid-Buffed|"); return i < 0 ? "" : text.slice(i, i + 4000); })();
const stat = (label) => { const m = statText.match(new RegExp("\\|" + label + "\\|([^|]*)\\|([^|]*)\\|([^|]*)\\|([^|]*)\\|")); return m ? m.slice(1).map((x) => x.trim()) : null; };
const pct = (label) => { const m = statText.match(new RegExp("\\|" + label + "\\|([\\d.]+)% \\((\\d+)\\)\\|")); return m ? [+m[1], +m[2]] : null; };
const MAIN = { Strength: "Strength", Agility: "Agility", Intellect: "Intellect" };
const mainLabel = Object.keys(MAIN).find((k) => { const s = stat(k); return s && +s[2] > 100; }) || "Intellect";
const main = stat(mainLabel), stam = stat("Stamina");
const stats = { main: +main[2], stam: +stam[2], crit: pct("Crit"), mastery: pct("Mastery"), haste: pct("Haste"), vers: pct("Versatility") };
for (const [k, v] of Object.entries(stats)) if (v == null || Number.isNaN(v)) { console.error(`report: cannot read ${k}`); process.exit(2); }
const repDps = text.match(/\|([\d,]+\.\d)\|[\d,.]+\|[\d.]+ \/ [\d.]+%\|/);
// A run BracketSim split across the cores says so in a banner over the report:
// the report is the first part alone, and the number BracketSim shows, the mean
// of all parts, is the number of record (PROJECT.md, Engine of record).
const parts = rep.match(/This detailed report is the first part only: [\d,]+ iterations on one thread, so its numbers are less precise\. The DPS BracketSim shows \(([\d,]+)\) is from all (\d+) parts together, ([\d,]+) iterations\./);
if (parts) {
  if (+parts[1].replace(/,/g, "") !== dps) console.error(`warning: BracketSim shows ${parts[1]} for the ${parts[2]} parts together (${parts[3]} iterations) and the header says ${dps}`);
} else if (/first part only|parts together/.test(rep)) console.error("warning: the report carries a parts banner this script cannot read");
else {
  // The DPS cell shows one decimal and the sample table under it two. A Batch
  // Sim's summary.csv rounds the finer figure (a run at 3,885.47 reads 3,885.5
  // in the cell and is 3,885); the number a single run showed rounded the cell
  // (4,087.47, cell 4,087.5, shown as 4,088). The header may hold either.
  // A mean the table prints at a half is a finer figure still, which the
  // summary has rounded on either side: 5,042.50 was 5,043 (Fire's Nibelung
  // build, 2026-12-06) and 2,188.50 is 2,188 (Subtlety's WotLK build,
  // 2026-12-07). Such a header fits its report on both.
  const mean = rep.match(/Damage Per Second<\/th>\s*<\/tr>\s*<tr>\s*<td class="left">Count<\/td>\s*<td class="right">[\d,]+<\/td>\s*<\/tr>\s*<tr>\s*<td class="left">Mean<\/td>\s*<td class="right">([\d,.]+)<\/td>/);
  const shown = [repDps && repDps[1], mean && mean[1]].filter(Boolean);
  const fits = (x) => { const v = +x.replace(/,/g, ""); return Math.round(v) === dps || (/\.50$/.test(x) && Math.floor(v) === dps); };
  if (shown.length && !shown.some(fits)) console.error(`warning: report DPS ${shown.join(" / ")} differs from the header's ${dps}`);
}

// ---------------------------------------------------------------- rows
const everyRow = [];
for (const x of CLASSES) for (const L of Object.keys(x.lists || {})) for (const r of x.lists[L]) everyRow.push({ c: x, L, r });
// a build's rows are on the page too; a list's own rows come first
for (const x of CLASSES) for (const L of Object.keys(x.builds || {})) for (const b of x.builds[L]) for (const r of b.rows || []) everyRow.push({ c: x, L, r });
const prevBuild = BUILD ? ((c.builds || {})[LIST] || []).find((b) => b.id === BUILD) : null;
const prevRows = prevBuild ? prevBuild.rows : (c.lists || {})[LIST] || [];
if (BUILD && !BUILD_LABEL && !prevBuild) { console.error("--build needs --label the first time"); process.exit(2); }
const problems = [];
const notes = [];
const PROC_SLOTS = ["Head", "Wrist", "Neck", "Ring 1", "Ring 2"];   // validate.js, SOCKET_PROC_SLOTS
const DROPS_WITH_SOCKET = new Set([150459, 231447]);                // validate.js, DROPS_WITH_SOCKET
const rows = [];
for (const g of gear) {
  const it = GD.items[g.id];
  if (!it) { problems.push(`${g.slot}: item ${g.id} is not in gamedata.json - node gamedata.js --fetch`); continue; }
  const at = ilvlAt[g.slot];
  if (!at) problems.push(`${g.slot}: the report's gear table has no ${g.slot} line`);
  const ilvl = g.ilvl != null ? g.ilvl : at ? at.ilvl : null;
  if (at && g.ilvl != null && at.ilvl !== g.ilvl) problems.push(`${g.slot}: profile ilevel=${g.ilvl}, report ran it at ${at.ilvl}`);
  const same = (r) => r.wowhead === g.id;
  const prev = prevRows.find((r) => r.slot === g.slot && same(r)) || prevRows.find(same);
  // The row to carry source, enchant spell and badges from: this list's own
  // row for the item, else a row of the page at the same item level (its
  // badges hold at that level), else any row for the item.
  const lvl = g.ilvl != null ? g.ilvl : at ? at.ilvl : null;
  const atLvl = (x) => same(x.r) && (lvl == null || x.r.ilvl === lvl);
  const anyRow = (prev && (lvl == null || prev.ilvl === lvl)) ? prev
    : (everyRow.find((x) => x.c === c && atLvl(x)) || everyRow.find(atLvl) || (prev ? { r: prev } : null)
       || everyRow.find((x) => x.c === c && same(x.r)) || everyRow.find((x) => same(x.r)) || {}).r;
  const row = { slot: g.slot, item: it.name, wowhead: g.id };
  if (it.quality !== 4) row.q = it.quality;
  if (ilvl != null) row.ilvl = ilvl;
  row.source = anyRow && anyRow.source ? anyRow.source : "SOURCE?";
  if (row.source === "SOURCE?") problems.push(`${g.slot}: ${it.name} (${g.id}) has never been on the page - write its source`);
  if (g.enchant != null) {
    const en = GD.enchants[g.enchant];
    if (!en) problems.push(`${g.slot}: enchant ${g.enchant} is not in gamedata.json - node gamedata.js --fetch`);
    // the spell the page links for this enchant, on this slot first
    const fits = (x) => x.r.enchsp != null && GD.spells[x.r.enchsp] && GD.spells[x.r.enchsp].enchants.includes(g.enchant);
    const hit = everyRow.find((x) => x.r.slot === g.slot && fits(x)) || everyRow.find(fits);
    const own = en && en.spell && GD.spells[en.spell] ? en.spell : null;   // the enchant table's own spell
    if (hit) { row.ench = hit.r.ench; row.enchsp = hit.r.enchsp; }
    else if (own) { row.ench = GD.spells[own].name.replace(/^Apply /, ""); row.enchsp = own; }
    else problems.push(`${g.slot}: enchant ${g.enchant}${en ? " (" + en.name + ")" : ""} has no spell on the page - add ench/enchsp by hand (and gamedata.js MANUAL_SPELLS if the data cannot resolve it)`);
  }
  if (g.gems.length) {
    const seen = [];
    for (const id of g.gems) {
      const gi = GD.items[id];
      if (!gi) { problems.push(`${g.slot}: gem ${id} is not in gamedata.json`); continue; }
      const e = seen.find((x) => x.id === id);
      if (e) e.n++; else { const x = { id, name: gi.name, n: 1 }; if (gi.quality !== 4) x.q = gi.quality; seen.push(x); }
    }
    row.gems = seen;
  }
  // Badges carry over; the Socket Proc badge only when the row still shows
  // the gem count the badge was read on (a ring at another item level has
  // other sockets).
  const gemsOf = (r) => (r.gems || []).reduce((n, x) => n + (x.n || 1), 0);
  if (anyRow && anyRow.hm && (anyRow.hm !== "socket" || gemsOf(anyRow) === g.gems.length)) row.hm = anyRow.hm;
  // One gem over the item's sockets on a helm, bracers, a neck or a ring is a
  // socket proc, and validate.js asks for the badge: written here.
  // Not on a piece that drops with its socket (validate.js, DROPS_WITH_SOCKET).
  if (row.hm === "socket" && DROPS_WITH_SOCKET.has(g.id)) delete row.hm;
  if (!row.hm && !DROPS_WITH_SOCKET.has(g.id) && PROC_SLOTS.includes(g.slot) && g.gems.length - it.sockets === 1) { row.hm = "socket"; notes.push(`${g.slot}: ${it.name} shows one gem more than its ${it.sockets} socket(s) - badged Socket Proc`); }
  // A note stays with the list or the build it was written on: a new build
  // is read against the record's rows for sources and badges, not its notes.
  if (prev && prev.why && !(BUILD && !prevBuild)) row.why = prev.why;
  rows.push(row);
}
rows.sort((a, b) => ORDER.indexOf(a.slot) - ORDER.indexOf(b.slot));

// Notes. A note is free text written for the list as it was. It is carried
// with its item, and may no longer be true of the list as it is: four notes
// went on pointing at alternates their re-run lists had lost, and two quoted
// numbers of an older run, until 2026-12-07. So every note carried is named,
// and a note whose item is off the list is named as lost: it is not carried
// to the item that took the slot.
if (!(BUILD && !prevBuild)) for (const p of prevRows) {
  if (!p.why) continue;
  const now = rows.find((x) => x.wowhead === p.wowhead);
  if (now) notes.push(`${now.slot}: the note on ${now.item} is carried - read it against this run: "${p.why}"`);
  else problems.push(`${p.slot}: ${p.item} is off the list and its note is not carried - write one for the new row if it is still wanted: "${p.why}"`);
}

// consumables: the profile's against the panel's (a build's own panel when
// it has one). An elixir may stand in the flask's place: a flask or an elixir
// the profile switches off and the panel still shows is said too.
const tok = (s) => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const listCons = c.consumables && (c.consumables.potion || c.consumables.flask || c.consumables.food || c.consumables.oil) ? c.consumables : (c.consumables || {})[LIST];
const cons = (prevBuild && prevBuild.consumables) || listCons;
const lineOf = (k) => (lines.find((l) => l.startsWith(k + "=")) || "").slice(k.length + 1);
const want = { potion: lineOf("potion"), flask: lineOf("flask"), elixir: lineOf("elixir"), food: lineOf("food") };
for (const k of ["potion", "flask", "elixir", "food"]) {
  const have = cons && cons[k] && cons[k].item;
  if (want[k] && want[k] !== "disabled" && tok(have) !== tok(want[k])) problems.push(`consumables: profile ${k}=${want[k]}, the panel shows ${have || "nothing"} - update the panel by hand`);
  else if (want[k] === "disabled" && have && (k === "flask" || k === "elixir")) problems.push(`consumables: profile ${k}=disabled, the panel shows ${have} - update the panel by hand`);
}

// ---------------------------------------------------------------- write
if (BUILD) {
  c.builds = c.builds || {}; c.builds[LIST] = c.builds[LIST] || [];
  const b = prevBuild || { id: BUILD, label: BUILD_LABEL };
  if (BUILD_LABEL) b.label = BUILD_LABEL;
  if (BUILD_TAG) b.tag = BUILD_TAG;
  Object.assign(b, { dps, prov: `simmed ${simDate} · BracketSim`, talents, stats, rows });
  // (a build whose consumables differ from the list panel is caught above; set its consumables by hand)
  if (!prevBuild) c.builds[LIST].push(b);
  if (RECORD_LABEL) { c.buildLabel = c.buildLabel || {}; c.buildLabel[LIST] = RECORD_LABEL; }
} else {
c.dpsByList = c.dpsByList || {}; c.dpsByList[LIST] = dps;
if (LIST === "alltime") c.dps = dps;
c.talents = c.talents || {}; c.talents[LIST] = talents;
c.prov = c.prov || {}; c.prov[LIST] = `simmed ${simDate} · BracketSim`;
c.stats = c.stats || {}; c.stats[LIST] = stats;
c.lists = c.lists || {}; c.lists[LIST] = rows;
if (c.rawByList && c.rawByList[LIST] != null) { delete c.rawByList[LIST]; if (!Object.keys(c.rawByList).length) delete c.rawByList; problems.push(`rawByList.${LIST} dropped: an effective number needs its factor re-read on the new run`); }
}

const J = (v) => JSON.stringify(v).replace(/,"/g, ', "').replace(/":/g, '": ');
const Jrow = (v) => J(v).replace(/,\{/g, ", {");
function fmtSpec(x) {
  const scalar = ["id", "cls", "primary", "name", "spec", "color", "hidden", "dps", "dpsByList", "rawByList"];
  const head = [];
  for (const k of scalar) if (k in x) head.push(`${k}:${J(x[k])}`);
  const out = ["{ " + head.join(", ") + ","];
  const rest = Object.keys(x).filter((k) => !scalar.includes(k));
  rest.forEach((k, i) => {
    const last = i === rest.length - 1;
    if (k === "lists") {
      out.push("  lists:{");
      const ls = Object.keys(x.lists);
      ls.forEach((L, j) => {
        out.push(`    ${L}:[`);
        x.lists[L].forEach((r, n) => out.push(`      ${Jrow(r)}${n === x.lists[L].length - 1 ? "" : ","}`));
        out.push(`    ]${j === ls.length - 1 ? "" : ","}`);
      });
      out.push("  }" + (last ? "" : ","));
    } else out.push(`  ${k}:${Jrow(x[k])}${last ? "" : ","}`);
  });
  out.push("}");
  return out.join("\n");
}
html = html.slice(0, S) + "const CLASSES = [\n" + CLASSES.map(fmtSpec).join(",\n") + "\n];" + html.slice(E);
if (!DRY) fs.writeFileSync(PAGE, html);

console.log(`${SPEC}/${LIST}${BUILD ? " build " + BUILD : ""}: ${dps} DPS, simmed ${simDate} on BracketSim, ${rows.length} rows, stats main ${stats.main} stam ${stats.stam} crit ${stats.crit} mastery ${stats.mastery} haste ${stats.haste} vers ${stats.vers}`);
for (const r of rows) console.log(`  ${r.slot.padEnd(9)} ${r.item} (${r.wowhead}) ilvl ${r.ilvl}${r.ench ? " / " + r.ench : ""}${r.gems ? " / " + r.gems.map((g) => (g.n > 1 ? g.n + "x " : "") + g.name).join(", ") : ""}${r.hm ? " / hm:" + r.hm : ""}`);
for (const n of notes) console.log("   " + n);
for (const p of problems) console.log("!  " + p);
console.log(DRY ? "(dry run - nothing written)" : `${PAGE} written - now: node validate.js ${PAGE} && node lint_profiles.js --page ${PAGE} "${path.dirname(PROFILE)}"`);
process.exit(problems.length ? 1 : 0);
