# Buff worth runs

The Buff worth panels and the all-specs charts are built from minus-one runs on
BracketSim's Batch Sim (Run on My PC): one `.simc` file an entry and a buff, every
file the entry's profile with one buff switched off in BracketSim's option block
(raid buffs, Flame Cap) or in the profile's own lines (potion, flask, food,
temporary_enchant), plus a baseline with everything on. `make_batch.py` writes them;
`entries` is the list of (profile, actor name, page id, class, title).
`make_batch_all.py` (2026-12-06) writes the whole board in one batch, for every record the page
holds, and a manifest of what each file switches; since 2026-12-07 each file carries the
character Fate plays in its class (the script's ROSTER; PROJECT.md, Standing rulings). Since
2026-12-11 it reads a spec on the lists it has, and leaves Augmentation's records out by name:
BracketSim sims an Augmentation profile in the mode its option block names, a line the script
does not write yet.

Read the numbers from `summary.csv`, not from the HTML reports: Batch Sim splits the
20,000 iterations across the machine's cores and builds each report from the first
part only (646 iterations here), while the csv's `dps` is the mean of all parts.
A cell is baseline minus the leg; Hunter's Mark is not run (a flat 3%, so the number
of record x 3/103). The spec's own cast is run with SimC's override for the buff in the
file (`override.skyfury=0` and so on), since BracketSim's box may leave a buff the
character provides; a mage's precombat `arcane_intellect` line is removed as well.

- `2026-11-07 batch - summary.csv`: 614 files, every BracketSim entry (27 All-Time
  records, 20 All-Time builds, 15 Obtainable records). Its Havoc, Enhancement and
  Balance primary-buff legs tested the wrong buff; the Survival All-Time baseline lost
  its main-hand stone in that run.
- `2026-11-09 test10 - summary.csv`: the ten files that replace those: Havoc and
  Enhancement without Battle Shout, Balance without Arcane Intellect, the Survival
  baseline, and six checks.
