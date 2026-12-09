# Weapon test

One summary per Batch Sim run that ranks weapons on the stored records, with what was read in it. No
number of the page comes from these files: a weapon that reads above its control here becomes a
record only by a run of record of its own, and its Buff worth rows by legs cut on that record.

- `2026-12-08 weapons - summary.csv`: 635 files, run from 14:41 to 15:18 on 2026-12-08 on Fate's
  word of that day (the test for every physical spec, on the weapons the page already wears). Whole
  runs of 20,000 iterations on git d57cd60, stat weights off; the rows are in the order Batch Sim
  returned them and the first column carries the folder, one a spec. The fourteen physical specs
  other than Feral, on their four records (the three lists and the Herald WotLK build): 52 controls
  (`- control`, the record as stored), 317 main hands (`- MH <weapon>`) and 266 off hands (`- OH
  <weapon>`). A candidate is a weapon some record of the page wears, which the class can wield, of
  the grip of the weapon it replaces, on the line the repository has for a list of the same kind or
  of a kind that list may wear (Herald: item level 41 at most; WotLK: item id 51999 at most as
  well). It takes the hand's enchant, the record's most used gem in its sockets and the stone of its
  type where the hand has a stone. One hand changes at a time, and the same weapon goes in both
  hands only where the page shows that pair. Not tested: a two-hander on a dual-wield spec, the two
  hands swapped, another enchant, the All-Time weapon builds.
  Every report was read against its file and its control: the run is whole, its mean is the csv's
  number, it prints the file, its gear is the control's but for the hand, which holds the candidate
  at the file's level, every stone is on its weapon, and a control's gear, talents and buff tables
  are the stored record's. The controls read within 4 of their records but two of Windwalker's, 4.9
  and 5.3 above theirs; that spec's three stored All-Time baselines already spread from 4,365 to
  4,372.
  173 candidates do not count: the report says the spec tried an action "with invalid main-hand
  weapon type" (or off-hand). Subtlety wants a dagger in the main hand (36 files, which read 0 DPS
  and have no number in the csv); Assassination wants daggers in both hands (40 and 40); Outlaw
  refuses a dagger in the main hand (13); Enhancement refuses daggers in either hand (13 and 13);
  Survival refuses a fist weapon in the main hand (18).
  Of the 410 others, 25 read above their control, the least of them by 2.7 times the error of the
  difference, and 385 read below it. The 25, by spec; where a record has several, the first is its
  best:

| Record | Hand | Candidate | In place of | Control | Candidate | Gain |
|---|---|---|---|---|---|---|
| AT - Monk Windwalker | MH | Vibroblade | Eskhandar's Right Claw | 4,373.96 | 4,744.28 | +370.32 |
| AT - Monk Windwalker | OH | Vibroblade | Hand of the Deceiver | 4,373.96 | 4,589.94 | +215.98 |
| OB - Monk Windwalker | MH | Vibroblade | Eskhandar's Right Claw | 4,213.62 | 4,549.10 | +335.48 |
| OB - Monk Windwalker | OH | Vibroblade | Hand of the Deceiver | 4,213.62 | 4,394.56 | +180.94 |
| HE - Monk Windwalker | MH | Vibroblade | Eskhandar's Right Claw | 3,915.83 | 4,217.65 | +301.82 |
| HE - Monk Windwalker | OH | Vibroblade | Blackout Truncheon | 3,915.83 | 4,111.35 | +195.52 |
| HE - Monk Windwalker - WotLK | MH | Vibroblade | Eskhandar's Right Claw | 3,829.85 | 4,140.33 | +310.48 |
| HE - Monk Windwalker - WotLK | OH | Vibroblade | Blackout Truncheon | 3,829.85 | 4,030.11 | +200.26 |
| HE - Hunter Survival | MH | Vibroblade | Heartrazor | 3,857.84 | 4,034.66 | +176.82 |
| HE - Hunter Survival | OH | Vibroblade | Blade of the Unrequited | 3,857.84 | 4,012.47 | +154.63 |
| HE - Hunter Survival - WotLK | MH | Vibroblade | Heartrazor | 3,674.94 | 3,887.59 | +212.65 |
| HE - Hunter Survival - WotLK | OH | Vibroblade | Blade of the Unrequited | 3,674.94 | 3,848.08 | +173.14 |
| HE - Shaman Enhancement | OH | Vibroblade | Blackout Truncheon | 3,030.70 | 3,066.46 | +35.76 |
| HE - Shaman Enhancement - WotLK | OH | Vibroblade | Blackout Truncheon | 2,992.71 | 3,040.62 | +47.91 |
| HE - Rogue Subtlety - WotLK | OH | Vibroblade | Eskhandar's Right Claw | 2,187.88 | 2,278.39 | +90.51 |
| HE - Rogue Subtlety - WotLK | OH | The Night Blade | Eskhandar's Right Claw | 2,187.88 | 2,196.19 | +8.31 |
| HE - Rogue Subtlety - WotLK | OH | Blade of the Unrequited | Eskhandar's Right Claw | 2,187.88 | 2,191.46 | +3.58 |
| HE - Rogue Assassination | OH | The Night Blade | Blade of the Unrequited | 3,792.84 | 3,883.96 | +91.12 |
| HE - Rogue Assassination | MH | The Night Blade | Heartrazor | 3,792.84 | 3,804.94 | +12.10 |
| HE - Rogue Assassination - WotLK | OH | The Night Blade | Blade of the Unrequited | 3,725.67 | 3,807.32 | +81.65 |
| HE - Rogue Assassination - WotLK | MH | The Night Blade | Heartrazor | 3,725.67 | 3,737.30 | +11.63 |
| AT - Paladin Retribution | MH | The Jackhammer | Bonereaver's Edge | 3,330.43 | 3,434.75 | +104.32 |
| AT - Warrior Arms | MH | The Jackhammer | Bonereaver's Edge | 3,496.24 | 3,564.15 | +67.91 |
| AT - Death Knight Unholy | MH | The Jackhammer | Bonereaver's Edge | 3,431.90 | 3,445.16 | +13.26 |
| HE - Demon Hunter Havoc - WotLK | OH | The Bladefist | Claw of the Watcher | 2,748.94 | 2,753.86 | +4.92 |

