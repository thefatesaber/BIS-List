#!/usr/bin/env node
// A page of its own for every list and build, so that a link to one shows its
// own card where it is pasted. The site is one page and its views are named
// after the "#" (#warrior/fury/herald), which a link preview never sees: every
// link to the site showed the same card. This script writes, for each view, a
// small page at the same words as a path:
//
//   warrior/fury/                      Fury's All-Time list (the spec alone)
//   warrior/fury/herald/               a list
//   warrior/fury/herald/wotlk/         a build of it
//
// Each page carries the card (title, description, the class's colour, the
// site's share image) and sends a visitor on to the view at once. The page's
// "Copy link" button copies these addresses.
//
//   node sharepages.js            write the pages, and remove one this script
//                                 wrote for a view the page no longer has
//   node sharepages.js --check    exit 1 if a page is missing, differs from
//                                 what would be written, or is left over
//
// What a card says is read off index.html: the names, the numbers of record,
// a build's label and tag, the site's address (rel=canonical) and its share
// image (og:image). So the pages are written again whenever one of those
// changes: after rebase_list.js, after a spec, a list or a build is added,
// renamed or removed. CI runs --check, which fails a page left behind.

const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const args = process.argv.slice(2);
const CHECK = args.includes("--check");
const PAGE = args.find((a) => !a.startsWith("--")) || path.join(ROOT, "index.html");
const MARK = "<!-- written by sharepages.js from index.html: do not edit -->";
const SITE = "Fate BiS Compendium";

// ---------------------------------------------------------------- page data
let CLASSES, LIST_TYPES, html;
try {
  html = fs.readFileSync(PAGE, "utf8");
  const blocks = html.match(/<script>([\s\S]*?)<\/script>/g) || [];
  const code = blocks.sort((a, b) => b.length - a.length)[0]
    .replace(/^<script>/, "").replace(/<\/script>$/, "");
  const cut = code.search(/^(const|let|function)\s+\$\s*=|^function whLink/m);
  ({ CLASSES, LIST_TYPES } = new Function((cut > 0 ? code.slice(0, cut) : code) +
    "\nreturn { CLASSES, LIST_TYPES };")());
} catch (e) { console.error(`cannot read page data from ${PAGE}: ${e.message}`); process.exit(2); }

const head = (re, what) => {
  const m = html.match(re);
  if (!m) { console.error(`${PAGE}: no ${what} to read the site's address from`); process.exit(2); }
  return m[1];
};
const BASE = head(/<link rel="canonical" href="([^"]+)"/, "rel=canonical");
const IMAGE = head(/<meta property="og:image" content="([^"]+)"/, "og:image");
if (!/^https:\/\/.+\/$/.test(BASE)) { console.error(`rel=canonical "${BASE}" is not an https address ending in "/"`); process.exit(2); }

// The page's own slug: a class's and a spec's name as the address writes them.
const slugify = (v) => String(v).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const specOf = (c, L) => (typeof c.spec === "string" ? c.spec : (c.spec || {})[L] || (c.spec || {}).alltime || "");
const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
const n = (v) => v.toLocaleString("en-US");

// ---------------------------------------------------------------- the pages
// One entry a page: its folder, the view it opens, and its card.
const pages = [];
for (const c of CLASSES) {
  if (c.hidden) continue;                       // a preview is not listed and has no card
  const lists = LIST_TYPES.filter((l) => ((c.lists || {})[l.id] || []).length && (c.dpsByList || {})[l.id]);
  for (const l of lists) {
    const who = `${specOf(c, l.id)} ${c.name}`;
    const dir = [slugify(c.name), slugify(specOf(c, l.id)), l.id];
    const others = lists.filter((x) => x.id !== l.id).map((x) => `${x.label} ${n(c.dpsByList[x.id])}`).join(" · ");
    const record = {
      dir, view: dir.join("/"), color: c.color, link: `${who}, ${l.label}`,
      title: `${who} · ${n(c.dpsByList[l.id])} DPS · ${l.label}`,
      desc: `Best in slot at level 30, simmed fully raid-buffed on BracketSim.${others ? " " + others + "." : ""}`,
    };
    pages.push(record);
    // The spec alone is its All-Time list, as the page reads "#warrior/fury".
    if (l.id === "alltime") pages.push(Object.assign({}, record, { dir: dir.slice(0, 2), view: dir.slice(0, 2).join("/") }));
    const recLabel = (c.buildLabel || {})[l.id];
    for (const b of ((c.builds || {})[l.id] || [])) {
      const bdir = dir.concat(b.id);
      pages.push({
        dir: bdir, view: bdir.join("/"), color: c.color, link: `${who}, ${l.label}, ${b.label}`,
        title: `${who} · ${n(b.dps)} DPS · ${l.label} · ${b.label}`,
        desc: `${b.label} build of the ${l.label} list${b.tag ? ` (${b.tag})` : ""}, simmed fully raid-buffed on BracketSim at level 30. ` +
              `The list's number of record is ${n(c.dpsByList[l.id])}${recLabel ? ` (${recLabel})` : ""}.`,
      });
    }
  }
}
{
  const seen = new Set();
  for (const p of pages) {
    if (!p.dir.every((s) => /^[a-z0-9-]+$/.test(s))) { console.error(`"${p.dir.join("/")}" is not a path of plain slugs`); process.exit(2); }
    if (seen.has(p.view)) { console.error(`two views share the address ${p.view}`); process.exit(2); }
    seen.add(p.view);
  }
}

