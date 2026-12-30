# Fate — BiS Compendium

Sim-validated best-in-slot lists for World of Warcraft at level 30: 28 specs
across all 13 classes on three lists, every list fully raid-buffed.

**The site: https://thefatesaber.github.io/BIS-List/**

| List | What it holds |
|---|---|
| All-Time | Best in slot regardless of obtainability: removed, legacy and unobtainable items included |
| Obtainable | Best in slot among items that can still be farmed |
| Herald of the Titans | Best in slot under the achievement's rules |

Every number on the site is a SimulationCraft result, run on
[BracketSim](https://bracketsim.gg) with the site's raid-buff set. The exact
input of each run and its report are kept in `list/`.

## What is in here

| Path | What it is |
|---|---|
| `index.html` | The site: one self-contained page, data included. Three views beside the lists: How to read this, Rankings (`#all-specs`) and Buff worth (`#buff-worth`, or `#buff-worth/obtainable`, `/herald`, `/wotlk` for another list) |
| `list/All-time/`, `list/Obtainable/`, `list/Herald/` | The BracketSim runs behind the site's numbers, one pair per list: `<DPS> - <Class> <Spec>.simc` and its report `<DPS> - <Class> <Spec>.html`; an alternative build of a list adds `<DPS> - <Class> <Spec> - <Build>.simc/.html` beside them. A list the site still shows from Raidbots has no file here until it is re-run |
| `list/Buff worth/` | The Batch Sim summaries behind the Buff worth rows and the script that writes the minus-one files; its README says how to read them |
| `list/old/` | The Raidbots-era profiles: the self-buffed rail (`All-time/`, `Obtainable/`, `Herald/`), `All-time Full buffed/`, and `Dummy mode/` working copies. No number the site shows comes from these any more; no check covers them |
| The loose profiles in `list/` | Working copies that Fate keeps and uses; not lists of record either |
| `CHANGELOG.txt` | Every change, dated, newest first. The site's header shows the latest entry |
| `PROJECT.md` | Working notes: conventions, rulings and the record of each change |
| `validate.js` | Checks the page's data |
| `rebase_list.js` | Puts a BracketSim run (profile and report) on the page: number, talents, stats and rows of one list |
| `lint_profiles.js` | Checks each sim profile against its list on the page |
| `gamedata.js`, `gamedata.json` | The game data both checks read, and the script that rebuilds it |
| `stale.js` | Re-runs the stored profiles on a local SimulationCraft build, to spot numbers that have drifted |
| `diffdata.js` | Prints what changed in the page's data between two versions |
| `stats.xlsx` | A scratch sheet for comparing gem budgets |
| `talentdata.js`, `assets/talents.js` | The talent trees the Talents card draws, and the script that rebuilds them |
| `rotationicons.json` | The icon name of each ability and item the Rotation section shows |
| `rotationdata.js`, `rotationtext.js`, `assets/rotations.js` | The Rotation section under each list: the script that reads it off the reports, the sentences it uses, and the rows the page draws |
| `assets/` | Icons, the share image and the talent trees |
| `sharepages.js`, and one folder a class (`warrior/`, `death-knight/`, ...) | A small page for every list and build, at the view's words as a path (`warrior/fury/herald/`), so that a link to it shows its own card; it sends a visitor on to the view. The script writes them from `index.html`; the page's Copy link button gives their addresses |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are, with no Jekyll build |
| `404.html` | What GitHub Pages serves for an address with no file: it sends an address written as a path (`/warrior/fury/herald`) to that view, and says so when there is nothing to send it to |

## Checking a change

```
node validate.js index.html
node lint_profiles.js --page index.html "list/All-time" "list/Obtainable" "list/Herald"
node sharepages.js --check
```

All three run on every push and need Node and nothing else. When a number, a name or a
build changes, `node sharepages.js` writes the share pages again.