The second batch (`weapons2-2026-12-08.zip`, 274 files, run from 22:33 to 23:00 the same day; its
summary is `list/Buff worth/2026-12-08 weapon winners - summary.csv`) had the best candidate of each
of the fifteen records as a run of record with its Buff worth legs. Each confirmed its reading and
all fifteen are records since patch 376: Vibroblade in the main hand of Windwalker's four records
and of Survival's Herald list and WotLK build, and in the off hand of Enhancement's Herald list and
WotLK build and of Subtlety's WotLK build; The Night Blade in the off hand of Assassination's Herald
list and WotLK build; The Jackhammer on the All-Time records of Retribution, Arms and Unholy; The
Bladefist in the off hand of Havoc's WotLK build.

It also had the same weapon in both hands, which the test left out, as runs to rank in its folder `5
pairs`, on the twenty records of the specs that hold or won Vibroblade or The Night Blade in one
hand. Where the test had no file for the second hand, the line is the record's own for the weapon in
its other hand, with the hand's enchant and the stone of the weapon's type where the hand has a
stone. The control is the record with the weapon in one hand: the winner's baseline of the same
batch, or a control file where the record already held it. Every pair loses, the least by 54 times
the error of the difference, and no list pairs a weapon with itself:

| Record | Pair | Control (main hand + off hand) | Control | Pair | Difference |
|---|---|---|---|---|---|
| AT - Monk Windwalker | Vibroblade | Vibroblade + Hand of the Deceiver | 4,747.12 | 4,531.29 | -215.83 |
| OB - Monk Windwalker | Vibroblade | Vibroblade + Hand of the Deceiver | 4,541.32 | 4,346.07 | -195.25 |
| HE - Monk Windwalker | Vibroblade | Vibroblade + Blackout Truncheon | 4,213.88 | 4,058.40 | -155.48 |
| HE - Monk Windwalker - WotLK | Vibroblade | Vibroblade + Blackout Truncheon | 4,135.78 | 3,974.17 | -161.61 |
| AT - Hunter Survival | Vibroblade | Vibroblade + Blade of the Unrequited | 4,388.08 | 4,254.15 | -133.93 |
| OB - Hunter Survival | Vibroblade | Vibroblade + Blade of the Unrequited | 4,229.54 | 4,091.98 | -137.56 |
| HE - Hunter Survival | Vibroblade | Vibroblade + Blade of the Unrequited | 4,033.02 | 3,895.94 | -137.08 |
| HE - Hunter Survival - WotLK | Vibroblade | Vibroblade + Blade of the Unrequited | 3,887.49 | 3,770.96 | -116.53 |
| AT - Shaman Enhancement | Vibroblade | Eskhandar's Right Claw + Vibroblade | 3,229.69 | 2,991.20 | -238.49 |
| OB - Shaman Enhancement | Vibroblade | Eskhandar's Right Claw + Vibroblade | 3,099.67 | 2,857.76 | -241.91 |
| HE - Shaman Enhancement | Vibroblade | Eskhandar's Right Claw + Vibroblade | 3,067.22 | 2,821.30 | -245.92 |
| HE - Shaman Enhancement - WotLK | Vibroblade | Eskhandar's Right Claw + Vibroblade | 3,040.60 | 2,802.50 | -238.10 |
| AT - Rogue Outlaw | Vibroblade | Eskhandar's Right Claw + Vibroblade | 4,088.76 | 3,546.40 | -542.36 |
| OB - Rogue Outlaw | Vibroblade | Eskhandar's Right Claw + Vibroblade | 3,912.72 | 3,394.51 | -518.21 |
| HE - Rogue Outlaw | Vibroblade | Eskhandar's Right Claw + Vibroblade | 3,615.50 | 3,119.96 | -495.54 |
| HE - Rogue Outlaw - WotLK | Vibroblade | Eskhandar's Right Claw + Vibroblade | 3,491.56 | 3,021.69 | -469.87 |
| AT - Rogue Assassination | The Night Blade | Heartrazor + The Night Blade | 4,363.85 | 4,201.08 | -162.77 |
| OB - Rogue Assassination | The Night Blade | Heartrazor + The Night Blade | 4,171.54 | 4,020.36 | -151.18 |
| HE - Rogue Assassination | The Night Blade | Heartrazor + The Night Blade | 3,883.32 | 3,721.64 | -161.68 |
| HE - Rogue Assassination - WotLK | The Night Blade | Heartrazor + The Night Blade | 3,807.32 | 3,659.20 | -148.12 |