- `2026-11-09 own casts - summary.csv`: the 24 own-cast cells (Skyfury on the shamans,
  Battle Shout on the warriors, Mark of the Wild on the druids, Arcane Intellect on the
  mages) and the three cells the first batch missed (the Enhancement builds' Battle
  Shout, Balance Nibelung's Arcane Intellect). The mages read 0 here: the override
  removed the raid aura but not their own precombat cast.
- `2026-11-09 own casts mages - summary.csv`: the eight mage files again with the
  precombat line removed; these are the mages' own-cast cells.
- `2026-11-09 bare and power infusion - summary.csv`: every entry run bare (every raid
  buff, Hunter's Mark and every consumable off, the own cast overridden) for the Total
  row, and with the Power Infusion box ticked for the Power Infusion row.
- `2026-11-09 power infusion without the rotation line - summary.csv`: sixteen entries
  (Balance, Survival, Windwalker, Demonology, Fury, Devastation and their builds) whose
  rotation carries its own `invoke_external_buff,name=power_infusion` line with a
  condition that never fires at 30; BracketSim honours the line instead of applying PI
  itself, so they read 0 to 1.6%. Run again with the line removed they read 2.5 to 3.8%
  like the rest; these are their cells.
- `2026-11-09 armor shred - summary.csv` and `... rerun - summary.csv`: every entry with a
  teammate's armor debuff on the target - Annihilator + Phantom Blade, Annihilator alone,
  Phantom Blade alone - written in the option block as `Teammate armor reduction: Annihilator,
  Phantom Blade` (a raw `bracketsim_ally_armor_shred=` line is NOT honoured by the batch;
  the block is). Two runs of the first pass dropped their stone and were run again.
- `2026-11-09 flame cap on non-fire specs - summary.csv`: the 44 non-fire entries run
  with Flame Cap ticked. Every cell is within 3 DPS of zero: BracketSim gives those
  classes nothing from it, so Flame Cap stays a fire-caster row. (The All-Time Survival
  file lost its main-hand stone in this run as in the first batch - a Batch Sim flake
  with a main-hand stone beside an off-hand rune; the ten-file run of the same file
  kept it, and that is the baseline of record.)
- `2026-12-06 batch - summary.csv`: 1,976 files, the board of record until 2026-12-08. Every
  record of the page (27 specs on three lists, 20 All-Time builds, 27 Herald WotLK builds) with
  every leg of the batches above in one run: baseline, the raid buffs one at a time (the own
  cast forced off),
  Flame Cap where the record runs it, the consumables one at a time and together (`no Elixir`
  where a record runs an elixir), `bare`, `with Power Infusion` (and `with Power Infusion,
  rotation line out` for the six specs named above), and the three armor scenarios. The reports
  of this batch are whole runs of 20,000 iterations and their means are the csv's numbers.
  Every run was checked against its file (stones on the weapons, buff tables changed by the
  leg alone); none dropped its stone. The first column carries the folder the file was in.
- `2026-12-06 feral wotlk build - summary.csv`: 15 files, the same legs on Feral's WotLK build as
  landed that evening (3,694, Black Ice with the Herald list's enchants). They replace the
  batch's 15 rows `HE - Druid Feral - WotLK`, which are the 3,138 record's.
- `2026-12-07 frost dk all-time - summary.csv`: 16 files, Frost Death Knight's All-Time record
  with `ilevel=33` written on its neck line (the line had none and the engine ran the neck at
  30): the record's own run, stat weights on (4,629), and the 15 legs of the batch on it, whose
  baseline reads 4,624. The 15 replace the batch's rows `AT - Death Knight Frost`, which are the
  4,609 record's. These runs are on BracketSim's build git d57cd60 where the batch is on
  754d45e; leg for leg they read 13 to 24 above the batch's, 17.3 on average, the neck's one
  point of haste and one of mastery. The first column carries the two folders a file was in,
  and the report names are cut short for it.
- `2026-12-07 feral all-time - summary.csv`: 19 files, run after the 128 records were run again
  that evening on BracketSim's build git d57cd60. Fifteen are the legs of the batch on Feral's
  All-Time record, which reads 4,615 on that build where it read 4,892 on 754d45e (The
  Jackhammer's haste proc is up 32.7% of the fight where 51.1%): the baseline reads 4,616, and
  the 15 replace the batch's rows `AT - Druid Feral`, which are the 4,892 record's. Leg for leg
  they read 182 to 348 under the batch's. The four others are two records run again with stat
  weights on, twice each, after their first runs lost a weapon stone in Batch Sim: Survival's
  All-Time record (4,387 and 4,385) and Outlaw's Blackout Truncheon build (3,722 and 3,724). The
  first run of each is the record, and neither has rows here: their panels are the batch's.
- `2026-12-08 batch - summary.csv`: 1,976 files, the board of record. The batch of 2026-12-06
  written again on the records of 2026-12-07, every one a run of BracketSim's build git d57cd60: the
  same legs under the same file names, each file under the character of its class where the batch of
  2026-12-06 named its actor after the entry. Run from 23:45 on 2026-12-07 to 01:10 on 2026-12-08.
  The reports are whole runs of 20,000 iterations and their means are the csv's numbers. Every run
  was checked against its file (stones on the weapons, buff tables changed by the leg alone). Ten
  lost a weapon buff in Batch Sim and are void, their rows left in the csv as they came, 66 to 489
  DPS under their runs of record: `AT - Hunter Survival` and `AT - Hunter Survival - Heartrazor` on
  baseline, no Battle Shout, no Drums of Fury and no Mark of the Wild (the main-hand stone on the
  first, the stone and the off-hand rune on the second), and the baselines of `HE - Demon Hunter
  Havoc` and `HE - Demon Hunter Havoc - WotLK` (the off-hand stone). The first column carries the
  folder the file was in.
- `2026-12-08 batch rerun - summary.csv`: 20 files, the ten void files of the batch again, two
  copies each (the second in the folder `1 raid buffs, second copy`), run at 01:44 on 2026-12-08.
  All twenty kept their weapon buffs. The first copy of each is the row of record, in place of the
  batch's row of the same file; the second reads within 2 DPS of it.
- `2026-12-08 full raid set - summary.csv`: 1,007 files, run from 10:34 to 11:34 on 2026-12-08 on
  Fate's ruling of that morning. The 61 records whose headers left Blessing of the Bronze, Power
  Word: Fortitude and the Bleeding box unticked (46 All-Time, 15 Obtainable) are run again with
  them, and with the other spec group's primary buff where the header left it out (Arcane Intellect
  on 23, Battle Shout on 30), so that every record of the page ticks the same nine raid boxes.
  Folder `0 record` holds the 61 records' own runs, stat weights on: the numbers of record of those
  lists and builds. The four other folders hold the legs of the batch under the same boxes, 946
  files: they are the rows of record of those 61 entries, in place of every row the batch has under
  the same entry (`AT - ...` and `OB - ...`). Retribution's All-Time record, twelve Obtainable
  records and every Herald entry ticked the boxes already and keep the batch's rows. The reports are
  whole runs of 20,000 iterations on git d57cd60 and their means are the csv's numbers. Every run
  was checked against its file (stones on the weapons, buff tables changed by the leg alone); none
  lost a weapon buff. The first column carries the folder the file was in.
- `2026-12-08 rulings - summary.csv`: 184 files, run from 14:15 to 14:29 on 2026-12-08 on three of
  Fate's rulings of that day: whole runs of 20,000 iterations on git d57cd60, their means the csv's
  numbers, every run checked against its file (stones on the weapons, buff tables changed by the leg
  alone), none without its weapon buff. The rows are in the order Batch Sim returned them, and the
  first column carries the folder the file was in. Folder `0 record` holds 14 record runs, stat
  weights on; the four other folders hold 170 legs. Seven entries are of record, the record run
  their number on the page and the legs their rows, in place of every row an earlier summary has
  under the same entry. Five are All-Time entries with Heart of Roccor at item level 51 where they
  ran it at 36: `AT - Warrior Arms`, `AT - Warrior Fury - With BRE`, `AT - Warrior Fury - UTB +
  UTB`, `AT - Death Knight Frost` and `AT - Death Knight Unholy`, 77 legs. Two are Herald WotLK
  builds with the Flame Cap box ticked: `HE - Mage Fire - WotLK` and `HE - Evoker Devastation -
  WotLK`, 33 legs, a `no Flame Cap` leg on each, which is their new Flame Cap row. The 67 other rows
  are a test and feed no panel: Marksmanship's and Frost Death Knight's WotLK builds on Flask of
  Endless Rage (`... WotLK flask`) and on Winterfall Firewater (`... WotLK winterfall`), each a
  record run and 15 legs, beside the two builds `as stored` on Darkmoon Firewater and Marksmanship's
  Herald list on Winterfall Firewater, record runs alone. The three consumables read alike, within a
  run's error: the engine counts a stat buff in whole points, and each of the three is 7 attack
  power at level 30 (PROJECT.md, Standing rulings). Both builds stay as stored.
- `2026-12-08 weapon winners - summary.csv`: 274 files, run from 22:33 to 23:00 on 2026-12-08, the
  follow-up of the weapon test of that day (list/Weapon test): whole runs of 20,000 iterations on
  git d57cd60, their means the csv's numbers, every run checked against its file, none without its
  weapon buff. Folder `0 record` holds the fifteen records that took a better weapon, stat weights
  on, and the four folders after it their 229 legs: the record run is the number of the page and the
  legs are the rows of record, in place of every row an earlier summary has under the same entry
  (`AT - Monk Windwalker`, `OB - Monk Windwalker`, `HE - Monk Windwalker` and its `- WotLK`, `HE -
  Hunter Survival`, `HE - Shaman Enhancement`, `HE - Rogue Assassination` and their `- WotLK`, `HE -
  Rogue Subtlety - WotLK`, `HE - Demon Hunter Havoc - WotLK`, `AT - Paladin Retribution`, `AT -
  Warrior Arms`, `AT - Death Knight Unholy`). Folder `5 pairs` holds 30 runs that feed no panel: the
  same weapon in both hands on twenty records and ten controls, read in list/Weapon test/README.md.
- `2026-12-09 unholy sockets - summary.csv`: 49 files, run from 00:45 to 00:55 on 2026-12-09 on
  Unholy's All-Time list as Fate ran it that night (PROJECT.md, Open rulings): whole runs of 20,000
  iterations on git 0429222, their means the csv's numbers, every run checked against its file, none
  without its weapon buff. His profile wears three pieces at item level 51 whose lines name one
  socket and carry two gems. Folder `0 control` is that profile as sent (3,621, as his own run
  read). Folders `A two gems`, `B two gems BRD one gem Black Temple` and `C one gem` are three
  readings of the sockets, each a run of record (`- record`, stat weights on) and its 15 legs: two
  gems on the three with the second socket named (3,620), two on the Blackrock Depths neck and ring
  and one on the Black Temple ring (3,582), one on the three (3,507). Folder `A two gems` is of
  record since patch 378 (`C one gem` was for patch 377, before the second socket was settled): its
  record run is the number of the page and its legs are the rows of record of `AT - Death Knight
  Unholy`, in place of every row an earlier summary has under that entry. The 33 other rows feed no
  panel. The three readings carry the same file names in three folders, which Batch Sim takes; it
  cuts a report's name at 80 characters, so two of folder B's reports came to one name and the
  second took `-2`.
- `2026-12-09 four records - summary.csv`: 66 files, run from 02:45 to 03:12 on 2026-12-09 on four
  records as Fate had run them on his own page that night (Retribution, Windwalker and Arms
  All-Time, Windwalker Obtainable): whole runs of 20,000 iterations on git 0429222, their means the
  csv's numbers, every run checked against its file, none without its weapon buff. Folder `0 record`
  holds the four runs of record (stat weights on), the other folders their 62 legs. On the three
  All-Time profiles the necks and rings at item level 51 run with their second socket named
  (`bonus_id=1808/10878`), where Fate's own lines wrote 1808 alone under two gems. These rows are
  the rows of record of the four entries since patch 379, in place of every row an earlier summary
  has under them; Windwalker All-Time has a `no Elixir` leg where it had `no Flask`.
- `2026-12-09 ten herald records - summary.csv`: 170 files, run from 11:01 to 11:21 on 2026-12-09 on
  ten Herald records as Fate had run them on his own page that morning (the lists of Survival,
  Windwalker, Enhancement and Assassination; the WotLK builds of Survival, Windwalker, Enhancement,
  Assassination, Havoc and Subtlety, the last two as they were stored): whole runs of 20,000
  iterations on git 0429222, their means the csv's numbers, every run checked against its file, the
  weapon buffs on wherever a profile names them, the legs that take them off aside. Folder `0
  record` holds the ten runs of record (stat weights on), folders 1 to 4 their 152 legs, the ten
  baselines among them. Folder `5 build control` holds eight runs that feed no panel: the stored
  records of the eight changed entries, run again as they stood at patch 379, which were on git
  d57cd60 (PROJECT.md, Open rulings). These rows are the rows of record of the ten entries since
  patch 380, in place of every row an earlier summary has under them. With them no panel reads
  `2026-12-08 weapon winners - summary.csv` any more: its fifteen entries have all been run again
  since (patches 378, 379 and 380).
- `2026-12-09 non-weapon builds - summary.csv`: 196 files, run from 12:51 to 13:10 on 2026-12-09 for
  the builds without Vibroblade or The Jackhammer (patch 381). Each of the twelve records that took
  one of the two in the weapon test of 2026-12-08 is run as it stands today with the weapon it had
  before the test back in its hand (Eskhandar's Right Claw, Heartrazor, Blackout Truncheon,
  Bonereaver's Edge), to see whether that or the build of before the test, which was measured then,
  is the better build without the weapon. Whole runs of 20,000 iterations on git 0429222, their
  means the csv's numbers, every run checked against its file, the weapon buffs on wherever a
  profile names them, the legs that take them off aside. Folder `0 record` holds the twelve runs of
  record (stat weights on), folders 1 to 4 their 184 legs, the twelve baselines among them. Three
  entries are builds of record on these rows since patch 381, a run of record and 16 legs each: `AT
  - Monk Windwalker - Non-Vibroblade`, `HE - Hunter Survival - Non-Vibroblade` and `HE - Hunter
  Survival - WotLK Non-Vibroblade`. The 145 rows of the nine other entries feed no panel: there the
  build of before the test reads as high or higher and is the build that landed, and its panel is
  the one it had as a record. Its rows are under the record's entry name, as they were read before
  `2026-12-08 weapon winners - summary.csv` replaced them: in `2026-12-08 batch - summary.csv` for
  Windwalker's Herald list and WotLK build, Enhancement's two, Subtlety's WotLK build and
  Retribution (`HE - Monk Windwalker`, `HE - Monk Windwalker - WotLK`, `HE - Shaman Enhancement`,
  `HE - Shaman Enhancement - WotLK`, `HE - Rogue Subtlety - WotLK`, `AT - Paladin Retribution`), in
  `2026-12-08 full raid set - summary.csv` for Windwalker's Obtainable list (`OB - Monk Windwalker`)
  and in `2026-12-08 rulings - summary.csv` for Arms and Unholy (`AT - Warrior Arms`, `AT - Death
  Knight Unholy`). One of the nine is the same profile on both sides: Subtlety's WotLK build of
  before the test is today's with its old off hand back, and reads 2,187 here on git 0429222 where
  it read 2,188 on d57cd60.
- `2026-12-09 consumables test - summary.csv`: 68 files, run from 21:57 to 22:01 on 2026-12-09: the
  ten Herald records of patch 380 (Survival's, Windwalker's, Enhancement's and Assassination's lists
  and WotLK builds, and the WotLK builds of Havoc and Subtlety), each under two potions (Potion of
  the Tol'vir, Haste Potion) by four pairings of the hands (a stone or a Hissing Rune on each);
  Enhancement runs no weapon buff and has the two potions alone. Folder `0 baseline` is the record
  as landed, `1 potion` the other potion, `2 weapon` the three other pairings, `3 both` the other
  potion under each of them. Whole runs of 20,000 iterations on git 0429222, stat weights off, their
  means the csv's numbers, every run checked against its file and for the buff of each hand and the
  potion buff in its report. It feeds no panel. Eight records read highest as landed; Enhancement's
  two read 9 and 8 higher on Potion of the Tol'vir than on the Haste Potion they run (patch 384's
  account in PROJECT.md has the cells).
- `2026-12-10 single batch - summary.csv`: 317 files, run from 00:21 to 00:50 on 2026-12-10: the
  second cut of the single batch Fate asked for on 2026-12-09 (`all-in-one-v2-2026-12-09.zip`).
  Whole runs of 20,000 iterations on git 0429222, their means the csv's numbers, every run checked
  against its file, the weapon buffs on wherever a profile names them, the legs that take them off
  aside. Folder `B0 record` holds the runs of record (stat weights on) of the eight builds without
  the weapon of patch 385, folders `B1` to `B4` their 120 legs, the eight baselines among them: `AT
  - Druid Feral - Non-Jackhammer`, `OB - Hunter Survival - Non-Vibroblade`, `OB - Shaman Enhancement
  - Non-Vibroblade`, `OB - Rogue Outlaw - Non-Vibroblade`, `HE - Rogue Outlaw - Non-Vibroblade`, `HE
  - Rogue Outlaw - WotLK Non-Vibroblade`, `OB - Rogue Subtlety - Non-Vibroblade` and `HE - Rogue
  Subtlety - Non-Vibroblade`. Folder `D0 record` holds the runs of record of Enhancement's four
  Herald entries on Potion of the Tol'vir, folders `D1` to `D4` their 56 legs: `HE - Shaman
  Enhancement`, `HE - Shaman Enhancement - WotLK`, `HE - Shaman Enhancement - Non-Vibroblade` and
  `HE - Shaman Enhancement - WotLK Non-Vibroblade`. These 188 rows are the rows of record of the
  twelve entries since patch 385, in place of every row an earlier summary has under the four of
  Enhancement (in `2026-12-09 ten herald records - summary.csv` for the list and its WotLK build;
  for the two builds, the rows `2026-12-08 batch - summary.csv` has under `HE - Shaman Enhancement`
  and `HE - Shaman Enhancement - WotLK`, which they had read since patch 381). Folder `C control`
  holds 122 runs that feed no panel: the baseline leg of each record that was still on git d57cd60,
  run on git 0429222 (PROJECT.md, Open rulings: the new build moves no spec). Folder `E potion test`
  holds seven runs that feed no panel: the baseline of the seven other Herald records that run Haste
  Potion, on Golemblood Potion (Fury's two) or Volcanic Potion (Fire, Restoration's WotLK build,
  Shadow, Affliction's two), each to be read against its record's row in `C control`; none reads
  higher by more than the runs' error but Fury's list, by 3.
- `2026-12-30 demonology and control - summary.csv`: 230 files, run from 14:12 to 14:25 on
  2026-12-30 (`demonology-control-2026-12-30.zip`), the first batch on BracketSim's build git
  e0781a7 (WoW 12.1.7.71586, hotfix 2026-12-18). Whole runs of 20,000 iterations, their means the
  csv's numbers, every run checked against its file, the weapon buffs on wherever a profile names
  them, the legs that take them off aside; the csv came with 231 CRLF pairs and is stored with LF.
  Folder `0 record` holds Demonology's five runs of record (stat weights on), each the stored
  profile line for line, and folders `1 raid buffs`, `2 consumables`, `3 total and power infusion`
  and `4 armor` their 85 legs, the five baselines among them: `AT - Warlock Demonology`, `AT -
  Warlock Demonology - Nibelung`, `OB - Warlock Demonology`, `HE - Warlock Demonology` and `HE -
  Warlock Demonology - WotLK`. These 85 rows are the rows of record of the five entries since patch
  389, in place of the rows `2026-12-08 full raid set - summary.csv` has under the first two and
  `2026-12-08 batch - summary.csv` under the three others. Each leg's buff tables are its baseline's
  but for what the leg switches; a `bare` run still shows `bleeding` on the target with the Bleeding
  box unticked (noted, not looked into). Folder `5 build control` holds 140 runs that feed no panel:
  the baseline leg of every other record the generator writes (47 on All-Time, 31 on Obtainable, 62
  on Herald; Augmentation aside), each to be read against its record's number (PROJECT.md, Open
  rulings: BracketSim's build git e0781a7). Each of the 150 record runs, baselines and control runs
  shows the buff tables of its stored report, but Enhancement's nine, which list Flametongue Weapon
  among the constant buffs where the builds before did not, their numbers unmoved. Affliction's five
  read 98 to 137 above their records and Destruction's five 38 to 92 above (on this build a
  warlock's pet gets its energy back faster with its master's haste); Outlaw's ten read 4 to 8 under
  theirs; of the 120 others 116 are within 3 and the four beyond are Windwalker's.
- `2026-12-30 all in one - summary.csv`: 245 files, run from 16:29 to 16:39 on 2026-12-30
  (`all-in-one-2026-12-30.zip`: the lot `affliction-destruction-2026-12-30.zip`, 170 files, and the
  lot `feral-destruction-windwalker-2026-12-30.zip`, 75 files, in one archive on Fate's word, each
  file as it was cut), on BracketSim's build git e0781a7. Whole runs of 20,000 iterations, their
  means the csv's numbers (four means a report prints at a half are finer figures the csv has
  rounded, three down and one up: Affliction's All-Time record, 4,276.50, is 4,276 there and on the
  page), every run checked against its file, the weapon buffs on wherever a profile names them, the
  legs that take them off aside; every run is on Fate's own character (Fatecastr, Promoting,
  Fateruler); the csv came with 246 CRLF pairs and is stored with LF. Folder `0 record` holds
  fourteen runs with stat weights on, and folders `1 raid buffs`, `2 consumables`, `3 total and
  power infusion` and `4 armor` their 222 legs, the fourteen baselines among them. Eleven entries
  are the page's since patch 390, their 175 legs the rows of record of their panels in place of the
  rows `2026-12-08 full raid set - summary.csv` and `2026-12-08 batch - summary.csv` have under
  them: `AT - Warlock Affliction`, `AT - Warlock Affliction - Nibelung`, `OB - Warlock Affliction`,
  `HE - Warlock Affliction`, `HE - Warlock Affliction - WotLK`, `AT - Warlock Destruction -
  Nibelung`, `OB - Warlock Destruction`, `HE - Warlock Destruction`, `HE - Warlock Destruction -
  WotLK`, each the stored profile line for line, and `AT - Warlock Destruction fix` and `AT - Druid
  Feral fix`, each the stored profile with three gear lines changed (the boots and both rings of
  server58's link gqes3hBdqU; the neck's first gem and both rings' enchant of his link NFi2vnivf8).
  Three entries feed no panel: `AT - Warlock Destruction` (the list as it was, 3,795, which the fix
  passes by 16), `AT - Warlock Destruction - Nibelung fix` (the three pieces on that build, 3,908
  against 3,923) and `AT - Druid Feral - Non-Jackhammer fix` (the gem and enchants on that build,
  4,522 against 4,527). Each of the 28 record runs and baselines shows the buff tables of its stored
  report, and each leg its baseline's but for what the leg switches; Feral's two `bare` runs show
  `bleeding` on the target with the Bleeding box unticked (its own bleeds), and the warlocks' twelve
  do not. Folder `6 windwalker new rotation` holds nine test runs without stat weights that feed no
  panel: Windwalker's eight records with their action lines taken out, so that BracketSim plays its
  list of the day (Druidman's rotation fix: 146 lines, the same on all nine, Spinning Crane Kick 16
  to 19% of the damage and no Rising Sun Kick), which read 200 to 252 above their numbers (5,105 on
  All-Time, 4,669 on its Non-Vibroblade build, 4,785 and 4,464 on Obtainable, 4,468, 4,365, 4,149
  and 4,025 on Herald), and the gear, talents and consumables of server58's link jsJWS6XiXq on the
  All-Time record's character (4,743).
- `2026-12-30 timewalking jewellery one socket - summary.csv`: 647 files, run on 2026-12-30 from
  19:05 (git e0781a7). No panel is fed by it. Every neck and ring of Black Temple Timewalking and of
  the Blackrock Depths anniversary raid, at item level 51 with one gem, tried one at a time in ring
  1, ring 2 and the neck of the 27 All-Time records (Augmentation aside), each against a baseline
  of its record; the two Windwalker baselines, their rings cut to one gem, are the runs of record
  of `AT - Monk Windwalker` (5,126) and its Non-Vibroblade build (4,684).
- `2026-12-30 windwalker all-time one gem - summary.csv`: 32 files, run on 2026-12-30 about 20:20
  (git e0781a7), the 16 legs of `AT - Monk Windwalker` and of `AT - Monk Windwalker -
  Non-Vibroblade` on their one-gem records. These 32 rows are the rows of record of the two entries,
  in place of those of the summary below. The csv came with CRLF and two file names holding a comma
  in quotes; it is stored with LF.
- `2026-12-30 windwalker server58 and augmentation - summary.csv`: 24 files, run on 2026-12-30
  about 20:38 (git e0781a7). No panel is fed by it. Folder `1 windwalker vs server58`: `AT - Monk
  Windwalker` and its Non-Vibroblade build, each a baseline and ten variants that take from
  server58's link jsJWS6XiXq its helm, gloves, ring 1, ring 2, both rings, flask, food, off-hand
  stone, the four pieces, and the four pieces with the three consumables (4,745 on the build, 64
  over its baseline; 5,166 on the record, 48 over). Folder `2 augmentation one gem`: Augmentation's
  record as stored (2,038) and with one gem on its three item-level-51 pieces (1,985, the run of
  record since). Both files end with the option block's line "Augmentation mode: solo", which Batch
  Sim read: the control reproduces the record of BracketSim's own page.
- `2026-12-30 windwalker server58 every combination - summary.csv`: 272 files, run on 2026-12-30
  from about 20:45 (git e0781a7). No panel is fed by it. Folders `1 non-vibroblade build` and `2
  record`: the 128 combinations of the seven differences between the site's Windwalker All-Time
  lists and server58's link jsJWS6XiXq, the letters of a file's name saying which are taken (H
  Wastewalker Helm, G Gloves of the Endless Dark, A Fleshfused Circle in ring 1, B Arch-Druid's
  Tainted Seal in ring 2, F Flask of Endless Rage, E Skewered Eel, W Adamantite Weightstone on the
  off hand; `c000 - none` is the list as it stood). Folder `3 baseline repeats`: each list as it
  stood, eight identical files (4,677 to 4,688 and 5,117 to 5,127 with c000). `WW NV - c121 -
  HGABW` (4,750) and `WW record - c057 - GABW` (5,174) are the runs of record of the build and of
  the list since.
- `2026-12-31 fury armor reduction - summary.csv`: 17 files, run on 2026-12-31 about 11:29 (git
  e8455ad, whole runs of 20,000 iterations): the run of record of `AT - Warrior Fury - Armor
  reduction` (5,648, stat weights on) in folder `0 record` and its 16 legs in folders 1 to 4, on a
  baseline of 5,649. These rows are the build's Buff worth panel. Every report prints its file, the
  rune on the main hand and the stone on the off hand in each run that keeps them. The build wears
  Annihilator itself, so the leg `armor Annihilator` adds 25 where it adds 1,169 to 1,320 on the
  list's other three records, and `armor Phantom Blade` 311. The csv came with CRLF and one file
  name holding a comma in quotes; it is stored with LF. The same day the build became the list's
  record: these rows are the rows of record of `AT - Warrior Fury` since, and the rows earlier
  summaries have under `AT - Warrior Fury` are those of its build `UTB + Jackhammer` (5,369).
- `2026-12-31 full run - means from reports.csv`: 2,416 files, run on 2026-12-31 from about 15:20
  (`full-run-2026-12-31.zip`, cut of `d637e74`: every one of the 147 records with stat weights on in
  folder `0 record`, and its legs in folders 1 to 4), on BracketSim's build git b7d043b, whole runs
  of 20,000 iterations. Not BracketSim's csv, which did not come back with the reports: a table
  written here from the 2,416 reports, a file, its report, the mean and the mean rounded. Batch Sim
  cuts a report's name at 80 characters, so 83 reports were matched to their files by the profile
  they print, and the two Power Infusion legs of a record by the rotation's Power Infusion line.
  Every report prints its file's gear, consumables, talents and rotation, the trinket lines
  BracketSim adds aside; the four Devourer records print another talent string than their files
  (the same but for its last twelve characters) and read within 5 of their numbers. 142 of the 147
  records read within 5 of the page, and a record's two runs within 10 of each other. One entry
  feeds the page: `AT - Warrior Fury fix`, the stored record with Annihilator at item level 13 on
  Fate's word (5,595; its 16 legs are the rows of record of the list's panel, on a baseline of
  5,595). On his word of 18:47 ("re-land everything") the other 146 records are landed from it too:
  since then every record of the page is a run of folder `0 record`, and every panel row of the 146
  panels (Augmentation has none) is read off this table, each from its baseline in folder `1 raid
  buffs` as the rows before it were: a leg off its baseline, Power Infusion from the leg with the
  rotation line out where a record has one, Hunter's Mark computed. The rows of every summary
  above are the history of the panels, no longer their rows of record. Augmentation's panel, added on
  2027-01-01, is read off the same table (`AT - Evoker Augmentation`, baseline 1,985).
- `2026-12-30 windwalker - summary.csv`: 136 files, run from 17:22 to 17:35 on 2026-12-30
  (`windwalker-2026-12-30.zip`), on BracketSim's build git e0781a7. Whole runs of 20,000 iterations,
  their means the csv's numbers (three means a report prints at a half are finer figures the csv has
  rounded, one down and two up), every run checked against its file, the weapon buffs on wherever a
  profile names them, the legs that take them off aside; every run is Fateruler's; the csv came with
  137 CRLF pairs and is stored with LF. Folder `0 record` holds Windwalker's eight runs of record
  (stat weights on) and folders `1 raid buffs`, `2 consumables`, `3 total and power infusion` and `4
  armor` their 128 legs, 16 a record, the eight baselines among them: `AT - Monk Windwalker`, `AT -
  Monk Windwalker - Non-Vibroblade`, `OB - Monk Windwalker`, `OB - Monk Windwalker -
  Non-Vibroblade`, `HE - Monk Windwalker`, `HE - Monk Windwalker - WotLK`, `HE - Monk Windwalker -
  Non-Vibroblade` and `HE - Monk Windwalker - WotLK Non-Vibroblade`. Each file is the stored profile
  with three kinds of line changed: its 134 action lines for the 146 of the list BracketSim played
  by default that day (as the entry's own test run printed it in the batch of 16:29), Rising Star
  for Crane Vortex, and the actor written `monk="Fateruler"`; a report prints its file line for
  line. These 128 rows are the rows of record of the eight entries since patch 391, in place of
  every row an earlier summary has under them. Each record run and baseline shows the buff tables of
  its stored report but for Mortal Wounds on the target, which Rising Sun Kick put there, and each
  leg its baseline's but for what the leg switches. The leg `with Power Infusion` shows no Power
  Infusion and reads its baseline (the list's own line asks for Invoke Xuen or Flurry Strikes, and
  no run shows the buff from it); the panel's cell is the leg with the rotation's line out, as
  before. A `bare` run still shows `bleeding` on the target with the Bleeding box unticked (noted,
  not looked into). Four pairs of report names meet at 80 characters, the two Power Infusion legs of
  each build without Vibroblade: Batch Sim wrote `-2` on the second, and the csv names each file's
  report. A record run and its baseline leg, two runs of one file, are 2.6 to 7.3 apart:
  Windwalker's runs scatter by as much.
- `2027-01-02 resto druid and tests - summary.csv`: 60 files, run from 10:42 to 10:44 on 2027-01-02
  (`resto-druid-and-tests.zip`), on BracketSim's build git b7d043b. Whole runs of 20,000 iterations,
  their means the csv's numbers, every run checked against its file and on the roster's character of
  its class (Promoting 36, Fateruler 12, Fateberserkr, gilgammeshh and Asimiir 4 each); the csv came
  with 61 CRLF pairs and is stored with LF. Folder `0 record` holds Restoration Druid's two runs of
  record on All-Time (stat weights on), `AT - Druid Restoration` 3,559 and `AT - Druid Restoration -
  Nibelung` 3,975, and folders `1 raid buffs`, `2 consumables`, `3 total and power infusion` and `4
  armor` their 30 legs, 15 a record: the rows of record of the two panels. The files are the list of
  two links Fate passed that day (bracketsim.gg/r/QCCswRShH5, 3,595, and /r/AhW7xjGFqY, 4,013, both
  on Promoting), the first link's profile as its report printed it with three things changed:
  `enchant=6crit` off the head line, region and server written, and the second ring named
  `ritual_commanders_ring` (the links wrote `bloodoath_signet` beside id 178781); the Nibelung files
  change the staff and the boot enchant, as the second link does. They were written by the generator
  on a copy of the tree that held the spec, before the spec was on the page. Folder `5 tests` holds
  28 runs without stat weights. `WW test A` to `D`, three runs each, are Windwalker's All-Time
  record as stored (5,180, 5,181, 5,179), the link bracketsim.gg/r/MdRdQYLRdm as it was run, with
  Wastewalker Helm carrying `enchant=6crit`, Flask of Endless Rage and Skewered Eel (5,213, 5,216,
  5,207), the same without the token (5,163, 5,166, 5,162) and the record with the helm alone
  (5,169, 5,169, 5,164). `RD test E` and `F` are the druid's two links as they were run, with the
  token (3,593 and 4,011); `G` is the record with Haste on the feet (3,553) and `H` the Nibelung
  build with Precision (3,975). `Token test` is Havoc, Arms and Unholy on All-Time and Obtainable,
  each as stored and without the `6crit` or `3crit` of its head line: 3,130 and 3,098, 3,029 and
  2,997; 3,496 and 3,483, 3,263 and 3,251; 3,433 and 3,418, 3,166 and 3,151. A monk's runs show
  Mystic Touch and a Havoc's Chaos Brand on the target with the box unticked, each its own; six
  Windwalker runs print the food under another name, as before. The longest report name is 82
  characters and is cut at 80; no two meet.

A multi-actor file (every entry as a co-actor under single_actor_batch) was tried and
rejected on 2026-11-09: in a many-actor sim SimC switches Chaos Brand and Mystic Touch
on when a Demon Hunter and a Monk are present, and BracketSim applies Drums and Hunter's
Mark to one actor only, so the casters read +2% and the rogues -1.5% against their records.