function render(p) {
  const up = "../".repeat(p.dir.length), to = `${up}#${p.view}`, url = `${BASE}${p.view}/`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
${MARK}
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)} · ${SITE}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="theme-color" content="${esc(p.color)}">
<meta name="color-scheme" content="dark">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(IMAGE)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${SITE}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(IMAGE)}">
<script>location.replace(${JSON.stringify(to)});</script>
</head>
<body style="margin:0; padding:24px; background:#0c0f15; color:#e8e5dd; font:15px/1.5 system-ui, sans-serif">
<p><a style="color:#e8e5dd" href="${esc(to)}">${esc(p.link)}: open the list</a></p>
</body>
</html>
`;
}

// ---------------------------------------------------------------- on disk
// The pages this script wrote: every index.html under a class's folder that
// carries its mark. A folder is a class's when its name is a class's slug.
const classDirs = [...new Set(CLASSES.map((c) => slugify(c.name)))];
function written(dir, out) {
  for (const e of fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }) : []) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) written(f, out);
    else if (e.name === "index.html" && fs.readFileSync(f, "utf8").includes(MARK)) out.push(f);
  }
  return out;
}
const onDisk = new Set(classDirs.flatMap((d) => written(path.join(ROOT, d), [])));
const fileOf = (p) => path.join(ROOT, ...p.dir, "index.html");
const rel = (f) => path.relative(ROOT, f).split(path.sep).join("/");

const missing = [], differs = [], wanted = new Set();
for (const p of pages) {
  const f = fileOf(p), want = render(p);
  wanted.add(f);
  if (!fs.existsSync(f)) missing.push(f);
  // Line ends apart: a checkout with core.autocrlf=true holds every page with CRLF, and read byte for
  // byte against what this script writes all 155 came out "out of date" there (found 2026-12-08).
  else if (fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n") !== want.replace(/\r\n/g, "\n")) {
    if (!onDisk.has(f)) { console.error(`${rel(f)} exists and was not written by this script: it is in the way`); process.exit(2); }
    differs.push(f);
  }
  if (!CHECK && (missing.includes(f) || differs.includes(f))) {
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, want);
  }
}
const leftover = [...onDisk].filter((f) => !wanted.has(f));
if (!CHECK) for (const f of leftover) {
  fs.unlinkSync(f);
  // and the folders it leaves empty, up to the class's
  for (let d = path.dirname(f); d !== ROOT && !fs.readdirSync(d).length; d = path.dirname(d)) fs.rmdirSync(d);
}

const specs = CLASSES.filter((c) => !c.hidden).length;
const count = `${pages.length} pages: ${specs} specs, ${pages.filter((p) => p.dir.length === 3).length} lists, ${pages.filter((p) => p.dir.length === 4).length} builds`;
if (CHECK) {
  for (const f of missing) console.log(`x  ${rel(f)} is missing`);
  for (const f of differs) console.log(`x  ${rel(f)} is not what index.html says today`);
  for (const f of leftover) console.log(`x  ${rel(f)} is for a view the page no longer has`);
  const bad = missing.length + differs.length + leftover.length;
  console.log(bad ? `\n${bad} share page(s) out of date - run: node sharepages.js` : `${count}, every one as index.html has it`);
  process.exit(bad ? 1 : 0);
}
console.log(`${count} - ${missing.length} new, ${differs.length} rewritten, ${leftover.length} removed, ${pages.length - missing.length - differs.length} unchanged`);
