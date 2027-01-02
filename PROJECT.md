# Legacy Thirty BiS compendium — project record

Sim-validated Best-in-Slot for all 13 classes at level 30 (12.1.0 / Midnight),
hosted at thefatesaber.github.io/BIS-List/. One self-contained `index.html`
with the dataset embedded as JS literals; `list/` holds the profile that
produced every number on the page. Three constraint tiers per spec since
2026-10-22 — All-time, Obtainable, Herald of the Titans (ilvl ≤ 41; since
2026-12-02 gear from any expansion, with a WotLK build beside it that takes
Classic/TBC/WotLK gear only, in every slot) — every one simmed
fully raid-buffed on BracketSim, and DPS must satisfy Herald ≤ Obtainable ≤
All-time. Until 2026-10-22 there were four: a self-buffed rail (All-time,
Obtainable, Herald) and All-time Full buffed, on Raidbots; see "Engine of
record" for the cutover and what still stands from it. `list/old/Dummy mode/`
holds reconciliation copies, which follow looser rules than benchmarks (see
hunters_mark below).

SimC branch: midnight (d0d2db1). DBC references come from
`raw.githubusercontent.com/simulationcraft/simc/midnight/engine/dbc/generated/`.

## Standing rulings

**Self-buffed rail: own kit in, other actors out.** All-time Full buffed
is this rail's one sanctioned exception — raid buffs are the point of that
list. Its buff set, as fixed by the landed profiles (Resto Shaman 5787,
Devourer DH 4725, and the specs that followed): Bloodlust, Mark of the
Wild, Hunter's Mark and Skyfury ON for everyone; Arcane Intellect ON for
casters and Battle Shout ON for physical specs, each spec taking the
primary-stat buff that feeds it (first physical profile: MM Hunter 4337); an external
Power Infusion pool (external_buffs.pool=power_infusion:120) plus its
invoke line on EVERY buffed profile, per Fate's 2026-09-30 ruling — PI is
part of the buffed set, full stop; the priest self-casts instead of
pooling, and the spell.10060.spell_level=1 unlock accompanies the pool
everywhere (PI is level-gated at 30 without it, proven by the Devourer
re-sim). Buffed profiles landed before this ruling without a pool are
under-set and sit on the buffed re-sim queue. Considered and declined the
same day: hiding the buffed tab while re-sims catch up — the tab stays
public, its numbers dated by prov; Power Word: Fortitude, Battle Shout, Mystic Touch,
Chaos Brand and bleeding OFF; consumables run live in-sim where
benchmarks disable them. Bloodlust is level-enabled via the standard
player-scoped override (spell.2825 spell_level=1) and modeled at DRUMS
strength - effect.856.base_value=15 gives 15% haste instead of the 30%
lust. Resolved 2026-09-30: Resto Shaman re-ran on this set (5944, PI pool +
Skyfury), retiring the flagged 5787. 2026-10-01: Frost DK followed (4090 ->
4855, rebuilt per the Server58 ruling) - no buffed profile predates Skyfury. Later the same day the PI wave itself closed: Feral, Survival, Outlaw, Arms, Unholy and Havoc re-ran on the template, so every buffed profile now invokes PI; Enhancement joined the same evening at 3415, completing the rail: 27 specs, all buffed profiles on the complete set. The rail then got its ledger: the Buff worth panel (buffWorth arrays in index.html, rendered on the buffed list only) prices Consumables, Power Infusion, drums-lust and Hunter's Mark per spec from minus-one-line A/B re-runs; statuses are measured or derived - the last five PI estimates became exact A/Bs on 2026-10-03 - Outlaw's rows are effective-scale, the priest's PI is its own cast. The claimed PI dead zone fell entirely on 2026-10-03 to Fate's fresh clean pairs - Arcane +99, Elemental +87, Balance +117; each old near-zero had compared the record against a held run that still carried the invoke. The queued seven re-ran the same day: Sub, Ret and Fury confirmed exactly; WW corrected 432 -> 113 (the board's largest artifact), Feral 175 -> 165, Havoc 115 -> 114, Demo 71 -> 106. All 27 PI cells now rest on Fate's own minus-one-line A/Bs - PI is worth 2.6-6.5% everywhere - and Monk passed Paladin on the PI-less rail, the only order change of the whole correction arc. Ruling 2026-10-03: the buffed list DISPLAYS PI-less DPS - dpsFor subtracts each spec's measured PI worth at render (bestOf and the rail sort follow it); the data layer keeps the sim numbers of record, and the priest's own-cast PI stays in its displayed number. The stat trio was priced 2026-10-05 in 12 runs (4 buff-legs x 3 calibration-isolated groups, all 27 specs as co-actors under single_actor_batch; profilesets cannot vary sim-scoped overrides, proven that evening): Skyfury 5-14% on melee via windfury and 1-2% mastery on casters (Resto a true 0), Mark of the Wild 2.4-2.9% everywhere, Battle Shout 4.7-4.8% / Arcane Intellect 2.6-2.9% with warriors and mages at 0 - own-cast like priest PI, the fourth and fifth members of that family. All 81 cells landed measured; the Base legs re-verified the whole stored buffed column within 2 DPS. Hunter's Mark followed the same evening - one MinusHM leg per group replaced the last 26 derived cells with measurements: every spec lands 2.86-2.94%, the exact signature of a flat x1.03 debuff read from the buffed side (1 - 1/1.03 = 2.91%); monk's lone pre-measured cell reproduced at 128, the priest corrected +6 off its stale base, hunters' cells carry the own-cast note, and no derived row remains anywhere in the panel. The panel's last five zero cells (warrior BS, mage AI - own casts) were priced 2026-10-07 by strip-the-cast legs (self-cast removed from the APL, override zeroed): own BS 4.7% for both warriors, matching the external band exactly - the override is faithful; own AI 4.4/4.3/5.9% for Frost/Fire/Arcane - a mage's own Intellect outprices AI on every other caster, int's budget share plus Arcane's Savant mana double-dip. Every cell in the panel now carries a measured value. Display ruling 2026-10-07 evening: the panel went collapsible (option C of three mocks) - component rows fold under the Consumables chevron, collapsed by default, same grid, renderer-only. Adds-up ruling, same evening: the Consumables parent is DEFINED as the exact sum of its component rows (tag TOTAL, pct on the children's denominator); the old joint-removal aggregates retired - they mixed eras (priest's was 5573-era, Devour's pre-drift) where the sums are same-run and current; the stone initially sat outside the total, then joined it the same evening - a visible child sums like one, and the melee understatement is finally in the headline cell (Fury 612, Assa 894, WW 817); the stone's note reads "baked into weapon stats". The pct column aligned the same way minutes later: the TOTAL row's pct is the sum of the children's displayed pcts, so both columns add exactly on all 27 panels - sweep-verified. Titles ruling, same evening (combo A): Buff worth in class-colored Cinzel with a fading hairline (--cc scoped onto the panel), siblings in dusty Cinzel. The Consumables cells began itemizing 2026-10-07: a Fury profileset pilot proved profilesets DO vary actor-scoped options (consumable lines, gear) - potion 63 / flask 148 / food 60 compose to 271 against the 269 aggregate, and the weapon stone priced at 341 (6.1%), outside the aggregate, quantifying the melee understatement; 26 spec files are out, casters splitting off their oils, melee their stones. 19 of 27 panels itemized by evening: 58 rows landed across 15 specs, every aggregate reconfirmed within 13 DPS by its components - stones are the largest single consumable wherever they exist (daggers 12.9%, fists/2H 5.6-10.5%), flasks the biggest bottle, Pandaren Epicurean visible in WW's doubled food. The drift confirmed on A/A re-runs of the untouched stored inputs (3724/3652/3903, agreeing with the split bases within 2): all three buffed numbers moved as engine corrections, profiles renamed content-unchanged, components landed - 22 of 27 panels itemized. Their pre-split cells stay priced on the old engine, re-pricing parked. The caster wave closed the same evening - 26 of 27 itemized, five caster bases exact, oils a tight 4.4-4.7%, Pandaren Epicurean across all three Pandaren toons, Resto's components summing 945 vs its 946 aggregate. Devour answered the same evening: A/A 5659 (split Base 5657, within 2) - the second intraday Devourer engine event, +7.8%, the server58 jump exactly. Buffed moved to 5659 and its components landed (dual oil 499, 8.8%, double the single-oil band) - 27 of 27 itemized, the campaign closed. The three lists answered the same evening: 3838/3689/2918, each exactly stored x 1.0779 - the drift is one uniform multiplier across the whole column, now current on the evening engine, and the panel re-priced the same night on the 5656 build - 7 runs, Base exact, HM printing the x1.03 signature to the digit (165), PI 302 -> 279 on the reworked meta window. No old-engine cells remain on Devour; Enh/Unholy/SV re-pricing stays parked. Shadow followed Devour's consistency play 2026-10-07: the buffed 5757 regems at an unchanged number (neck's third socket Lava Coral -> second Masterful Emerald, finger2 takes the Lava Coral back - gem totals and the sheet identical), and its 11-row panel heads into a full Devour-pattern re-evaluation on the new build. The panel answered 2026-10-08: 7 runs, Base 5754 (-3 on the stored number, run noise - the stored 5757 stands), Consumables 948 from components within 2 of the campaign cells, HM 165 printing the signature (2.87%), and the 5573-era cooldown pair finally current - own-cast PI 308 -> 329, Drums 184 -> 159. Every priest cell is measured on the regemmed build; no stale-era cells remain on Shadow. The site took its first full outside-in audit 2026-10-10 (project doc) - 16 sections from class-legality to WCAG - and the first finding fell the same day: Herald Ret's Warrior-only shoulders regeared to the paladin token at an unchanged 2768, stats moving one rating point. Unholy followed within the hour - both Warrior pieces out for Sunwell trash (34601/34615), 2221 -> 2237 - after the catch: the first DK uploads re-labeled the shoulder but still simmed Destroyer's id, so 2250/2838 were held and corrected single-token inputs issued; Frost's clean re-run landed the same hour at 2825 (+2) - the audit's section 1 stood 3 of 9 fixed within the hour, 4 of 9 by late morning - Arcane swapped the unswingable Torch for The Turning Tide (1966 -> 1967), Fire followed at 2895, paying 12 for the same legality; Frost mage closed the mage Torches at 3184 - 6 of 9, the Warlocks to come (the Torch stays legally on the five mace-caster lists). Demonology opened the lock wave at 2262, paying 17 for the double legalization - 7 of 9 - and Destruction mirrored it at 2509 (-18). Affliction closed the section at 2848 (-22) before noon: all nine audit-flagged lists legalized in a single morning of single- and double-token re-runs, every swap DBC-verified, the two half-edited DK uploads the only holds. Section 2 opened before noon: the three hunters returned the first phantom gems (BM -22, MM -33 with a section-9 stamp shed, SV -14). Enhancement followed and took the whole rail with it: its gem-less Herald rode the family drift to 2216 raw / 2351 effective (P_phys kept at the carried 0.514 by ruling, the measured 0.490 parked), inverted the pre-drift rail, and the validator's monotonic gate held the landing until the stored Obtainable and All-time re-ran verbatim - 2516 (+8.9%) and 2618 (+5.8%) - so all three landed in one green commit, the All-time sheet fixing the audit's mastery-rating typo on the way. The same hour Fate closed eight more audit rows by ruling: Eversong Cuffs' second gem is a wrist socket proc, legal as simmed. Devastation closed the audit's multi-gem-neck note the honest way - a mispaired upload briefly read as an exact A/A (patch 314), then the real file landed the neck at 1 gem, 2868 -> 2815, the -53 all gems, the evoker drift question left open. Sub then settled the cloak convention: cloaks do not proc sockets (zero gems - a 1-gem intermediate was held and retired), landing bare at 1226 and confirming the morning strips; the ruling binds the six 2-gem Coming Nights still out; Outlaw went first, bare at 2135 effective (raw 1933 -> 1915, the factor of record untouched), Assassination followed at 2301 (-23), Havoc at 1759 effective (raw 1676 -> 1665, its 0.474 factor untouched), Balance at 2229 - the campaign's largest return, 56 DPS of int-gem fiction - Feral at 2336 (-53, a near-tie), and WW closed the family at 2699 effective (raw 2472 -> 2420, Fate's own two-sided formula edit). Eleven Coming Nights bare in one day; the Shadowed Suns are all that stand between section 2 and done - Ret opened that wave the same hour at 2710, a -58 record, its morning stamp already current; Unholy followed at 2185 (-52), its third landing of the day. Frost DK made it a Death Knight pair at 2758 - -67, the audit's largest single return, two mastery corals of fiction. Arms followed at 2255 (-46), two Fierce Ametrines out, the same -4/-4 signature on str and haste. And Fury closed it: 2946, -56, the sixteenth row of sixteen - every phantom socket the audit flagged is off the site, and the strip doubled as the last warrior local stamp's retirement (2026-08-30 simc a0d9bbb -> Raidbots Advanced; the ledger reads six, not five - the audit's re-check caught Ret Herald's own same-morning move onto the local build, never counted). Section 2, opened before noon, closed the same afternoon. Section 3 opened at 14:20 on Fate's call - nine enchant re-sim inputs, the page's labels as ground truth, Crusader excepted - and Obtainable Fire answered first: 3430 to the digit with Major Spellpower actually simmed, the audit's coefficient-twin call proven, and the page's mislink (Major Healing's 33999 under a Major Spellpower label) finally pointing at 33997. Full-buffed Fire followed at 4825 exact - two of nine home, the buffed panel base undisturbed - while the All-time upload arrived as two spliced copies disagreeing only on the hands token, held for a clean re-send. Balance then exercised the rule's other branch: its crit-accord leg came back 2225, four under the stored haste accord - the first lower return - so the page relabeled to the winner, kept 2229, and shed its four Feral-leftover labels in the same stroke. Destruction followed the same branch: the Step leg 2506 (-3, a 3-crit-for-2-mastery sheet trade), Precision stands, the feet row relinked. Demonology echoed it at 2256 (-6, the identical signature) - the warlock pair done in one shape. Elemental broke the lower streak: its four Resto-shell enchant corrections came back 1941 (+15 on the 10-05 stamp), the section's first land-branch close - the labels were already honest, the profile just caught up. And Shadow's mastery-accord leg returned 5753 - noise against the 10-08 Base 5754 - so 5757 stands with its panel base intact, the rings relabeled; seven of nine resolved, Devourer's entangled -87 and the doubled Fire All-time the two holds. The Fire All-time re-send then came back clean - a single copy, Major Spellpower read off the report's own gear row - and 3565 stood to the digit: eight of nine resolved, Devourer the one left. The audit's S2 followed and settled the Ret provenance doubt: the stored Herald profile ran verbatim on Raidbots at 2711 against the local 2710 - the calibration overrides are honoured, the header's 'Raidbots strips these' retired, Herald moved onto the engine of record and the off-engine ledger fell to five, with All-time 3111 and Obtainable 2900 one verbatim run each from following. S3 opened the same way: Marksmanship All-time ran verbatim on Raidbots at 3588, the local 08-30 number to the digit - ledger four. Marksmanship Obtainable followed at 3451 against the local 3450 - ledger three, the hunter column whole on the engine of record. Resto Herald closed S3 as a repair: verbatim it matched (3685 against the local 3684), but its Ascendance line had never bound - the name fixed on Obtainable in September - and Fate's corrected file landed 3788, +103; ledger two, both Ret. Then Fate answered the audit's Crusader question by running it: Fury Obtainable with the ring procs of record came back 3816, +600 on the 09-22 number, the drop from All-time cut from 23.8% to 9.6%. Herald followed at 3498, +552 on this morning's clean base - the same 18.7% both times, which also clears Obtainable's September stamp of engine drift. The audit's S5 fell to a ruling instead of a run: Heartpierce is the normal version on these lists - the heroic's effect does not work - and the normal has no socket, so the 'empty socket' was the page linking the wrong twin; six rows relinked, nothing re-simmed. S6 opened in the evening: Devastation Herald on rank-3 Spellthread, 2824, +9 for one Intellect. Resto Herald took the same token for 3799, +11. Resto Obtainable closed S6 at 4257, +13 - the last rank-1 Spellthread on the site. S7 went to an A/B: Feral All-time verbatim reproduced 2770 to the digit, the page's Crimson Spinel rings came back 2765, and the two ring rows relabeled to the Deadly Pyrestone that was simmed. S2 finished the night's work: Ret All-time verbatim on Raidbots, 3110 against the local 3111. Ret Obtainable followed at 2901 against 2900 - the off-engine ledger at zero, every number on the site a Raidbots number. The professions ruling carried the next morning (2026-10-11, patch 349): where the scribe-only shoulder inscription is better the lists use it, so twelve specs moved from Greater Axe/Storm to the Master's version - 45 lists in 23 Raidbots runs, Obtainable and Herald riding as profileset arms of their All-time list, each swap worth +3 to +13 against its control arm; Survival's control also exposed +22 of engine movement on its two oldest stamps. Patch 350 took the sweeps' second finding the same morning: Frost and Unholy DK dropped Lionsmane, the lowest strength inscription in the engine, for Master's Axe on their six lists (+13 against the control on both All-time lists) - and the control showed Frost All-time's stored 3332 no longer reproduces (3252 unchanged), so the list lands at 3265. Every list now wears a Master's inscription. The rulings pass followed the same day, Fate deciding D2 to D7 from questions and mock-ups. Patch 351 (D2): each list states the professions it assumes - a line under its description, Scribe only on the shoulder inscription, Crafter only on the four bind-on-pickup Sunwell chests, all derived from the rows at render. Patch 352 (D3): the Consumables panel reads 'Not included in the DPS shown' on the three lists whose profiles disable them. Patch 353 (D4): the seven Vibroblade numbers wear an 'effective' tag with the raw figure a tap or hover away, fed by a new rawByList field that validate.js ties to the off-hand note and to dpsByList. Patch 354 (D6): the unlisted Augmentation entry says 'Preview, number pending' in the open. Patch 355 (D5): every list shows its sim date beside the number. Behind its second half - re-run only what moved - a local screen of the 57 lists not simmed that day found four that no longer reproduce and explained the bracket's drift: SimC's game data was retuned on 2026-09-22 and 2026-10-06, and the lists that moved are ones whose spec a wave touched after their stamp (Frost Mage Obtainable, Devastation All-time and Obtainable; the earlier Enhancement and Frost DK moves fit the same two dates) - not every touched spec moves at level 30, Affliction and Restoration reproduce - while Arms All-time's 2703 had never been run on its committed profile. Those four went back to Fate as S9, with the Windwalker lists minus Touch of Death (D7) as S10. S9 came back within the hour and landed as patch 356 - Arms All-time 2546, Frost Mage Obtainable 3555, Devastation 3291 / 3148, each within 1.3 of the local reading - closing D5: every list is either simmed that day or reproduced within 1.7 DPS. S10 followed as patch 357: with Touch of Death out of the action list the four Windwalker numbers read 4438 / 2896 / 2783 / 2693 (Herald raw 2414), each within 1.2 of the local reading - D7 closed, and with it the rulings pass. The audit's page-data items (P1 to P17) opened the same day on Fate's call. Patch 358 (P1 to P3): seven enchant labels follow the sim - Devourer Herald's rings read Accord of Haste, the two rogue Herald off hands show Gale-Force Striking, and Crusader shows on the last three main hands that simmed it unlabelled - closing audit section 3 with no number moved. Patch 359 (P4, P5): the Socket Proc badge went onto the 89 rows that showed a proc-socket gem without it - 67 necks and rings on Obtainable and Herald, Survival's helm and bracers, Eversong Cuffs on eight Herald lists and the six Timewalking rings on Full buffed - and came off one three-gem neck, so it now marks exactly the rows one gem over their item's sockets. Patch 360 (P6, P7): two enchant links - Greater Agility on 40 Feet rows moves from the gloves spell to the boots spell, and Waking Stats on 101 Chest rows gains its spell id, so the row shows a tooltip instead of opening a search. Patch 361 (P8): the Consumables panel gains Unholy's two missing lists and stops naming an off-hand weapon buff on Arms and Devastation; ten Full buffed profiles gain an explicit temporary_enchant=disabled, each proven identical by fixed-seed A/B. The same proof found the eleventh is not a no-op: Feral Full buffed has been simming SimC's fallback Thalassian Phoenix Oil, worth 88 DPS of its 4073 on the local build - held for a run. Patch 362 (P10, part of P11): 23 source labels name their boss (Heartrazor, Arcanite Steam-Pistol, Heartpierce, Meteorite Crystal) or lose a stray '(Anniversary)' (The Untamed Blade on Arms), and Fury Obtainable's self-named off-hand alternate is tagged 'second copy'. P9 was not applied: the Nibelung notes turned out to be Fate's own, written after the removal. Patch 363 (P12, P13): the Balance and Shadow All-time stat panels take the mastery their profiles actually give (21.95% at 106; 15.03% at 110), so all 109 panels now match their profile's sheet; the two stale dps fields follow their All-time number; eight rare gems stop rendering as epic. Patch 364 (P14): the share image is redrawn in its own design to say 27 specs, 13 classes, four lists and patch 12.1.0, the meta and og descriptions follow, the first tab reads 'All-Time Full buffed', and the fallback notice stops announcing 'seven specs landed so far'. Patch 365 (P17): 24 sim profiles lose their stale labels - a misspelt cooldown, a disproved header note, seven stray name= lines, eleven multi-socket bonus ids on one-gem jewellery, the inert enchant_id=1900 on seven Crusader weapon lines - and two Affliction profiles gain a stat sheet; every file sims identically to its previous version, fixed seed, to the last digit. Left for a run: Meteorite Crystal's proxy on three Devourer lists is 1 Intellect short of the item at its page level. S11 came back the same day. Patch 366: Feral Full buffed without the fallback oil reads 3986 on Raidbots (from 4073; the local build had said 3986), its panel gives back the oil's 7 crit and 7 haste rating, and all 109 profiles now close off the fallback weapon buff in writing. Patch 367: Devourer's Meteorite Crystal proxy takes the page's item level (43 and 9 Intellect, from 41 and 8), and Full buffed, All-time and Obtainable read 5670, 3850 and 3700 on Raidbots (from 5656, 3838 and 3689), the run's control arm reproducing 3838. The same day Fate ruled that the Nibelung note stays and read two tooltips, Heartpierce 46 and Abracadaver 45 (patch 368): Icecrown is 45 / 46 / 47 for 10-heroic / 25-normal / 25-heroic, three Full buffed Abracadaver rows are over-pinned at 47 and, by the same scale, so are the 24 rows of Plague-Soaked Leather Leggings; both went out as S12. S12a came back within the hour (patch 369): Shadow, Affliction and Devastation Full buffed read 5705, 4635 and 4417 with Abracadaver at 45 (from 5757, 4675 and 4456, the control arms reproducing the stored numbers within 1), Abracadaver is 45 on every row, and its entry is out of ILVL_SPLIT_OK. S12b followed (patch 370): Plague-Soaked Leather Leggings sit at 45 on all 24 rows, each list 11 to 35 DPS lower with its control arm within 1 of the stored number, which closes S12 and leaves every Icecrown 10-heroic row at 45. The page-code pass opened the same day (patch 371): "Best per class" follows the class's best spec when the tab changes, the view toggle is drawn from state, and a link's class segment matches the class key, so #deathknight/unholy/herald opens Unholy. Patch 372 took the sideways scroll out at every width (all 109 views overflowed between 861 and 900 px, which the audit's six widths had missed): the pane line stacks below 1181 px, Buff worth notes wrap, and consumable icons are 24 px. Patch 373 gave the view toggle the border and font its rules had been asking for through two undefined variables. Patch 374 capped the main column at 1400 px, made the stat chart's scale follow the data (80, after Windwalker's 76.54% mastery outgrew the fixed 75), and gave the talent string a fade where it runs out of its box. Patch 375 made the Buff worth expander a button, exposed the three selections to assistive technology and added a skip link. Patch 376 took Wowhead's script and the font sheet off the critical path (a hung host used to leave the page blank) and made an arrival on a link count as a view of the list it names. Patch 377 removed the page's dead code and left its two unused pieces of data, the status field and the class notes, for a ruling. Patch 378 cut the header notice's download from the whole changelog to its first 4 KB. Patch 379 moved the row-stacking breakpoint from 860 to 700 px, so tablets and narrow windows keep the table. Patch 380 put the enchant and the gem names on the phone's rows (ruling M1, M2). Patch 381 dropped the empty Off Hand row from the 60 lists with no off hand (ruling C5). Patch 382 added a key to the badges under each list and to the tags under Buff worth (ruling M4). Patch 383 gave each view its own history entry, so Back steps through views (ruling O2). Patch 384 lifted the grey text to 4.5 to 1 and deleted the icon ring rule; class colours stay official (rulings L1, L4, L2). Patch 385 dropped the status field from every row (ruling D10); the class notes stay hidden (D11). Patch 386 renamed the page's quality classes so Wowhead's style sheet no longer repaints rare names; they keep the lighter blue (ruling D9). Patch 387 put the Full buffed folder under CI and made its weapon-buff line mandatory (T3, T8). Patch 388 put game data on file (gamedata.json) and held every row to it: class, weapon type, slot, sockets and badge, names, enchant links, the two profession tables (T2). Patch 389 moved Herald's era rule from the source text to the item id, held Icecrown drops to their difficulty's level, required all four lists on every listed spec, and turned the item-level exceptions into data the validator prints (T5, T9). Patch 390 made the linter compare every gear line with its page row: level, gems and enchant, rings, trinkets and proxies included, Crusader by its ring rule (T1, T4). Patch 391 listed the weapon stone on the 13 melee Full buffed Consumables panels and corrected it on six rogue panels (P8, ruled). Patch 392 relinked the six druid Umbrage Armbands rows and profile lines to the heroic, with a one-name, one-level, one-id rule in validate.js (ruled). Patch 393 recorded the evening's other eight rulings, dropped the alternates-note warning and deleted todo.txt; fifteen runs went out as S13 to S16 and S18. Patch 394 added stale.js, the staleness screen as a script (T7): 108 of 108 listed profiles within 2.5 DPS on the day. S13 landed as patch 395: Arms, Havoc, Enhancement and Unholy each on a proc rate solved for the spec (16 lists, eight control arms within 1 DPS), Havoc and Enhancement Herald on refreshed Vibroblade shares, the linter's registry keyed by spec (T6), and the Jackhammer's anchor recorded at what 2.5% realizes. S14 followed (patch 396): Feral Full buffed back on Mighty Agility, 3957 to 4028. S15 (patch 397): Demonology's potion and racials lines open to a build without Tyrant, 3690 / 2763 / 2650 / 2274. S16 (patch 398): Retribution's Hammer of Wrath at 2.81, 4303 / 3106 / 2895 / 2702. S18 (patch 399): Devourer Herald 2943 on Mystical Skyfire, and Elemental Herald 2025 on Burning Primal, the Desolation proxy and its own gems, which closes the meta gem sweep; S13 to S18 are all landed. Two answers the same evening (patch 400): four Herald lists get a run on their own spec's gems (S20), and the Desolation token is 12crit for every spec, Elemental re-run at 12 (S21); with S19 that is eight runs out, and a ninth, S22, on a lead the survey left: Feral Obtainable wears no Blasphemite. All nine came back at 00:11 on 10-12, with two answers: the helm's 2-piece reads 12 in game, and Feral Obtainable takes both regems (D28). S19 (patch 401): Restoration 6038 / 4492 / 4339 / 3871 with the token. S21 (patch 402): Elemental 3240 / 2392 / 2297 / 2021 at 12, and the linter holds the token on all 29 profiles that wear the pair (T10). S20 (patch 403): four Herald lists on their own spec's gems, Fire 2970, Assassination 2345, Subtlety 1259, Fury 3524. S22 (patch 404, D28): Feral Obtainable 2662 with a Blasphemite in the helm and Feral Herald's Deft Ametrines; S19 to S22 are all landed. Three answers on 2026-10-12 (patch 405): the Desolation 4-piece stays out of the model (D29), the alternates are re-read like for like on their lists as they stand (D30; S23, ten runs out) and four weapon rows keep their sweeps of record (D31); found on the way, a flat +8 Haste socket bonus on six items that 76 lists wear. S23 (patch 406): the ten runs came back and 37 alternates on 24 rows take their deltas and bases from them, which closes P11; six staff alternates turn out within noise of Abracadaver, and validate.js now holds a row's sweep base to its list (T11). One more answer that evening (patch 407, D32): the seven Full buffed lists that gain 8 DPS or more locally from the Timewalking ring pair get a run of record, three arms each (S24, seven runs out). S24 came back the same evening and landed (patch 408): all seven take their best arm, six both rings at 47 and Fury the Signet in Ring 2 alone, +9 to +23 DPS on the page. Row 2 of the to-do followed (patch 409): Fate read the +8 Haste socket bonus as lit in game (F4), and the warlocks' 1sp head token was ruled off its four lists (D33; S25, four runs out). S25 came back that night and landed (patch 410): the four lists read 9 to 12 DPS lower without the token, and the linter holds head tokens and filled sockets (T12, T13). Row 6 of the to-do followed (patch 411): Fate kept his working files (D34), turned the profile link down (D35) and sent two reader ideas to mock-ups (D36), and 181 stale comments above gear lines were regenerated on 90 profiles (H4), each proven to sim as before. A README followed (patch 412). The two reader ideas of D36 were built the next morning from Fate's choices on the mock-ups (patch 413): a "How to read this" panel and an overview of all specs, both opened from the header. The Frost landing also proved the lint id-check earns its keep: the first cut flipped another entry's row and the gate threw the exact mismatch pre-delivery. The Obtainable wave closed 2026-10-03: all 14 sub-specs landed in one day from candidates built under the rules the 13 main lists established - farmable-in-Midnight items only (Anniversary BRD and the swapped jewelry are the bans) and native sockets only on neck and rings. Every spec now carries All-time, Full buffed and Obtainable. The Herald wave closed the same day: all 14 sub-specs landed under the Herald rules (ilvl <= 41 every slot, Classic/TBC/WotLK armor and weapons, jewelry era-exempt, 50k iterations), completing the grid - every spec carries all four lists. The completed grid then survived its first full logical audit (2026-10-03): chains, off-hands, era/ilvl legality, obtainable bans, duplicates, jewelry sockets, profile-vs-page gear and talents all clean page-wide, and the five findings all resolved - WW Herald's effective conversion moved to its own measured physical share (2762 -> 2757, P 0.969 -> 0.973), the three Outlaw numbers decoded as already-effective from Fate's re-runs (2218/2121/1932.9 raws reconstruct 2473/2365/2155 exactly; stale comment blocks rewritten, no number moved), SV Herald's stored profile came current at 50k (2309 reconfirmed), and the DH Devour Herald trinket race paid out +160 (ToEP -> PotVE solo, 2547 -> 2707). Every other
benchmark profile carries no external buffs — no `external_buffs.pool` of any kind and no
`invoke_external_buff` of any kind. Abilities the actor legitimately has at
30 are in, which sanctions the priest's PI self-cast and rules out PI
appearing anywhere else.

**Power Infusion is priest kit.** PI (spell 10060) is the priest class
tree's row-3 talent and the benchmark build takes it, so the benchmark
priest self-casts it. Spell data still carries a vestigial Spell Level 58;
the sanctioned workaround is `override.spell_data=spell.10060.spell_level=1`
before the actor, priest profiles only. An earlier ruling that the spell
was removed from client data and segfaulted was true of the d0d2db1 data
snapshot and is superseded on a9a6985 — verify build-specific data claims
with `spell_query` before acting on them.

**Health timeline is standby only.** `#enemy_custom_health_timeline=20:0.2`
stays commented in every benchmark profile. All page DPS is simmed without
it. Never enable it unprompted; a health-timeline standard is an open ruling.

**target_level is relative.** `target_level=+3` parses as absolute level 3
(the level-3-boss bug that inflated an entire prior rail archive). The only
correct form is `target_level+=3`.

**hunters_mark: the override is the cast.** Hunter's Mark is known at 30
(verified in-game 2026-08-30): spell 257284, 3% damage taken, no
conditions, single target, permanent. simc 1210-01 carries no
hunters_mark action, so `override.hunters_mark=1` is the sanctioned
stand-in for the hunter's own precombat cast on hunter benchmark
profiles — exact on patchwerk, and the value matches live (the 2.9%
measured removal delta against the 3% tooltip). On non-hunter profiles
it assumes an actor the rail excludes and stays banned. If the engine
gains the action, or the spell regains conditional rules, the cast
replaces the override and this ruling is re-derived.

**Synthetics are lowercase and end in `_proxy`.** A synthetic item or buff
sharing a name with a real DBC entry is dropped silently, with no error.
Every hand-built proc token is lowercase with a `_proxy` suffix, and the
post-sim check is that every `*_proxy` appears in the proc details.

**Head is the proxy slot.** `enchant=<stat>` tokens (e.g. `12crit`) are
deliberate proxies for what SimC/Raidbots cannot compute at level 30. Two
kinds are on record: a set bonus, and the crit of the weapon stones on a
melee Full buffed list, 3 a stone (`3crit`, `6crit`; Survival Full buffed's
`15crit` is both). `lint_profiles.js` holds a head token to those two (T10,
T12). They live on the head line because head has no real enchant, a token
on record is never deleted by hand, and they never share a line with a real
`enchant_id` — the later param overrides the earlier one (the warlock wrist
`1sp` case). Real enchants use `enchant_id` only, everywhere. The warlocks'
head `1sp` was neither kind: it stood for a 2-piece bonus the Felweave set
does not have, and came off its four lists by ruling (D33, 2026-10-12,
S25). The standing case is the
Desolation pair (Helm 28192 + Pauldrons 27713): set 660 is missing from
the engine's set-bonus registry, so every list that wears both carries the
2-piece on the head as 12crit (15crit on Survival Full buffed, with its
stone). 12 is the value for every spec, ruled 2026-10-11 (D27), and it
is the game's own tooltip at level 30, read by Fate on 2026-10-12.
Wowhead's tooltip reads 13 there (spell 37609); the game decides.
Restoration's four lists took the token with S19 (patch 401) and
Elemental's four came down from 13 with S21 (patch 402). All 29 profiles
that wear the pair carry it, and `lint_profiles.js` holds it (T10).
The set's 4-piece is not modelled, by ruling (D29, 2026-10-12): per
Wowhead it is a 1% chance on attacks of Heroic Resolution, 25 Agility
for 15 s at level 30, and no log anchors that rate. The seven Herald
lists that wear four pieces carry the 2-piece token and nothing more.

**Proc calibrations: log anchors, per-spec encodings.** Every calibrated
proc has a live anchor in procs/min, measured from WCL buff tables
(applications ÷ fight minutes). The engine encodings are then solved by
running the profile, reading sim procs/min from the buff table, and
rescaling linearly — twice, because haste procs feed the attack-event
stream and the first pass lands ~5–12% under anchor in the corrected
environment. Anchors of record: Dragonspine warrior 2.47/min + DK
1.8/min (the two independently solve to the same per-event chance, so
the trinket is universal: 103 haste payload per tooltip, 3.2% on every
spec); Untamed warrior 12.4/min; Jackhammer warrior about 9/min (what
the 2.5% of 2026-10-07 realizes; Fate, 2026-10-11 - it was 4.5/min
before, and no log figure is on file); Bonereaver warrior 27.6/min +
DK 11.0/min; Eskhandar 2.47/min; Crusader ring encoding warrior
20.4/min combined; Destiny 13/min. Frozen encodings, one per spec:
DST 3.2 everywhere; Untamed Fury 3.7 / Arms 18.2 / paladin 19.6;
Jackhammer 2.5 (1.3 until 2026-10-07); Bonereaver Fury 9.8 / Frost 8.6
/ Unholy 20.9; Eskhandar Windwalker 0.88 / Outlaw 0.4 / Havoc 0.63 /
Enhancement 0.41 ppm; Crusader warrior 3.0 per ring / paladin 16.2.
Arms, Havoc, Enhancement and Unholy were solved on 2026-10-11 (S13):
until then each carried another spec's encoding. None of the four has
a log of its own; Unholy's anchor is the DK one. The linter's registry
holds the encodings by spec and fails a spec without an entry. The
paladin values are warrior-derived (same 2H swing rate); one paladin
log hardens or corrects them. Weapon chance-on-hit rates stay per-spec — sim
"attack events" are all damaging impacts, so identical per-swing items
need different per-impact encodings per rotation. The `ppm` token also
fires per event, not per minute; only the buff table's realized
procs/min is truth. Local verification runs on the container build
(midnight HEAD) reproduce every wave DPS within noise, so engine parity
holds and sim-side rates from either build are interchangeable.

**Items are explicit.** Every `id=` line carries `ilevel=` pinned to the
page — `drop_level=30` alone is insufficient on scaling gear. Item strings
for synthetics are fully explicit (weapon type/speed/damage, stats, equip
proc); bare `id=` lookups fail to attach proc effects. Item names derive
from the DBC id, never from profile comments. The comment above a gear line
is a label for a reader: it names the row's item and level, was regenerated
from the page rows on 2026-10-12 (H4), and changes when its line does. One
item id carries one ilvl
— the documented exceptions live in validate.js's ILVL_SPLIT_OK, and each
needs a reason of record: the Devourer rings (178824, 134487) sim at 47 on
the buffed tier because those are their Timewalking versions (confirmed via
Server58, 2026-09-26); since S24 (D32, 2026-10-12) ten Full buffed lists
wear the Signet at 47 and nine the Seal. Abracadaver (51887) was a third
entry with no such reason until 2026-10-11: the game shows 45 (Fate's
tooltip), and its three Full buffed rows at 47 were re-run at 45 (patch
369). A pin above an
item's base ilvl is only legal if
that version actually exists in-game: raid items need the raid-difficulty
Item Versions (Wowhead's Versions column), and a crafted piece with no
higher version cannot be pinned up at all — relic-only wrists cap at 28
(Server58's review, 2026-09-24). Check versions before pinning, not after.
Loot that scales with the character takes its level from the character's and from its quality. By
SimulationCraft's tables of WoW 12.1.7.71263 (read 2026-12-06), item bonus 6709, 6710 and 6712 make
an item uncommon, rare or epic and put it at the level it dropped at plus 0, 3 and 6 (scaling
configs 125 to 127 on curve 6243, one item level a character level): 30, 33 and 36 at level 30.
Bonus 6710 is on 300 stored gear lines of 34 rare items, 267 of them at 33 (the other 33 lines are
the Timewalking rings at 47), and the engine resolves a line with one of the three and drop_level=30
to 30, 33 or 36. So an uncommon item that scales is at 30, and at 33 or 36 only as a rare or an epic
version. Bonus 4790, 4791 and 4792 are the same three steps in one chain (4791 and 4792 apply the
rare and the epic step), which reads like a reward's upgrades; which bonus a quest gives its reward
is not in these tables, and no level here was read on a tooltip. The raid levels on file are the
same tables at a fixed character level (bonus 9029 to 9051: 30 plus 8 to 17). Written after a quest
trinket went to BracketSim at 33 (Open rulings, Demonology's Herald trinket).

**Consumables are closed off.** `temporary_enchant=disabled` (not `none`,
never blank — a blank field triggers the fallback) and
`augmentation=disabled` in every per-actor block (blank falls back to an
augment rune). A missing line is not harmless: the druid and evoker
modules fall back to Thalassian Phoenix Oil at any level, and Feral Full
buffed simmed it for 87 DPS until 2026-10-11 (patch 366). To test such a
line, put it in the actor's block: appended after `enemy=` it applies to
the enemy and changes nothing.

**Known engine traps.** Brutal Earthstorm Diamond (25899) in any non-weapon
slot segfaults via a nullptr in `enchants.cpp:168` — Feral uses Relentless
Earthstorm (32409). Restoration's meta is Mystical Skyfire (25893); any
76885 in a Restoration export is replaced, and the linter holds that.
Elemental wears Burning Primal (76885) on all four lists. `howling_rune`
needs a rank suffix. `use_off_gcd=1`
for precise on-use cadence; `default_item_group_cooldown=0` prevents the
shared 20s item-group starvation. Sim-wide overrides precede the actor
declaration. Hero-tree talent references compile to 0 at level 30 — routing
gated on them must be collapsed, not just deleted. `override.spell_data`
cannot fix values hardcoded in module C++ (Lava Surge rate, Resto LvB crit
scaling) — `line_cd` tuning is the workaround.

**Socket bonuses.** The engine gives an item its socket bonus whether or
not its sockets are filled: `item_database::download_item` fills it,
`total_stats` adds it, and the colour check in `decode_gems` never runs.
The game grants one when every socket holds a gem that fits. In today's
data every coloured socket on the lists' items is prismatic, so a filled
item is a lit one, and all 109 profiles fill every socket. The data scales
234 of the game's 241 socket bonuses down to a point or two at level 30 and
leaves seven flat. The lists wear three of those: +8 Haste (enchant 3303)
on Abracadaver, the Plague-Soaked Leather Leggings, Frayed Scoundrel's Cap,
Helm of the Faceless, Forgotten Shadow Hood and Helm of the Corrupted Mind;
+8 Critical Strike (5188) on the Cowl of Icy Breaths; +2 Strength (3015) on
the Bracers of Eradication and Onslaught Treads. The +8 Haste line is green
in game (Fate, 2026-10-12). It is worth 15 to 106 DPS an item on the local
build, 1.3% of a list at the median, and those six items lead their rows
largely on it. An empty socket on one of them would be counted by the
engine and not by the game.

**Standing item decisions.** Distant Land is the 3-socket 50695, never the
2-socket 50040. Crusader on paladin/warrior weapons: the page shows it on
the weapon row, the profile sims it as a ring proc, and the weapon line
carries no `enchant_id=1900` (the token creates nothing in SimC; a run is
identical with or without it, proven on all twelve lists 2026-10-11). Major
Spellpower on DH weapons via `enchant_id=2669`. Heroic Solace (47432) as shaman trinket 1.
Icecrown Citadel at level 30: 10-heroic drops are 45, 25-normal 46,
25-heroic 47 (Fate's difficulty rule of 2026-09-10 and his tooltips of
2026-10-11: Abracadaver 45, the normal Heartpierce 46). The id block names
the difficulty: heroic-flag items sit at 506xx-507xx (25-player, e.g.
Distant Land 50695) and 518xx-519xx (10-player, e.g. Abracadaver 51887),
each paired by name with a normal twin at 499xx-504xx or 507xx-510xx.
Wowhead shows the same scale under bonus ids 9048 to 9051 (44 to 47); a
tooltip with no bonus id reads 47 for all of them and settles nothing.
Vibroblade's armor debuff cannot be modeled natively: encode as
`stats=Xvers`, X = 118 × uptime (raid-averaged for benchmarks, dummy uptime
for calibration copies).

**Survival.** Mongoose Fury applies unconditionally in
`raptor_strike_base_t::execute()` with no talent gate; every Survival
profile carries `override.spell_data=effect.483865.base_value=0` above the
actor. Hunter's page spec is Marksmanship across all three lists, final;
`best_spec_for_each_class.txt` is retired and non-authoritative. Survival
returns to the page only through the gate: a clean SV rebuild simmed against
a same-character MM comparator.

**Windwalker.** No `touch_of_death` in the action list (ruling D7,
2026-10-11). On the sim's fixed-length boss fight the action fires at the
very end in 13% to 42% of iterations depending on the run's seed, so the
number carried a run-to-run spread of about 5 DPS either way that more
iterations did not remove. The two lines (`default_st`, `multitarget`) are
out of the four list profiles and a comment marks the spot. An action-list
re-sync from upstream must not bring them back.

**Characters.** A simc file carries the character Fate plays in its class: the actor's name,
`region=` and `server=` (his ruling of 2026-12-07, "whenever I submit to you a simc file, here are
the infos I want to be saved", given as class-name-realm). On Thrall: Shaman Broadcasting, Demon
Hunter Fateberserkr, Priest Fateprayer, Mage fateccaster, Death Knight Asimiir, Druid Promoting,
Hunter Legacythirty, Monk Fateruler, Rogue Fatesneak, Evoker Fatedefile and Paladin Exhibiting. On
Moon Guard (`server=moonguard`): Warrior gilgammeshh. On Zul'jin (`server=zuljin`): Warlock
Fatecastr. The region is `us` on all thirteen, and case does not matter: a name that is the list's
but for its case stays as it is written. `list/Buff worth/make_batch_all.py` writes the three lines
from the list (its ROSTER) since the batch of 2026-12-08. The stored records are not rewritten for
it and take the list at their next run of record: on 2026-12-08, 28 of the 128 differ from it in
name or realm (the ten warrior records, Kleaveland on thrall; the fifteen warlock records, on
thrall, Demonology's Herald list under the batch name L01; Feral's All-Time, Herald and WotLK
records under FA03, FH01 and F16), and Frost Mage's All-Time record carries a stray space after its
name. Since the 61 records run under the whole raid set landed (patch 370, 2026-12-08), 14 differ:
five warrior records (Arms's Obtainable, Herald and WotLK ones and Fury's Herald and WotLK ones),
seven warlock records (Demonology's Obtainable, Herald and WotLK ones, and the Herald and WotLK ones
of Affliction and Destruction) and Feral's Herald and WotLK records; the stray space is gone.
Demonology's Herald and WotLK records took the roster the same day (patch 371), which leaves 12. The
12 were run again as stored under the roster on 2026-12-08 (patch 375), and all 128 stored profiles
carry the roster's character and realm, case aside; a record takes its lines from the list at every
run since. The twelve builds of patch 381 carry it too, and the eight of patch 385: 148 profiles.
Augmentation's Solo record (patch 386) carries Fatedefile: 149.
Held by a gate since patch 390 (2026-12-30). Fate, with the results of a batch that put the gear of
three of server58's links on his characters (two of the links were runs of other players'
characters, Serverman and Maksapostej): "make sure that all the names, realm and region are mine in
all the reports". Read that day: the 146 stored profiles carry the list's character, region and
realm, case aside on eleven (fateberserkr on four, fatesneak on four, fateruler on two, legacythirty
on one), each of the 146 stored reports is a run of the name its profile writes, and the 245 runs of
the batch are Fatecastr's, Promoting's and Fateruler's. lint_profiles.js now reads the actor line,
`region=` and `server=` of every profile of record against the list (ROSTER, the same table as
make_batch_all.py's) and the report beside the profile against the profile: the name in its heading
and in the profile it prints. A record run from then on writes the list's own spelling (Windwalker's
lot of that day writes Fateruler on all eight). The three runs with The Jackhammer left the tree
with patch 388: 146.

**Quest rewards and faction.** A quest reward stands on a list as the quest gives it for sure, at
its base quality and level: a rare or an epic turn-in is luck on a quest a character does once, and
is not counted (Fate, 2026-12-08, on Demonology's Herald trinket: "non"). A row whose item one
faction alone can get says so and names the other faction's equivalent (the same day: "Trouve
l'équivalent alliance et indique le sur la page"). Empowered Shark's Tooth is the first such row.
The game data flags one more item of the page for a faction: Solace of the Fallen (47271 and 47432,
on 27 rows of the caster lists) is the Horde's name of the trinket the Alliance loots as Solace of
the Defeated (47041 and 47059), the same item but for the name. Asked, Fate wanted it said in a note
with both links ("juste indiquer dans une note que of the fallen c'est horde et of the defeated est
alliance avec les liens respectifs"): the page draws it under every row that wears the trinket, from
a table of twins in its code (FACTION_TWIN, patch 373), so no row carries the text and a list that
takes the trinket shows it.

**Socket procs on belts.** A socket proc counts on a helm, bracers, a neck or a ring, and a belt's
extra socket is its buckle's. Three belts can carry both at level 30, on Fate's word of 2026-12-08:
Binding of the Tranquil Glade (47174), Belt of Merciless Cruelty (47231) and Red Beam Cord (56429).
A row that wears one with three gems on its one socket wears the Socket Proc badge; validate.js
holds the three by item, and another belt is added on his word, not on a run.

**Heart of Roccor is 51.** Heart of Roccor (231456) is item level 51 on a level 30 character: Fate's
tooltip of 2026-12-08 ("7a. 51"), where SimulationCraft's game data gives its bonus 12378 item level
36 at drop level 30. The six entries that wear it, all on All-Time, run it with `ilevel=51` on the
line: Retribution, Arms, Frost Death Knight, Unholy and Fury's With BRE and UTB + UTB builds. At 51
it has 15 critical strike, and Iron Strength is 32 Strength at ten stacks.

**Stats are whole numbers in the engine.** The engine cuts a buff's stat amount down to a whole
number, whatever figure the report prints for it (SimulationCraft's
`stat_buff_t::update_player_buff_stat`, read at revision d38855b: the amount times the stacks,
truncated; BracketSim's reports agree, their stat tables showing the same attack power under three
buffs printed as 7.01, 7.32 and 7.99). At level 30 Flask of Endless Rage (7.32 attack power),
Darkmoon Firewater (7.01) and Winterfall Firewater (7.99) are each 7, and Heart of Roccor's Iron
Strength at ten stacks is 25 Strength at 2.52 a stack and 32 at 3.29. So two such buffs are not
compared by their printed amounts or by a stat weight: that gave gaps of 3, 4 and 12 DPS between the
three consumables in 2026-11, and the runs of 2026-12-08 on Marksmanship's and Frost Death Knight's
WotLK builds show none. They are compared whole number against whole number, or by a run. In the
same source an attribute is floored after its multiplier (`get_attribute`) and total attack power is
rounded after Battle Shout's 5% (`composite_total_attack_power_by_type`). So a flask's 7 points or a
food's 5 Strength count for a point more or less of attack power according to the Strength under
them, and their Buff worth rows move when another item changes that Strength: by 5 to 17 DPS when
Heart of Roccor went to 51, up on Fury's two builds and down on Arms and Frost Death Knight
(Unholy's stayed), with no fault in a run.

**Weapons a spec's abilities refuse.** The engine refuses an ability whose weapon the hand does not
hold, and the report says so ("attempting to use Action ... with invalid main-hand weapon type"):
the run goes on without the ability, or reads 0 DPS. Read in the weapon test of 2026-12-08: Subtlety
wants a dagger in the main hand (Backstab; 0 DPS without), Assassination daggers in both hands
(Mutilate), Outlaw no dagger in the main hand (Dispatch, Blade Rush), Enhancement no dagger in
either hand (Stormstrike, Lava Lash), Survival no fist weapon in the main hand (Raptor Strike). A
weapon test leaves such a candidate out, or reads the report for the line before it counts the run.

**One weapon, one hand.** A list does not pair a weapon with itself. The same weapon in both hands
was run on 2026-12-08 on the twenty records of the five specs that hold Vibroblade or The Night
Blade in one hand (Windwalker, Survival, Enhancement, Outlaw, Assassination) and loses on every one:
by 117 to 216 DPS on Survival, Assassination and Windwalker, by about 240 on Enhancement and by 470
to 542 on Outlaw. A second Vibroblade adds little to a debuff the first already keeps up, and the
hand gives up its own weapon. The one pair of the page, The Untamed Blade twice on a Fury build, is
a build of its own and not a list. A weapon test may leave the pairs out.

**Two sockets on the item-level-51 jewellery.** On All-Time a neck or ring of the Blackrock Depths
anniversary raid (Embershard Pendant, Bloodclot Band) or of Black Temple Timewalking (Stormrage
Signet Ring and the raid's other rings) carries two gems: a socket proc and one Magnificent
Jeweler's Setting, written `bonus_id=1808/10878` on its line, and its row wears no Socket Proc badge
(validate.js: two or three gems on All-Time jewellery come from settings). The basis is the
setting's tooltip, a War Within amulet or ring with two sockets at most, and the hotfix of 2 October
2024 that made it work on Timewalking raid items; Fate's runs of 2026-12-09 all carry the two gems
(Open rulings, closed that day). A profile of his that writes `bonus_id=1808` alone under two gems
is run again with the second socket named before it lands: the label moves nothing (3,620 against
3,621 on Unholy), and lint_profiles.js holds a line's socket ids to its gems. Obtainable and Herald
are not covered: there such a piece shows the one gem of its socket proc.

**Windwalker All-Time holds one gem on its two item-level-51 rings (Fate, 2026-12-30).** The rule above stands: asked whether one gem becomes the rule, he said it does not ("c'est pas la règle parce qu'il y a eu des neck à 3 socket et des rings à 2 sockets"), and asked that Windwalker alone change for now. Band of the Abyssal Lord and Bloodclot Band are written `bonus_id=1808` with one gem each and wear no Socket Proc badge: the two rings drop with a socket of their own ("elles viennent d'emblée avec un socket", the same evening), which the game data does not give them, so validate.js names them (DROPS_WITH_SOCKET) and refuses the badge on their first gem; the record is 5,126 (5,237 with two gems in the same batch, 5,232 stored). Its Non-Vibroblade build followed the same evening on his yes: 4,684 from 4,775, the batch's baseline for the build (4,683.9, 1.6), one gem on each ring and no badge. That puts the build 59 under server58's list on Fate's monk (4,743, the account of the rotation change), which the build stood 32 above; put to Fate. Later that evening the two rings left Windwalker altogether (below, at "Windwalker and server58's list"), so the one-gem reading now shows on Augmentation alone. Augmentation's All-Time list followed on his yes: 1,985 from 2,036, a whole run on git e0781a7 (its control, the record as stored, 2,038), one gem on Embershard Pendant and on the two rings; the pendant wears the Socket Proc badge until he says it drops with a socket too (asked twice, not answered). That run also settles the word for the solo mode: Batch Sim reads "Augmentation mode: solo" at the end of the option block. The two Buff worth panels were measured again the same evening, 32 runs (`list/Buff worth/2026-12-30 windwalker all-time one gem - summary.csv`), by the rule: the baselines read 5,118 (8 under the record, a little past the 2.6 to 7.3 its runs scatter by) and 4,688 (4 over); of the 30 rows none moves by more than 41 DPS (the record's Total, 1,426 from 1,467) or 0.3 of a point. The batch, 647 files, tried every neck and ring of Black Temple Timewalking and of the Blackrock Depths anniversary raid with one gem on the 27 All-Time records: `list/Buff worth/2026-12-30 timewalking jewellery one socket - summary.csv`. No neck gains anywhere; a ring gains 36 at most.

**Windwalker and server58's list (Fate, 2026-12-30).** With one gem on the rings the Non-Vibroblade build stood 59 under server58's list on Fate's monk (4,743), so the seven lines on which the two differ were tried: first one at a time (24 runs, which left the small ones in doubt: two runs of one file sit up to 11 apart, sd about 3.5), then, on his asking for a batch that would prove the results beyond doubt, in every combination, 128 runs a list with nine runs of each list as it stood (`list/Buff worth/2026-12-30 windwalker server58 every combination - summary.csv`). Main effects over 64 pairs (se 0.8), build and record: Fleshfused Circle +27.3 and +12.0, off-hand Adamantite Weightstone +14.9 and +18.4, Gloves of the Endless Dark +10.9 and +6.9, Wastewalker Helm +5.8 and -0.6, Arch-Druid's Tainted Seal +4.7 and +3.5, Flask of Endless Rage +0.1 and +0.5, Skewered Eel -7.6 and -6.5; on the record the two rings interact (-8.3) and the helm with Fleshfused Circle (-6.8). He chose, offered three options: the build takes helm, gloves, both rings and stone (run 4,750; 4,755 by a fit with the pairwise interactions), the record gloves, both rings and stone (5,174; 5,177). Set by hand after rebase_list.js: the off-hand weapon buff of the two Consumables panels, and the record's Vibroblade note (94% from 95%). The Buff worth panels of the two wait for their batch.

**A build without the weapon.** A record that wears Vibroblade or The Jackhammer may carry a build
without it, for a character that does not have the weapon (Fate, 2026-12-09: "Need a build for
vibroblade and jackhammer that doesn't use it. Use their old build but name them non-[weapon's name]
build"). Its label is `Non-Vibroblade` or `Non-Jackhammer` (ids `non-vibroblade`, `non-jackhammer`).
Beside a WotLK build it is `WotLK Non-Vibroblade` (id `wotlk-non-vibroblade`), with the WotLK
build's tag and its era rule, which validate.js holds to an id that begins with `wotlk-`. The
record's pill reads `Vibroblade` or `With The Jackhammer` on All-Time and Obtainable, and `Standard`
on Herald. The old build is the record as it stood before the weapon came: its lines, number and
report under the build's name, and the Consumables and Buff worth panels it had. A build is not
ranked, and no rule compares it with its record. Which build it is: the one that reads highest
(Fate, 2026-12-09, 21:25: "c'est le plus haut que je veux"). Between the old build and today's
record with the old weapon back in its hand the higher lands, and the old build where the two cannot
be told apart (within 5 DPS on whole runs). A record that wore the weapon before the weapon test of
2026-12-08 has no old build: its build is the record with the best other weapon in the hand. Twelve
builds since patch 381, beside the records that took the weapon in that test: nine old builds and
three on today's gear. Eight more since patch 385 (2026-12-10), for the records that wore the weapon
before that test: each is its record with the best other weapon measured in the hand. Every record
and WotLK build that wears one of the two weapons has a build without it since.

**Fury All-Time's Armor reduction build (Fate, 2026-12-31).** "I want you to add this build to the
All-time Fury as Armor reduction", with a Loot Finder link (bracketsim.gg/r/QxHbW3cqRY, Best in
Slot over every raid, 5,644), then a Sim run of the same set (r/5gqZsbiSH4, 5,647 at 14,331
iterations in 31 parts), then the results of the batch cut for it. Build id `armor-reduction`, label
`Armor reduction`: The Jackhammer in the main hand and Annihilator in the off hand, Vengeful
Gladiator's Plate Chestpiece, Bloodclot Band and Jeweled Signet of Melandrus, Chaos Talisman and
Heart of Roccor, the record's talents and rotation. Record: the batch's `0 record` run, 5,648
(5,647.5, 2.2), a whole run of 20,000 iterations on git e8455ad, stat weights on; its baseline leg
reads 5,649. A share link carries no report file: a Loot Finder link holds the set and a number, a
Sim link a summary and the first part of a run in parts, so the record of a build still comes from
a run that leaves its report (Batch Sim or Advanced). The consumables are those of his Sim run, not
the record's: Ghost Elixir for the flask, Skullfish Soup, Hissing Rune on the main hand and
Adamantite Sharpening Stone on the off hand (the Loot Finder link's profile text still wrote the
record's food and stones; its options and buff list named these). Written by hand after
rebase_list.js: the build's Consumables panel, the two new sources (the chestpiece as the page's
other Vengeful Gladiator pieces, Annihilator as crafted by Blacksmithing) and the Buff worth panel,
from the 16 legs (`list/Buff worth/2026-12-31 fury armor reduction - summary.csv`), its three armor
rows noted as on the Vibroblade lists: the build keeps its own Annihilator up (98% of the fight in
his Sim run, 2.9 stacks on average), so a teammate's adds 25. The build reads 279 above the list's
record and stays a build on his word; no rule compares the two (above, A build without the
weapon). Bloodclot Band holds one gem here (`bonus_id=1808`), where the All-Time rule gives the Blackrock
Depths ring two (above, Two sockets on the item-level-51 jewellery): put to Fate before the push,
he kept it ("one gem only"), so this build is the second place the one-gem reading shows.

**Which armor reduction weapons stack (Fate, 2026-12-31).** "I need you to add a note that not
every armor reduction weapons stacks and show the possible combination that stacks." The note is the
`why` of the Annihilator row of Fury All-Time's Armor reduction build. Its rule and figures are
BracketSim's own, read off its Teammate Armor Reduction options that day: Annihilator -110 armor at
3 stacks, Vibroblade -90, Phantom Blade -23; Vibroblade and Annihilator do not stack (the bigger one
counts), Phantom Blade stacks with either. The two sums (-133, -113) are added here. The note quotes
Armor Shatter's uptime from the build's report (98.17%): read it again when the build is re-run.
The same hour, on his word ("add a note to every armor reduction weapon"), the stacking sentences
went under each of the 20 Vibroblade rows, after the row's Puncture Armor note where it has one (18
rows; Survival Obtainable and Outlaw's WotLK build had none). No list wears Phantom Blade. A new
row for one of the three weapons takes the sentences by hand: rebase_list.js carries a row's note
with its item on a re-run, and gives a new build none.

**Fury All-Time's record is the Armor reduction build (Fate, 2026-12-31, 11:55).** Asked whether it
should be the best All-Time Fury build, with the case put to him (the rule of the Vibroblade lists,
whose own debuff is in their number; the cost, that a teammate's Annihilator puts the old record
1,015 above it, 6,689 to 5,674; Fury going from 4th to 1st), he said yes. The build's run is the
list's record (`list/All-time/5648 - Warrior Fury`), its pill reads `Armor reduction`, and the list
as it stood is the build `UTB + Jackhammer` (id `utb-jackhammer`, 5,369, tag "for a raid that
already has Annihilator"; the name is mine, he gave none). A swap of data, nothing re-run and
nothing re-read: checked field for field against the page before it. Its other two builds stand.
Not done, offered: the old record's weapons on the new record's gear and consumables, one run that
would say how much of the 279 is Annihilator and give the best build for a raid that has the debuff.

**Annihilator is item level 13 (Fate, 2026-12-31, 14:17).** "Annihilator is 13 ilvl and not 33."
The Loot Finder link and his Sim run wrote the off hand `bonus_id=6710,ilevel=33`, and the record
was simmed so (5,648). The stored line is now `ilevel=13`, re-run in the full run of that day:
5,595 (5,595.3, 2.2), git b7d043b, stat weights on; record and panel landed from the entry
`AT - Warrior Fury fix`. An Annihilator row on any list is item level 13.

**The full run of 2026-12-31 (Fate, 13:59).** "A full run of all the builds and all the numbers of
the site in one single zip": `full-run-2026-12-31.zip`, 2,416 files, every record with stat weights
on and every leg, Augmentation with its mode line. The generator of the repo does not write the
`0 record` folder or Augmentation yet; the lot came from a copy of it, and its 2,253 legs for the
other 146 records are the generator's own, byte for byte. Read on its return (the table and its
account: `list/Buff worth/README.md`): BracketSim's build is b7d043b, and it reproduces the page,
142 records of 147 within 5 and none but Fury beyond 8. Landed from it: Fury All-Time first, then, on his word
of 18:47 ("re-land everything"), the other 146 records, their reports, stat weights and panels:
every record and every panel row of the page is of this one run since (96 numbers move, by 1 to
8; no rank, row or stat panel changes). How it was done, for the next time: the stored header
re-stamped line by line and the stored body kept, but for what the report prints otherwise;
rebase_list.js once a record; the panel rows recomputed in place from the legs, label by label;
every row note that quotes an uptime read again in its new report (one moved, Outlaw Herald). What build b7d043b does that the earlier ones did not: it rewrites a talent string whose picks
reach above level 30 and prints the string it was given in a comment ("talents as given (picks
above dropped for level 30)"): the four Devourer records, whose stored profiles and page strings
are now the rewritten one, numbers unmoved; and its talent tables name every node, so
rotationdata.js reads Shadow Blades as taken on Subtlety (it always was: four casts a fight) and
keys the Shadow Dance line on its fuller condition.

**With max armor reduction (Fate, 2027-01-01).** "All melee build with the max armor reductions to
know how much it would affect their DPS", then, shown the table from the full run, "I need that
info to be displayed on the site". The Buff worth view has a full-width chart of that name
(`armorRanking` in `index.html`): every record and build of the list in view whose row "Armor:
Annihilator + Phantom Blade" is 1% or more, as its number, that number plus the row, and the gain.
It reads the panels and holds no data of its own, so it follows every re-run. "Max" is the two
teammates' debuffs BracketSim lets stack, Annihilator and Phantom Blade (-133); his words left
open whether he meant the specs wearing the weapons themselves, and he took the teammates' reading.
The same evening he asked for "a visual of all the build together with all the buffs and armor
reduction", was sent three pictures (one a list) and, of the All-Time one, "add this one to the
site": the chart became "Every build, fully buffed, with max armor reduction", every list and
build as a stacked bar (number less Total; Total less Consumables; Consumables; the armor row),
casters included, in place of the first. It follows the List control like the rest of the view,
so Obtainable, Herald and the WotLK builds have theirs; he named All-Time alone. Power Infusion is
out of the bar on purpose: no run has it with the armor debuffs. Augmentation's All-Time panel was
added for it, from its legs of the full run, with Devastation's labels.

**The Jackhammer is off Retribution, Arms and Unholy (2026-12-30).** These three All-Time lists are
on Bonereaver's Edge and carry no build with The Jackhammer. Fate, 2026-12-30: "Je veux que les
build pour arms, unholy et retribution qui utilisent jackhammer soient complètement retirer pour
laisser place au build sans jackhammer", on a note he passed the same morning ("Revert UH, Ret and
Arms to BRE because Jackhammer oversimming, Druidman doesn't have uptime data for those specs, the
same reason why Feral was oversimming"). A first draft kept the run with The Jackhammer as a build
beside the record, in the form of a Nibelung build, and he ruled it out with those words. The runs
taken off went with the note as far as a report can: the weapon's haste proc was up 58.4% of the
fight on Retribution, 53.2% on Arms and 57.8% on Unholy, where Feral reads 32.7% since BracketSim's
build of 2026-12-07 and read 51.1% before it (Fury, with the weapon in the off hand, reads 81.2%).
Each list is its old build, the list before the weapon test of 2026-12-08, which had stood beside
the record as Non-Jackhammer since patch 381, and the highest reading on file with Bonereaver's
Edge: today's gear with the old weapon back read 3,328, 3,460 and 3,404 on 2026-12-09, against
3,332, 3,496 and 3,433. With no build left, the three lists show no pill on All-Time. Fury and Feral
keep The Jackhammer on their records, and Feral its Non-Jackhammer build. The weapon comes back to
one of the three on Fate's word and on a new run: once BracketSim holds the proc to uptime data on a
spec, the run taken off is no longer what the engine reads. Those three runs are in the tree of
2026-12-29 (3bb30b9), under list/All-time.

**Augmentation, listed on 2026-12-11.** Fate sent two All-Time builds on 2026-12-10, Solo and
Support, each a run of BracketSim's own page in 31 parts, and had the first published the next day:
on the All-Time list with the other specs, and ahead of its run in Batch Sim (asked where and which,
he chose "Dans la liste All-Time" and "Solo seulement"). Augmentation is a listed spec since patch
386 and carries All-Time alone. validate.js names it in LISTS_CARRIED, the one exception to "every
listed spec carries all three lists": the line fails when the page shows the spec on another list or
on all three, so it goes or changes with the lists Fate builds. The Solo build is the Evoker simmed
alone (BracketSim's solo mode): 2,036, its own damage, without what its buffs add to a group. The
number is the banner's (Engine of record). Its stamp ends in "page sim", and the page prints
"provisional" beside a number so stamped, a word "How to read this" explains; lint_profiles.js holds
the stamp to a stored run in parts, so the word goes when the whole run lands. The build wears
Nibelung. On the other casters the record is the build without it and the Nibelung build carries
"RNG ceiling" (ruling of 2026-11-05); here the one Solo build Fate has simmed wears it, the weapon's
note says the number is a ceiling, and a Solo build without Nibelung would take the record's place
on his word. The Support build is the Evoker in BracketSim's group mode ("max support": Fury,
Shadow, Devourer and Marksmanship beside it and a Protection tank), where the Evoker's number is
what its buffs add to its allies and leaves out its own damage. His run read 1,741 with a socket
proc on Hail-Strung Belt, which he then refused, so its number waits for a run. He wants one batch
once every Augmentation build is made (2026-12-11): Solo's run of record and Buff worth legs,
Support and the builds to come land from it.

**Timewalking pieces of The Vortex Pinnacle and Neltharus (2026-12-11).** Fate: "vortex pinnacle and
Neltharus are Timewalking dungeon and we have access to them during some timewalking events". A
piece of those two dungeons at item level 47 is its Timewalking version, legal on All-Time alone, as
the Legion, Battle for Azeroth and Shadowlands pieces at 47 are (Obtainable keeps the regular
versions: his ruling of 2026-09-30 on Devourer's rings). The Support build wears three: Scalebane
Signet and Mammoth-Trainer's Drape (Neltharus) and Choker of Stolen Thunder (The Vortex Pinnacle,
item 206180). Scalebane Signet stands at 33 on seventeen Obtainable and Herald rows and takes an
ILVL_SPLIT_OK line under this ruling when the build lands. Sunblood Amethyst on the Solo list is of
the same kind (Halls of Atonement, Shadowlands Timewalking, the dungeon of Signet of the False
Accuser).

**No socket proc on Hail-Strung Belt (2026-12-11).** Fate's Support run wore it with three gems: its
socket, its buckle and a socket proc. Asked, he answered "no on the socket proc". The build takes
the belt with two gems, and BELT_PROC_ITEMS stays at its three belts.

**An item that takes a profession to wear (2026-12-11).** Lightning Etched Specs bind on equip and
ask their wearer for Outland Engineering (skill line 2505 in the game data). The page names such an
item in PROF_WEAR: its list says "Professions assumed: Engineering (to wear the head)" and the row
wears an "Engineer only" badge. validate.js holds PROF_WEAR to the game data's skill line through
SKILL_PROF, and fails an item with a skill line that the page does not name.

**Restoration Druid, listed on 2027-01-02.** Fate passed two All-Time runs that day, both on his
druid Promoting: "Resto Druid All time non nibelung" (bracketsim.gg/r/QCCswRShH5, 3,595) and "Resto
Druid Nibelung All Time" (bracketsim.gg/r/AhW7xjGFqY, 4,013). Restoration Druid is the 29th listed
spec and carries All-Time alone: validate.js names it in LISTS_CARRIED beside Augmentation, and the
line goes or changes with the lists he builds for it. It is a healer's spec listed for its damage,
as Restoration Shaman is: the druid stands in Moonkin Form, a talent of its class tree, and casts
Wrath, Starsurge and Moonfire, the list SimulationCraft plays for the spec by default. As on the
other casters the record is the build without Nibelung and the Nibelung build carries "RNG ceiling"
(ruling of 2026-11-05). A link is not a run of record: the two lists ran again in Batch Sim on his
character, without the `enchant=6crit` the links carried on the helm's line (Open rulings, the stone
token), and those runs are the numbers, 3,559 and 3,975. Mastery has no weight on it, Restoration's
mastery being healing, and Skyfury is worth nothing to its record. make_batch.py gives it Arcane
Intellect, as Balance. Its Buff worth rows were measured on 2027-01-02, not with the board of
2026-12-31: CONFIG.buffWorthOtherDay says so and the Buff worth view prints it, until the board is
measured again.

## Open rulings

- Health-timeline standard (which curve, if any, ever becomes benchmark): CLOSED 2026-12-09 on
  Fate's word ("close"). No curve was ever made the benchmark, and since 2026-10-22 the lists are
  BracketSim runs under its own fight.
- Balance's inert PI invoke: RESOLVED 2026-09-30. The pool alone did not
  move the number - dreamgrove's buff.ca_inc.up gate assumes CA/Incarnation,
  which the 30-point build lacks, so the invoke never fired (proven by a
  bit-identical re-run). The gate of record is now buff.ca_inc.up |
  variable.no_cd_talent & buff.eclipse.up, and PI fires inside Eclipse.
  MM's mana oil came off the same day. Frost DK re-talented and rebuilt
  2026-10-01 (4855: new string, TW-47 rings, Skyfury + PI) - wave bullet closed.
- Outlaw page numbers are effective DPS per Fate's 2026-10-01 ruling
  (buffed 4190 = raw 3758 x 1.1149, Vibroblade armor-shred at
  U=0.5694). Open half: whether All-time's 2473 is raw or already
  effective - Fate to confirm; if raw, it moves to 2757 so the whole
  spec speaks one convention.
  CLOSED on the record (noted 2026-10-11): Fate's re-run of 2026-10-03 printed D0 = 2218,
  so the stored 2473 was already effective (the profile's CONVENTION AUDIT comment). All
  four Outlaw lists are effective numbers; rawByList holds the raw results (3738 / 2200 /
  2109 / 1919) and validate.js holds them, dpsByList and the off-hand note to each other.
- Demonology's of-record APL gates its racials call and potion line on
  pet.demonic_tyrant.active, dead at 30 (the build cannot reach Tyrant,
  proven 2026-09-30 by the buffed PI runs) - they only fire at fight's
  end. Adding |!talent.summon_demonic_tyrant would fix both but moves
  the All-time 2751 benchmark, so it needs its own ruling and re-runs.
  RULED 2026-10-11: apply the fix (over keeping the action list of record). Local build:
  Full buffed 3659 -> 3690, All-time 2750 -> 2762, Obtainable 2638 -> 2650, Herald 2262
  -> 2274. Inputs issued as S15, two runs: All-time with Obtainable and Herald as arms,
  and Full buffed. Each control arm restates the stored default action list.
  LANDED 2026-10-11 (patch 397): 3690 / 2763 / 2650 / 2274 on Fate's runs, both control
  arms exact. The benchmark is 2763 and the item is closed.
- Paladin Untamed 19.6 / Crusader 16.2 are warrior-derived inferences —
  a single paladin log (buff applications ÷ minutes) hardens them.
  CLOSED 2026-12-09 on Fate's word ("close"): since BracketSim became the engine of record
  (2026-10-22) no profile of record carries a hand-written proc rate, and the two inferred rates are
  in no file.
- DK Roccor-vs-Chaos alt sweep (Monk Herald and DH Herald trinket closed by the 2026-10-03 audit).
  ANSWERED 2026-10-11 on the local build: on the All-time lists Heart of Roccor leads Chaos
  Talisman by 61 on Frost (3264 against 3203) and by 56 on Unholy (2545 against 2489). Both
  lists already wear Roccor, so nothing moves and no run of record is needed. Chaos Talisman
  stays the Obtainable pick: Roccor's raid is gone.
- Own-cast raid-buff gaps: CLOSED 2026-10-05, six for six in one evening. The template sweep
  found six benchmark lists missing their class's own raid buff (the doctrine that sanctions
  priest PI and Enh Skyfury); all re-ran on one-line flips: SV Herald 2309 -> 2379 (HM), Feral
  Herald 2321 -> 2389 and Obtainable 2566 -> 2640 (MotW), Elemental Herald 1891 -> 1926,
  Obtainable 2261 -> 2301 and All-time 2355 -> 2397 (Skyfury). Every gain sat on its buff's
  textbook value. Hygiene, no number impact: Fire x3 carry an inert priest-only PI relax; priest buffed keeps two
  inert invoke lines; Aug lacks single_actor_batch (one actor, no-op); both mage sub families name
  the enemy Fluffy_Pillow vs _Custom (identical default actor).
- Skyfury ruling 2026-10-05, made and reversed same day (patches 268/269): the DK buffed list
  briefly retired Skyfury after the community report, then reverted - the Full buffed template
  keeps Skyfury ON for everyone (line-22 definition) and a one-spec retirement left the rail
  mixed. Banked from the detour: Frost DK Skyfury = 331 and PI-on-bare = 141 (server58's pairs,
  the stat trio's first cell). The Elemental question this left open closed with the own-cast
  sweep (patches 270-275): the sanction won - Elemental's three benchmarks joined Enhancement
  on own-cast Skyfury.
- server58 report #2 (2026-10-06, three items). (1) Devourer engine: RESOLVED 2026-10-07.
  Raidbots models the spec natively now, and all four Devour numbers re-verified on that engine
  within noise (3562/3423/2707/5250 vs 3561/3422/2707/5248 stored, Herald exact); his 4985 ->
  5371 jump was a personal stale baseline, not our column. One change landed: the buffed profile
  adopts the metamorphosis-synced potion line (potion,if=buff.metamorphosis.up|fight_remains<=30)
  - the input of record changed, so 5248 -> 5250 rides with it; all seven Devour buff-worth pcts
  hold at one decimal and the Oct-5 legs already ran post-implementation. (2) OPEN - melee stone
  bake: the +15 min/max is confirmed on the buffed rail only (benchmarks clean); the crit half IS in the
  repo after all - stat-syntax helm lines (enchant=3crit 2H / 6crit DW) on the buffed melee heads,
  missed by the 00278 enchant_id-only grep; benchmark heads carry separate legal arcana
  (12/13/15crit), and Enhancement's buffed head (bare 12crit on DW fists) is the one candidate
  gap, queued with this ruling; anomalies for server58: Heartpierce +12/+15, Ret's
  Untamed 31/43 vs Arms/Fury 32/44. Ruling pending: fold stone worth into the melee Consumables
  cells via MinusStone legs (weapon stats are actor-scoped; 3 runs on the group architecture),
  and whether the missing crit joins the bake. In motion 2026-10-07: the consumables-split campaign prices each melee stone directly via per-spec MinusStone profilesets (Fury pilot: 341); the aggregate-cell scope and the crit-bake questions remain for the ruling. (3) OPEN - Feral Mighty Agility -> Superior Impact
  swap: 7 page rows carry enchant 4227 (SV too - scope question for server58); feral's buffed
  staff bakes stone+SI (39/47 vs SV's 37/45 on the same staff) over enchant 1896; the swap means
  3 feral benchmark re-runs plus a buffed rebuild once the SI details are confirmed.
  RULED 2026-10-11, both. (2) The stone goes on the 13 Full buffed Consumables panels (patch
  391; D16) and the bake stays as simmed (D17). The fold-in half was already done: on all 13
  lists the Buff worth Consumables total equals potion, flask, food and stone. Left as simmed by the
  ruling, with what each correction reads on the local build: Enhancement's helm without the
  two stones' crit (18crit for 12crit, +34), Retribution's blade at 31-43 for 32-44 (+20),
  Heartpierce's off hand at 19-27 for 22-27 on Assassination (+13) and Subtlety (+4).
  (3) Mighty Agility on every list, the report's swap turned down. Wowhead reads +15 Agility
  against +2 weapon damage, as the engine does, and Superior Impact costs 78 to 124 DPS on
  the seven lists that wear Mighty Agility (Feral x3, Survival x4). Feral Full buffed alone
  wore Superior Impact and counted it twice: baked into the staff (39-47, where Survival's
  same staff is 37-45) and again through enchant_id=1896, which the engine applies by itself
  (37 DPS). It goes back to Mighty Agility with the stone alone in the staff: local 3957 ->
  4026. Input issued as S14, one run with a control arm; the row is relabelled at landing.
  LANDED 2026-10-11 (patch 396): 3957 -> 4028 on Fate's run, the control arm at 3957. All
  eight lists of Feral and Survival wear Mighty Agility, and item (3) is closed.
- Jackhammer recalibration (2026-10-07): Fate's All-time Fury re-run prices the 281-haste proc
  at 2.5% per attack (was 1.3%) and swaps the ring Accords Mastery -> Critical Strike; 3808 ->
  4220, now the top DPS spec on the All-time rail (Resto's 4420 healer benchmark above it).
  The calibration of record moved to 2.5% everywhere (lint registry + the buffed profile, one
  spec one calibration). CLOSED same day: the buffed re-run landed 5632 (crit rings, both stones
  intact; a 5563 first run with the off-hand stone accidentally stripped was retired unlanded).
  Warrior's buff-worth cells re-priced same day on the 5632 build (5 runs; the Base co-actor
  reproduced 5632 exactly): Consumables 269, PI 142, Drums 96, HM 163 (x1.03 signature holds),
  Skyfury 392, MotW 154, BS 0 own-cast. The raid-buff trio lands within 4 DPS of the old cells
  scaled by 5632/5137; the cooldown-window cells shift with the build's timing, PI 164 -> 142
  the largest mover.
  OPEN POINT, found 2026-10-11 while reading every calibrated proc (T6): the anchor of record
  is still 4.5/min. On the local build the All-time list realizes 9.2 Jackhammer procs a
  minute at 2.5% (Full buffed 9.8), and Untamed rises to 13.6 against its 12.4. At the old
  1.3% the same list realizes 4.4 and 12.5 and reads 3808, its number before the
  recalibration. So 2.5% is twice the anchor on file, and the log figure behind it is not on
  record. Fate to state it: either a new anchor near 9/min goes into the Standing ruling, or
  4.5 stands and Fury's All-time and Full buffed lists are re-solved (at 1.3% the local build
  reads 3808 and 5134 against the stored 4220 and 5632).
  CLOSED 2026-10-11 (ruling D24): 2.5% is the calibration. The anchor moved with the re-run
  of 2026-10-07 and is recorded at what 2.5% realizes, about 9/min; no log figure was given.
  Fury keeps 4220 and 5632.
- Consumables-deduction display ruling (2026-10-07, patches 283/284): made and reversed within
  the hour - "add the Consumables to the worth list calculation" meant something else; the
  display stays PI-only per the 2026-10-03 ruling. Banked from the detour: the fully-netted
  rail order (Fury 5221 display crown, Devour 3964 on the page's heaviest consumable load) and
  the stone-asymmetry visibility (melee Consumables cells understate by the baked stone).
- Stale headline dps fields (found 2026-10-07): entry.dps disagrees with dpsByList.alltime on
  two specs - Elemental 2355 vs 2397, Priest 4065 vs 4165 - both left behind by alltime re-runs
  that updated the list value only. Display-harmless (the renderer uses .dps purely as a sort
  tiebreaker behind dpsFor), but the data layer should agree with itself; fold into the hygiene
  batch.
  CLOSED 2026-10-11: patch 363 set both fields, and validate.js fails a dps field that is not
  dpsByList.alltime (patch 389).
- Site audit (2026-10-10, project doc claude/site-audit-2026-10-10.md): the full-site sweep.
  Headline repo items: 9 Herald lists wore class-illegal gear - SECTION 1 CLOSED 2026-10-10,
  all nine legalized in one morning: Ret 2768 (unchanged), Unholy 2237 (+16), Frost DK 2825
  (+2), Arcane 1967 (+1), Fire 2895 (-12), Frost mage 3184 (+3), Demonology 2262 (-17),
  Destruction 2509 (-18), Affliction 2848 (-22, also retiring one of section 9's off-engine
  stamps and restoring its missing snapshot_stats)
  (-17: Wings -> Mantle of the Corruptor 30215 + Torch -> Tide, both DBC-verified); Mage Frost
  CLOSED 2026-10-10 at 3184; Fire CLOSED 2026-10-10 at 2895
  (-12, the vers-to-crit trade costs Fire where Arcane gained one); Arcane CLOSED 2026-10-10 at 1967
  (Torch 40395 -> The Turning Tide 40396, same KT table); DK Frost CLOSED 2026-10-10 at 2825;
  DK Unholy CLOSED 2026-10-10 at 2237 (34601 + 34615, Sunwell trash). Catch of record: both DK
  first uploads renamed the shoulder comment but kept Destroyer's id - 2250/2838 held unlanded,
  single-token corrected inputs issued (id 34601, DBC mask 0xffff). Phantom sockets SECTION 2 CLOSED 2026-10-10,
  16 of 16 actionable rows re-run in one day: Cloak of the Coming Night, all eleven rows bare
  (hunters/Enh first, then Sub -7, Outlaw/Havoc/WW on their effective scales, Assa -23,
  Balance -56 the cloak record, Feral -53; sheets exact throughout); Cloak of the Shadowed
  Sun, all five bare (Ret -58, Unholy -52, Frost DK -67 at 2758 the audit's largest single
  return, Arms -46, Fury -56 at 2946 - Fury's strip also retired the last warrior local
  stamp, 2026-08-30 simc a0d9bbb -> Raidbots Advanced; ledger at SIX, not five - the audit's
  re-check corrected the count: Ret Herald's same-morning move ONTO the local build was
  never counted). RULING of record
  2026-10-10: cloaks do NOT proc sockets - zero gems on 0-socket cloaks (Sub's 1-gem 1228
  intermediate retired unlanded; bare-cloak 1226 landed; Sub closes at -7). Eversong Cuffs
  CLOSED by ruling 2026-10-10: the wrist can proc a second socket, 1 native + 1 proc = the two
  gems are legal on all eight lists, no re-runs. Counter of record: the running tallies
  since Sub had absorbed the separate Dev-neck close (never one of the 16); corrected at the
  Frost DK landing, and the section closes at exactly 16 of 16. The separate Dev-neck note (Tuskarr, 3 gems,
  the only multi-gem neck on the 54 lists) CLOSED by fix 2026-10-10: the neck drops to the
  native-socket convention (1 gem + proc badge), 2868 -> 2815. Correction of record: the first
  upload paired the old profile with the new build's sheet, so the prior "A/A exact, neck
  stands" reading (patch 314) was built on a mispairing - no evoker A/A exists, the -6 int was
  the two gems, and the evoker drift question is OPEN, not answered; the -53 move is consistent
  with gems alone (weak no-drift signal only). Also: 26
  page-vs-profile enchant mismatches + 2 gem rows, 67 socket-proc badges missing, Heartpierce's
  empty socket x6, and the linter gaps that let it all through (no enchant compare, ring/trinket
  gems skipped, no class/proficiency/socket checks, Full buffed unlinted in CI). Section 3 OPENED on Fate's call 2026-10-10: re-sim each
  mismatched list with the enchant the page shows, Crusader rows excepted - nine inputs issued
  14:20, table in the audit doc. Fire's trio first back, the coefficient-twin call holding:
  Obtainable 3430 and Full buffed 4825 exact (hands 2322 -> 2937, page mislinks 33999 -> 33997,
  stamps current; the buffed number holding keeps its Buff worth panel base current); the
  All-time upload arrived DOUBLED (two spliced copies disagreeing only on the hands token)
  and was held; its clean re-send CLOSED the trio the same day at 3565 exact (patch 335: hands
  2322 -> 2937, mislink 33999 -> 33997, stamp 2026-09-23 -> 2026-10-10; Fire is now current
  on all four lists). Balance Herald CLOSED by the
  rule's relabel branch: the crit-accord leg returned 2225 (-4, a clean same-day A/B - the
  sheet swaps exactly 4 rating crit-for-haste), 2229 stands, the ring relabeled to the
  winning Accord of Haste, and the four Feral-leftover labels (wrist/hands/legs/feet) came
  right with it. Destro Herald CLOSED by relabel (the Step leg 2506, -3 - the sheet trades 3 crit rating for
  2 mastery; Precision stands, page relinked 104414 -> 74236). Demo followed identically (2256, -6, the same
  signature; relabeled). Elemental Herald CLOSED by the land branch - the only riser: its four
  Resto-shell enchants corrected to the page's own (Master's Storm, Belt Clasp, Spellthread
  r3, Precision), 1926 -> 1941 on today's engine, stamp current, no page-row edits needed.
  Shadow Full buffed CLOSED by relabel: the mastery-accord
  leg 5753 (-4, noise against the 10-08 Base 5754), 5757 stands with its re-priced panel
  base intact, both rings relabeled to Accord of Haste. Devourer Herald alone remains, HELD:
  its leg returned 2831 against the stored 2918 (stamp 2026-10-07) - the -87 entangles the
  accord price with three days of engine movement on the family that has already moved twice
  intraday; the sheet's clean +-8 haste/mastery swap clears the gear side, and a verbatim
  A/A of the stored 2918 separates the rest (A/A near 2918 = the accords really cost 87,
  relabel; A/A near 2831 = engine drift, the family may need the rail treatment). The rest of the triage (badges, Heartpierce, the rogue off-hand labels, linter
  gaps) stays parked.
  Section 9 (off-engine stamps) MOVING 2026-10-10 on verbatim Raidbots runs of the stored
  profiles: Ret Herald 2711 (local 2710; patch 336), Marksmanship All-time 3588 exact (patch
  337; sheet digit-identical, stamp 2026-08-30 a0d9bbb -> 2026-10-10 Raidbots Advanced),
  Marksmanship Obtainable 3451 (local 3450; patch 338, sheet digit-identical, same stamp
  move) - Marksmanship is on Raidbots on all four lists.
  Resto Herald: verbatim 3685 against the local 3684, then REPAIRED and landed at 3788 (patch
  339) - its APL fired use_item,name=ascendance_buff while the tabard is ascendance_buff_proxy
  (the unbound name fixed on Obtainable 2026-09-23; Herald was the last Resto list with
  Ascendance inert): +103 same engine, same day, sheet digit-identical; a stray name=Shaman
  line went with it. S3 CLOSED.
  Ret All-time: verbatim 3110 at 100k against the local 3111 (patch 347; number, stamp and the
  profile's header note moved; no sheet sent, panel carried).
  Ret Obtainable: verbatim 2901 at 50k against the local 2900 (patch 348; same moves).
  Ledger ZERO - section 9's off-engine table is CLOSED and the audit's S2 with it: every
  published number carries a Raidbots Advanced stamp, Ret is on Raidbots on all four lists,
  and the local build is an instrument only again. Still carrying the old 'Raidbots strips
  these' header: Ret Full buffed 4310 and the Dummy mode profile.
  Crusader rows (the audit's D1) RULED BY ACTION 2026-10-10: Fate ran S4 - both rings gain
  the warrior Crusader proc of record (attack_37str_15dur_3.0%), nothing else changed. Fury
  Obtainable 3216 -> 3816 (+600, +18.7%; patch 340, sheet digit-identical, stamp 2026-09-22
  -> today; its two trinket rows' alternates keep sweep base 3216). Fury Herald 2946 -> 3498
  (+552, +18.7%, a clean same-day A/B; patch 341, sheet digit-identical). Equal relative gains
  on a 09-22 base and a 10-10 base = Fury Obtainable had not moved on the engine. All four
  Fury lists sim Crusader; section 3's four Fury rows (page shows an enchant the sim lacks)
  are CLOSED. Left of the Crusader thread: the label on three main-hand rows that already
  sim it (Arms Full buffed, Arms Herald, Ret Full buffed - the audit's P3).
  Section 5 (Heartpierce's empty socket) VOID by RULING 2026-10-10 (Fate): the lists use the
  NORMAL Heartpierce because the heroic version's effect does not work, and the normal has no
  socket. Game data agrees: 49982 (normal, driver 71880) has no socket; 50641 (heroic, driver
  71892) has one prismatic. The six proxy lines already model the normal proc (trigger 71882)
  with no gem; only the page linked the heroic id - six rows relinked 50641 -> 49982 with a
  version note (patch 342). No profile changes, no runs. The proxy's item level (46) is carried
  as it stood.
  Section 15 (Frozen Spellthread rank 1 on three lists - the audit's S6) MOVING 2026-10-10 on
  single-token inputs (legs 6539 -> 6541, the rank 46 caster lists already sim): Devastation
  Herald 2815 -> 2824 (+9, a clean same-day A/B; sheet +1 int +1 stam; page legs link 387291
  -> 387294; patch 343); Resto Herald 3788 -> 3799 (+11, same-day A/B on the repaired profile;
  sheet +1 int +1 stam; same link move; patch 344); Resto Obtainable 4244 -> 4257 (+13 on a
  09-30 base, in line with the two same-day gains, so no engine movement shows; sheet +1 int
  +1 stam; stamp -> 2026-10-10; same link move; patch 345). Section 15 CLOSED: every caster
  list sims rank 3 and no rank-1 link is left on the page.
  Section 3's two gem rows (the audit's S7) CLOSED 2026-10-10 by a same-day A/B at 100k: the
  stored Feral All-time profile verbatim 2770 (exact - the 09-09 number is current on today's
  engine), the page's Delicate Crimson Spinel on both rings 2765 (-5, far outside run noise:
  two B runs agree within 0.2 DPS). Relabel branch: both page ring rows now show the simmed
  Deadly Pyrestone x2, stamp -> 2026-10-10, no profile change (patch 346).
  Section 8 (professions - the audit's D2, sim item S8) LANDED 2026-10-11 on Fate's RULING of
  2026-10-10: where the scribe-only shoulder inscription is better, the lists use it. Five
  pilot sweeps (2026-10-10, profileset arms on stored lists) put Master's Axe above Greater Axe
  on Marksmanship (3595 vs 3588, Swiftsteel 3577), Frost DK (3266 vs 3260, Lionsmane last at
  3253) and Fury (4220 vs 4212, Lionsmane 4204), and Master's Storm above Greater Storm on
  Resto Obtainable (4270 vs 4257). The Pandaria Secret inscriptions topped every sweep but are
  crafted items that require level 32 - out. Engine note: SimC gives Lionsmane and Swiftsteel
  2 main stat at 30 (0.18 x 13.81 rounds down) where the bracket's tooltip table says 3; the
  pick holds either way (a 3 Str + 1 crit arm read 3263 vs 3266 on Frost DK, 4214 vs 4220 on
  Fury). Game data check, all 109 profiles: the shoulder inscription is the only item,
  enchant or gem that carries a profession requirement, so a scribe is all the lists assume
  (the four bind-on-pickup crafted chests stay the open half of D2).
  Method of record: one token per list (the shoulder enchant_id); a spec's self-buffed lists
  share one run - the first list is the actor, Obtainable and Herald are profileset arms made
  of their own gear lines (those tiers differ in gear only), and a control arm reruns the
  stored list; Full buffed lists run alone (their talents, buffs and action list differ).
  Arms proven equivalent on a local build (af05b9e, 12.1.0.69933) with a fixed seed: 52 of 52
  identical to the last digit. No sheets sent: stat panels come from that build, which
  reproduces 103 of the page's 109 sheets; its 20k-iteration cross-checks land within 2.2 DPS
  of the Raidbots number on 49 of the 51 lists (the two others are Windwalker lists, below).
  Patch 349, the ruling proper: 45 lists in 23 runs, 43 from Greater Axe (3808 -> 3835) and 2
  from Greater Storm (3810 -> 3838). Full buffed / All-time / Obtainable / Herald:
  Marksmanship 4528 / 3594 / 3457 / 3143; Survival 3909 / 2808 / 2692 / 2369; Beast Mastery
  2640 / 2143 / 2064 / 1878; Windwalker 4445 / 2909 / 2792 / 2705; Retribution 4316 / 3115 /
  2904; Assassination 4668 / 2779 / 2645 / 2305; Outlaw 4198 / 2480 / 2369 / 2140; Subtlety
  2668 / 1612 / 1509 / 1228; Enhancement 3730 / 2622 / 2521 / 2354; Feral 4073 / 2774 / 2644 /
  2340; Havoc 3263 / 2016 / 1940 / 1762; Resto Obtainable 4270, Herald 3809. Against the
  control arm the swap is worth +3 to +13; eleven of twelve controls read within 3 DPS of the
  stored number. The twelfth is Survival: 2803 on a list stored at 2780 (09-23); Obtainable
  (10-03) rose +27 beside Herald's +4 (10-10), and its stored file reads 2688 on the local
  build - about +23 of engine movement on the two oldest stamps, the audit's D5 in a measured
  case. The seven Vibroblade numbers keep their factors of record on new raws (Outlaw 3765 /
  2224 / 2125 / 1919, Windwalker Herald 2425, Havoc Herald 1668, Enhancement Herald 2219).
  Panels: +1 crit rating on 43 lists; Enhancement Full buffed's mastery-rating typo (100 for
  10) corrected with its panel. Carried, not re-measured: the Buff worth panels of the eleven
  Full buffed lists. Left as found: the stale header note in Ret Full buffed's profile.
  SimC notification banners on five runs are the lists' own 'Trivial' notices, reproduced on
  the local build and unrelated to the swap: Windwalker A and B (buff touch_of_death_ww
  initialised with max_stack 0), Feral Full buffed (its fallback weapon oil, Thalassian
  Phoenix Oil 8052, asks for item level 120 on a 47 weapon and is applied anyway - an input
  for the pending melee-stone ruling) and both Unholy runs (main-hand runeforge is not
  Apocalypse). FOUND on the way, OPEN: Windwalker numbers carry a run-to-run spread of about
  +-5 DPS that iterations do not remove. Touch of Death fires at the very end of the fight in
  13% to 42% of iterations depending on the run's seed; with the action removed four seeds
  agree within 1.2 DPS (2783-2784 against 2788-2795 on Obtainable, local build, 8k each).
  Patch 350, beyond the ruling: the six Death Knight lists on Lionsmane (4194 -> 3835), Frost
  and Unholy on Full buffed / All-time / Obtainable - their Herald lists already wore
  Master's Axe. Four runs. Frost 4875 / 3265 / 3055 (from 4855 / 3332 / 3048), Unholy 3664 /
  2545 / 2378 (from 3652 / 2511 / 2350). The swap is worth +13 against the control arm on both
  All-time lists. Frost All-time falls 67 all the same: the stored 3332 (09-23) no longer
  reproduces - the unchanged list read 3252 in the run and 3253 in the sweep. Obtainable
  (09-30) has not moved: its stored file reads 3048 on the local build. Unholy moved up: the
  control read 2532 on a list stored at 2511 (09-06), and the stored Obtainable (2350, 10-03)
  reads 2370 on the local build. Panels: strength -2 and crit +1 rating on all six; Frost
  All-time's stamina corrected 1163 -> 1039 with its panel (the 09-23 sheet no longer matches
  the list). Carried: the two Buff worth panels. S8 CLOSED: all 109 profiles wear a Master's
  inscription (60 Axe, 49 Storm). OPEN from it: why Frost All-time moved (D5), and the
  Windwalker Touch of Death spread above.
  D2 CLOSED 2026-10-11 (patch 351). Fate ruled, from two mock-ups, that the page states the
  professions a list assumes: a 'Professions assumed' line under the list description plus
  row tags. Scribe only sits on the 109 Master's shoulder inscriptions (spells 61117, 61120);
  Crafter only on the four bind-on-pickup Sunwell chests (34377 Blacksmithing, 34373
  Leatherworking, 34364 and 34365 Tailoring; 48 rows). Both are derived from the rows at
  render - SCRIBE_ENCH and BOP_CRAFT in the page code - so no row and no number moved. The
  text export carries them too. The six other crafted items on the lists bind on equip.
  D3 CLOSED 2026-10-11 (patch 352). Ruling: keep the Consumables panel on All-Time, Obtainable
  and Herald and print 'Not included in the DPS shown' under its title. All 82 profiles of
  those three lists disable potion, flask, food and weapon buff; only Full buffed sims them,
  and its tab carries no line. Rendered from the list id; no data moved.
  D4 CLOSED 2026-10-11 (patch 353). Ruling: the seven effective-DPS numbers (Outlaw on four
  lists, Herald of Windwalker, Havoc and Enhancement) wear an 'effective' tag beside the DPS
  badge, raw figure on tap or hover, and an 'eff' mark in the class list. Data: rawByList on
  the four specs names the raw sim result per effective list. validate.js holds it to the
  off-hand note ('raw N x ... = EFF') and to dpsByList, in both directions: a landing that
  moves one of the seven has to move all three. On Outlaw Full buffed the tag shows the
  PI-less raw (raw x shown / effective = 3553) beside the sim's 3765, and the note now says
  the badge is the number less Power Infusion (P15 closed).
  D6 CLOSED 2026-10-11 (patch 354). Ruling: the hidden Augmentation entry stays an unlisted
  preview and says so. Any entry with hidden:true now shows a 'Preview, number pending' tag
  beside its DPS badge, and the phone class dropdown lists it as '(preview)' while it is the
  one open. It is still out of the class list and out of bestOf. Giving Augmentation a real
  entry and a number of record remained its own open ruling until 2026-12-11 (patch 386):
  Fate had it listed on All-Time with its Solo build (Standing rulings, "Augmentation").
  D5, display half CLOSED 2026-10-11 (patch 355). Ruling: the sim date goes beside every
  number. The spec header prints 'simmed 7 Oct 2026 - Raidbots' after the DPS badge, from the
  list's prov string; it was hover-only, so a phone never showed it.
  D5, re-run half RULED: only what moved. The screen: all 57 lists not stamped 10-11, run
  unchanged on the local build (af05b9e, 20k iterations on 40 lists, 10k on 17; calibration
  only). 53 reproduce within 1.7 DPS. Four do not: Arms All-time 2547 against 2703 (stamp
  09-11), Frost Mage Obtainable 3556 against 3506 (09-09), Devastation All-time 3290 against
  3281 and Obtainable 3147 against 3139 (both 09-09). OPEN: Fate's three runs (S9).
  WHY lists move, found with the screen: SimC's game data was retuned twice in the window.
  2026-09-22 (commit 3602eac, build 69933, 154 spell effects): Frozen Orb 0.676 -> 0.777 and
  Glacial Assault 1.5 -> 2.25, the Devastation aura 63 -> 71, Obliterate x1.10 with the Frost
  DK aura -2 -> -7, and the auras of Enhancement, Elemental, Shadow, Windwalker, Outlaw,
  Assassination and Subtlety. 2026-10-06 (commit 15d0069, 52 effects): Lava Lash x1.35 and
  the Enhancement auras, Outlaw, Subtlety, Devourer's spenders. Proof by override on today's
  build: with the pre-09-22 values restored the three caster lists return their stored
  numbers (3506, 3281, 3138 against 3139). The audit's two Enhancement jumps on identical
  profiles (+5.8% after a 09-15 stamp, +8.9% after 10-03) sit one on each wave.
  Arms All-time is another case. No warrior spell changed and the class module has no commit
  between 09-06 and 10-04; the profile as committed on 09-11 reads 2546 today. The 09-11
  landing says 2703 came from an export with deviations the committed profile corrected
  (target level, Dragonspine at 108 haste, Untamed Blade at 0.67), 'until a rerun of the
  canonical file; flagged, direction unknown'. It was never re-run. The direction is -157.
  Frost DK All-time (open since S8): with the pre-09-22 values restored the pre-S8 list
  reads 3138, its 09-03 number (3137); on today's data 3253, the S8 control. So 3137 -> 3253
  is the 09-22 wave. The 09-23 run's 3332 came with stamina 1163 against 1039 on an unchanged
  profile, and neither data state reproduces it: that run is the outlier, not today's number.
  Unholy All-time's +21 is not explained by the window (its stamp, 09-06, predates it).
  D7 RULED 2026-10-11: Touch of Death comes out of the four Windwalker action lists. Local
  estimate without it: 4438 / 2897 / 2784 / raw 2414 (from 4445 / 2909 / 2792 / raw 2425).
  OPEN: Fate's two runs (S10).
  S9 CLOSED 2026-10-11 (patch 356): Fate's three runs of the four lists, unchanged. Arms
  All-time 2546 (from 2703; local 2547), Frost Mage Obtainable 3555 (from 3506; local 3556),
  Devastation All-time 3291 (from 3281; local 3290) and Obtainable 3148 (from 3139; local
  3147, run as an arm of All-time). Profiles renamed only, panels unchanged, stamps 10-11.
  D5 CLOSED with it: 55 lists are stamped 10-11 and the other 53 were reproduced within 1.7
  DPS on the local build that day.
  S10 CLOSED, D7 CLOSED 2026-10-11 (patch 357): the two touch_of_death lines are out of the
  four Windwalker profiles; a comment marks the spot and a standing rule is added above.
  Fate's two runs: Full buffed 4438 (from 4445), All-time 2896 (2909), Obtainable 2783 (2792),
  Herald raw 2414 (2425) = 2693 effective (2705) at the factor of record. Each within 1.2 DPS
  of the local reading (4438 / 2897 / 2784 / 2414); in S8 two Windwalker lists were the
  only ones more than 2.2 from it. rawByList and the Herald off-hand note moved with the
  number. Carried: the Buff worth panel, and P = 0.973 (the local build's by-school share
  reads 0.978 with or without Touch of Death; applying it would be +1 effective DPS).
  The rulings pass is complete: D2 to D7 ruled and landed, patches 351 to 357.
  PAGE DATA PASS (the audit's P items) OPENED 2026-10-11 on Fate's call.
  P1 to P3 CLOSED (patch 358): seven enchant labels follow the sim. Devourer Herald's two
  rings read Accord of Haste (297989) - the relabel the 10-10 A/A called for, section 3's
  ninth and last input (4 landed, 5 relabelled). Gale-Force Striking (255141) shows on the
  Assassination and Subtlety Herald off hands. Crusader shows on the Arms Full buffed, Arms
  Herald and Ret Full buffed main hands, so all 16 warrior and paladin weapon rows carry it.
  No profile and no number moved. Page enchants against all 109 profiles: 1149 rows agree by
  spell, 9 Crusader rows sit on weapon lines with no enchant_id=1900 (ring-proc model), and
  the 101 Waking Stats rows have no spell id yet (P7).
  P4 and P5 CLOSED (patch 359): the Socket Proc badge sits on every row that shows one gem
  over its item's native sockets (waist excepted - the buckle). 89 rows gained it: 67 necks
  and rings on Obtainable and Herald, Survival's helm and bracers on its four lists, Eversong
  Cuffs on eight Herald lists, and the six TW-47 rings on Full buffed, three of which also
  gained '(Timewalking)' in the source. One came off: Resto Full buffed's three-gem neck.
  The rule holds on all 266 badged rows against the DBC socket counts. No number moved.
  P6 and P7 CLOSED (patch 360): 141 enchant links. Feet 'Greater Agility' linked the gloves
  spell 20012 on 40 rows and now links the boots spell 20023 (both apply enchant 1887, the
  one simmed). Chest 'Waking Stats' had no spell id on 101 rows and now links 389410. Link
  check of record: through the linked spell's Enchant Item effect, 1148 rows apply their
  profile line's enchant id; Waking Stats matches by name (enchant 6625 has no spell column
  in the DBC table); Icescale Leg Armor (60582) is not in SimC's spell data and was read on
  Wowhead. A linter enchant compare (T1) has to go through spell effects the same way: the
  DBC enchant table names one spell per enchant, 20012 for 1887.
  P8, the part with no ruling attached, CLOSED (patch 361). Panel: Unholy Obtainable and
  Herald gain the entries All-time has (they showed no panel); the weapon buff comes off an
  off hand that cannot take one on Arms x3 (one two-hander) and Devastation x4 (staff, or a
  held off-hand on Herald). Profiles, proven by fixed-seed A/B on the local build (whole
  output identical, 1000 iterations, one thread): Devastation Full buffed drops its off-hand
  oil token, and ten Full buffed profiles gain an explicit temporary_enchant=disabled (BM,
  MM, SV, Enh, Ret, Fury, Outlaw, Assa, Sub, WW) - SimC's default for them was already
  'disabled', so the standing rule now holds in writing on every profile but one.
  FOUND, OPEN (a sim): Feral Full buffed is that one. SimC's default there is
  main_hand:thalassian_phoenix_oil_2 - +7 crit and +7 haste rating from an oil the DBC
  restricts to item level 120+, on a level-47 staff. Local build, 20k iterations: 4073 as
  stored (the Raidbots number exactly), 3986 with temporary_enchant=disabled, -88. The panel
  carries the oil too (crit 111 and haste 150 would read 104 and 143). An earlier check that
  called the line a no-op on all eleven had appended it after the enemy block, where it
  never reached the player. Still OPEN by ruling: the melee stone on the Full buffed panels.
  P10 CLOSED, P11 in part (patch 362). Source labels on 23 rows: The Untamed Blade loses
  '(Anniversary)' on the four Arms rows (same item and level as the other eight; Obtainable
  bans Anniversary); Heartrazor x8 names High Astromancer Solarian, Arcanite Steam-Pistol x2
  Al'ar, Heartpierce x6 Lady Deathwhisper, Meteorite Crystal x3 Algalon the Observer (all
  four read on Wowhead). Heartrazor had two labels because validate.js matches the Herald
  era rule on source text: its Herald rows needed 'Tempest Keep' in the string (T5).
  Fury Obtainable's off-hand alternate 'Bonereaver's Edge -11.8%' is the dual-Bonereaver's
  pairing of the weapon sweep and carries variant 'second copy'.
  P9 NOT APPLIED: the nine Nibelung notes were written by Fate on 2026-08-07 (706ee73,
  reworded 532c8ba), five days after Nibelung came out of the builds - an explanation of
  the removal, not a leftover. They stand unless Fate rules otherwise.
  P11 still OPEN: 18 rows carry deltas against a base their list no longer has, Resto
  Obtainable's main hand has one alternate with no result, and 21 rows list alternates
  with no note. The first two need sweeps; the third needs Fate's words.
  P12 and P13 CLOSED (patch 363). Stat panels: Balance All-time mastery 21.19 (101) -> 21.95
  (106) - the panel predates the 09-16 neck swap to Mark of the Trained Soldier, whose
  landing called the sheet unmoved; Shadow All-time mastery rating 103 -> 110 at the same
  15.03%, which is what the profile gives at 110 (a transcription slip in the 10-03 landing).
  Sheets of record: all 109 panels now equal the local build's sheet of their stored
  profile (105 before this pass, +2 corrected here, +2 Affliction lists read with a
  snapshot_stats line added for the check). The entry-level dps field equals
  dpsByList.alltime on all 28 entries again (Elemental 2397, Shadow 4165; the stale-headline
  item of 2026-10-07 is closed). Eight rare gems gained q:3 (necks: Deadly Ruby x3, Quick
  Sapphire x2, Quick Emerald x2, Masterful Onyx x1); all 1598 gem entries now agree with the
  DBC on name and quality.
  P14 CLOSED (patch 364). The share image assets/og.png is redrawn in the same design
  (1200x630; hexagon mark, Cinzel 700 title at 58 px, Plex Mono lines at 25 and 20 px,
  rendered at 2x in Chromium and downscaled) with the tagline '27 specs, 13 classes', four
  lists and patch 12.1.0; the old file said 13 specs, three lists and 12.0.5. Its source is
  kept with the audit docs in the project (claude/share-image.svg). Meta and og description
  say '27 specs across all 13 classes' and four lists. The All-Time tab description loses
  'Generated from the 13 live sim profiles.' The first tab reads 'All-Time Full buffed'
  (label only; ids, slugs and folder names are untouched). CONFIG.notice no longer says
  'seven specs landed so far': it is a timeless line of the feed's footprint, so the feed
  replaces it with no layout shift (0 px at 1440, 1280, 1024, 768, 390 and 360). The Tooling
  section's sentence on CONFIG.notice now describes what the page does, and the spec-count
  places are listed under Expanding to all DPS specs.
  P17 CLOSED (patch 365), 24 profiles, none renamed, each proven identical to its previous
  version by fixed-seed A/B (local build, 1000 iterations, one thread, whole result block).
  Fire x4: cooldown.combuastion -> combustion on the unequipped Meteorite Crystal line. Ret
  Full buffed and its Dummy mode copy: header note 'Raidbots strips these' corrected (4316 on
  Raidbots, 4318 local). Seven stray name= lines out (Feral Obtainable and Herald, Frost DK,
  Affliction, Shadow and Fury Herald, Resto Full buffed); the actor line's name shows again.
  Affliction All-time and Obtainable write a stat sheet (snapshot_stats), and both sheets
  match their panels. Eleven one-gem neck and ring lines take the one-socket bonus id of
  their family (8782 -> 8780, 10879 -> 10878), so bonus-id sockets equal gems on every
  jewellery line that carries a socket bonus. Crusader: enchant_id=1900 is off the seven
  weapon lines that carried it (Fury Full buffed and All-time, Arms All-time, Obtainable,
  Herald); A/B in both directions, adding it to the nine lines without and removing it from
  the seven with, is identical on all twelve lists, and no Holy Strength buff exists in a
  report with the token. The ring is the whole model; the rule is written into Standing
  item decisions. Only list/Dummy mode/4343 - Warrior Fury.txt still carries the token.
  P16 OPEN (sims): Meteorite Crystal's proxy on Devourer Full buffed, All-time and
  Obtainable reads ilevel=41,stats=8int; the page, the Herald note and the page's other
  Algalon drops (79 rows, all 43) say 43, and at 43 SimC gives the item 9 Intellect (8 at
  41). So the line is not a label: it is 1 Intellect short. Heartpierce at 46 still wants
  a tooltip.
  S11 Feral CLOSED 2026-10-11 (patch 366). Fate ran Feral Full buffed with
  temporary_enchant=disabled, the one line added: 3986 on Raidbots, from 4073; the local
  build had read 3986 (and 4073 for the stored file). The 87 DPS were the druid module's
  fallback Thalassian Phoenix Oil. Panel: crit 32.27 (111) -> 30.86 (104), haste 31.31 (150)
  -> 29.99 (143), the oil's 7 rating each; the stamp was already 10-11. Shown number 3908 ->
  3821, place unchanged (16th), still the best druid spec on the tab. Carried: the Buff
  worth panel, whose legs were all measured with the oil in. Every one of the 109 profiles
  now carries an explicit temporary_enchant line; the standing rule above records the case.
  S11 Devourer CLOSED 2026-10-11 (patch 367), and with it the Meteorite half of P16. Fate
  ran both inputs: Full buffed 5670 (from 5656), All-time 3850 (3838), and Obtainable 3700
  (3689) as an arm of the All-time file, whose control arm (the old line) read 3838 again.
  Local build: 5671, 3849, 3700. One line per profile:
  trinket2=meteorite_crystal_macro_proxy,ilevel=43,stats=9int (was 41 and 8int). Panels:
  Intellect 359 -> 360, 295 -> 296, 284 -> 285, nothing else, and the local sheet of each
  stored file matches. Stamps 10-07 -> 10-11; Herald (2918, no Meteorite) keeps 10-07.
  Places unchanged, 4th on all three tabs; Full buffed shown 5377 -> 5391. The tooltip
  question (Q1) got no answer in words: Fate ran the inputs the checklist tied to it, and
  Wowhead reads the bare item at 41 / +8 Intellect and at 43 / +9 with bonus id 9043, which
  the 79 other Algalon rows carry at 43 in their profile lines. The use effect is 16
  Versatility a stack at both levels, so trinket1's use=700vers (380 + 320) stands. Carried:
  the Buff worth panel. Heartpierce at 46 is the open half of P16.
  D8 RULED and Q2 ANSWERED 2026-10-11 (patch 368), by Fate, from a mock-up of the note and
  three questions. D8: the Nibelung note stays as written, so P9 is CLOSED as a misreading.
  Q2: the normal Heartpierce reads 46 in game, which is the page's level, so P16 is CLOSED.
  Asked with them, because validate.js allowed one id at two levels and its comment said
  'pending re-runs' since 09-26: Abracadaver reads 45 in game. The 22 rows at 45 stand; the
  three Full buffed rows at 47 (Shadow 5757, Affliction 4675, Devastation 4456) are
  over-pinned. Local build at 45: 5706, 4635, 4416. The Icecrown scale that follows is in
  Standing item decisions. S12 OPEN, inputs issued the same day, each with a control arm
  holding the old line: S12a, the three Abracadaver lists (3 runs); S12b, Plague-Soaked
  Leather Leggings 47 -> 45 on the 24 lists that wear them (Feral, Balance, Devourer, Havoc,
  Outlaw, Assassination, Subtlety, Windwalker; 16 runs), which waits on that item's tooltip.
  Fixed seed: in all 19 files the actor and every arm equal the lists run alone. Until the
  runs return, page and profiles keep 47 on those 27 rows, beside the numbers simmed at 47.
  S12a CLOSED 2026-10-11 (patch 369). Fate ran the three inputs: Shadow Full buffed 5705
  (from 5757), Affliction 4635 (4675), Devastation 4417 (4456); the control arms read 5757,
  4676 and 4455. Local build: 5706, 4635, 4416. One line per profile, main_hand ilevel=47 ->
  45. Panels: Intellect 330 -> 328, 329 -> 327, 350 -> 348, and 1 crit rating less on each
  (20.25%, 31.67%, 30.07%); the local sheets of the stored files match. Rows 47 -> 45;
  stamps to 10-11 (from 10-07, 09-30, 09-30). Abracadaver is 45 on all 25 rows and 51887 is
  out of ILVL_SPLIT_OK. Shown: Shadow 5705, 2nd; Affliction 4445, 8th; Devastation 4289,
  down one to 12th, below Windwalker. Carried: the three Buff worth panels.
  S12b CLOSED 2026-10-11 (patch 370). Fate ran the 16 inputs. Full buffed / All-time /
  Obtainable: Feral 3957 / 2756 / 2627 (from 3986 / 2774 / 2644), Balance 3751 / 2807 / 2698
  (3775 / 2826 / 2715), Devourer 5635 / 3820 / 3673 (5670 / 3850 / 3700), Havoc 3242 / 2004
  / 1927 (3263 / 2016 / 1940), Outlaw 4168 / 2453 / 2351 effective on raw 3738 / 2200 / 2109
  (4198 / 2480 / 2369), Assassination 4634 / 2761 / 2623 (4668 / 2779 / 2645), Subtlety 2647
  / 1601 / 1496 (2668 / 1612 / 1509), Windwalker 4413 / 2878 / 2765 (4438 / 2896 / 2783).
  All 16 control arms within 1 DPS of stored; every number within 1 DPS of the local
  reading. One line per profile, legs ilevel=47 -> 45. Panels: 1 main stat, 1 crit and 1
  haste rating less on each, local sheets matching. Rows 47 -> 45; Balance's stamps to 10-11
  (from 09-30, 09-15, 10-03), the other 21 already there. Places: Full buffed Assassination
  10th, Outlaw 15th, Feral 17th (each down one); All-time Balance 15th (down one);
  Obtainable Assassination 18th (down two). The Balance A input ran twice, once under the B
  title (2807 / 2697 against 2807 / 2698); the run under its own title is the one landed,
  and the Full buffed run followed. Q4, the leggings' tooltip, got no answer in words: Fate
  ran the inputs the checklist tied to it, and Wowhead reads the item at 47 bare and 45
  under bonus id 9049. Icecrown's three 10-heroic items on the page (Abracadaver, Mag'hari
  Chieftain's Staff, the leggings) now all sit at 45. Carried: eight Buff worth panels.
  S12 is CLOSED: 27 lists, 19 runs.
  PAGE CODE pass opened 2026-10-11 (to-do section 4, 24 items, patches 371 on). Navigation
  (patch 371). C1: under "Best per class" the page now shows the class's best spec on the
  list shown, so a tab click moves Druid between Balance (All-time, Obtainable) and Feral
  (Full buffed, Herald); it used to keep Balance with nothing selected and a blank phone
  dropdown. C2: the view toggle is drawn from state on every render, so a deep link to a
  non-best spec shows "All specs" as on. C9: the class segment of a link also matches the
  class key (#deathknight/unholy/herald opened Frost, #demonhunter/havoc/herald Devourer),
  and a class named alone lands on its best spec for the list (#death-knight, #evoker and
  #mage/herald fell back to the default view). Checked in a browser on 27 addresses, the
  tab and toggle sequences, and all 109 links the page writes; no page data changed.
  Layout (patch 372). C3 was wider than the audit's six widths showed: swept at 36 widths,
  main scrolled sideways on all 109 views at 861 and 900 px, 91 at 960, 29 at 1009 (a 1024
  window with a 15 px scrollbar; read on the live site as all 27 Full buffed views), 12 at
  1024, 2 at 1100, and on phones 40 at 320, 29 at 360, 11 at 390. Causes: the two-column
  pane line squeezing the consumable lines (no-wrap, 44 px icons) and the Buff worth grid's
  five unshrinkable columns. Now: the pane line stacks below 1181 px (was 861), with the
  stat panel's labels kept beside the chart; the Buff worth note column shrinks and wraps,
  and at 520 px and below the note takes its own line (the tag goes below 350); a
  consumable line is one flex unit that breaks inside only as a last resort. L3: consumable
  icons take the gem treatment, 24 px and no stock frame. L6's empty stat panel at 1024 goes
  with the stacking. After: 0 views scroll sideways and nothing leaves its panel at 36
  widths from 320 to 2560 px, and at 20 desktop widths with a 15 px scrollbar. Text content
  of all 109 views unchanged at six widths. Instrument: the sandbox now emulates Wowhead's
  icon markup as read off the live site (span.iconmedium > ins + del), and reproduces the
  live page's overflow at 360, 390 and 1009 px: exactly on 26 of the 27 Full buffed views,
  Devourer 4 px off because Fate's browser (fr) writes 1 047 where the sandbox writes 1,047.
  View toggle (patch 373). C4: its rules used var(--line) and var(--fg), never defined, so
  the border declaration was void and the on-state colour fell back to the inherited one;
  the buttons took the browser's sans-serif. The five uses now name --edge and --parchment,
  and the toggle is an outlined two-way switch in the page font, the active half filled
  (10.5px in the 196 px rail, where the two labels need 172 of 176 px; 12px on a phone).
  Width, chart, talent string (patch 374). L5: main is capped at 1400 px; the gap between
  an item's name and its enchant at 2560 px goes from 890 to 396 px, and the layout is the
  same on every screen past 1600. L6: STAT_CAP is computed, the next multiple of 5 above
  the highest secondary in the data (76.54, so 80), instead of a constant 75 that
  Windwalker's Full buffed mastery had passed. M5: the talent string fades at its right
  edge, with padding so its last characters scroll clear of the fade.
  Access (patch 375). C6: the Buff worth "Consumables" head row holds a real button with
  aria-expanded; the row click stays. L7: tabs carry aria-selected, the class list
  aria-current, the view toggle aria-pressed, all written at render; a skip link is the
  first stop in the tab order and moves focus to main with a handler, not by following
  its href, because the hash is the view. Also: the rail's "eff" mark gets a space so the
  row's name reads "3,932 eff". 21 keyboard and accessibility-tree checks pass; pixels are
  identical before and after outside the eff marks, which move by 1.5 px.
  Loading and analytics (patch 376). O1: Wowhead's tooltips.js is deferred and the Google
  Fonts sheet loads as media=print, switched to all on load, so neither blocks parsing or
  the first paint; with either host hanging the old page had no body after 2.5 s, the new
  one has its 17 rows. Deferring was tried against the real script in Fate's browser:
  blocking, defer, defer with a refresh on load and async all iconize every link, the
  script scanning the page when it starts. C7: GoatCounter's own hit records the arrival
  as /BIS-List/; countView adds each view opened, and ran before count.js had loaded, so
  an arrival on a link was never counted under its view. A missed count is now retried on
  window load; an arrival on a link that names a view counts as that view, an arrival on
  the bare address does not. Tested with GoatCounter's count.js (GitHub master) on a
  non-local host name with the endpoint intercepted, 13 scenarios before and after.
  Dead code (patch 377). O3: removed filled(), the .fill rules, --sim and --theory, the
  hm:"ilvl" branch of the text export and its schema line (validate.js rejects the value),
  the commented-out Wowhead tags, a duplicate reduced-motion rule and a doubled
  grid-template-rows; the schema comment loses its "note" line (never rendered, on no
  row). Screenshots are pixel-identical before and after on nine view and width pairs.
  KEPT, flagged: the status field (1678 "sim", 6 "confirmed" on Fury's weapons; in the
  data shape of record, shown nowhere) and the class notes (10 specs have some; the
  renderer builds them and hides them "for now", and to-do H3 wants them). Both are data,
  and whether to drop them is Fate's call.
  Header notice (patch 378). C8, the download: the notice read all of CHANGELOG.txt on
  every load for one sentence: 216,496 bytes on the live site, 74,989 on the wire, against
  about 63,000 for the page itself. It now sends Range: bytes=0-4095 and parses
  the head; the full file is read on the first opening of the day's list. GitHub Pages
  answers 206 with the 4,096 bytes (checked on the live site); a server that ignores Range
  answers 200 and the page behaves as before; a head request that fails or does not parse
  falls back to the whole file. The head has its own address (&top=4k): asked under the
  full file's address, Fate's browser answered it from its stored gzip copy, 4,096
  compressed bytes. The toggle reads "all updates", no count, and carries aria-expanded.
  C8's other half, entries written for the project log, is editorial and already covered
  by the first-sentence rule in Tooling.
  Tablet table (patch 379). M3: the 860 px breakpoint did two jobs, folding the class list
  into a dropdown and stacking the gear rows. The rows now stack below 701 px, so 701 to
  860 px (upright tablets, narrow windows) keeps the four-column table with enchants and
  gem names; at 768 px a list is about 400 px shorter. Pixels at 700 px and below and at
  861 px and above are identical before and after. Four rules for a horizontal class strip
  that nav{display:none} had made unreachable went with it.
  ROUND ONE of the pass (patches 371 to 379, 16 of the 24 items) was then checked where the
  sandbox cannot go: the patched page, byte for byte the tree's index.html (SHA-256
  compared), loaded in Fate's browser on the live origin under the real Wowhead script,
  Google Fonts and GitHub Pages. 109 views at 8 widths from 360 to 1181 px: no sideways
  scroll, nothing outside its panel, every item and consumable icon in place, no script
  error; the notice's head request answered 206 with 4,096 bytes. Left for rulings: C5,
  M1, M2, M4, L1, L2, L4, O2.
  ROUND TWO (patches 380 to 384) builds the eight items left, as Fate ruled them the same
  day from seven questions, each shown as the real page with every option built.
  Phone rows (patch 380). M1, M2, ruling: show the enchant and name the gems (option C of
  three). Below 701 px a row reads slot, item, level and source, enchant (with its own
  "Enchant" label, there being no column head), gems by name, note, alternates; CSS order
  only, the markup is the table's. Empty enchant and gem cells take no room. A gem's icons
  and name stay on one line, the name wrapping beside them on a 320 px screen. All 1,259
  enchants, 1,598 gem names and 109 Scribe only tags show at 320, 390 and 700 px; a list
  grows 275 to 331 px at 390 px (median 2,059 to 2,337). Pixels at 701 px and up are
  unchanged.
  Off Hand row (patch 381). C5, ruling: no row (over a row saying the main hand takes both
  hands). The page padded every list to the 16 standard slots, and the only slot a list
  may lack is Off Hand: 60 of the 109 lists (59 published and the preview) wear a
  two-handed or ranged weapon and showed "Off Hand" with a dash, exported as "- TBD: Off
  Hand". A list now shows the rows it has: 1,684 rendered rows for 1,684 data rows, 60
  lists of 15 and 49 of 16. The 49 lists with an off hand render and export as before. A
  data row with no item still renders a dash and exports as TBD; no row is like that.
  Key (patch 382). M4, ruling: a key under the list (over badges that open on a tap). One
  table, BADGE, holds each badge's class, label and meaning; the badge's tooltip and its
  key line are the same words. The key is read off the rows just drawn (a data-badge
  attribute), so it names exactly the badges the list shows: 607 badges on the 109 lists,
  five different keys, never empty since every list has a scribe's inscription. Under Buff
  worth a line explains the tags the panel shows (27 panels, "measured" and "total"); the
  tag tooltips moved, unchanged, into a table, BW_TAG. Two tooltips were reworded to match
  their key line (HM only: a colon for the dash; Scribe only: without its own name). The
  key takes 29 to 53 px under a list on a desktop and 84 to 163 px at 390 px. The unused
  footer legend rule is gone. Still hover-only: the sweep base on 33 alternates.
  Back button (patch 383). O2, ruling: Back steps through views (the view switch and the
  order stay out of the link). writeHash() used replaceState on every render. A render the
  visitor asked for (class, class dropdown, tab, view switch) now calls pushState when it
  changes the address; the first render and a render that answers Back, Forward or a typed
  address still rewrite in place. pushState fires no hashchange, so nothing renders twice.
  31 assertions through the page's own controls and the browser's Back and Forward, on a
  desktop and a phone: one entry and one render per view opened, none for the order or for
  a switch that keeps the spec, Back to a non-best spec opens All specs, a reload in the
  middle, the preview entry, scroll position restored. A refused call (Safari allows 100
  in 30 seconds) leaves the view drawn. A view reached by Back or Forward is counted like
  a clicked one; the 13 analytics scenarios of patch 376 send the same hits as before.
  Grey text, ring, class colours (patch 384). L1, ruling: lift the grey, leave the sizes
  (over lifting both, or neither). --dim goes from #5c6575 (2.9 to 3.3 to 1) to #7b8597
  (4.5 on the lightest row background, 5.2 on the page); --tbd, a second grey used in
  three places, took the same value and folds into it. Only text colour changes, on about
  15,000 elements across the 109 views: no size, box or background. On Fury All-Time,
  measured on the live origin, the text under 4.5 to 1 falls from 56% to 20% at 1280 px
  and from 64% to 22% at 390 px; 54% is still under 12 px, by the ruling. What is left is
  item and gem names: epic purple (#a335ee, 3.5 to 3.6) and rare blue. FOUND HERE: on the
  live site the rare blue is not the page's. Wowhead's universal.css sets .q3 to #0070DD
  with !important (3.5 to 3.7 to 1) over the page's #2f8dff (5.4), on 608 item rows and
  275 gems; .q1 likewise (#fff over #eaeaea, on no row today). The sandbox loads no such
  stylesheet, so every mock-up of this pass showed the page's blue and the sandbox census
  read 47% to 9% for the same change. Put to Fate.
  L4, ruling: no ring. The audit said the ring never painted. Nearly: the clip-path that
  rounds an icon clips its box-shadow, but wherever an icon sat on a fraction of a pixel a
  one-pixel sliver in the quality colour showed along an edge (38 of the 42 item and gem
  icons on Frost Mage Herald, at every pixel density tried). The declarations, their hover
  variants and --qc on item links are deleted, and the sliver with them; so are the
  "a > ins" selectors, which match nothing under Wowhead's script (live page: 0 matches
  over 109 views, every icon a span.iconmedium).
  L2, ruling: class colours stay the official ones, small text included (Death Knight 3.0
  to 1, Demon Hunter 3.2, Shaman 3.7); a comment at .dpsbadge (since 2026-10-29, .dpsbig) says so.
  ROUND TWO was then checked like round one: the patched page, byte for byte this tree's
  index.html (SHA-256 compared), in Fate's browser on the live origin under the real
  Wowhead script. 109 views at ten widths from 320 to 1920 px: no sideways scroll, nothing
  outside its box, 1,684 rows for 1,684 data rows, every item, gem and consumable icon in
  place, the key right on every list, all 1,259 enchants on the phone rows, no script
  error. The address call is refused inside that test frame, which exercised the try/catch
  of patch 383. The audit's 24 page-code items are worked through: 23 are closed, and O3
  is closed except for the two things patch 377 kept until Fate says otherwise, the status
  field (1,678 "sim", 6 "confirmed", shown nowhere) and the hidden class notes.
  THREE ANSWERS from Fate the same evening closed what the pass had left (patches 385 and
  386). D10, the status field: delete it. D11, the class notes: keep them hidden, for the
  stat priorities of to-do H3. D9, the blue of rare names: the page's lighter one.
  Status field (patch 385). Gone from all 1,684 rows (1,678 "sim", 6 "confirmed"), with
  its line in the schema comment and its one reader: the text export asked whether a row
  was "tbd". The 295 statuses on Buff worth rows are another field and stay. With the
  field dropped from the old dataset the two are identical in a deep comparison, key order
  included; the markup and the text export of all 109 views are identical; the page is
  28.8 KB smaller, about 1 KB of it on the wire. diffdata.js still names the field, so it
  can diff across this commit. With D10 and D11, O3 is closed, and with it all 24
  page-code items of the audit.
  Rare blue (patch 386). D9, ruling: the page's lighter blue (#2f8dff) over the game's
  (#0070DD), from a mock-up of both. The collision is removed at its root: the page's
  links carried the classes q1 to q5 for their own colours, and Wowhead's universal.css
  colours .q0 to .q6 with !important. The classes are now quality-1 to quality-5, which
  that sheet does not know. Rare names stay #2f8dff (5.1 to 5.4 to 1) on 608 item rows,
  275 gems and 10 alternates; alternates with a quality on record are coloured by the
  page's own rules, in the colours Wowhead gave them. Checked on the live origin, the
  final page byte for byte (SHA-256 compared) under the real script and style sheet: over
  the 109 views no link is left in #0070DD and no element carries a q class; switching
  Wowhead's sheet off and on changes the colour of no link, where it changed 1,008 on the
  page before (954 rare names and gem icons, 54 alternates), so nothing changes colour
  after loading; on Fury All-Time the text under 4.5 to 1 is 10% at 1280 px and 11% at
  390 px, from 20% and 22%, all of it epic purple; and the sweep of 109 views at seven
  widths from 320 to 1920 px is clean. Two things to know when measuring in Fate's hidden
  browser pane: CSS transitions and animations do not advance there, so a colour read
  after a change is the old one unless transitions are switched off first; and the
  sandbox stand-in for Wowhead's script now carries these colour rules, so a sandbox
  render shows the site's colours.
  TOOLING pass opened 2026-10-11 (to-do section 5, T1 to T9, patches 387 on).
  Four folders, one line (patch 387). T3: CI lints list/All-time Full buffed with the
  other three, 109 profiles in one run. T8: a Full buffed profile must carry a
  temporary_enchant= line with a value, the buff or "disabled"; the linter only asked the
  other three lists for "disabled", so a Full buffed profile with no line passed and the
  class module could add its own. Run against history: on the tree before patch 366 the
  rule fails exactly Feral Full buffed (the 87 DPS of S11), and before patch 361 it
  fails that one and the ten profiles patch 361 gave a line. Today: 0 errors.
  Game data on file (patch 388). T2, page side. gamedata.json is cut from SimC's client
  tables (item_data, sc_spell_data, spell_item_enchantment, item_bonus; af05b9e, build
  69933) by gamedata.js for the ids the page and the 109 list profiles name: 200 items
  and gems, 42 enchants, 40 enchant spells, and the 292 bonus ids that add sockets. It
  rebuilds from a local SimC tree or from GitHub (--fetch, 6 s here, byte-identical), and
  refuses to write if a set of known facts no longer reads right, so a column shift in
  the tables cannot pass silently. validate.js fails a row whose id the file lacks.
  New row checks: name and quality against the id (alternates and gems too); the item's
  inventory type against its slot; class mask; weapon type and armour type against a
  table of what each class can equip (CLASS_RULES); an Off Hand row exactly when the
  main hand is one-handed, Fury aside; gems against sockets, with the Socket Proc badge
  on exactly the helm, bracer, neck and ring rows one gem over, the buckle on the belt,
  and two or three bonus-id sockets on All-Time and Full buffed jewellery only; an
  enchant label always with a spell id, the spell named as the row says and meant for
  that kind of item (the spell's own inventory mask); and the two tables behind the
  Professions line held by the data: SCRIBE_ENCH is exactly the linked spells whose
  enchant needs a profession (Runeforging, a class skill, is held to death knights
  instead), BOP_CRAFT exactly the crafted rows that bind on pickup, by profession.
  Found on today's page: one alternate with no quality (Talisman of Ephemeral Power,
  Devourer Obtainable trinket 1; q:4 added, the only page edit). Run on the audited
  tree 9de5159 with the file rebuilt for it, the same code reports the audit's findings
  to the row: 14 rows on 9 lists the class cannot equip (section 1), the 16 gemmed
  cloaks (2), 89 rows without their badge (4, the count patch 359 added), 6 empty
  Heartpierce sockets (5), 41 feet rows linking the gloves spell and 101 chest rows
  with no spell id (7), 3 Fire rows labelled Major Spellpower and linked to Major
  Healing, 8 rare gems drawn epic (15). Its limit showed there too: the two Greater
  Inscription spells that tree linked are not in SimC's spell data, and such a spell
  needs a hand-read line in MANUAL_SPELLS, as Icescale Leg Armor (60582) has today.
  Page rules (patch 389). T5 and T9, all in validate.js; today's page passes each one.
  T5. Herald's era rule reads the item id, not the source text: outside necks, rings and
  trinkets an id above 51999 fails unless ERA_ID_OK lists it with a reason (empty today;
  the highest such id on Herald is 50206). Ids run in order of creation and Icecrown ends
  just under 52000; of the 24,216 equippable ids below it in the game data all but two
  stray entries are wearable at 30. The old test matched 66 substrings, among them
  "Halls of", "Nexus", "Crafted", "World", "Quest" and "Vendor", which later expansions
  satisfy too, and it was why Heartrazor carried two labels. Every entry without
  hidden:true must carry all four lists (the rule covered primaries on three lists and
  left Full buffed optional), and a list with rows must have its dpsByList number. The
  entry-level dps field must equal dpsByList.alltime. The spec and class counts in the
  meta description and og:description must equal the entries listed (27 and 13).
  Since 2026-12-02 T5's era rule is the WotLK build's alone, in every slot: the Herald
  list takes gear from any expansion (Data shape, the Builds notes).
  T9. An Icecrown drop must sit on the level of its difficulty: 10-heroic 45, 25-normal
  46, 25-heroic 47, from the icc tag gamedata.json gives the 11 such items the page and
  profiles name (heroic flag and id block; a normal by its heroic twin's name). A
  10-normal drop only warns: no level is on record for those. ILVL_SPLIT_OK is data now,
  not a comment: each entry names its levels, the lists a level is confined to (47 on
  Full buffed only, for both rings) and its ruling; the validator prints every entry on
  every run, and fails one the page no longer needs, one whose page rows show another
  level or list, and one whose reason says pending, re-run, until or to do.
  Run against history: on aaa8e7f, the tree before S12, exactly the 3 Abracadaver rows
  and the 24 of the leggings fail the scale; on the audited tree 9de5159 the two stale
  dps fields (Elemental, Shadow) and both descriptions ("13 specs") fail. Mutation
  tests on today's page, one defect at a time, for patches 388 and 389 together: 27 of
  27 caught with the message expected.
  Line against row (patch 390). T1, T4 and the profile side of T2, in lint_profiles.js,
  which reads gamedata.json too. Every gear line is first matched to its page row: by
  slot; for rings and trinkets by item id, then, for a proxy, by the row whose name the
  proxy's name starts with (dragonspine_trophy_proxy, meteorite_crystal_macro_proxy),
  then the one line and one row left over (pendant_and_meteorite_macro_proxy). Compared
  on every matched line: item level, so proxy rings and trinkets too (T4; a proxy weapon
  already was); gems as multisets, on rings and trinkets too and also when one side has
  none (the old test ran only when both sides had gems); and the enchant (T1). An
  enchant agrees when the spell the page links applies the line's enchant_id: through
  the spell because gloves and boots both give 1887 and the enchant table names one
  spell for it, so a table lookup would fail the 40 boots rows. A head line's
  enchant=<stat> proxy is not an enchant and is not compared. Crusader has its rule: a
  weapon row that shows it takes no enchant_id on its line, and the profile carries the
  ring proc (37str_15dur) on as many rings as weapon rows show it. Profile side of T2:
  every item, gem and enchant id on a line is in the game data, a gem_id is a gem, and a
  line's own sockets plus its bonus-id sockets equal its gems.
  Today: 0 errors on 109 profiles, 1,259 enchanted rows among them. Run on the audited
  tree 9de5159 it reports section 3 row for row: 15 rows with another enchant than the
  page shows (the sixteenth, Fire's label, is validate.js's), the 5 lists whose sim has
  an enchant the page lacks, Fury Obtainable and Herald with Crusader on the page and no
  ring, Feral's two ring rows, and Meteorite Crystal at 41 against 43 on three lists;
  plus what patch 365 tidied, enchant_id=1900 on seven weapon lines and ten jewellery
  lines whose bonus ids named more sockets than gems. Mutation tests on today's
  profiles, one defect at a time: 16 of 16 caught with the message expected.
  RULINGS of the evening (2026-10-11): ten questions put to Fate on three sheets, each
  with the local numbers or a mock-up, all ten answered. They follow, patches 391 on.
  Stone on the panel (patch 391). P8, ruling: list it, and correct the rogues (over also
  listing a stone on the other tabs of Survival, Enhancement and Havoc, or leaving the
  panels). The 13 melee Full buffed lists bake a stone into weapon damage and their Buff
  worth totals already include it on every one (each Consumables total equals its four
  parts), so the half of server58's stone report about folding it into the cell was
  already done; the panel alone left it out. Which stone follows from the weapon's type:
  Sharpening Stone on edges, Weightstone on blunt weapons. That rule reproduces every
  weapon line the other tabs showed, except six: Assassination and Subtlety listed a
  Weightstone for a dagger main hand on All-Time, Obtainable and Herald. 19 panels
  change: 13 gain a weapon line, 6 are corrected. Survival, Enhancement and Havoc kept
  one consumable set for every list; it is now written per list so Full buffed can carry
  the stone, and their other tabs still show none. Retribution's other tabs keep Hissing
  Rune. Copy SimC gives the stone as a temporary_enchant line, which SimC accepts and
  models itself; the profiles of record bake it instead and say disabled. validate.js
  holds three rules: a melee Full buffed list (Strength or Agility, main hand not a
  bow, gun or crossbow) names a weapon buff; a stone fits the weapon it is listed for;
  no buff is listed for a hand that holds no weapon. On the page before this patch the
  rules fail exactly these 19 panels; on the tree before patch 361 they also fail the
  seven off-hand buffs that patch removed (Arms x3, Devastation x4). Rendered: the
  Consumables text differs on 19 of 109 views and nothing else on any; no sideways
  scroll and nothing outside its box at 26 widths from 320 to 2560 px.
  Umbrage Armbands (patch 392). Found while writing the Icecrown check, which stops
  short of the Ruby Sanctum; ruling: the druid rows take the heroic like the rest (over
  keeping the normal and showing it at 46, or leaving normal at 47). Feral and Balance
  linked the NORMAL 53126 at 47 on Full buffed, All-Time and Obtainable; the 18 other
  rows that wear the item (Devourer, Havoc, the three rogues, Windwalker) link the
  heroic 54580 at 47. Wowhead shows this item on the same four steps as Icecrown, 44 to
  47 under bonus ids 9048 to 9051, so 47 is the heroic's step and a 25-player normal
  sits at 46. Six page rows and six profile lines now name 54580; nothing else differs
  (diffdata.js: six wowhead leaves). No sim was needed: bonus id 9051 on the line sets
  the level whichever id carries it. Fixed seed, on each of the six lists, the stored
  line, the heroic id at 47 and the normal at 46 give the same DPS to the last digit
  and the same stat sheet. 53126 leaves gamedata.json (199 items). validate.js gains
  the rule behind the finding: one item name at one item level has one id, since two
  versions of a drop differ in level; TWIN_OK is the exception list for a real pair
  (empty). On the audited tree, on the tree before S12 and on patch 391's it reports
  this one pair and nothing else. list/Dummy mode/2493 - Druid Feral.txt still names
  53126: it is an old reconciliation copy, eight other gear lines away from the list,
  and was left alone.
  Ledger (patch 393): the eight other rulings. Local-build numbers are the instrument's;
  the numbers of record come with Fate's runs. Proc rates, question 1 (T6): four weapon
  procs carried another spec's encoding and were never solved. The Untamed Blade on Arms
  is written 3.7ppm: Fury's 3.7 is a percentage per attack, Arms' export said 0.67ppm, and
  intake on 09-11 corrected the number and kept the unit. On a 3.6 weapon that is 22.2%
  per event and realizes 15.1/min against the 12.4 anchor. Eskhandar's Right Claw on Havoc
  and on Enhancement carries Windwalker's 0.88ppm and realizes 3.5 and 5.5/min against
  2.47. Bonereaver's Edge on Unholy carries Frost's 8.6% and realizes 4.5/min against
  11.0. Ruling: solve all four (over solving the three that overshoot, or leaving them as
  carried). Solved on the All-time lists, local build: Arms 18.2% per attack (12.4/min,
  2545 -> 2509), Havoc 0.63ppm (2.46, 2004 -> 1970), Enhancement 0.41ppm (2.48, 2620 ->
  2502), Unholy 20.9% (11.0, 2544 -> 2792). Inputs issued as S13, eight runs. None of the
  four has a log of its own; Unholy's anchor is Frost's, as Retribution's is the
  warrior's. The specs that were solved sit on their anchors: Retribution Untamed 12.3,
  Frost Bonereaver 10.9, Windwalker Eskhandar 2.46, Outlaw 2.53, Fury Bonereaver 27.4
  (27.6). Fury's Jackhammer does not: see its bullet above. The linter's 12 warnings
  stand until S13 lands; its registry is keyed by class and has to be keyed by spec then.
  Questions 2, 3, 4, 6 and 9 (Feral's enchant, Demonology's two lines, Hammer of Wrath,
  the stone bake, the meta gems) are recorded in their own bullets of this section, with
  the local numbers. Question 8: a note on a row with alternates is optional, and
  validate.js no longer warns without one (21 warnings gone); the bands and the deltas
  the page prints say what a note would. Question 10: todo.txt held one line, to verify
  the Obtainable lists of DK and Paladin; it is done and the file is deleted. Runs
  issued: S13 (8), S14 (1), S15 (2), S16 (2), S18 (2), fifteen in all. S17 was the stone
  bake and was not approved. Closed on the record the same evening: Outlaw All-time is
  effective; the evoker drift question (answered by the 10-11 screen and S9, patch 356);
  DK Roccor against Chaos; the stale dps fields. Still open, and Fate's: the paladin log,
  the health-timeline standard, Augmentation, the sweep bases of P11's alternates (18
  rows on an old base, ten with none, one alternate with no result), and the Jackhammer's
  anchor.
  Staleness screen (patch 394), T7. stale.js runs each of the 109 list profiles unchanged
  on a local SimulationCraft build and compares the result with the number on file: the
  file name's, or rawByList's on the seven effective lists. A profile is listed when it
  differs by more than 5 DPS and by more than three standard errors of the run, so a
  short run's noise is not read as a move. Results are written as they arrive and a
  second run resumes from them: the first full run survived a container restart.
  Reading of 2026-10-11, build 12.1.0.69933 (simc af05b9e), 10,000 iterations, 55
  minutes of sim time on two cores: all 108 listed profiles within 2.5 DPS of their
  number (75 within 1, 104 within 2); the largest is Frost DK Full buffed, 4877.5 against
  4875. Nothing is stale. The 109th profile is the unlisted Augmentation preview, which
  reads 1612 alone against the 2304 in its name: that number comes from a group sim, so
  the script reports a hidden entry and does not hold it to its number. Not screened:
  list/Dummy mode. T6 stays open until S13 lands; T1 to T5 and T7 to T9 are closed.
  S13 CLOSED 2026-10-11 (patch 395), run by Fate the same evening: eight runs, 16 lists.
  One token per list. Full buffed / All-time / Obtainable / Herald: Arms 3671 / 2509 / 2416
  / 2221 (from 3709 / 2546 / 2454 / 2255), The Untamed Blade 3.7ppm -> 18.2% per attack;
  Havoc 3176 / 1968 / 1894 / 1683 (3242 / 2004 / 1927 / 1762), Eskhandar 0.88ppm ->
  0.63ppm; Enhancement 3554 / 2502 / 2408 / 2245 (3730 / 2622 / 2521 / 2354), Eskhandar
  0.88ppm -> 0.41ppm; Unholy 4018 / 2792 / 2619 / 2414 (3664 / 2545 / 2378 / 2185),
  Bonereaver 8.6% -> 20.9% per attack. All eight control arms within 1 DPS of stored; every
  number within 5 of the local reading (Arms Full buffed 3671 against 3667, the rest within
  2). The two effective Herald lists: Havoc raw 1668 -> 1640, Enhancement raw 2219 -> 2121,
  both on refreshed shares (D25, in the Vibroblade bullet below); at the old shares they
  would read 1732 and 2250. No stat panel changes: each stored sheet equals its panel, and
  the new files give the same sheets. Stamps to 10-11 on Arms Full buffed, Obtainable and
  Herald and on Unholy Herald; the other twelve were there. Each profile carries a dated
  comment at the changed line; a fixed-seed run of the file as Fate ran it and as stored is
  identical on all 16. Places: Unholy 16th on Full buffed and All-time (from 21st), 19th
  on Obtainable (21st), 14th on Herald (21st); Enhancement 22nd, 21st, 21st and 19th (from
  19th, 19th, 19th, 15th); Havoc 25th on Full buffed (24th); Arms 21st on Herald (19th).
  Carried: the four Buff worth panels, priced on builds that Unholy's now sits 10% above
  and Enhancement's 5% below. Banners on four runs are the lists' own notices: the warrior
  module's fury_mid2_4pc_crit buff on Arms, the runeforge notice on Unholy. T6 CLOSED with
  it: lint_profiles.js keys its calibration registry by spec (the page entry's id), gives
  Arms, Unholy, Havoc and Enhancement their own entries, fails a spec with no entry and
  names a unit mismatch. Its 12 warnings are gone: 0 errors and 0 warnings on 109 profiles.
  On the tree before this patch the new registry fails exactly the 16 lines S13 changed;
  four mutation tests join the linter's suite, 20 of 20 caught. The Jackhammer's anchor
  closed the same evening (D24): 2.5% is the calibration.
  S14 CLOSED 2026-10-11 (patch 396), D13. Feral Full buffed 3957 -> 4028 (local 4028), the
  control arm 3957. One line: the staff's enchant_id 1896 -> 4227 and its baked damage
  39-47 -> 37-45, the stone alone, as on Survival's same staff. Page: the Main Hand row
  reads Mighty Agility (spell 95471, the link its three other lists carry); Agility 277 ->
  291 on the panel, the local sheet's value; nothing else on the sheet moves. The tab shows
  3863 (4028 less PI's 165) and Feral rises to 17th, past Survival's 3799. The stamp was
  already 10-11. A dated comment sits at the line; the file as run and as stored are
  identical under a fixed seed. Carried: the Buff worth panel.
  S15 CLOSED 2026-10-11 (patch 397), D14. Demonology Full buffed / All-time / Obtainable /
  Herald 3690 / 2763 / 2650 / 2274 (from 3659 / 2751 / 2638 / 2262); both control arms,
  which restate the stored default action list, read 2751 and 3659 exactly; every number
  within 1 of the local reading. Two lines per profile gain |!talent.summon_demonic_tyrant.
  The three benchmark lists disable consumables, so their +12 is Berserking (the actor is
  a troll); Full buffed's +31 adds the Volcanic Potion. No stat panel changes. Stamps to
  10-11 from 09-11, 09-30, 10-03 and 10-10. Places: 17th on All-time (from 19th), 20th on
  Full buffed (21st, shown 3584). A dated comment sits above the two lines; fixed-seed
  identical on all four. Carried: the Buff worth panel.
  S16 CLOSED 2026-10-11 (patch 398), D15. Retribution Full buffed / All-time / Obtainable /
  Herald 4303 / 3106 / 2895 / 2702 (from 4316 / 3115 / 2904 / 2711); every number within 1
  of the local reading. Two override lines per profile, 2.91414 -> 2.81 on effects 14488
  and 1291900. No control arm: the override is sim-wide; the base is the stored numbers,
  which the screen of the same day reproduced within 1.1. The header note that proposed the
  retune now records it. No place and no stat panel changes; Herald's stamp to 10-11, the
  other three were there. Fixed-seed identical, as run and as stored, on all four.
  Carried: the Buff worth panel.
  S18 CLOSED 2026-10-11 (patch 399), D20 and D22. Devourer Herald 2918 -> 2943 (local
  2944), control 2918: the helm's meta gem 76885 -> 25893; panel Intellect 255 -> 253;
  stamp from 10-07. Elemental Herald 1941 -> 2025, control 1940. Its input carried the
  ruled change as the actor (1954) and two question arms found while writing it: with the
  Desolation 2-piece proxy on the head, enchant=13crit as on Elemental's other three lists
  (2009), and with that and Elemental's own gems on nine pieces, the gems Obtainable wears
  slot for slot (2025). Fate ruled the last arm lands (over the proxy alone, or the meta gem
  alone). The stored profile's gear lines are that arm's lines; the list was the
  Restoration Herald shell of the 1891 landing, whose four enchants the audit had already
  retired. Page: nine rows change gems (Head, Shoulders, Back, Chest, Wrist, Hands, Waist,
  Legs, Feet), each now equal to its profile line and to the Obtainable row's gems; the
  head token is not shown, like every other. Panel: Intellect 259 -> 239, crit 22.45% (87)
  -> 30.27% (126), mastery 45.81% (57) -> 51.46% (72), the local sheet. Stamp from 10-10.
  Places: Elemental 23rd on Herald (from 24th, past Arcane's 1967); Devourer unmoved. All
  four Elemental lists and the three other Devourer lists were already on these meta
  gems. D23, same answers: Restoration's four lists get the proxy too; S19 issued, two
  runs, 12crit with a 13crit arm.
  D26, 2026-10-11: Herald gems. Surveyed on the local build at 10,000 iterations: each of
  the 27 Herald lists against itself with its spec's Obtainable gems, slot for slot. Five
  already wear them (Frost DK, Unholy, Balance, Windwalker, Elemental). Gains: Fire +75
  (the meta gem alone +11), Assassination +39, Subtlety +30, Fury +27, Demonology +16, Arms
  +12, Survival +9, Destruction +8, Enhancement +8, Beast Mastery +7, Havoc +7, Restoration
  +6, Marksmanship +4. Lower: Devourer -88, Feral -28, Outlaw -15, Frost Mage -12,
  Retribution -10, Shadow -10. Flat: Devastation +1, Arcane -1, Affliction -3. Enhancement,
  Havoc and Outlaw are raw, before the Vibroblade factor. RULED: the top four get a run of
  record, the regem as an arm beside the stored list; a list whose arm wins lands on it.
  Inputs issued as S20, four runs (Fire's carries the meta gem alone as a second arm). The
  nine smaller gains are a lead, not queued. Read the other way the same evening, the
  Obtainable list with its Herald list's gems, for the nine specs that read lower or flat:
  Feral +36, Outlaw +7, Retribution +7, Devastation 0, Frost Mage -2, Arcane -6, Affliction
  -19, Devourer -22, Shadow -31. Feral's is mostly one socket, +24: its Obtainable helm
  wears no Blasphemite, alone among the 104 profiles outside the evokers (who wear Elusive,
  which reads the same as Culminating on Devastation's four lists). A lead, not ruled:
  input issued as S22, one run, the list as stored with two arms.
  D27, 2026-10-11: the Desolation token is 12crit for every spec. Elemental's 13crit dates
  from its first landing (3abcfa8, 09-12); RULED a slip. Inputs issued as S21, two runs
  with control arms (local: All-time 2396 -> 2392, Obtainable 2296, Herald 2021, Full
  buffed 3244 -> 3239). S19 lands on its 12crit numbers; its 13crit arm is moot. FLAGGED
  to Fate the same day, after the ruling: Wowhead's tooltip for the bonus (spell 37609)
  reads 13 at level 30. It scales by player level to a cap of 27: 5 at level 10, 12 at 20
  to 24, 13 from 25. The in-game tooltip decides; if it reads 13, S21 is void, D27
  reverses and the 21 other profiles that carry the token are one crit rating short.
  F3 ANSWERED 2026-10-12: the Helm's 2-piece reads 12 in game at level 30 (Fate, asked with
  the S22 ruling after he had run S19 and S21 as sent). D27 stands; Wowhead's 13 is not the
  bracket's number.
  S19 CLOSED 2026-10-12 (patch 401), D23. Restoration Full buffed / All-time / Obtainable /
  Herald 6038 / 4492 / 4339 / 3871 (from 5944 / 4420 / 4270 / 3809); local 6036 / 4489 /
  4338 / 3872. Controls 5943 and 4418, both on stamps of 09-30. The 13crit arms read 6046
  and 4495 and are not taken. One token on each head line, enchant=12crit, and a dated
  comment; fixed-seed identical with and without the comment on all four. Panels: crit
  21.25% (81) -> 23.66% (93) on three lists, 16.03% (55) -> 18.44% (67) on Herald, the
  local sheet. Stamps to 10-12: the nine screenshots of S19 to S22 arrived at 00:11 that
  day. No place changes: Restoration leads every tab (Full buffed shows 5,883). Carried:
  the Buff worth panel.
  S21 CLOSED 2026-10-12 (patch 402), D27. Elemental Full buffed / All-time / Obtainable /
  Herald 3240 / 2392 / 2297 / 2021 (from 3246 / 2397 / 2301 / 2025); local 3239 / 2392 /
  2296 / 2021. Controls 3246 and 2397, exact, on stamps of 10-01 and 10-05. One token on
  each head line, 13crit -> 12crit, and a dated comment (Herald's replaces the one of
  patch 399); fixed-seed identical with and without it on all four. Panels: one crit
  rating less, 34.89% (149) -> 34.69% (148) on Full buffed and All-time, 34.09% (145) ->
  33.89% (144) on Obtainable, 30.27% (126) -> 30.07% (125) on Herald. Stamps to 10-12. No
  place changes: Elemental is 23rd on every tab (Full buffed shows 3,153). Carried: the
  Buff worth panel.
  T10 CLOSED with it: lint_profiles.js fails a profile that wears the Helm and Pauldrons
  of Desolation without enchant=12crit on its head line (15crit on Survival Full buffed:
  the token and the 3 crit of its stone). With the rule in, the tree before patch 401
  fails on exactly eight profiles, patch 401's on Elemental's four and this one on none.
  Four mutations are caught (no token, 13, Survival Full buffed at 12, a list with no
  stone at 15), 24 of 24 with the older ones.
  S20 CLOSED 2026-10-12 (patch 403), D26: all four arms won and all four lists landed on
  them. Herald as stored (the report DPS) -> with its spec's Obtainable gems: Fire 2894 ->
  2970 (meta gem alone 2905), Assassination 2306 -> 2345, Subtlety 1228 -> 1259, Fury 3498
  -> 3524; stored 2895 / 2305 / 1228 / 3498, local 2969 / 2344 / 1259 / 3523. 24 page rows
  change gems (9, 6, 5, 4). Each is rebuilt from its profile line and the game data in the
  list's own style (q only on a rare gem); every gemmed row of the four lists was first
  checked to be what that rebuild makes of its line. Panels, the local sheet: Fire
  Intellect 250 -> 271, mastery 7.84% (41) -> 4.54% (7); Assassination Agility 234 -> 236,
  crit 24.04% (70) -> 25.25% (76), mastery 30.65% (50) -> 23.83% (30), haste 22.82% (103)
  -> 25.15% (114); Subtlety Agility 234 -> 236, crit 23.44% (67) -> 24.64% (73), mastery
  44.17% (50) -> 34.34% (30), haste 23.45% (106) -> 25.78% (117); Fury Strength 242 -> 229,
  mastery 22.15% (39) -> 24.4% (47), haste 24.12% (115) -> 26.21% (125). Places on Herald:
  Fire 6th (from 7th, past Devourer's 2943), Assassination 16th (from 17th, past Feral's
  2340). Stamps from 10-10 (Fire, Fury) and 10-11. The banner on Fury's run is the warrior
  module's fury_mid2_4pc_crit notice, as on Arms. The nine smaller gains of the survey
  stay a lead.
  D28, 2026-10-12: Feral Obtainable's gems, the lead of the reverse reading. RULED from
  the run's three numbers: the Blasphemite and the Deft Ametrines both land (over the
  Blasphemite alone, or leaving the list).
  S22 CLOSED 2026-10-12 (patch 404). Obtainable as stored (the report DPS) 2627, exact;
  with Culminating Blasphemite in the helm's second socket 2651; with that and Deft
  Ametrine in the ten sockets of waist, legs, feet and rings 2662, the number that lands
  (local 2627 / 2650 / 2662). Six page rows change gems, rebuilt from the profile lines as
  in patch 403. Panel, the local sheet: Agility 281 -> 274, haste 28.94% (138) -> 32.82%
  (158). Place on Obtainable: 16th (from 17th, past Demonology's 2650). Stamp from 10-11.
  With it every profile outside the evokers wears a Culminating Blasphemite, 104 of 104;
  the evokers' five wear Elusive, which reads the same on Devastation's four lists.
  D29, 2026-10-12: the Desolation 4-piece stays out of the model. Set 660's second bonus is
  spell 37617: per Wowhead, attacks have a 1% chance of Heroic Resolution (37612), 25
  Agility for 15 s at level 30 (22 at level 20), and the set is not marked as a legacy set
  with inactive bonuses. Seven Herald lists wear four pieces: Marksmanship, Survival, Beast
  Mastery, Enhancement, Elemental, Restoration, Devastation; the last three are casters.
  Local build, 10,000 iterations, the proc at a literal 1% per attack on the chest line:
  Marksmanship +65 (22.6% uptime, 1.05 procs/min), Enhancement +65 raw (31.3%, 1.55),
  Survival +19 (9.5%, 0.41), Beast Mastery +18 (10.4%, 0.45). No log anchors the rate, and
  a calibrated proc has one. Four pieces pay nowhere else: on the All-time and Obtainable
  lists of those four specs the Hauberk and Gauntlets cost 75 to 136 DPS, and 22 to 79 with
  the proc counted. RULED from those numbers: leave it out. The seven lists stay as they
  are and carry the 2-piece token only; the 4-piece line has not been read in game. A log
  showing Heroic Resolution reopens it.
  Sets the engine does not know, worn with two pieces or more on the 109 lists, surveyed
  the same day: Desolation (660) on 29; Gladiator's Regalia (579: Vengeful Gladiator's
  Silk Cowl and Amice) on nine mage lists; Gladiator's Felshroud (615: Merciless
  Gladiator's Felweave Cowl and Raiment) on nine warlock lists; Onslaught Battlegear (672:
  Breastplate and Treads) on Fury Obtainable. Wowhead marks the last three as legacy sets
  with inactive bonuses, so Desolation is the only one with something to model. FLAGGED,
  not applied: the head token enchant=1sp sits on four of the nine Felweave lists
  (Destruction Full buffed, All-time and Obtainable, Affliction Full buffed) and stands
  for no bonus Wowhead shows.
  P11, two answers of 2026-10-12. 28 rows carry alternates, 54 in all, 36 different items;
  18 rows show a sweep base their list no longer has and 10 show none. All the deltas came
  from Fate's Top Gear sweeps.
  D30: the alternates are re-read like for like, from ten files built here, and the new
  deltas and bases land from Fate's runs. Each file is one list as stored, so its report
  DPS is the control; each alternate is an arm, the row's item taken off and the alternate
  put on with the row's enchant and the row's gems, as many as it has sockets (a raid
  piece gets no socket proc, as on all 65 raid wrist lines). An alternate the lists wear
  somewhere is written as it is there. Seventeen they have never worn take the level the
  page gives rows of the same source: Sunwell 44 (8), Icecrown 25-player heroic 47 (2),
  Black Temple 42 (1), Karazhan 38 (2), Ulduar 42 (4; the least sure, the page has crafted
  Ulduar at 41, 42 and 43, and between 41 and 42 only the Footpads of Silence change, by
  one haste rating). The bonus id is a label once the level is pinned: 9041, 9042 or none
  give the same item.
  Issued as S23, 37 arms on 24 rows of 10 lists: Fury All-time 2, Fury Obtainable 4,
  Retribution Full buffed 1, Frost Mage All-time 2, Feral All-time 1, Restoration
  Obtainable 11, Devourer Obtainable 11, Affliction All-time 2, Windwalker Full buffed 1,
  Devastation All-time 2. Devourer's trinket pair takes both slots and restates the
  list's trinket line for slot 2: the Armored Elekk Tusk is an on-use trinket, and unused
  it reads 3% lower. Restoration's Abracadaver takes the off hand off. Fixed seed: every
  actor equals its stored list run alone and every arm the stored list with the arm's
  lines put in, run alone, 47 of 47.
  Local reading, 10,000 iterations: 29 of the 36 arms with a page delta read within 0.8 of
  it. The six staff alternates of Frost Mage, Affliction and Devastation read -0.3% to
  -0.8% against -4.2% to -5.4% on the page. On Frost Mage, Mag'hari Chieftain's Staff
  reads -0.5% with Abracadaver's gems and enchant, -4.6% with the gems alone, -3.6% with
  the enchant alone and -7.7% bare: the old sweep fits staves that were not enchanted.
  Devourer's Wastewalker Helm reads -1.9% against -4.4%. Restoration's Abracadaver, which
  has no result on the page, reads -1.1%.
  D31: the four weapon rows stay as recorded. Fury Obtainable's Main Hand and Off Hand and
  the All-Time Main Hand of Retribution and Frost DK list 17 alternates. Fifteen are proc
  weapons the repo holds no line for on that spec: Destiny, Shadowmourne and the Singing
  Crystal Axe on any spec, a second Bonereaver's Edge beside the first, The Jackhammer on
  Retribution and Frost DK, Bonereaver's Edge on Retribution, The Untamed Blade on Frost
  DK. The other two are Apolyon on Fury's two rows, plain stats, left with its rows. All 17
  are fallbacks, the nearest at -2.0%. RULED: they keep their sweeps of record. P11 closes
  when S23 lands.
  Found on the way, FLAGGED and not acted on: socket bonuses. The engine gives an item its
  socket bonus whether or not its sockets are filled (total_stats adds it with no colour
  check); every native socket on the lists is filled, so that alone overcounts nothing.
  Of the 139 items the lists wear, 90 have one. The data scales 81 of them down, 76 to a
  single point at level 30 and none past 2, and leaves nine flat. Enchant 3303, +8 Haste:
  Abracadaver (25 lists), Plague-Soaked Leather Leggings (24), Frayed Scoundrel's Cap
  (20), Helm of the Faceless (15), Forgotten Shadow Hood (7), Helm of the Corrupted Mind
  (5). Enchant 5188, +8 Critical Strike: Cowl of Icy Breaths (3). Enchant 3015, +2
  Strength: Bracers of Eradication (20), Onslaught Treads (6). 76 of the 109 lists wear
  one to three of the six +8 Haste items; Balance wears three. It is much of what their
  alternates lose: the Wastewalker Helm has as much haste on the item as the Frayed
  Scoundrel's Cap and more of everything else. Wowhead's tooltips show the same split:
  "Socket Bonus: +8 Haste" on the leggings, beside +9 Haste on the item, and +1 Intellect
  on the Drape of Mortal Downfall at level 30. The game's own tooltip has not been read;
  it decides.
  S23 CLOSED 2026-10-12 (patch 406), D30; closes P11 and T11. Ten runs, 47 numbers. Of the
  ten controls six read the stored number exactly, two within 1 and two within 2: Fury
  All-time 4218 for 4220, Devourer Obtainable 3671 for 3673, Feral All-time 2757 for 2756,
  Devastation All-time 3290 for 3291. No list number or stamp moves; a control inside 2
  re-validates its list. Every one of the 37 arms is within 3.5 DPS of the local reading
  (32 within 2). The run's delta equals the local one on 25 and is within 0.1 on 36;
  Devourer's Drape of Mortal Downfall is the other, -0.5% against -0.7%.
  What landed: 37 deltas (29 changed or new, 8 the same) and 24 bases (16 replaced, 8
  new), each base the report DPS of the row's run. A delta is the chart's own label, which
  Raidbots computes before it rounds the DPS. From the rounded pair four would read 0.1
  otherwise: Bloodfall -0.4 for -0.5, Affliction's Mag'hari -0.6 for -0.5, Windwalker's
  Wastewalker Helm -0.2 for -0.1, Devourer's Footpads of Silence -0.0 for -0.1. The last is
  stored as 0 and shows 0.0%. Alternates stay listed best first, so four rows changed
  order: Frost Mage Main Hand, Restoration Obtainable Wrist and Legs, Devourer Obtainable
  Feet. Bands at 1.5%: the six staves go from fallback to within noise (Frost Mage -0.4
  and -0.5, Affliction -0.6 and -0.8, Devastation -0.4 and -0.7); on Fury Obtainable Chaos
  Talisman in Trinket 1 (-1.7) and Herkuml War Token in Trinket 2 (-2.0) go the other way.
  Devourer's Wastewalker Helm -1.8 (was -4.4), its trinket pair -12.4. Restoration's
  Abracadaver -1.1, its first result (4291 for 4339). Two notes follow the runs:
  Restoration Obtainable's main hand drops "its head-to-head delta on the final build is
  unsimmed", and Windwalker Full buffed's head reads "6 DPS separates the two heads" where
  it read "4 DPS ... 0.09%" (4413 and 4407).
  One alternate read above its row: Arch-Druid's Tainted Seal (47, its Timewalking
  version, one gem) at 4311 on Retribution Full buffed against the list's 4303 with
  Fleshfused Circle (33, two gems), +0.2%, as the old sweep had it. FLAGGED to Fate, not
  swapped in. Local, 50,000 iterations: the Seal +6.6, the Circle itself at 47 +4.9, the
  Signet of the False Accuser in Ring 2 at 47 +5.8, Seal and Signet both at 47 +14.7, the
  Seal at 33 with two gems +2.4. It is the level more than the ring.
  T11 (same patch): validate.js fails a row that shows a delta without an altbase, or
  with one more than 3 DPS off its list's number (the raw number on an effective list),
  and an altbase on a row with no alternate. The four rows of D31 are named in
  ALT_BASE_OLD with their ruling, printed on every run, and fail when a row no longer
  needs its entry or its reason reads as a promise. On the tree before this patch the
  rule fails exactly the 23 rows that showed a delta on an old base or on none (16 and
  7; Restoration's main hand showed no delta yet). Ten mutations of the landed page are
  caught with the message expected, 41 of 41 with the 31 older ones, and three pages the
  rule has to let through pass: a list 3 off its base, an effective list on its raw
  number, a row whose only alternate is pending.
  D32, 2026-10-12: the Timewalking rings on Full buffed. Frost DK, Devourer and Shadow Full buffed
  wear Signet of the False Accuser and Arch-Druid's Tainted Seal at 47, their Timewalking versions,
  with one gem each (2026-09-26). The other 24 Full buffed lists wear item-level-33 rings with two
  settings. S23c's flag was that pair's Seal reading above Retribution's Fleshfused Circle. Surveyed
  on the local build at 20,000 iterations: each of the 24 lists against itself with the pair, every
  ring keeping its finger's enchant, one of its gems and any proc token on its line. Gains: Unholy
  +25, Retribution +16, Outlaw +15 raw, Frost Mage +12, Arms +10, Fury +9, Enhancement +8,
  Destruction +4, Balance +3, Windwalker +3, Beast Mastery +3, Survival +3. Lower: Havoc -2, Arcane
  -4, Devastation -4, Marksmanship -12, Elemental -16, Fire -45, Affliction -47, Assassination -66,
  Demonology -67, Feral -88, Subtlety -92, Restoration -337 (its Ring 1 is the Emperor's Seal).
  RULED: all seven that gain 8 or more get a run of record, the list as stored with three arms (Ring
  1 at 47, Ring 2 at 47, both); a list whose best arm reads above its control lands on that arm, and
  one that does not stays.
  S24 issued the same day, seven runs: Unholy, Retribution, Outlaw, Frost Mage, Arms, Fury and
  Enhancement. A 47 ring is written as the three lists write theirs (bonus ids 6710/10386/6652/8810,
  one gem). Ring 1 takes the Seal and Ring 2 the Signet; Retribution and Outlaw already wear the
  Signet at 33 in Ring 2. The Crusader ring proc stays on the finger that carries it: Retribution's
  Ring 2, Arms' Ring 1, both of Fury's. Outlaw's run reports raw DPS, so its control is 3738, the
  raw behind the 4168 shown. Fixed seed: every actor equals its stored list run alone and every arm
  the list with the arm's lines put in, 28 of 28; Retribution's Ring 1 arm returns the value of the
  S23c arm to the last digit; content_tuning on Unholy's two ring lines is a label, the stored list
  reading the same without it. Local reading at 20,000 iterations, Ring 1 / Ring 2 / both: Unholy +9
  / +10 / +23; Retribution +6 / +5 / +15; Outlaw +6 / +8 / +13; Frost Mage +1 / +1 / +9; Arms +7 /
  +4 / +12; Fury -16 / +17 / +8; Enhancement +4 / +6 / +10. On Fury only Ring 2 gains: either 47 in
  Ring 1 reads lower. The two placements that are not arms, the Seal in Ring 2 and the Signet in
  Ring 1, were read too and lead on no list.
  S24 LANDED 2026-10-12 (patch 408). Fate ran the seven inputs. Control / Ring 1 at 47 / Ring 2 at
  47 / both: Unholy 4018 / 4026 / 4027 / 4041; Retribution 4302 / 4311 / 4309 / 4318; Outlaw, raw,
  3737 / 3744 / 3747 / 3754; Frost Mage 4960 / 4962 / 4964 / 4972; Arms 3670 / 3679 / 3674 / 3683;
  Fury 5632 / 5619 / 5648 / 5641; Enhancement 3553 / 3558 / 3558 / 3563. Controls: three exact, four
  1 under the stored number (Outlaw's against its raw 3738). All 21 arms within 2.1 DPS of the local
  reading at 20,000 iterations, and the arm that leads is the same in the run and locally on all
  seven. Every best arm reads above its control, so all seven land (D32): six on both rings, Fury on
  Ring 2 alone, its Ring 1 keeping Fleshfused Circle (5641 with the Seal there as well, 5619 with
  the Seal alone). New numbers: Unholy 4041, Retribution 4318, Outlaw 4185 effective on raw 3754
  (the factor of record carried), Frost Mage 4972, Arms 3683, Fury 5648, Enhancement 3563; +9 to +23
  on the page. Profiles: the arm's ring lines in place of the stored ones, line for line those of
  the input, under a dated comment block; the name comment on each changed line follows, and two of
  the old ones had named another ring than the line wore (Outlaw's Ring 1, Frost Mage's Ring 1).
  Unholy's two content_tuning labels went with the lines that carried them. Fixed seed: each stored
  profile returns the value its arm returned inside the input, 7 of 7, and the comments are inert.
  Page: 13 ring rows at 47 with the Timewalking source, one gem and the Socket Proc badge, written
  as on the three lists that wore the pair; enchants and gem types unchanged. Retribution's Ring 1
  row trades places with its alternate: the Seal is the row and Fleshfused Circle the alternate,
  -0.2% on a base of 4318 (the Ring 2 arm, 4309, is the landed list with the Circle still in Ring
  1). Panels from the local sheets, each old sheet first shown equal to the panel on the page;
  stamps to 10-12 (from 10-11 on five, 10-07 on Fury, 09-30 on Frost Mage). Places on the Full
  buffed tab unchanged: Fury 3rd, Frost Mage 5th, Retribution 13th, Outlaw 15th (shown 3949, 2 under
  Destruction), Unholy 16th, Arms 21st, Enhancement 22nd. Carried, not re-measured: the seven Buff
  worth panels. ILVL_SPLIT_OK's two reasons now name the lists: the Signet at 47 on ten Full buffed
  lists, the Seal on nine. Outlaw's physical share, by school on the local build, reads 0.964 before
  the rings and 0.965 after, against the 0.969 of record: the landing does not move it, and on its
  own share the number would be 4183.
  F4 ANSWERED 2026-10-12 (patch 409), row 2 of the to-do. Fate's answer: the line "Socket Bonus: +8
  Haste" is green in game. The game grants what the engine counts, and no list moves. The homework
  put with the question. Engine: item_database::download_item fills an item's socket bonus whenever
  the item has one and total_stats adds it; the colour check in decode_gems never runs, because the
  stats are already there. Data: every coloured socket on the 90 socket-bonus items the lists wear
  is prismatic in build 12.1.0.69933 (ItemSparse socket type 7); the only other type is meta. All
  1,034 item lines that carry a socket bonus, on the 109 profiles, fill every socket with a gem that
  fits; 41 helm lines write the meta gem first where the item lists its meta socket second, which is
  the order on the line and nothing more. Meta gems: Wowhead's level-30 tooltips of Mystical
  Skyfire, Burning Shadowspirit and Agile Primal Diamond show no requirement line. The whole game:
  241 kinds of socket bonus on 15,364 items; the data scales 234 of them (scaling class -4 on 230,
  -3 and -5 on two each) and leaves seven flat, on 51 items: +8 Haste (enchant 3303) on 26, +2
  Strength (3015) on 15, +8 Critical Strike (5188) on six, and four on one item each. Of the 24 +8
  Haste items of rare quality or better that a level-30 character meets the level for, 19 are helms
  (four cloth, four leather, six mail, five plate), two the leather leggings and three two-handers;
  the lists wear six, none of them mail. Wowhead at level 30, Abracadaver under bonus id 9049: item
  level 45, three Prismatic Sockets, Socket Bonus: +8 Haste. Its tooltip greys the bonus line
  whatever gems are passed, so it could not say lit. Price, local build, 6,000 iterations, each of
  the 76 profiles that wear one (the Augmentation preview among them) against itself with the bonus
  taken off again by a negative stat token on a gear line without an enchant (enchant=-8haste, which
  the engine reads): 15 to 106 DPS an item, median 40, or 0.8% to 2.8% of the list, median 1.3%. 59
  profiles wear one of the six, 14 two and 3 three: Devourer All-time reads 212 lower without its
  two (5.5%), Balance All-time 120 without its three (4.3%). On the 23 that also wear a +8 Critical
  Strike or +2 Strength item those are worth 10 to 74 DPS more; Shadow Full buffed reads 162 lower
  with all its flat bonuses off. The six items lead their rows largely on this bonus. An empty
  socket on one of them would be counted by the engine and not by the game; the linter holds a
  line's gem count only where a bonus id adds sockets, so a rule for every socket-bonus line is
  proposed with the S25 landing.
  D33 RULED the same evening: the warlocks' head token enchant=1sp comes off the four lists that
  carry it (Destruction Full buffed, All-time and Obtainable, Affliction Full buffed). By the
  Head-is-the-proxy-slot rule it stood for a 2-piece bonus of the Felweave set. Wowhead's level-30
  tooltips of the Cowl (31980) and the Raiment (31982) show the set, Gladiator's Felshroud, with the
  line "Legacy Set: Bonus is inactive", no 2-piece line, and one 4-piece (spell 23047, Unending
  Resolve's cooldown). The mages' Vengeful Gladiator's Silk Cowl reads the same way (Gladiator's
  Regalia; its 4-piece is spell 44302), and no mage list carries a token. Local build, 20,000
  iterations: the token is worth 9 to 13 DPS on the four that carry it and +7 to +11 on the five
  that wear the pair without it (Affliction All-time and Obtainable, Demonology's three). The to-do
  had priced it at about 1 DPS; that figure was wrong. S25 issued, four runs: each list as stored
  with one arm, the head line without the token. On the stat sheet the arm is the list with 1 spell
  power less, and no figure of the stat panel moves. Fixed seed: every actor equals its stored list
  run alone and every arm the list with the head line replaced, 8 of 8, and the files as delivered
  return the same values. Local reading, control and arm: 4102 and 4091, 2988 and 2979, 2870 and
  2861, 4635 and 4622. The arm's number lands on all four. With the landing: the head lines, the
  numbers and stamps, the Head-is-the-proxy-slot paragraph above, and a linter rule that holds a
  head token to the ones on record.
  S25 LANDED 2026-10-12 (patch 410), D33. Fate ran the four inputs. Control and arm: Destruction
  Full buffed 4101 and 4091, All-time 2988 and 2979, Obtainable 2870 and 2861; Affliction Full
  buffed 4635 and 4623. All four controls read the stored number exactly, and the arms are within
  1.2 DPS of the local reading at 20,000 iterations. By D33 the arm lands on all four: 9 to 12 DPS
  lower. Profiles: the head line without enchant=1sp, line for line the arm of the input, under a
  dated comment block; fixed seed, each stored profile returns the value its arm returned inside the
  input, 4 of 4, and the comments are inert. Page: four numbers, Destruction's dps field with its
  All-time number, and four stamps to 10-12 (from 09-30, 09-23, 10-03 and 10-11). No row changes,
  the token having never been shown, and no stat panel: on the sheet the lists lose 1 spell power
  and nothing the panel shows. Places: on Full buffed Outlaw rises to 14th and Destruction falls to
  15th (shown 3949 and 3941); Affliction stays 8th (shown 4433); Destruction stays 12th on All-time
  and Obtainable. Carried, not re-measured: the Buff worth panels of the two Full buffed lists. No
  profile carries 1sp any more.
  T12 and T13 (same patch), two rules in lint_profiles.js. T12: a head enchant=<stat> token is one
  on record. On a list that wears the Helm and Pauldrons of Desolation that is T10's token. On any
  other head it has to be the crit of the list's weapon stones, 3 a stone, counted from the stones
  the page names in that list's Consumables panel, and only on Full buffed; anything else fails. The
  eleven stone tokens of today pass (3crit on Arms, Unholy, Retribution, Frost DK and Feral Full
  buffed, 6crit on Subtlety, Outlaw, Windwalker, Assassination, Havoc and Fury). On the tree before
  this patch the rule fails exactly the four warlock heads. T13: a line leaves no socket of its item
  empty. The engine grants a socket bonus whatever the sockets hold, so an empty one would be
  counted by the sim and not by the game; the rule that was there compared gems with sockets only on
  a line whose bonus ids add sockets. More gems than the item has sockets stays legal: a belt
  buckle, a socket proc and a jeweller's setting add sockets that no bonus id on the line names, on
  342 lines today. All 109 profiles pass. Nine mutations are caught with the message expected (the
  token back on a warlock head, on a list that does not carry it, 6crit with one stone, 3crit with
  two, a stone token off Full buffed and on a caster; a gem missing from Abracadaver, a helm with
  its meta socket empty, a chest with no gems), 33 of 33 with the 24 older ones. Not held: that the
  gem in a meta socket is a meta gem; gamedata.json carries socket counts, not socket types or gem
  colours.
  H4 CLOSED 2026-10-12 (patch 411), on Fate's word: "Regenerate all the ones that are wrong and give
  them to me." The comment above a gear line names the item and its level, and was kept by hand.
  Read as whole blocks against the page rows, 181 comments on 90 of the 109 list profiles were off.
  172 are rewritten in place: 51 named another item (Bonereaver's Edge above The Untamed Blade on
  three Retribution lists), 24 another level than the line wears, 90 a three-digit level (135, 140
  or 155) where the line and the page say 33 or 36, 6 misspelt Distant Land, and 1 labelled a
  commented-out ring line with another ring's name. 3 orphans are removed: Mayhem Projection Goggles
  above the neck of three Frost DK lists, whose head line sits lower in the file under its own name.
  6 lines get a name they did not have: five under a commented-out predecessor, and Restoration
  Obtainable's off hand, which had no comment. A rewritten comment takes the row's item name and
  level and keeps its own bracket style; on every one the row, the
  line (id, ilevel) and the game data's name agree. One remark went with its name: "third gem is
  inert" on the Frayed Scoundrel's Cap of Assassination and Subtlety Full buffed. It is not inert:
  the engine counts the gem (Assassination Full buffed reads 46 DPS lower without it, fixed seed),
  and the row carries the Socket Proc badge for that socket. Only comment lines differ on the 90
  files. Each was run against its version before with a fixed seed (1,000 iterations, one thread):
  result block and stat sheet identical, 90 of 90. Left as they are: the 35 lines whose block names
  the item in a note with no level, the 62 whose name comment sits above a note, the shirt and
  tabard proxies, and Devourer Herald's trinket comment, which repeats its line's proxy token. Not
  covered: the Dummy mode copies and the loose profiles, which have no page row to be held to. The
  to-do had counted 129, from a script that took any note above a gear line for a wrong name and
  skipped three-digit levels; read line by line it was 170, and 181 once whole blocks were read.
  ROW 6 OF THE TO-DO, RULED 2026-10-12 (recorded by the same patch). Fate asked what H1 to H4 are
  really about, and each was read on the tree first. D34 (H1): the files the site serves beside the
  page stay, because Fate uses them: stats.xlsx, the four loose profiles in list/ and the 13 copies
  in list/Dummy mode/. They remain outside every check. A README is wanted and follows as its own
  patch. D35 (H2): no link from a list to its sim profile; the files stay reachable by address only.
  D36 (H3): two of the four reader ideas go to mock-ups, a short "how to read this" and one overview
  of all specs across the four lists; a stat priority per spec and the Obtainable list by source are
  not taken up. Read for the answer on the local build, an instrument's figures: of the 13 Dummy
  mode copies six read the number in their name within 4 DPS (Outlaw's through its effective
  factor), Devastation 11 over, and six 8% to 17% over (Feral 2772 against 2493, Windwalker 3092
  against 2794, Frost DK 3332 against 2858, Devourer 3730 against 3286, Frost Mage 3754 against
  3486, Shadow 4275 against 3895); ExileShaman no longer loads, its talent string being refused. The
  hidden class notes hold a stat priority for two specs, Shadow and Affliction, and +10 of each stat
  on the All-time list still gives both orders. Nothing fails a list that has no profile file: with
  one removed, the validator and the linter both pass.
  CORRECTION (same patch). Patch 408's record put Fury 2nd on the Full buffed tab. It is 3rd, as it
  was before S24: Shadow shows 5705 and is 2nd, because a priest's own-cast Power Infusion stays in
  the number (piWorthOf on the page), and the script that ranked the tab for that record took it
  off. The sentence is corrected where it stands; no other place on record moves, and no number. The
  stone ruling of 2026-10-11 now carries its ids (D16, D17), which a comment in lint_profiles.js
  cites since patch 410.
  README (patch 412), by D34. README.md at the root says what the repository is, links the site,
  names the four lists and says what each file is for. list/Dummy mode/ and the loose profiles are
  named as what they are: working copies that Fate keeps and uses, not lists of record. The two
  checks are given as the commands CI runs. Fate chose it from a sketch of the text. No page,
  profile or tool changes.
  H3 BUILT 2026-10-13 (patch 413), D36: the two reader ideas Fate took up, as he chose them from
  mock-ups built on the page at desktop and phone widths. Four choices: a header button that opens
  "How to read this" under the header (over a section at the foot of every page); its contact line,
  "Found a mistake? Reach Fate in game (NA-Thrall) or on Discord."; the overview's button in the
  header (over the side list); and each number with its place on that list (over numbers only). The
  panel has six rows: numbers, buffs, effective, badges, changes, contact. It is closed on arrival
  and is not a view. The overview lists the 27 specs on the four lists, sorted on arrival by the
  list that was open and by any column on a click; a number is its list's own (Full buffed without
  Power Infusion, as on the tab) and a link to that list, with an amber star where it is effective;
  up to 700 px a row is the spec on a line of its own with its four numbers under it. It is a view:
  address #all-specs, a history entry, no class or list marked current while it is up, and the
  phone's class menu reads "All specs". Header: the buttons take the title's row from 1200 to 1839
  px, the update line's row from 900 to 1199 and from 1840, and a row of their own below 900. The
  header is 33 or 34 px taller below 900 and 38 px taller from 1536 to 1839, where the update line
  used to share the title's row and now sits under it, as it already did up to 1535; at the other
  widths it has the height it had. In the document the buttons come before the update line, the
  order they are seen in from 1200 to 1839 px; at the other widths Tab meets them before the line
  they are drawn after. Checked on the final build: all 109 views at nine widths against the page
  before (nothing inside main differs, height included; the two button labels are the only text
  added outside it); no sideways scroll and nothing outside its box at 45 widths with both closed,
  and at 47 with the panel open and with the overview in three orders, no name cut and no cell
  running into the next; 24 checks through the page's own controls (opening, sorting, all 108
  numbers with their places and links, Back and Forward, the phone's menu, arriving on the address)
  and 15 on the accessibility tree and the keyboard; the existing history, navigation,
  accessibility, update-line and slow-host checks; and no jump when the update line loads, at 19
  widths. The row thresholds hold with a longer date and with fallback fonts. No list, number, row
  or profile changes. Not taken up, by the same ruling: a stat priority per spec and the Obtainable
  list by source.
- Enh Vibroblade P_phys refresh (2026-10-10): the factor of record keeps P = 0.514 (carried,
  Fate's ruling at the 2351 landing); the 2026-10-10 run's own damage mix measures 0.490
  (MH 18.4 + SS 17.9 + OH 9.1 + WF 3.6 - Lava Lash grew). OPEN: applying it is -6 effective
  (x1.0610 -> x1.0581). U = 0.5694 stays carried from Outlaw either way. Related: the Enh rail
  (Herald/Obtainable/All-time) came current on today's engine 2026-10-10 in one commit after the
  Herald re-run inverted the pre-drift rail - the validator's monotonic gate caught it; buffed
  3724 was already current. The audit's Enh mastery-rating typo (100-for-10) fixed on All-time
  by the fresh sheet; the Full buffed pair still reads [*, 100] and stays on watch.
  Not put to Fate on 2026-10-11: S13c re-runs all four Enhancement lists, so the factor is
  asked at that landing, on the new run's own damage mix.
  RULED 2026-10-11 at the S13 landing (D25): refresh the share on both Herald lists S13
  re-ran, each from its own mix by school (local build; a profileset arm prints no
  breakdown). Enhancement 0.514 -> 0.493 (MH 18.5 + Stormstrike 18.0 + OH 9.2 + WF 3.7):
  raw 2121 x 1.0585 = 2245. Havoc 0.474 -> 0.222: the factor of record had counted Blade
  Dance and Death Sweep (a quarter of the pie, with Trail of Ruin) as physical, and under
  First Blood their hits are Chaos (spells 391374, 391378, 393054, 393055, school mask 127;
  Trail of Ruin 258883, mask 124). The engine gives a target armor only against a purely
  physical action (action_t::composite_target_armor), so the share is the auto-attacks
  alone: raw 1640 x 1.0263 = 1683, where the old share gave 1732. Havoc Herald had read
  about 50 high since the 2026-10-03 ruling. U = 0.5694 and A = 0.2083 are unchanged.
  Windwalker's 0.973 (0.978 by school) and Outlaw's 0.969 were not part of the question and
  stand.
- Ret HoW calibration retune (2026-10-10, Fate's header note): with the overrides of record the
  merged HoW ratio now reads 0.966 game/sim; exact would retune 14488/1291900 from 2.91414 to
  ~2.81 (x1.304 instead of x1.35). OPEN - landed as-run at 2.91414. Provenance note: the stored
  09-26 Herald 2768 was stamped Raidbots Advanced while carrying these spell_data overrides,
  which Fate's header says Raidbots strips - yet today's calibrated local run lands the same
  2768 through a +/-1-rating gear wash, so either Raidbots honored them after all or the 09-26
  run was local under the wrong stamp. Today's stamp is local a0d9bbb either way.
  SETTLED 2026-10-10 (audit S2, patch 336): the stored Herald profile, verbatim on Raidbots
  Advanced at 50k, returns 2711 against the local 2710 with a digit-identical sheet - Raidbots
  HONOURS the six override lines (stripping them would cost about 9% by the report's damage
  shares), so the reason to doubt the 09-26 stamp is gone and the header note is corrected on
  the Herald profile. Herald's number and stamp move to the engine of record (2711, Raidbots
  Advanced); off-engine ledger FIVE: Ret All-time 3111 and Obtainable 2900 (one verbatim
  Raidbots run each moves them, and corrects their headers), Marksmanship All-time 3588 and
  Obtainable 3450, Resto Herald 3684. The 23 Raidbots-stamped lists carrying the same kind of
  override need no re-check on this account.
  RULED 2026-10-11: retune to 2.81 (over keeping 2.91414 as run). Local build: Full buffed
  4316 -> 4300, All-time 3115 -> 3107, Obtainable 2906 -> 2896, Herald 2710 -> 2702. Inputs
  issued as S16, two runs. The override is sim-wide, so the files carry no control arm.
  LANDED 2026-10-11 (patch 398): 4303 / 3106 / 2895 / 2702 on Fate's runs. The calibration
  of record is 2.81 on effects 14488 and 1291900; 1259264 keeps 2.18553. Closed.
- Priest VV re-runs: CLOSED 2026-10-03. The ruling retired the VV calibration block (the engine
  models Void Volley natively) and all four lists re-ran same day: buffed 5573 -> 5757,
  All-time 4065 -> 4165, Obtainable 3926 -> 3987, Herald 3589 -> 3487 - the Herald drop, the
  only gearless re-run, prices the old calibration premium at ~100 DPS.
- Burning Primal Diamond (76885) proven BiS on the DH head over the agi
  meta; sweep candidate against Mystical Skyfire (25893) on the other
  int-caster heads. The 76885 ban is shaman-scoped, as originally ruled.
  SWEPT 2026-10-11 on the local build, one gem swapped on each All-time list. Mystical
  Skyfire leads Burning Primal on the nine casters that wear it: Arcane +2, Frost Mage +10,
  Demonology +11, Destruction +13, Affliction +5, Devastation +26, Balance +27, Shadow +58,
  Devourer +39. Fire's Burning Shadowspirit (68780) ties 76885 and leads 25893 by 18.
  Elemental is right on Burning Primal (+25 over Skyfire). Restoration reads level (4420
  against 4422) and its ban stands; the linter's ban is on the Restoration entry (id
  shaman), not on Elemental. Two Herald helms went against their spec's other three lists:
  Devourer Herald wears Burning Primal (Skyfire reads +25) and Elemental Herald Mystical
  Skyfire (Burning Primal reads +14). RULED: swap both. Inputs issued as S18, two runs with
  control arms. The sweep closes with those two landings.
  LANDED 2026-10-11 (patch 399): Devourer Herald 2943, Elemental Herald 1954 on the meta
  gem alone and 2025 as landed with the set proxy and its own gems (D22). CLOSED.
  A THIRD HELM, missed by that sweep: Fire Herald wore Mystical Skyfire where Fire's other
  three lists wear Burning Shadowspirit. The Herald gem survey found it and S20 moved it
  (patch 403, 2026-10-12): the meta gem alone reads 2905 against 2894.
- Ledger redesign (2026-10-29, project doc claude/ledger-redesign-brief.md, patch 00245): the
  page restyled to Fate's brief; no number, row, profile, link, talent string or export text
  changes (the CLASSES block is byte-identical; "Copy list as text" and "Copy SimC" produce the
  same text on all 83 views). Supersedes L1: the sizes move. Type: Plex Sans 14px for prose,
  Plex Mono tabular for every number and string, Cinzel for the title, the spec name and the
  card headings; uppercase labels 11px, badges and Buff worth tags 10px, nothing else under
  12px. Palette lifted a step (--void #0c0f15 ... --dim #8691a3). The masthead's contents and
  the rail-plus-main block sit in a 1400 px container (main's own cap goes). Rail 236 px, a row
  a 3 px class-colour bar, class over spec, number right in mono; at 860 px and below the class
  list is a sideways strip of chips scrolled to the current class, and the phone's <select>
  (#classsel) is gone with it, so a hidden preview entry has no chip on a phone (it never had a
  rail row). Spec head: names at clamp(22px,3vw,30px), the class name in --dust; under them one
  line with the sim date and engine and the professions-assumed text (#profs now lives in the
  head); the number of record at mono 40px in the class colour on the right (.dpsbig replaces
  .dpsbadge), its list's label beside it, and the effective, re-sim and preview tags beside the
  number. Tabs are one segmented control, each tab carrying its list's number of record (the
  rail's number, effective where effective; a build does not change it). Gear table in three
  columns, SLOT / ITEM / ENCHANT · GEMS: the icon floats left of the name and the "ilvl · source"
  line under it (the old .note cell is gone; badges sit inline after the name), enchant and gems
  are chips in one setup cell, one chip a kind of gem with its count (the extra icon-only anchors
  a socket used to draw are gone), why lines and alternates span the item and setup columns.
  Panels: a 430px + 1fr band, the stat panel on the left at its own height, centred against
  the column, and byte-identical in its geometry, sizes, colours and face (it keeps Plex Mono
  13.5px, the old body face); Consumables, Talent string and Buff worth are cards with a
  heading, hairline and button row; Consumables is a label/value grid, one line a consumable,
  the two weapon stones on two lines; Buff worth rows carry a 9px bar scaled to the largest
  row, hatched for an own cast, with the note under the buff's name (the brief's five columns
  have no note column; the note is kept rather than dropped). Two departures from the brief,
  both for fit: the band goes to one column at 1180 px, not 1000 (beside the 236 px rail and
  the 430 px panel, a 1024 px window leaves 296 px for a Buff worth row that needs 390), and
  the masthead's 1200-1839 px rule has no upper bound now that its contents are capped at
  1400 px. Checked: six widths (1440, 1280, 1024, 768, 390, 360) on list, build, overview and
  Buff worth views with no sideways scroll, nothing outside its box and no script error;
  27 checks on the accessibility tree, the keyboard (skip link, tabs, the Consumables
  expander), history (Back and Forward), the build address, the update line and the strip's
  scroll, at 1440 and 390; rows drawn with Wowhead hanging; the stat panel compared pixel for
  pixel against the page before at 768 and 390 (identical but for the palette). Wowhead's icons
  were not loaded in the sandbox (no network); the float and the 36 px icon rules are written
  for the span.iconmedium markup the live site uses.
- Buff worth on BracketSim (2026-11-07 to 09): the whole board re-measured on the engine
  of record. Method: BracketSim's Batch Sim (shipped 2026-11-06 after Fate's suggestion
  to TheDruidMan) runs a zip of .simc files on the user's PC, each with the options set
  by the "BracketSim simulation options" comment block that Copy SimC input writes, so a
  file can switch one buff off by itself. 614 files = 62 entries x (baseline + Skyfury,
  Mark of the Wild, the primary-stat buff, Drums, Flame Cap on the fire casters, potion,
  flask, food, weapon buff, all four). Every baseline landed on its record. Precision
  scare and its answer: the reports say 646 iterations because Batch Sim splits the
  20,000 across the cores and reports the first part; summary.csv carries the mean of all
  parts, and that is the number of record for a cell (Foxilego, 2026-11-09). An in-file
  `iterations=` line changes nothing. Rejected on the way: a multi-actor file of all 62
  entries under single_actor_batch - SimC turns Chaos Brand and Mystic Touch on when a
  DH and a Monk are present and BracketSim gives Drums and Hunter's Mark to one actor, so
  casters read +2% and rogues -1.5% against their records. Flame Cap: a sim-wide option
  BracketSim applies to every caster, so the fire casters' files carry it and the others'
  do not; the batch also showed that ten fire-caster profiles whose headers said "[ ]
  Flame Cap" had in fact run with it (baselines with it on sit on the records), and the
  headers were corrected. The primary-stat buff is the spec's main stat, not the class's
  (Havoc and Enhancement take Battle Shout, Balance Arcane Intellect); the first batch
  got those wrong and the ten-file test of 2026-11-09 replaced them. Own casts (ruled
  2026-11-09: every spec gets a cell, the one it brings included) are measured with the
  buff forced off in the file: BracketSim's box may leave a buff the character provides,
  SimC's `override.<buff>=0` removes the aura, and a mage's own precombat
  arcane_intellect line has to go as well (the override alone read 0 on the mages).
  Resto Shaman's Skyfury reads 0, as on Raidbots. Hunter's Mark is computed. Total and
  Power Infusion rows (Fate, 2026-11-09): Total is measured in one bare run (everything
  off, own cast overridden), not summed - the rows summed overstate it by 8-12%; PI is
  the box ticked on the baseline, and for sixteen entries whose rotation carries a
  conditional invoke_external_buff line that never fires at 30 the line was removed, since
  BracketSim honours it instead of applying PI itself (they read 0-1.6% before, 2.5-3.8%
  after; the row says so). Armor rows
  (Fate, 2026-11-09: "how much the armor reduction benefits each spec", the three
  scenarios): a teammate's Annihilator + Phantom Blade, Annihilator, Phantom Blade on the
  target, set in the batch files by the option block's "Teammate armor reduction:" line
  (the raw bracketsim_ally_armor_shred= line that Copy SimC input writes is not honoured by
  Batch Sim; the block is). The pair is worth 25-34% to a pure physical spec, the largest
  thing on the board; the Vibroblade lists gain only Annihilator's 20 over their own -90
  plus Phantom Blade. Batch Sim drops a file's temporary_enchant now and then (about 1 run
  in 60 on melee files; the report shows the stone missing): every run is checked against
  its file and the dropped ones run again before a cell is read. Flame Cap
  was tried on the 44 non-fire entries the same day (Fate: "test out the damage of
  flame cap for melee too"): every cell within 3 DPS of zero, so it stays a row of the
  seven fire casters. Power
  Infusion leaves the board with the Raidbots
  rows. Herald has no rows until it is re-simmed; the twelve Obtainable lists re-simmed
  on 2026-11-25 (Havoc first on 2026-11-16) have none until they are run through the
  same batch.
  Retribution's All-Time rows are those of the 3,238 run, carried under the 3,321 of 2026-11-25.
  Superseded on 2026-12-06: one batch of 1,976 files measured every record again and the Herald
  lists and WotLK builds for the first time (Wave workflow, the landing of that day).
- Heart of Roccor at two item levels (2026-11-25): CLOSED 2026-12-08. Retribution's All-Time re-run
  of that day (3,321, from 3,238) has the trinket at 51: the input reads ilevel=51 beside
  drop_level=30, with the two bonus ids every Roccor line in the repo has (7756, 12378). The
  five other entries that wear it ran it at 36: Arms, Frost DK and Unholy on All-Time, and
  Fury's With BRE and UTB + UTB builds. SimulationCraft's game data (build 12.1.5.70961) makes
  12378 a level-scaled bonus on content tuning 181, which gives 36 to a drop at level 30 and 51
  to a drop at level 43; 7756 only adds a name tag. At 51 the trinket carries 15 crit for 11 and
  Iron Strength gives 3.29 Strength a stack for 2.52 (10 stacks, held 93% of the fight): about 7
  Strength and 4 crit, about 88 DPS by the run's stat weights, against a number that rose by 83.
  So the level is the whole gain of the re-run, and the board sets a Retribution at 51 beside
  entries at 36. The raid is open again from 2026-11-17 to 2026-12-08 (the 22nd anniversary, in
  Raid Finder; read on the web on 2026-11-25, not checked in game), which the note of 2026-10-11
  above ("Roccor's raid is gone") predates. Whether a level-30 drop reads 51 in game is for
  Fate's tooltip to say, as the standing rule on pins asks (Items are explicit: a pin above an
  item's base level needs the version to exist in game). To rule: the level All-Time takes. At
  51 the five other entries are run at 51; at 36 Retribution is run at 36. validate.js holds the
  pair as an item-level exception (ILVL_SPLIT_OK, 231456) and fails once the page shows a single
  level, which is when the entry comes out.
  RULED 2026-12-08: Fate read the tooltip on a level 30 character, 51 ("7a. 51"). The five entries
  that wear the trinket at 36 are run again at 51, each with its Buff worth legs: Arms's, Frost
  Death Knight's and Unholy's All-Time lists and Fury's two All-Time builds, With BRE and UTB + UTB.
  The files went to him that day. Open until they land; the entry leaves ILVL_SPLIT_OK then.
  CLOSED 2026-12-08 (patch 374): the five were run again at 51 between 14:24 and 14:29, stat weights
  on, and read 3,496 (Arms, from 3,419), 5,073 and 4,761 (Fury's With BRE and UTB + UTB builds, from
  4,961 and 4,656), 4,745 (Frost Death Knight, from 4,624) and 3,433 (Unholy, from 3,345): 77, 112,
  105, 121 and 88 DPS, 2.3% to 2.6%, where Retribution's re-run of 2026-11-25 gained 83. Each report
  prints the file that ran, and its gear table is that of the record it replaces but for the
  trinket: 15 crit for 11, and Iron Strength at 3.29 Strength a stack for 2.52, which the engine
  counts as 32 Strength at ten stacks for 25 (Standing rulings, stats are whole numbers in the
  engine). All six rows that wear the trinket read 51 and its entry is out of ILVL_SPLIT_OK, where
  the Signet and the Seal remain. The level is a standing ruling now (Heart of Roccor is 51).
- Herald WotLK builds of the two Death Knights (2026-11-26): CLOSED 2026-12-08. Three things in the
  runs as sent. (1) No rune and no wrist enchant. Bonereaver's Edge carries no enchant, neither
  buff table shows Unholy Strength, and Bracers of Eradication carry none either, where the
  Raidbots-era Herald lists and every BracketSim record of the two specs have Rune of the Fallen
  Crusader (3368) and Superior Strength (1885). The base the runs were built on had every
  enchant removed. On the Obtainable reports Unholy Strength is 18% Strength for 77% of the
  fight; on these runs' Strength (221 and 228) and weights (11.12 and 8.48 DPS a point) that is
  about 340 DPS on Frost and 270 on Unholy, some 10% each, so both numbers read low until the
  runs are made again with the rune. (2) Frost ran Darkmoon Firewater (an elixir, 7.01 attack
  power) with the flask disabled; Unholy ran Flask of Endless Rage (7.32). That is about 3 DPS,
  and nothing says which was meant. (3) Both helms ran at 38. Helm of the Corrupted Mind is 39
  on the five Raidbots-era Herald lists that wear it (Fury, Arms, Retribution and the two Death
  Knights, bonus 9039), and Helm of the Unsubmissive, from the same raid, is new to the page;
  validate.js names the 38 and 39 as an item-level exception (ILVL_SPLIT_OK, 39260). Also open:
  whether the WotLK build becomes the Herald list (Data shape, Builds).
  On 2026-12-04 the two specs' Herald lists landed with the same two lines, the wrists and
  Bonereaver's Edge carrying no enchant_id (3,612 and 2,626): four rows of the page now lack the
  rune and four the wrist enchant. Both lists ran Flask of Endless Rage and wear Helm of the
  Corrupted Mind at 38. Batch Sim files for the two lists and the two builds, with 3368 on the
  weapon and 1885 on the wrists and nothing else changed, went to Fate with the landing.
  (1) CLOSED the same day by re-run: the lists read 4,059 and 2,951 and the builds 3,878 and
  2,861 (the landings below). (2) and (3) stand: Frost's build still runs Darkmoon Firewater with
  the flask disabled, and Helm of the Corrupted Mind is 38 on the five BracketSim rows and 39 on
  the three Raidbots-era lists that still wear it.
  With the Warriors' lists of that night (below) the helm is 38 on seven BracketSim rows and 39
  on Retribution's Herald list alone, and the reason in ILVL_SPLIT_OK says so.
  (3) CLOSED on 2026-12-06: Retribution's Herald list on BracketSim wears Crystalforge War-Helm,
  so the helm is 38 on every row that wears it and its entry is out of ILVL_SPLIT_OK.
  (2) RULED 2026-12-08, with Marksmanship's build below: both ways are run and the higher stays ("Il
  faut tester les deux builds et garder celui qui a le plus haut DPS"). Files out that day.
  The question left beside the three, whether the WotLK build becomes the Herald list: CLOSED
  2026-12-08. Asked, Fate keeps both ("3. A"): a Herald list and its WotLK build side by side, the
  list above, as his rule of 2026-12-05 has it.
  (2) CLOSED 2026-12-08 (patch 374) with Marksmanship's item below: the three ways read alike, the
  engine counting 7 attack power for each, and Frost's build stays on Darkmoon Firewater. The "about
  3 DPS" above was a figure from the amounts the reports print, not a measure. Nothing of this item
  is left to rule.
- Herald WotLK builds of 2026-11-27 (Devourer, Devastation, Balance, Havoc, Beast Mastery):
  CLOSED 2026-12-08. Three things in the runs as sent. (1) Beast Mastery's Herkuml War Token ran at
  item level 1, the level every line of the Herald base carries; Havoc's run of the same day has
  it at 15, as do the ten other rows that wear it. At 1 the token has no stats (6 Haste at 15)
  and Rage of the Fallen gives 0.00 attack power a stack where it gives 0.25 at 15, 5 at its 20
  stacks: about 60 DPS, 2.4%, on the Obtainable record's weights (Haste 4.47, AP 7.52).
  CLOSED on 2026-12-03 by re-run at 15 (2,475); the item-level exception is gone. (2)
  Devastation ran without Flame Cap: its buff table shows no bracketsim_fire_spell_power, which
  the All-Time and Obtainable reports do. Flame Cap is 43 DPS on both of its Buff worth boards
  (1.0% and 1.1%). The four other runs are of specs whose records do not carry it. (3) Devourer's
  belt, Binding of the Tranquil Glade, ran with three gems on one socket: bonus 1808 on the line
  adds a socket and the buckle's is the third. The standing rule counts a socket proc on a helm,
  bracers, a neck or a ring, and on a belt the buckle alone; no other belt on the page is simmed
  with a proc. To rule: whether a dungeon belt counts a socket proc beside its buckle. If so,
  validate.js takes the waist among its proc slots; if not, the run is made again with two gems
  (a Quick Onyx less, about 45 DPS on this run's weights). Meanwhile the row is an exception by
  name (BELT_PROC_OK) and wears the Socket Proc badge.
  (2) RULED 2026-12-08: Devastation's build is run again with Flame Cap, as Fire Mage's below. (3)
  is the belts' item below.
  (3) CLOSED 2026-12-08 (patch 373) with the belts' item below: the three belts can carry the proc.
  (2) CLOSED 2026-12-08 (patch 374): with Flame Cap Devastation's build reads 3,836, from 3,792
  (Fire Mage's item below). Nothing of this item is left to rule.
- Herald WotLK builds of 2026-11-28 (Frost Mage, Survival, Feral): CLOSED, Fate's. Frost Mage's
  run has nothing to report. (1) Feral ran with no enchant on any gear line: neck, shoulders,
  back, chest, wrists, hands, legs, feet, both rings and the main hand are bare, as every line
  of the Herald base is. The nine armor pieces and the claw are those of Havoc's WotLK build of
  2026-11-27, which is enchanted. At
  the values the Obtainable report shows for its own ten (Mark of the Claw, 8.13 crit and haste
  for 29% of the fight; 3 AP and 1 crit; Minor Power 5; Waking Stats 5; 4 AP; Major Agility 5;
  4 Agility and 2 crit; Greater Agility 4; two Accords of Haste, 4 each) and this run's weights
  (Agility and AP 8.80, Haste 5.68, Crit 4.63), that is about 350 DPS, 13%, before a weapon
  enchant. (2) Survival's off hand, Blade of the Unrequited, ran at item level 1 with no enchant
  and no weapon buff: 0 to 1 damage and no stats, where the Obtainable record has it at 38 (6 to
  10 damage, 4 Agility, 3 crit) with Dancing Steel and a Hissing Rune. The line still carries
  the Obtainable line's bonus id and drop level, and three Delicate Crimson Spinels where the
  rest of the run is gemmed with Adept Lava Coral. On this run's weights the level is about 85
  DPS (60 for the stats, some 25 for the off-hand swing, 9% of its 261) and the second Dancing
  Steel about 95 (21.23 Agility for 44% of the fight): 180 DPS, 5%, the rune not counted.
  CLOSED on 2026-12-03 by re-run at 38 with Dancing Steel and a Hissing Rune (3,674); the
  item-level exception is gone. (3) Feral
  holds Eskhandar's Right Claw, a one-hander, with nothing in the off hand. A druid does not
  dual wield, and at 38 the claw's damage is a two-hander's within half a point (9.04 a second
  against Bonereaver's Edge's 9.44), so the one-hander costs no weapon damage, and the off
  hand stays empty in the run. The hands rule of validate.js wants a one-hander's off hand
  filled, and the list is an exception by name (ONE_HAND_ALONE_OK).
  (1) and (3) CLOSED on 2026-12-06: the build was run with the Herald list's enchant on each of
  the ten slots and reads 3,694 on Black Ice, a two-hander (the landing of that day); the
  exception is gone and ONE_HAND_ALONE_OK is empty.
  The title said OPEN until 2026-12-08, when the three points had been closed since the 6th; nothing
  of this item was left to rule.
- Fire Mage's Herald WotLK build (2026-11-28): CLOSED 2026-12-08. The run has no Flame Cap: its buff
  table shows no bracketsim_fire_spell_power, which the All-Time and Obtainable reports do.
  Flame Cap is 116 and 115 DPS on Fire's two Buff worth boards (2.4% and 2.5%), so the 4,060
  reads low by about that. Devastation's build of 2026-11-27 has the same gap. Arcane's run of
  the same day has nothing to report (its records carry no Flame Cap).
  RULED 2026-12-08: the two builds are run again with Flame Cap ("Relancer les deux builds avec
  Flame Cap"), each with its Buff worth legs, a no-Flame-Cap leg among them. Files out that day;
  open until they land.
  CLOSED 2026-12-08 (patch 374): run again with the Flame Cap box ticked, the two builds read 4,170
  (Fire Mage, from 4,072) and 3,836 (Devastation, from 3,792), under their Herald lists (4,351 and
  3,885). Their buff tables show bracketsim_fire_spell_power, and the no-Flame-Cap leg of each panel
  puts the buff at 98 and 42 DPS (2.4% and 1.1%), where the two numbers gained 98 and 44. All 34
  records of the seven specs that take Flame Cap run it.
- Marksmanship's Herald WotLK build (2026-11-28): CLOSED 2026-12-08. (1) Herkuml War Token ran at
  item level 1, as on Beast Mastery's build of 2026-11-27: no stats and no attack power from
  Rage of the Fallen, where at 15 it has 6 Haste and 5 attack power at 20 stacks. On this run's
  weights (Haste 6.30, AP 12.00) that is about 100 DPS, 2.5%. CLOSED on 2026-12-03 by re-run at
  15 (3,948); the item-level exception is gone. (2) The run has Darkmoon Firewater with
  the flask disabled, 7.01 attack power, as Frost Death Knight's of 2026-11-26: the flask is
  7.32 and Winterfall Firewater 7.99, so the elixir costs about 4 DPS against the flask and 12
  against the other elixir.
  (2) RULED 2026-12-08: both ways are run and the higher stays ("Il faut tester les deux builds et
  garder celui qui a le plus haut DPS"). The files of that day run Marksmanship's and Frost Death
  Knight's builds three ways: as stored (Darkmoon Firewater, no flask), on Flask of Endless Rage,
  and on Winterfall Firewater, the elixir the figures above put over both and which Windwalker's
  Herald list and Feral's WotLK build already run; the two changed ways come with their Buff worth
  legs. Marksmanship's Herald list (3,955, on the flask, 7 above its build) is run on Winterfall
  Firewater as well: a build that took the elixir could read above its list, which the rule of
  2026-12-05 forbids. Open until they land.
  (2) CLOSED 2026-12-08 (patch 374): the three ways read alike and both builds stay as stored.
  Record runs, stat weights on: Marksmanship 3,947.80 as stored, 3,947.41 on the flask and 3,947.26
  on Winterfall Firewater, a run's error being 1.6 (its stored record reads 3,947.96); Frost Death
  Knight 3,879.15, 3,878.58 and 3,881.67, with an error of 2.6 (stored 3,877.86). The baselines of
  the legs are a second run of the two changed ways: 3,947.77 and 3,946.81 on Marksmanship, 3,880.35
  and 3,879.59 on Frost Death Knight, where the flask reads over the elixir that read over it in the
  record runs. Marksmanship's Herald list on Winterfall Firewater reads 3,955.21 where its record,
  on the flask, reads 3,954.90. The figures above expected a gap of 4 and 12 DPS, from the amounts
  the reports print and a stat weight, and there is none to find: the engine counts a stat buff in
  whole points (Standing rulings), so 7.01, 7.32 and 7.99 attack power are each 7. The stat tables
  of these reports show it: 265 attack power on Marksmanship and 250 on Frost Death Knight with any
  of the three; and on the legs of the flask and of Winterfall Firewater alike, 258 and 243 without
  the consumable and 253 and 239 without Battle Shout, which is 7 points and their 5%, the table
  cutting the product to a whole number. The three are one build to the engine and the readings are
  draws of one number. Nothing of the page changes. The test Fate asked for if Winterfall Firewater
  won (answer 7 of 14:14) is not cut: on the 63 records that run the flask the elixir would count
  the same 7.
- Enhancement's Herald WotLK build (2026-11-29): CLOSED 2026-12-08. Its belt, Belt of Merciless
  Cruelty, ran with three gems on one socket, bonus 1808 on the line and the buckle's: the
  question the item of 2026-11-27 puts for Devourer's belt, now on two rows. If a belt counts no
  proc the run is made again with two gems, an Adept Lava Coral less, about 29 DPS (1%) on this
  run's weights (Agility 9.81, Mastery 4.70). The row is an exception by name (BELT_PROC_OK) and
  wears the Socket Proc badge. Restoration's run of the same day has nothing to report.
  CLOSED 2026-12-08 (patch 373): asked which of the three belts can carry a socket proc beside the
  buckle, Fate answered yes for the three ("1. oui"). validate.js names them by item
  (BELT_PROC_ITEMS: 47174, 47231, 56429); the 13 entries of BELT_PROC_OK are gone and nothing is run
  again.
- Herald WotLK builds of 2026-11-30, the belts: CLOSED 2026-12-08. Binding of the Tranquil Glade
  (Outlaw, Subtlety, Assassination, Windwalker, Devourer) and Belt of Merciless Cruelty
  (Enhancement) are simmed with three gems on one socket, bonus 1808 on the line and the
  buckle's; each row is an exception by name (BELT_PROC_OK) with the Socket Proc badge. Every row
  that wears one of the two belts has the proc on it, which reads as a choice and not a slip.
  Measured on 2026-11-30 (Batch Sim, 20,000 iterations each, the option block ticked as the
  builds' runs were): with two gems and no bonus id the six read Devourer 4,511, Windwalker
  3,788, Assassination 3,692, Outlaw 3,448, Enhancement 2,961 and Subtlety 2,167, so the gem is
  45, 37, 34, 47, 30 and 22 DPS (0.9 to 1.3%). To rule: whether a belt counts a socket proc. If
  so, validate.js takes the waist among its proc slots and the six names go; if not, those six
  numbers land (their reports are in Fate's results zip of 2026-11-30, 18:59).
  On 2026-12-03 two Herald lists join the six builds: Feral's (Binding of the Tranquil Glade) and
  Balance's (Red Beam Cord, new to the page) ran with three gems on one socket, bonus 1808 on the
  line, and are named in BELT_PROC_OK as druid/47174 and druid_balance/56429. Eight rows wear the
  badge on a belt. The two lists' two-gem numbers are not measured.
  On 2026-12-04 Devourer's Herald list joins them with the belt its WotLK build wears
  (demonhunter/47174): nine rows, three of them on lists.
  On 2026-12-05 Enhancement's Herald list joins with the belt its WotLK build wears
  (shaman_enhancement/47231): ten rows, four on lists.
  On 2026-12-06 the three Rogues' Herald lists join with the belt their WotLK builds wear
  (rogue/47174, rogue_subtlety/47174 and rogue_assassination/47174): thirteen rows, seven on
  lists.
  2026-12-08: asked whether a belt can carry a socket proc beside its buckle at level 30, Fate
  answered that some can ("Certaines oui"). Which of the three was put to him the same day: Binding
  of the Tranquil Glade (ten rows: Feral's Herald list, the Herald lists and WotLK builds of
  Devourer, Outlaw, Assassination and Subtlety, and Windwalker's WotLK build), Belt of Merciless
  Cruelty (Enhancement's Herald list and WotLK build) and Red Beam Cord (Balance's Herald list). The
  13 exceptions stand until he says.
  CLOSED 2026-12-08 (patch 373): asked which of the three belts can carry a socket proc beside the
  buckle, Fate answered yes for the three ("1. oui"). validate.js names them by item
  (BELT_PROC_ITEMS: 47174, 47231, 56429); the 13 entries of BELT_PROC_OK are gone and nothing is run
  again.
- The two off hands flagged on 2026-11-30: CLOSED the same evening, by re-run. Outlaw's
  Vibroblade ran again at 33 with Gale-Force Striking and a Sharpening Stone: 3,495, 283 DPS over
  the 3,212 of the run at item level 1 (90 was the estimate for the level and the stone, the
  enchant uncounted). Subtlety's off hand ran again with a Weightstone in place of Superior Mana
  Oil: 2,189 against 2,178. The oil was read wrongly as without effect, from the gear line alone:
  the stat table has 24 Versatility with it and 14 without, so it gave 10, and a stone gives 12
  damage and 4 crit. The stone is 11 DPS better, not the 30 first written. Shadow's,
  Retribution's, Assassination's and Windwalker's runs of that day had nothing to report.
- The Sons of Hodir shoulder inscriptions by name (found 2026-11-27): CLOSED 2026-12-08. The three
  WotLK casters wear enchant 3809, which the page names Greater Inscription of the Crag:
  SimulationCraft's enchant table gives it 21 and 16 at base where enchant 3807 has 15 and 10,
  the Warcraft Wiki's figures for the Greater (exalted, account-bound) and the Lesser (honored).
  By the same table enchant 3808, which 40 rows show as Lesser Inscription of the Axe (26 on
  lists, 14 on builds; spell 59934), is the Greater's: 20 and 15, against 15 and 10 for enchant
  3875. The name dates from the first export that carried the enchant (2026-10-22) and was not
  read against the table then. Nothing was renamed: the 40 rows and the two names in
  gamedata.js (59934, and 59937 for enchant 3810, which no row wears now) move together, on
  Fate's word. Counted again on 2026-11-29: 45 rows show the Axe's name, and two wear enchant
  3810 under the name Lesser Inscription of the Storm, the Herald WotLK builds of Restoration and
  Elemental.
  On 2026-11-30 the Axe's name is on 50 rows, the three Rogue builds, Windwalker's and
  Retribution's added.
  On 2026-12-02 three rows wear enchant 3810 under the Storm's name, Frost Mage's Herald list
  added.
  On 2026-12-03 five rows carry the Storm's name and 54 the Axe's.
  On 2026-12-04 six carry the Storm's and 57 the Axe's.
  The Warriors' lists of that night make it 59.
  On 2026-12-05 seven carry the Storm's and 60 the Axe's.
  On 2026-12-06 eight carry the Storm's and 65 the Axe's.
  CLOSED 2026-12-08 (patch 372) on Fate's word ("Renommer les 74 lignes en Greater"): the 66 rows
  that wear enchant 3808 read Greater Inscription of the Axe and the 8 that wear 3810 Greater
  Inscription of the Storm, and gamedata.js names spells 59934 and 59937 so. Read again in
  SimulationCraft's table that day (d38855b): 3810 is 24 spell power and 15 critical strike at base
  where 3806, the Lesser (spell 59927), is 18 and 10; 3808 is 20 and 15 where 3875 (spell 59929) is
  15 and 10. No profile changes: the ids were the Greater's all along.
- A Herald list reads above its WotLK build (Fate, 2026-12-05: "the WotLK build needs to be lower
  DPS than the other one"): CLOSED 2026-12-06. Demonology's reads 2,930 against its build's
  2,932; the build's profile, run unchanged that day on git 754d45e (Batch Sim, 20,000
  iterations), read 2,941, a number that was not landed (its report is in Fate's results zip of
  2026-12-05, 17:35). A patch that gave the list the build's gear, both at 2,941, went out as 341
  and was withdrawn on Fate's word: equal is not above. 25 Batch Sim candidates on the build's
  gear with pieces from after WotLK went to Fate the same day; he put Demonology off ("on va
  gérer Demonology plus tard"). Outlaw's list of 2026-12-06 reads 3,451 against its build's
  3,495, its off hand without an enchant; five re-run files with both weapons enchanted, two for
  Outlaw and three for Subtlety, which ran the same weapon lines, went to Fate with the landing.
  Beast Mastery's list is 1 above its build (2,476 and 2,475), inside the runs' error. The other
  24 lists read 7 to 610 above. validate.js does not hold the rule yet: it would fail on the two
  lists.
  Outlaw CLOSED the same day by re-run: Landslide on the main hand and Gale-Force Striking on
  Vibroblade read 3,614, 119 above the build (the landing below). Demonology stands, and the rule
  stays out of validate.js while it does.
  After the re-run of 2026-12-06 Demonology's list (2,930, not re-run, of 2026-12-05) is 12 under
  its build (2,942), Beast Mastery's 2 above its own (2,477 and 2,475), and the other 25 read 7
  (Marksmanship) to 545 (Feral) above.
  Demonology CLOSED 2026-12-06 (patch 348): the build's gear with Empowered Shark's Tooth, an
  uncommon quest reward at item level 30, where Dying Curse was reads 2,944, 2 above the build
  (the landing below; the trinket's level and its other versions are the next item). All 27 lists
  read above their builds: Beast Mastery and Demonology by 2, Marksmanship by 7, the other 24 by
  32 (Devourer) to 545 (Feral). validate.js holds the rule from this landing on: a Herald list at
  or under the build whose id is `wotlk` fails.
- Demonology's Herald trinket (2026-12-06): CLOSED 2026-12-08, on four things. (1) Its item level.
  Empowered Shark's Tooth (159765) is on the list at 30, and no tooltip read in game says so: 30
  is what the game's tables give an uncommon item that scales with the character (Standing
  rulings, Items are explicit), and the trinket is the uncommon reward of a quest. The first Batch
  Sim file had it at 33, the level of the page's rare drops, by mistake, and that run (2,948.11)
  was not landed. If the quest log shows another level on a level-30 character, the run at that
  level is the list: 33 is run, and 36 (2,961.45). (2) Upgraded rewards. 33 and 36 are the levels
  a rare and an epic version of the trinket would have. Whether a turn-in still upgrades its
  reward at level 30 was not confirmed, and whether such a version may stand on a list is Fate's
  to say; neither is on the page. (3) Faction. The item is flagged Horde-only in the game data and
  the list is simmed on an orc; no row of the page says anything of faction. Moonstone Luck Token
  (113160), which read 2,963.75 at item level 33 in the same slot, is flagged Alliance-only (its
  Horde twin, Asha's Fang, is an Agility trinket) and was not run at 30. (4) The stored record's
  actor is named L01, the batch file's name for the run, where every other record carries a
  character's name; the profile and the report are stored as they ran.
  (4) CLOSED 2026-12-08 (patch 371): the list and its WotLK build were run again as stored under
  Fatecastr on Zul'jin and are the records, 2,944 and 2,941 (the landing below). Three runs came
  with them on the list's profile, on git d57cd60, to put numbers on (1) to (3): the trinket written
  as a rare item at 33 (bonus 6710) reads 2,949.43, as an epic one at 36 (bonus 6712) 2,961.63, and
  Moonstone Luck Token at 30 in its place, on the same orc, 2,959.71, where the list reads 2,944.10
  and the build 2,940.78 (each ± 0.8 or 0.9). The reports show the trinket blue and purple, and
  Shark's Bite at 45.21 and 47.28 critical strike, as the runs of 2026-12-06 that set the level
  alone did: in the engine the quality adds nothing to the level. Moonstone Luck Token's Expanded
  Mind is 55.25 Intellect for 20 s, up 20% of the fight. (1), (2) and (3) were put to Fate that day
  as three questions (the level a tooltip shows; whether a rare or epic turn-in may stand on a list;
  whether the row says Horde only) and stand until he answers.
  (1) CLOSED 2026-12-08: Fate read the level in game, 30 ("5a. 30"). (2) CLOSED the same day: a rare
  or an epic turn-in does not stand on the list ("5b. non"); the row keeps the reward as the quest
  gives it for sure. (3) CLOSED the same day (patch 372): on his word the row names the Alliance's
  equivalent ("Trouve l'équivalent alliance et indique le sur la page"). It is Moonstone Luck Token:
  of the trinkets from after WotLK that read above Dying Curse on the build (the landing of patch
  348), the one an Alliance character can get. The game data flags it Alliance-only as it flags the
  Shark's Tooth Horde-only (item_data.inc, flags_2), it is uncommon, and it is a reward of Forbidden
  Love in Shadowmoon Valley of Draenor, an Alliance quest (Warcraft Wiki, read that day). The row's
  note gives its run of that day at 30 on the list's profile, 2,960 (2,959.71). That run is an
  orc's: an Alliance list of record would be its own run, on an Alliance race.
- The re-run of 2026-12-06 (every record made before BracketSim's stone update of 2026-12-04,
  17:47): CLOSED 2026-12-08, on four things it left. (1) The Buff worth panels are measured on the
  numbers of 2026-11-07 and later; six All-Time lists have since moved by more than 1%: Feral
  (3,757 to 4,528, its Weightstone row above all), Outlaw (4,255 to 4,087), Enhancement (3,345 to
  3,230), Havoc (3,237 to 3,130), Windwalker (4,444 to 4,372), and Retribution, whose panel was
  already on the 3,238 of 2026-11-05. (2) Feral's page notes say weapon damage is normalized away
  in cat form and the weapon is a stat stick; on today's engine a Weightstone adds 43.6 damage to
  Distant Land and weapon damage is Feral's first stat weight (61.74 DPS a point). The notes were
  not touched, and Feral's weapons were chosen under the old reading. (3) The All-Time and
  Obtainable records of 2026-10-23 to 2026-11-06 show the narrower buff tables of their day
  (Engine of record), and their re-runs were ticked as those headers are, so 46 All-Time and 15
  Obtainable records still run without the bleeding box, Blessing of the Bronze and Power Word:
  Fortitude where every Herald record has them; the bleeding flag is read by Feral and Survival
  only. (4) The weapon sweep Fate asked for on 2026-12-06 (every candidate weapon of a physical
  spec with the stone of its kind, on every list) has not been cut; it follows these numbers.
  (5) Shadow's WotLK build was not re-run validly: the batch file ticked the Power Infusion box,
  read off a header that was wrong (below), and the run read 4,574 with Power Infusion up 30% of
  the fight, twice the priest's own cast. The build keeps the 4,384 of 2026-11-30, the one record
  of the 128 not on git 754d45e; a corrected file went to Fate with the landing.
  (5) CLOSED the same day: the corrected file read 4,356 (the landing below).
  (2) and (4), for Feral: its weapons were run again the same day (the landing below) and
  All-Time and Herald changed weapon. The two notes still stand as written; the Obtainable one
  calls Distant Land and Bloodfall a tie inside noise, where they now read 4,357 and 4,327. For
  the other physical specs (4) stands: the repository knows few weapons beyond those their builds
  already compare, and BracketSim's Loot Finder, corrected, searches them all.
  (1) CLOSED the same day: every panel was measured again in one batch (the landing below).
  (2) CLOSED 2026-12-08 (patch 369): on Fate's word the Obtainable note comes off the page, and the
  hidden class notes are deleted with it, the one that called the weapon a stat stick among them.
  (3) RULED 2026-12-08: the 61 records are made again with the three boxes ("on refait les 61 pour
  qu'ils les aient"). The batch went to Fate at 10:00 that day, 1,007 files: each of the 61 records
  under the boxes the 67 others tick (Blessing of the Bronze, Power Word: Fortitude and the Bleeding
  box on all 61, and the other spec group's primary buff where the header left it unticked, Arcane
  Intellect on 23 and Battle Shout on 30), stat weights on, and its Buff worth legs under the same
  boxes, 946 in all. Open until it lands. (4) stands.
  (3) CLOSED 2026-12-08 (patch 370): the 61 records are landed under the nine boxes, and all 128
  records tick one set. No number moves by more than 5 (the landing below).
  (4) RULED 2026-12-08: Fate wants the weapon test for every physical spec ("4a. A"), on the weapons
  the page already wears, not on a list of his own or Loot Finder's ("4b. B"). Feral was done on
  2026-12-06; the fourteen others are cut on its model. Open until its batch is run and read.
  (4) READ 2026-12-08 (patch 375): the batch came back, 635 whole runs, and every report was read
  against its file and its control (list/Weapon test/README.md has the rules and the table). 173 of
  the 583 candidates are refused by the spec's abilities; of the 410 others, 25 read above their
  control, the least by 2.7 times the error, on 15 records. The best of each: Vibroblade in the main
  hand on Windwalker's All-Time, Obtainable, Herald and WotLK records (4,744, 4,549, 4,218 and
  4,140, from controls of 4,374, 4,214, 3,916 and 3,830) and on Survival's Herald and WotLK ones
  (4,035 and 3,888, from 3,858 and 3,675); Vibroblade in the off hand on Enhancement's Herald and
  WotLK records (3,066 and 3,041, from 3,031 and 2,993) and on Subtlety's WotLK build (2,278, from
  2,188); The Night Blade in the off hand on Assassination's Herald and WotLK records (3,884 and
  3,807, from 3,793 and 3,726); The Jackhammer on the All-Time records of Retribution (3,435, from
  3,330), Arms (3,564, from 3,496) and Unholy (3,445, from 3,432); The Bladefist in the off hand on
  Havoc's WotLK build (2,754, from 2,749). Each Herald list would stay above its build. The All-Time
  and Obtainable siblings of the Survival, Enhancement, Subtlety and Assassination records already
  hold the winning weapon in that hand. OPEN, Fate's: which winners become records. Their runs of
  record and Buff worth legs went to him the same day (`weapons2-2026-12-08.zip`, 274 files, cut
  from 20035c4), with one thing the test left out as runs to rank: the same weapon in both hands
  (two Vibroblades on Windwalker, Survival, Enhancement and Outlaw, two Night Blades on
  Assassination, twenty records), which the page shows nowhere and which is his to allow.
  (4) CLOSED 2026-12-08 (patch 376): the fifteen winners were run as records the same evening, each
  confirmed its reading and all are landed with their Buff worth legs (the landing below has the
  numbers). The pairs lose on all twenty records, by 117 to 542 DPS, so nothing was left for Fate to
  allow (Standing rulings, one weapon, one hand). Nothing of this item is left to rule.
- BracketSim's build of 2026-12-03 (git 4db89c4, WoW 12.1.7.71263, hotfix 2026-12-02): CLOSED the
  same day, by control run. The three Hunter WotLK builds re-run that day are the first records
  on it; every other record is on 12.1.5.70961 (git 4becfb5 and earlier). Beast Mastery and
  Marksmanship had gained 16 and 46 where the token's stats came to about 65 and 100 by the
  re-runs' weights, which left two readings: the build reads the two specs lower, or the token is
  worth less than its weights say. Fate ran the two builds' profiles of 2026-11-27 and 2026-11-28
  unchanged on the new build (Batch Sim, 20,000 iterations, the option block of the re-runs,
  16:50 and 16:46): Beast Mastery 2,459.9 (plus or minus 0.6) against the banner's 2,459, and
  Marksmanship 3,907.1 (1.6) against 3,902, whose first part read 3,911.3. The embedded profiles
  are the old ones line for line. The build did not move either number. So the token at 15 is
  worth 15.3 DPS on Beast Mastery and 41.3 on Marksmanship, about its 6 Haste alone (3.39 to 4.59
  a point on Beast Mastery, 6.68 to 6.78 on Marksmanship); the 5 attack power of Rage of the
  Fallen at 20 stacks, 38 and 60 DPS by the AP weights, does not show in the result. The
  estimates of 60 and 100 written with the flags of 2026-11-27 and 2026-11-28 were high by about
  that much; why the buff's attack power is worth so little is not looked into. Two specs do not
  clear the build for every spec: a record older than 2026-12-03 is still a 12.1.5.70961 number,
  and talentdata.json and gamedata.json are still read at that build. The control reports are in
  Fate's results zip of 2026-12-03, 16:54, and are not stored.
- Hunter Herald lists of 2026-12-03 (Beast Mastery, Marksmanship, Survival): CLOSED the same
  evening by re-run (below). The
  three runs carry the item level 1 lines found on 2026-12-02 and fixed on the WotLK builds that
  afternoon. (1) Beast Mastery and Marksmanship ran Herkuml War Token at ilevel=1; the builds'
  re-runs and control runs put its real level at 15.3 and 41.3 DPS. (2) Survival ran Blade of the
  Unrequited in the off hand at ilevel=1 with no enchant and no weapon buff on it; the same three
  changes were worth 259 DPS on its WotLK build. So each list reads under its own WotLK build,
  whose gear the list may wear: 2,461 under 2,475, 3,914 under 3,948, 3,599 under 3,674, and at
  the builds' measures they would read about 2,477, 3,955 and 3,860. validate.js names the two
  rows as item-level exceptions (ILVL_SPLIT_OK, 50355 and 28572) and the page shows them at item
  level 1, as run. Batch Sim files with the lines fixed went to Fate with the landing (token at
  15; blade at 38 with Dancing Steel and a Hissing Rune, as on the build), the option block
  ticked as the runs were.
- Devastation's Herald list of 2026-12-03, the boots: CLOSED the same night by re-run, 3,885
  (below). The run has Star-Strider
  Boots with two gems and no enchant: the feet line carries no enchant_id, where the spec's
  All-Time and Obtainable records have 4092 (Precision) and its WotLK build 851 (Versatility) on
  the same boots. It is the one list on the page with bare boots (Feral's WotLK build, run with
  no enchant at all, is the other row). A Batch Sim file with 851 on the line went to Fate with
  the landing, the option block ticked as the run was, Flame Cap included.
- Site pass (2026-12-06 and 2026-12-07, project docs claude/site-audit-2026-12-06.md,
  claude/site-propositions-2026-12-07.md and claude/site-prototypes-2026-12-07.md): the page read
  again at commit edc76e5, 31 findings, then 35 changes put to Fate on a board with captures before
  and after (M1 to M35), 24 of them tried first on a served copy of the page, never on the live
  site. RULED by Fate on 2026-12-07, from the board. Taken, 26: M1 to M4, M6, M8 to M10, M12 to M16,
  M18, M20, M21, M23 to M26, M28, M32 to M35, and M17 on a phone only (the gear list before the
  panels at 860 px and under; a desktop keeps the panels first). On M33 he asked for more than was
  proposed: "Il faudrait le faire pour toutes les spec et tous les builds", a page with its own card
  for every spec and every build, not one a spec. Not taken, 6: M11 (numbers in English format
  whatever the browser's language), M19 (stacked rows from 701 to 1040 px), M22 (marks on the rows
  that differ from All-Time or from the build of record), M27 (the race a list is simmed as, beside
  its sim date), M30 (a number without socket procs) and M31 (alternates on jewellery and weapons);
  none of the six is to be proposed again without a new reason. M29: Restoration's All-Time record
  is simmed as a Pandaren where its four other records are Orc, and that is intended ("Pandaren est
  voulu"); nothing changes. M7: Frost DK's All-Time neck ran at item level 30, which ILVL_SPLIT_OK
  has named since 2026-10-28; Fate re-runs the record with ilevel=33 on the line, as Outlaw was. M5
  (the 18 hidden class notes moved out of index.html) was not decided that day: D11 stood and they
  stayed in the page, hidden, until Fate had them deleted on 2026-12-08 (patch 369). The patches
  follow, 354 on.
  Patch 354 (M4, M6), data only. Ten row notes rewritten to what their lists show today: Fury, Frost
  DK, Restoration and Feral Obtainable Main Hand, Frost Mage Obtainable Trinket 2, Devourer,
  Restoration, Shadow and Affliction Herald Trinket 1, Devastation Herald Trinket 2. Four of them
  spoke of alternates or percentages under the row, and no row has carried an alternate since the
  lists were re-run on BracketSim (rebase_list.js does not carry them); four Herald notes offered
  Meteorite Crystal (43) or Solace of the Fallen (44 and 45) under a cap of 41. The texts are the
  ones Fate read on the board. Signet of the False Accuser at item level 33 lost "(Timewalking)" on
  three Frost Mage rows (All-Time Ring 2, the Nibelung build's Ring 1, Obtainable Ring 1): the 25
  other rows at 33 never had it, and the Timewalking version is the 47. Thirteen leaves of the
  dataset differ, these and no other. Feral's note keeps its claim that weapon damage is normalized
  away in cat form, which the re-run of 2026-12-06 left open, (2), with Distant Land at 4,357 and
  Bloodfall at 4,327: the board proposed the names only and missed that point, so the text Fate read
  is what landed and the claim is still his to rule. The other 16 notes were read and stand: nine on
  the Vibroblade, whose uptimes are the reports', four on Nibelung against Abracadaver, Unholy's and
  Devourer's Obtainable trinkets and Devastation's.
  Patch 355 (M1, M10, M12, M13, M14), page code. M1: the Copy SimC button read the entry, not the
  build shown (CLASSES.find where shown() was meant), so on the 20 builds whose own panel differs
  from their list's it copied the list's potion, flask, food and stones; it reads shown(). M12: the
  number's label adds the build's label. M13: the update line is date, sentence, links ("Latest
  update, 7 Dec 2026: ... · all updates · full changelog"; "Updates of 7 Dec 2026" over the open
  list); the line and the list skip entries tagged repo, tooling or docs (forVisitors), a day that
  holds nothing else shows what it has, and the first 4 KB are enough only when they hold a
  visitor's entry, the whole file being read otherwise. M14: viewTitle() names each view once a link
  or a click has opened one (the flag titled), a bare address keeping the document's title, so
  GoatCounter's count carries the view's title too; readHash() reads a segment that does not decode
  as it stands; a noscript line says why the page is empty without scripts, with no link in it (the
  board had promised one to the profiles, which D35 rules out); CONFIG.buffWorthDate holds the day
  the Buff worth rows were measured, fmtUpdated() takes a second argument for the long month, and
  validate.js fails a page with rows and no date, a date that is not one, or one after
  CONFIG.updated; the tabs of a hidden entry are those of the lists it has. M10: a color-scheme
  meta, dark. Checked in a browser, off the live site: 27 behaviours, 19 of which fail on the tree
  before; all 134 views at 1440 and 390 px against patch 354, where the text of 96 renders differs
  (the 47 builds' labels and the preview's two tabs, at both widths) and every title; the header
  keeps its height at 1440, 1200, 1024, 768 and 390 px.
  Patch 356 (M25, M3, M28), page code. The header button of the overview, the view's heading and its
  title read "Rankings"; "All specs" is the class list's switch alone, and the view's address stays
  #all-specs. How to read this has six rows: numbers, buffs, builds, badges, changes, contact. Out:
  the sentence on a Raidbots number tagged "re-sim pending", the one on a Raidbots list simmed
  self-buffed, the Effective row, and "* Effective DPS" under the overview's table; no listed spec
  carries a Raidbots stamp or a rawByList entry (the hidden Augmentation preview alone still wears
  the re-sim tag, with its own tooltip). In: the Builds row, in the words Fate read. What it states
  was read on the data: the ten builds tagged "RNG ceiling" are the ten Nibelung builds and each
  reads above its record (64 to 263 DPS), and the 27 WotLK builds carry "Classic, TBC and WotLK gear
  only". The code of both tags stays (resimTag, effOf, rawByList and their rules in validate.js).
  README.md names the view Rankings. Checked: 16 behaviours at 1440 and 390 px, 12 of which fail on
  the tree before; of the 134 views only the overview's text differs from patch 355.
  Patch 357 (M8, M9, M15, M16, M18), page code. M18: above 860 px the class list is sticky at the
  top of the window (max-height 100vh, the nav scrolling in itself) and the line between it and the
  page is main's left border; renderRail() brings the current class to the middle of the visible
  part of the list when it is outside it, which the board's prototype lacked: a link to a spec far
  down the order opened with its class out of sight in a short window. M15: the row grid is 96px,
  1fr, 1.1fr (item 1.55fr to 1 until then); of the 1,715 rows that carry chips, 481 broke them over
  two lines at 1440 px and 136 do, 989 and 196 at 1280 px. M9: the item cell is padded 46 px and its
  icon positioned in that column, where it floated; the chip's "Enchant" label has
  white-space:nowrap and flex:none. M8: the trees stack at a card of 400 px and under (500 until
  then), so from 1181 px they stand side by side in the two-column band, and from 401 to 500 px the
  rank badge is 9 px (it covers 35% of a talent at 1181 px and 28% at 1280, 35% at 1440 with the 10
  px badge). M16: on the Buff worth card the rows whose note says "not in the number of record"
  (four on each of the 128 records) fold behind a head line, "From a teammate", with a scale of
  their own, and lose that clause of their note, which the head line says once; the list's own rows
  are scaled among themselves, so the largest fills the bar. Measured on the 128 list views: the
  gear list starts at 1,008 px (median) at 1920x1080 and 1440x900, from 1,132, with 72 views
  starting on the first screen at 1080p where none did; at 1,003 at 1280x720, from 1,480; at 1,002
  at 1181x800, from 1,498. Checked: 44 behaviours, 15 of which fail on the tree before; the 134
  views at 1440, 1181, 900 and 390 px against patch 356, where with the fold opened the text differs
  by the head line and the clause only.
  Patch 358 (M23, M24, M26), page code. M23: a variable, --epic-text (#b866f5), for the three places
  where epic purple is text (an item's name, a gem's, an alternate's); it reads 5.29 to 1 on a row
  and 4.96 on an alternate row, where --epic (#a335ee, the game's) reads 3.63 and 3.41; --epic stays
  for the title's word and every focus ring. M24: the Buff worth view draws a row of jumps over its
  charts (18 on each of its four lists), a jump scrolling its chart to the top and giving it the
  focus (the charts take tabindex -1); at 520 px and under the jumps are one row that scrolls
  sideways, 52 px tall where the eighteen wrapped stood 232; a spec name that two classes share on
  the list shown, which is Frost, carries its class in a span that shows at 520 px and under, where
  the class name beside the spec is hidden ("Frost DK", "Frost Mage"). M26: render() notes which
  class, tab or build pill has the focus (focusKey) and hands it to the one drawn in its place,
  without scrolling; the Buff worth controls do the same in their own handler, which draws the view
  again without render(). After a click of the mouse the control has the focus and shows no ring.
  Checked: 28 behaviours, 23 of which fail on the tree before; the 134 views at 1440 and 390 px
  against patch 357, where only the four Buff worth views differ in text (the jumps, and the class
  beside Frost at 390).
  Patch 359 (M17 on a phone, M20, M21), page code; everything in it is under the rule for 860 px and
  below, bar the markup and two base rules. M17: main is a flex column there and #paneline has order
  1, so the list, its key, the credit line and the copy button come before the panels; the
  document's order is the desktop's, panels first, which is also the order a screen reader and the
  Tab key follow on a phone. Fate ruled it for the phone only. M21: the switch, the order and the
  class list are wrapped in #railpanel, a plain column above 860 px; below, the panel is closed and
  a button, #railbtn, drawn by renderRail(), shows the class, spec and number of the list open
  ("Rankings" or "Buff worth" with "Choose a spec" on a page view); it opens the panel with the
  classes as a grid of chips (two columns at 360 and 390 px, four at 768), a chosen class closes it
  and the button takes the focus, and Escape closes it. The strip that scrolled sideways is gone,
  and with it renderRail()'s sideways scroll to the current class. M20: the header's padding is 16px
  14px 12px, and at 520 px and under its three buttons take equal shares of one row from 350 px up
  (they still wrap below, so 320 and 340 px have no sideways scroll). Measured on the 128 list
  views: at 390x844 the header is 213 px (262), the spec's name at 298 (438) and the gear list at
  696, median (2,389 after patch 358, 2,559 at edc76e5), all 128 on the first screen; at 360x800 the
  list is at 714 and 120 of 128 are on the first screen; at 768x1024 it is at 500 (1,783), all 128.
  Checked: 43 behaviours at 390, 360, 768, 340, 320, 861 and 1440 px; the 134 views against patch
  358, with no difference of text at 1440 and 861 px, and at 860 and 390 px none but the button's
  own.
  Patch 360 (M2, M32), the page's head, assets/og.png and 404.html. The share image is redrawn from
  the project doc claude/share-image.svg with its lists line changed to the three lists ("ALL-TIME ·
  OBTAINABLE · HERALD OF THE TITANS"; it had kept "FULL BUFFED" since the cutover of 2026-10-22), by
  the recipe in that file's header; the render of the old source gives the old file pixel for pixel
  and the new file differs from it inside x 484 to 1099, y 437 to 457 only. og:image and
  twitter:image carry ?v=3. The title and og:title are "Fate BiS Compendium · WoW level 30 best in
  slot", the two descriptions name World of Warcraft and keep "27 specs across all 13 classes", and
  the head gains rel=canonical and og:url, both the site's address. 404.html is new: GitHub Pages
  serves it for any address with no file; its script sends an address of one to four plain segments
  to the view of that name (#warrior/fury/herald), which readHash() opens as far as it can, and any
  other address reads "There is no page at this address" over a link to the site. Checked: 15
  behaviours, among them five addresses as paths and three that are no view; the page's own checks
  of patches 355 to 359 still pass.
  Patch 361 (M33, widened by Fate to every spec and every build), sharepages.js, 155 pages, and the
  page's Copy link. A view of the page is named after the "#", which no link preview reads, so every
  link to the site showed the site's one card. sharepages.js writes a page for each list and build
  of a listed spec at the view's words as a path, and one for each spec alone (its All-Time list):
  27, 81 and 47. A page holds the card and one line of script, location.replace() to the view, so
  Back does not return to it; without scripts it stays and offers the link. No meta refresh is used:
  a preview that followed one would end on the site's own card. The pages load no GoatCounter; the
  page counts the visit under the view, once. The card of a list: "Fury Warrior · 5,372 DPS ·
  All-Time", then "Best in slot at level 30, simmed fully raid-buffed on BracketSim. Obtainable
  4,743 · Herald of the Titans 4,513."; of a build: its label after the list's, then its tag and the
  list's number of record; theme-color is the class's colour; the image is the site's. Everything is
  read off index.html, the address from rel=canonical and the image from og:image, and --check, a CI
  gate since this patch, fails a page missing, differing or left over; it was tried with a number
  moved (six pages named: the list, the spec, its two builds, which quote the record, and the two
  other lists, which quote it too), a page removed, a page left from a build that is gone, a build's
  label changed, a file of someone else's in a class folder (left alone) and the canonical tag
  removed. The page: a Copy link button beside the tabs (#tablink), and at 860 px and below its twin
  after the sim date (.shlink), both copying shareUrl(), the view's page; a hidden preview has
  neither. Placed so, the button costs no line: over the 128 list views the gear list starts where
  it did at 1920, 1440, 1280, 1024, 861, 768, 390 and 360 px, and one line lower on five views at
  860 px. Checked: 14 behaviours, among them Copy link on all 128 views and each link opened in turn
  (it lands on its own view, and the card's number is the page's). What a search engine does with
  these pages is not gained: a page that sends its visitor on at once is read as a redirect, so the
  board's line that they could be indexed was too hopeful.
  Patch 362 (M34, M35), tooling; index.html is not touched. The pass found its anomalies on a page
  that passed both gates, so each rule is one that would have seen one. lint_profiles.js: (1) a
  spec's records are simmed as one race, read off race= (a missing line fails); the record ruled to
  differ is named in RACE_OK with its ruling, printed on every run, and fails once it no longer
  differs, is on another race than the one ruled, or its reason reads as a promise; today it holds
  one entry, shaman/alltime (M29), and the 26 other specs run one race each. (2) a BracketSim gear
  line with no ilevel= is warned: 15 lines on 12 files, the one of M7 among them. Found while
  writing (2), and fixed: the linter's SLOTS knew shoulder= and wrist=, the Raidbots spellings, and
  BracketSim writes shoulders= and wrists=, so those two lines of every profile, 256 in all, were
  read as no gear line and compared with nothing since the cutover of 2026-10-22; an alias maps them
  and all 256 agree with their rows (the fifteenth warning is one of them, Marksmanship's Obtainable
  shoulders). A level mismatch on a BracketSim line no longer calls the line "synthetic".
  validate.js: (3) one item at one item level names one source (M6); (4) warnings for a note that
  says "below" or "these numbers" on a row with no alternate, or quotes a four-digit number that is
  not its list's number, raw number or build's (ISO dates and a month followed by a year are not
  numbers); run on the page of edc76e5 it names the Signet and the notes of Fury, Frost DK,
  Restoration and Devourer, four of the ten of M4, and on today's page nothing. rebase_list.js: (5)
  every note carried is named, a note whose item is off the list is a problem, and a new build
  reports none. Each rule was tried on today's files with one defect at a time: nine for the linter
  (a race changed, the exception removed, the excepted record re-run as the others, on a third race,
  a missing race line, two against two, a reason that promises, the three shoulders and wrists
  defects, which the linter as it was passes, an ilevel removed), four for validate.js, three dry
  runs of rebase_list.js. .nojekyll (M35) is an empty file at the root; whether Pages built with
  Jekyll could not be seen from here, and the file is without effect if it did not. With these rules
  the linter's usual line reads 0 errors and 15 warnings until the fifteen lines are re-run.
  Patch 363 (M7), Fate's re-run, the same evening. He ran the 16 Batch Sim files that went out with
  the series, the record with ilevel=33 on its neck line and the 15 legs of the Buff worth batch on
  it, at 19:03 to 19:07: Frost DK's All-Time list reads 4,629 from 4,609, its neck's row shows 33,
  the exception for 193676 is out of ILVL_SPLIT_OK (three remain: the Signet, the Seal and Heart of
  Roccor), and its Buff worth rows are the new record's. The runs are read under Wave workflow, and
  what they show of BracketSim's build of the day in the item after this one. M7 is CLOSED. The
  linter's usual line reads 14 warnings, on 11 files. Four share pages changed with the number, the
  spec's and its three lists'; a list with builds moves theirs too, six pages in the trial of patch
  361. The changelog entry's first sentence has 91 characters: one of 116 moved the page by 19 px at
  340 and 320 px when the update line loaded, and this one holds at 17 widths from 1920 to 320 px.
  Of the board's 35, M5 alone is not decided.
- BracketSim's build of 2026-12-07 (git d57cd60, WoW 12.1.7.71263, hotfix 2026-12-02): CLOSED
  2026-12-08 by Fate's word on The Jackhammer. Read first on Frost Death Knight alone, with the
  landing of patch 363. The 15 Buff worth legs run with that record are the batch's files of
  2026-12-06 with an item level written on the neck's line, so each pair of legs is the old build
  against the new with the neck between them: the new read 13 to 24 above the old, 17.3 on average
  (standard error 0.7), where the neck's point of haste and point of mastery are worth 17.5 by the
  new run's stat weights and 17.6 by the old's. The 14 buffs with an uptime in the record's two
  reports are up for the same share of the fight to 0.09 of a point (Bonereaver's Edge 84.27% and
  84.28%, Killing Machine 58.89% and 58.92%, Unholy Strength 76.40% and 76.31%). Fate then ran every
  record on the build the same evening (Wave workflow): it is landed folder by folder in patches 364
  to 366, and the 128 records are on this build. Of the 127 records run again, 126 read within 4 DPS
  of their number on 754d45e, 52 of them the same number, and over the 128 pairs of reports (1,574
  buff and debuff rows) no uptime moves by a point but on one record. Feral's All-Time record reads
  4,615 from 4,892: the same weapon, stone, enchant and profile, and The Jackhammer's haste proc up
  32.70% of the fight where 51.06% (12.5 procs a fight where 22.6). The 15 legs of its Buff worth
  batch, run again, read 182 to 348 under the same legs of 2026-12-06, so the reading is the build's
  and not one run's. Fury wears the same weapon in the off hand and its proc is unchanged (81.16%
  where 81.30%). What the build changed is not known: no note of BracketSim's on it was read. Open:
  (1) whether the proc's new reading on a druid is meant is BracketSim's to say and Fate's to ask.
  (2) The Jackhammer keeps Feral's All-Time list on inference, not on a run: it reads 4,615 where
  Distant Land read 4,530 on that list on 2026-12-06 (754d45e), and Feral's Obtainable list, on
  Distant Land, reads 4,356 on the new build where 4,355. Its lead is 85 where it was 362, and no
  other weapon of the sweep of 2026-12-06 was run on this build. (3) The runs of 2026-12-06 that put
  The Jackhammer where no list wears it (Obtainable 4,713, Herald 4,444, the WotLK build 3,647) are
  of the old build.
  (2) CLOSED the same evening, by control run (patch 367): Fate ran Feral's All-Time record with
  Distant Land in the main hand, the list as it stood before 2026-12-06, on this build (21:59, Batch
  Sim, 20,000 iterations). It reads 4,529 (4,529.27, plus or minus 1.6), where the same profile read
  4,528 (4,527.59, 1.6) as the list's record of 2026-12-06 and 4,530 as that day's control, both on
  754d45e. The two builds' reports of the profile show the same gear table, stat table and buffs,
  and the 12 buffs and debuffs with an uptime agree to a tenth of a point. The Jackhammer keeps the
  list by 86, on runs of one build, where it led by 362. The 13 other weapons of the sweep of
  2026-12-06 were not run on this build: they read 34 (Bloodfall) to 514 under Distant Land on
  754d45e. (1) and (3) stand. The control report is in Fate's results zip of 2026-12-07, 22:00, and
  is not stored.
  (1) CLOSED 2026-12-08: asked whether the proc's reading on a druid is meant, Fate answered that it
  is ("c'est voulu"). Feral's All-Time list stands on The Jackhammer at 4,615. (3) asks nothing:
  those runs are of the build before and no list shows them.
- Unholy All-Time's three pieces at item level 51 (Fate's run of 2026-12-09): CLOSED 2026-12-09 on
  evidence and on his own runs (patch 378, at the end of this item); his to overrule. He ran the
  list himself on BracketSim's own page (3,621; one sim, not Batch Sim) with Embershard Pendant
  (231455) and Bloodclot Band (231447), of the Blackrock Depths anniversary raid, and Stormrage
  Signet Ring (150524), the Black Temple Timewalking version, each at `ilevel=51` with
  `bonus_id=1808` and two gems. Bonus 1808 is one socket, a socket proc; the game data gives none of
  the three a socket of its own; and the engine counts the gems on a line without looking at its
  sockets, which is why lint_profiles.js holds a line's socket bonus ids to its gems. So his run has
  three gems no named socket takes, about 110 DPS by its own stat weights, and the linter refused
  the profile. Whether these pieces take a second socket at level 30 is not known here. Against it:
  the lists' Timewalking rings at item level 47 carry one gem where the item-level-33 rings carry
  two settings (decision of 2026-09-26); players on Blizzard's forums report that the Magnificent
  Jeweler's Setting refuses Timewalking rings and necks, a Black Temple Timewalking ring among them
  (read 2026-12-09; not known to be current, nor to hold at level 30); and Embershard Pendant's
  tooltip is tagged Timewarped. The question went to Fate with a batch that ran three readings as
  records, each with its 15 Buff worth legs, beside his profile as sent: A, two gems on the three,
  3,620; B, two on the Blackrock Depths pair and one on the Black Temple ring, 3,582; C, one on the
  three, 3,507; the profile as sent, 3,621. He was told C would land if he named none, and sent the
  results back without a letter: reading C is the list since patch 377, one gem a piece under the
  Socket Proc badge. If he rules A or B, that reading lands from the stored summary and the batch's
  reports with no new run (the reports are in his results zip of 2026-12-09, 00:56, and are not
  stored here): the second socket is then named on the line (`bonus_id=1808/10878`, as reading A
  ran) and the row loses the badge. Also his to say: the neck's one gem is the first his line named,
  Inscribed Pyrestone (strength and crit), where every other socket of the list holds Skillful Lava
  Coral (strength and mastery) and the run's stat weights put mastery above crit (6.83 and 5.65);
  and the three item levels are his profile's, read off no tooltip sent here, where Heart of
  Roccor's 51 was (Standing rulings).
  CLOSED 2026-12-09 (patch 378), reading A. What stood against the second socket was read too
  narrowly. The forum reports are of September 2024; hotfix notes of 2 October 2024 say the issue
  that kept the Magnificent Jeweler's Setting from working on Timewalking raid items is fixed, not
  retroactively (read on wowsaga.com, which gives them as Blizzard's). The setting's tooltip adds
  one socket to a War Within amulet or ring, with two at most on a piece. So a ring of Black Temple
  Timewalking or a piece of the anniversary raid, looted since that day, could carry two sockets, as
  the lists' item-level-33 rings carry two settings; that a level 30 character applies the setting
  is what those rings already assume. Fate did not answer in words. At 02:14 he sent three more
  All-Time runs, and every item-level-51 ring and neck on them carries two gems under bonus 1808, as
  his Unholy profile did. The list is the batch's reading A since patch 378: 3,620, the second
  socket named on the three lines, no badge (Standing rulings, two sockets on the item-level-51
  jewellery). Not settled by this: the Timewalking dungeon rings at item level 47 keep their one
  gem, the hotfix naming raid items (a twink forum's thread says a dungeon of the current season
  took the setting on its Timewalking drops too, which would be a list to run and not a relabel);
  and the neck's first gem and the three item levels stay Fate's, as said above.
- BracketSim's build of 2026-12-09 (git 0429222, WoW 12.1.7.71263, hotfix 2026-12-02): CLOSED
  2026-12-10 on the control (patch 385). The new build moves no spec, and nothing is run again for
  it. Fate ran the control in the single batch's second cut, from 00:29 to 00:38 on 2026-12-10: the
  baseline leg of each of the 122 records still on d57cd60, 72 lists and 50 builds of all 27 specs,
  on git 0429222. Each is read against the baseline the record has in the stored summaries, a whole
  number from a run on d57cd60 with the same boxes, and against the record's own run of record.
  Against the stored baseline the 122 read 0.1 lower on average, with a standard deviation of 1.3:
  81 are within 1, 111 within 2 and 118 within 3. The furthest are Windwalker's Obtainable build
  without Vibroblade, 5.2 above, and Frost Mage's Nibelung build, 4.2 below. Against the run of
  record they read 0.1 lower on average too (1.3): 114 of the 122 are within the error of the two
  runs at 95%, where chance alone leaves about six out, and one is beyond twice that error,
  Windwalker's WotLK build without Vibroblade, 5.1 above, on the spec whose runs scatter by as much
  on one build. By spec the mean against the stored baseline runs from 1.3 below (Frost Mage, five
  records) to 1.9 above (Windwalker, the three builds without Vibroblade that were its last records
  on d57cd60). Since patch 385, 28 records are on the new build and 120 on d57cd60: the eight builds
  of that patch are runs on it, and Enhancement's two Herald builds without Vibroblade came to it
  with their potion. The item as it stood follows. Fate's own run of 00:02 that night (BracketSim's
  page: 16 threads, 20,015 iterations for 19,999 samples, a UTC stamp, thousands separators in the
  report) and the 49 Batch Sim runs of 00:45 to 00:55 are on it; every run up to 23:00 on 2026-12-08
  was on d57cd60. Eighteen records are on the new build since patch 381, with their Buff worth
  panels (Unholy, Windwalker, Arms and Retribution All-Time, Windwalker Obtainable and ten Herald
  records, all from Fate's runs of 2026-12-09, and three of the builds without a weapon, from the
  batch of 12:51 that day): the 122 others are on d57cd60, nine of them builds without a weapon that
  are records of before the weapon test. A control went to Fate at 01:10 on the 9th
  (`build-control-2026-12-09.zip`: the baseline leg of the 128 records as they stood at patch 377)
  and was not run. Asked again that evening he said "control" (21:25), and a fresh one went out in
  the single batch of 21:31 (`all-in-one-2026-12-09.zip`, folder `C control`): the baseline leg of
  each of the 122 records still on d57cd60, to be read against the baseline each has in the stored
  summaries. The batch was cut again at 23:53 without its consumables part, which Fate had run on
  its own (`all-in-one-v2-2026-12-09.zip`); the control's 122 files are the same. Only a spec that
  moves is to be run again. Ten profiles have been run on both builds, in the Herald batch of 11:01
  on the 9th (patch 380): the stored records of eight Herald entries, run again as they stood, and
  the WotLK builds of Havoc and Subtlety, which Fate sent unchanged. On the new build against
  d57cd60 they read: Survival's list 4,032.75 against 4,034.62 and its WotLK build 3,886.36 against
  3,887.76; Windwalker's 4,219.15 against 4,214.42 and 4,137.70 against 4,136.01; Enhancement's
  3,067.71 against 3,068.28 and 3,040.95 against 3,041.04; Assassination's 3,884.54 against 3,883.08
  and 3,806.60 against 3,807.60; Havoc's WotLK build 2,753.80 against 2,752.11; Subtlety's 2,278.77
  against 2,278.17. Nine of the ten are within 1.9, inside the error of the runs (0.9 to 1.8 each,
  at 95%); Windwalker's list is 4.7 above; the mean of the ten is +0.5. Two runs of one profile on
  one build can be as far apart: in that batch Windwalker's WotLK build read 4,147.09 on its run of
  record and 4,141.66 on its baseline leg, the same file but for the stat weights box (plus or minus
  1.7 each). An eleventh profile was run on both in the batch of 12:51 that day (patch 381):
  Subtlety's WotLK build as it stood before the weapon test, which today's build with its old off
  hand back is line for line. It reads 2,187.35 on its run of record and 2,187.91 on its baseline
  leg, against 2,188.50 on d57cd60. So on these six specs the new build moves nothing the runs can
  tell from their own scatter. The 21 other specs are not measured, and before these ten the one
  reading was Unholy's: the batch's control reads 3,620.51 where Fate's own run of the same profile
  read 3,620.61, and both are on the new build. A control is stored records run again as they stand;
  on 2026-12-07 one record was read first and all 128 were run again the same evening. Seen with it:
  Batch Sim's Run button stayed grey on the batch's files at 00:30 and at 00:35, and the batch ran
  at 00:45 as first sent. The cause was not found. The file names were not it: a second cut that
  gave every file a name of its own was sent and was not needed.
- Three builds without the weapon on today's gear (patch 381, 2026-12-09): CLOSED the same evening,
  on Fate's word. He asked for the old build ("Use their old build but name them non-[weapon's name]
  build"), and nine of the twelve are it. Windwalker's All-Time Non-Vibroblade build and Survival's
  two Herald ones are today's record with the old weapon back in its hand instead, because that
  reads higher on whole runs: 4,458.00 against 4,369.11, 3,883.17 against 3,859.17 and 3,758.04
  against 3,674.57. The rule used: the old build, unless today's record with the old weapon reads
  more than 5 above it on its run of record. He was told with the patch. The three old builds are
  measured and in git at f606176 (`list/All-time/4369 - Monk Windwalker`, `list/Herald/3859 - Hunter
  Survival`, `list/Herald/3675 - Hunter Survival - WotLK`, with their panels on that commit's page),
  so a ruling for them lands without a run. Asked at 21:08 which of the two reads higher, he was
  told that today's gear does on all three, and ruled at 21:25: "c'est le plus haut que je veux".
  The three stay as landed, and the rule is written with the standing ruling (A build without the
  weapon). Of the thirteen records that wore the weapon before the weapon test, the eight with no
  build without it at all get one from the batch of that evening (`all-in-one-2026-12-09.zip`,
  folders B0 to B4), on his word ("batch"). The eight landed on 2026-12-10 from that batch's second
  cut (patch 385).
- The header's update line and the 4 KB it reads (found 2026-12-09, patch 384): CLOSED 2026-12-10
  (patch 385). Two things. (1) The page takes the first 4 KB of CHANGELOG.txt as soon as they hold
  an entry for visitors, and shows that entry's first sentence. Nothing checks that the sentence is
  whole: a file whose 4 KB end inside it would show it cut, with no sign that it is. It has not
  happened: the sentence shown ends at byte 3,433 on patch 383's file and at byte 4,021 on patch
  384's. (2) Entries tagged repo, tooling or docs that sit above the day's newest entry for visitors
  push it past the 4 KB, and the page then reads the whole file on every load, over 400 KB, for one
  sentence; a day that holds only such entries does the same, though the 4 KB hold all of it. The
  day of 2026-12-09 has thirteen entries in close to 16 KB. The fix to write: the 4 KB count when
  the sentence to show is followed by more text, or when they hold the day whole; a head of 16 KB is
  to be weighed with it. Done in patch 385: parseChangelogTop says whether the text holds the day
  whole, and headIsEnough takes the 4 KB only then, or when they hold the newest entry for visitors
  as far as the line reads it (its first sentence with text after it, or more than the 120
  characters the line shows). On a copy of the changelog padded so that byte 4,096 falls inside that
  sentence, the page of patch 384 showed "Twelve Non-Vibroblade and Non-J"; the page now reads the
  whole file and shows the sentence. A day held whole in the 4 KB is no longer read twice. The head
  stays at 4 KB: the newest entry for visitors is as a rule the day's first, and a larger head would
  be paid on every load for the few days an entry is pushed out. The rule on an entry's length is
  lifted: a long entry above the day's newest for visitors costs one read of the whole file a load
  until the next entry for visitors, and no longer risks a cut line.
- BracketSim's build git e0781a7 (WoW 12.1.7.71586, hotfix 2026-12-18): OPEN since 2026-12-30 for
  Fate's word on Outlaw alone, since Affliction's and Destruction's ten records, which read higher
  on it, landed with patch 390. Found on a share link Fate sent that day for Demonology
  (bracketsim.gg/r/qiLXrzbAnD, kept until 28 January: his Obtainable record as stored, line for
  line, at 3,344.3 where the record read 3,312, a run of 2026-12-29 at 20:43 UTC), with the request
  to check it and update the site directly. The report could be read in a browser but its file could
  not be brought into the tree (the working session's network does not reach bracketsim.gg), so he
  was offered a batch and took it: Demonology's five records with their legs, and the baseline leg
  of every other record as a control (`demonology-control-2026-12-30.zip`, 230 files, run from 14:12
  to 14:25; list/Buff worth/README.md). What the control shows, each baseline read against its
  record's number on the page: (1) The three warlocks read higher. On this build a warlock's pet
  gets its energy back faster with its master's haste, where on d57cd60 and 0429222 it came back at
  one rate: the imp cast 79.0 Firebolts a fight in each of the ten stored reports of Affliction and
  Destruction, whatever the list's haste, and casts 86.6 (Destruction's Herald list, 8.39% haste on
  its panel) to 104.4 (Affliction's Obtainable list, 27.68%) here, its energy regenerated going from
  2,974 to 3,993 on Affliction's All-Time list; the Felguard's Legion Strike goes from 42.0 casts to
  54.9 to 57.0, its energy regenerated from 2,979 to 3,766 on the Obtainable list. Affliction reads
  4,277 on All-Time (4,142 on the page), 4,486 on its Nibelung build (4,349), 4,136 on Obtainable
  (4,005), 3,683 on Herald (3,573) and 3,595 on its WotLK build (3,497); Destruction 3,796 (3,704),
  3,923 (3,850), 3,668 (3,592), 3,165 (3,127) and 3,100 (3,048). The pet's line carries the gain on
  each, to within 4 on Affliction and 10 on Destruction. The hotfix lists the two builds print are
  the same 20 rows, so no report names the change. (2) Outlaw's ten records read 4 to 8 under their
  numbers, 5.2 on average, with Roll the Bones' outcomes shifted alike on all ten (Double Trouble is
  up 27.8 to 28.1% of the fight where it was up 29.6 to 30.0%, Triple Threat 11.8 to 12.1% from 9.9
  to 10.1%, Jackpot 3.9 to 4.1% from 4.9 to 5.1%) and no single line moving by 3. (3) The 120 other
  records do not move: 0.1 under on average (standard deviation 1.7), 116 within 3, the four beyond
  Windwalker's (10, 5 and 4 under, 6 over), the spec whose runs scatter by as much; without its
  eight the 112 are all within 3 (standard deviation 1.2). The hunters' sixteen records and Unholy's
  four, the other specs with a pet, are among them. Two things change in what a report prints and in
  no number: Devourer's four reports print a talent string without two nodes the stored string marks
  as granted and not bought (places 182 and 208 of the class's order, on no row a level-30 character
  reaches; the 21 bought talents are the same), and Enhancement's nine list Flametongue Weapon among
  the constant buffs. Landed: Demonology's five records and panels on the new build (patch 389),
  then Affliction's five and Destruction's five with their panels (patch 390; Wave workflow), from
  the lot handed with patch 389, which Fate ran in one archive with the lot of server58's links
  (`all-in-one-2026-12-30.zip`). The nine run as stored read what the control read, within 2
  (Affliction 4,276, 4,485, 4,138, 3,682 and 3,594 where the control had 4,277, 4,486, 4,136, 3,683
  and 3,595; Destruction 3,923, 3,669, 3,165 and 3,100 where it had 3,923, 3,668, 3,165 and 3,100),
  and Destruction's All-Time list landed on a fix that reads 16 above the 3,795 of the list as it
  was. The boards moved as foreseen: Affliction 13th on All-Time and Obtainable and 14th on Herald,
  Destruction 16th on Herald. Outlaw: nothing is run again for it unless Fate asks, 5 DPS being the
  margin within which the rulings do not tell two whole runs apart (Standing rulings, A build
  without the weapon).
- Windwalker's rotation and talent (2026-12-30): CLOSED the same day by patch 391, on the lot
  `windwalker-2026-12-30.zip`. server58's message of that day carried a third All-Time link, "WW All
  time after rotation fix from Druidman" (bracketsim.gg/r/jsJWS6XiXq, kept until 28 January: a run
  of 2026-12-29 on git e0781a7, 4,764.3, on a Tauren named Maksapostej). It is not the site's list:
  Eskhandar's Right Claw and Hand of the Deceiver and no Vibroblade, Wastewalker Helm, Gloves of the
  Endless Dark, Fleshfused Circle (33) and Arch-Druid's Tainted Seal (47) where the All-Time list
  has Frayed Scoundrel's Cap, Leather Gauntlets of the Sun and the two rings at 51, a flask and
  Skewered Eel where it has Winterfall Firewater and Skullfish Soup, and Crane Vortex where it has
  Rising Star. What moved is the rotation: the list BracketSim plays by default on that build (146
  lines) sends a single target to `crane_st`, Fists of Fury, Tiger Palm, Blackout Kick and Spinning
  Crane Kick as a Chi spender, and never casts Rising Sun Kick. The site's eight Windwalker profiles
  write the older list out (134 lines), which is why the afternoon's control did not move them.
  Tried in the batch of 16:29 (`all-in-one-2026-12-30.zip`, folder `6 windwalker new rotation`):
  each of the eight records with its action lines taken out reads 200 to 252 above its number, 5,105
  on All-Time (4,883), 4,669 on its Non-Vibroblade build (4,458), 4,785 (4,576) and 4,464 (4,212) on
  Obtainable, 4,468 (4,236), 4,365 (4,147), 4,149 (3,918) and 4,025 (3,825) on Herald; the nine
  reports print the same 146 lines, show no Rising Sun Kick (no Mortal Wounds on the target) and
  Spinning Crane Kick at 16 to 19% of the damage. The link's gear, talents and consumables on
  Fateruler, an Orc, with the record's raid boxes read 4,743: 362 under the All-Time list on the
  same rotation, and 74 over its Non-Vibroblade build, which that run meets with Crane Vortex
  against Rising Star. So no gear is taken from the link. The talent is. Rising Star is the one pick
  of the 22 that differs: by SimulationCraft's spell data (SpellDataDump/monk.txt at 2b8e9c6) it
  adds 15% damage and 12% critical strike damage to Rising Sun Kick, Glory of the Dawn and Rushing
  Wind Kick, none of which a run of the nine casts, and Crane Vortex adds 15% to Spinning Crane
  Kick, which is 652 to 858 DPS on the eight test runs. Each record should then read about 100 to
  130 above its test run, and the All-Time Non-Vibroblade build (761 DPS of Spinning Crane Kick)
  about 40 above the link's run. Handed to Fate with patch 390: `windwalker-2026-12-30.zip`, 136
  files, the eight runs of record with stat weights and their 128 legs (16 a record), each the
  stored profile with three kinds of line changed: the 134 action lines for the 146 its own test run
  prints (so the leg with Power Infusion and the rotation's line out can be cut, the list still
  naming `invoke_external_buff`), Rising Star for Crane Vortex (the link's string), and
  `monk="fateruler"` for the roster's spelling on the two profiles that wrote it so. Each file but
  its action, talents and actor lines is the file the generator writes on the published tree. It
  came back at 17:38 and landed (Wave workflow, patch 391): each record reads 98 to 128 above its
  test run, where 15% of its Spinning Crane Kick came to 98 to 129, and the All-Time Non-Vibroblade
  build reads 4,775, 32 above the link's 4,743, so the build keeps its gear. Not looked at, and
  left: the link's consumables on the site's gear, its helm and gloves beside the site's rings, and
  whether another pick should move with the rotation.
- The stone token beside BracketSim's own stones (2027-01-02): RULED the same day, its run to come.
  Six records still carry a stone token on the head line: Havoc `enchant=6crit`, Arms and Unholy
  `enchant=3crit`, on All-Time and Obtainable (Standing rulings, Head is the proxy slot: 3 crit a
  stone, written when SimC could not compute a weapon stone at 30). BracketSim models the stones
  itself, 12 damage and 4 crit each (read on Subtlety's off hand, above), and that crit is in the
  run: on the stored reports of Havoc, Windwalker and Assassination the profile's `gear_crit_rating`
  is 8 over the crit its gear rows print (two stones), and 4 over on Arms (one). So on the six the
  stones' crit is counted twice. No other record carries a token, and lint_profiles.js (T12) still
  accepts one. It came to light on 2027-01-02: the links Fate passed that day carried
  `enchant=6crit` on Wastewalker Helm, as Havoc's All-Time record stores the helm, and it made the
  Windwalker link read 35 over the record (Wave workflow, the batch of 2027-01-02). Measured in that
  batch, each record as stored and without its token, one run each: Havoc 3,130 and 3,098 on
  All-Time, 3,029 and 2,997 on Obtainable; Arms 3,496 and 3,483, 3,263 and 3,251; Unholy 3,433 and
  3,418, 3,166 and 3,151 (32, 32, 13, 12, 15 and 14 DPS). No rank moves on either list without it.
  Asked with the go for Restoration Druid whether the six should be corrected, Fate answered "Yes,
  send me the runs". Taking it off means the six records and their six Buff worth panels run again,
  96 files (the lot `six-records-without-token.zip`); the six keep their numbers until that run
  lands, and lint_profiles.js then stops accepting a token.

Closed: A (per-spec confirmed; Dragonspine resolved universal by two-log
convergence — 3.5 and 2.7 both retired for 3.2), B (public), the rogue
Eskhandar spread (both tiers rescale to the one 2.47/min item anchor).

## Expanding to all DPS specs

The page renders spec entries, not classes: each CLASSES item is one
spec with `cls` (class key) and `primary` (exactly one per class,
enforced by validate). The "Best per class" view shows each class's
highest spec on the list shown, computed per list since 2026-09-13,
with `primary` as the tiebreak; switching list switches spec where the
best differs (Druid). The "All specs" toggle stops filtering; deep
links to a spec that is not its class's best flip the view
automatically; the rail live-sorts by the selected list's DPS, so new
entries place themselves.

The header carries two buttons since 2026-10-13 (ruling D36). "How to
read this" opens a panel under the header: how a number is made, which
buffs a list counts, what an effective number is, where the badges and
the changes are explained, and whom to tell of a mistake. It is not a
view and has no address. "All specs" opens the overview: every listed
spec on the four lists in one table, each number the one its list
shows, with the spec's place on that list, and a link to the list. The
overview is a view like any list: its address is `#all-specs`, it gets
a history entry, and the order of its rows is not part of the address.
A hidden entry is not in it. Anything said in the panel has to stay
true of the page: the fight (one target, 300 seconds, fixed),
self-buffed lists without consumables, Full buffed shown without Power
Infusion.

Since 2026-12-06 (patch 353, asked by Fate) the WotLK build of a Herald
list (the build whose id is `wotlk`) stands beside the three lists on
both views. All specs has a fourth column, WotLK: the build's number,
its place among the builds, a link to the build
(`#class/spec/herald/wotlk`); the column sorts as the others do, and the
table arrives sorted by it when the visitor comes from a WotLK build.
Buff worth has a List row (All-Time, Obtainable, Herald, WotLK) and
charts the rows of the list picked, a build's own array for WotLK; until
then it charted All-Time alone. The choice is `state.bwlist` and the
second part of the address: `#buff-worth` is All-Time, `#buff-
worth/obtainable`, `/herald` and `/wotlk` the others, an unknown name
falling back to All-Time; a change of list adds a history entry, Values
and Sort do not. The Flask chart takes a record's Elixir row where it
has no Flask row, and says so in its subtitle on a list that has one.
The line under the controls is written from the list picked and dated 6
December 2026, the day every row was measured. The page's helpers for
this are `wotlkOf`, `viewList`, `viewDps`, `viewHref` and `viewBw`, and
`VIEW_IDS` names the four. No data changed.

Since 2026-12-07 (patch 356, taken by Fate from the site pass) the
header's button for the overview reads "Rankings", and so do the view's
heading and its title. "All specs" is the name of the class list's
switch alone, which lists every spec where "Best per class" lists one a
class; until then the two controls shared it. The view's address is
still `#all-specs`. "How to read this" has six rows: numbers, buffs,
builds, badges, changes, contact. Its lines on a Raidbots number tagged
"re-sim pending" and on effective DPS went with the last lists they
described, and the Builds row says what a pill is: the first is the
number of record, a build tagged "RNG ceiling" wears Nibelung and reads
above it, and the WotLK build of a Herald list wears Classic, TBC and
WotLK gear only. Anything said in the panel still has to stay true of
the page: a build tagged "RNG ceiling" that wears something else or
reads under its record makes the row wrong.

Adding a spec is the same loop as maintaining one: three benchmark
profiles simmed at 50k, one page entry with `primary:false` (or a
primary flip if the per-class ruling changes), stats and talents from
reports, prov stamped, filenames carrying the simmed DPS. A new visible
spec also changes the count the page states in three places: the meta
description, og:description and the share image assets/og.png (27 specs
at 2026-10-11, 28 since 2026-12-11). The linter
resolves profiles to entries by class name plus spec prefix, so
multiple specs per class lint without special-casing. Survival entered
through its gate on 2026-09-02: clean rebuild at current calibrations
(DST 103/3.2, hunters_mark restored, waist typo fixed), same-character
comparator inherent (both hunter profiles are Legacythirty), landing at
2626 vs MM's 3588 — MM's primacy untouched, SV published as hunter's
non-primary All-time entry. Augmentation
is the one roster spec the self-buffed rail cannot honestly number —
its kit buffs other actors — and needs its own ruling before it gets
an entry. It got that ruling on 2026-12-11 and is listed on All-Time
with its Solo build, the Evoker simmed alone (Standing rulings,
"Augmentation").

## Data shape

Rows: `slot, item, wowhead, ilvl, source`, optional `q, ench,
enchsp, gems, hm ("only"|"socket"), alts [{item, wowhead, q, delta}], why`.
A row also carried `status` ("sim" or "confirmed") until 2026-10-11. Nothing
read it, and ruling D10 dropped it.
Optional fields: `altbase` — the list's own DPS in the run that measured
the row's alternates; each delta is a percentage of it, and the hover on
a delta shows it. Since 2026-10-12 validate.js holds it within 3 DPS of
the list's number (T11), so a list that moves sends its alternates back
to be read; the rows ruled to keep an older sweep are named in the
validator's ALT_BASE_OLD. `prov` — a provenance stamp (sim date and
build) whose rendering is gated on ruling B.
Buff worth (2026-11-09): `buffWorth {list: [{buff, dps, pct, status,
note?}]}` on a record entry and `buffWorth [rows]` on a build; status is
"measured" (baseline minus the minus-one run) or "computed" (Hunter's Mark,
x 3/103); a row noted "in Consumables" sits under the Consumables row. The
rows come from BracketSim Batch Sim minus-one runs (list/Buff worth, 2026-11-07:
614 single-actor files, one an entry and a buff, 20,000 iterations read off
summary.csv - the HTML reports are one part of the run only). Own casts are
not rows. Until 2026-11-09 buffWorth was one Raidbots-era array shown on
All-Time only.
Since 2026-12-06 every list and every build has rows (`buffWorth.herald`, and a Herald build's
own array); a record that runs an elixir where the others run a flask has an `Elixir` row in the
`Flask` row's place.
A build landed after the batch has no rows until it is measured: Feral's WotLK build since patch
351.
It was measured the same evening (patch 352), and all 128 records have rows.
The twelve builds without a weapon of 2026-12-09 (patch 381) landed with rows of their own: 140
records have them.
Builds (2026-10-29): `builds {list: [{id, label, dps, prov, talents, stats,
rows, consumables?, tag?, buffWorth?}]}` holds alternative builds beside a list's number
of record, and `buildLabel {list: name}` names the record build on its pill.
The record is what the rail, the Best-class view, All specs, monotonicity
and the Buff worth charts read; a build is shown in place of the record
when the address names it (`#warrior/fury/alltime/with-bre`) or its
pill is clicked, swapping badge, stat panel, talents, rows and Consumables
panel. A build's profile and report sit in the list folder as `<DPS> -
<Class> <Spec> - <Build>.simc/.html`; validate.js holds its rows to every
rule a list's rows meet, lint_profiles.js matches the file to the build by
its label, and `rebase_list.js --build <id> --label <name> [--tag <text>]
[--record-label <name>]` puts a run on one. First: Fury, With The
Jackhammer / With BRE (the BRE build runs Titan's Grip, a two-hander in each
hand, which the Fury entry is allowed). Second (2026-11-05): Balance, Without
Nibelung / Nibelung. The Nibelung build out-sims the record (3,855 against
3,590), and by Fate's ruling the record stays the build without it: the
Val'kyr summons are RNG (the note on the record's main hand, D8), so the
rail, the overview and the Best-class view read the consistent build and the
Nibelung pill carries the tag "RNG ceiling". A build that out-sims its record
is allowed; the record is the one Fate names, not the higher number. The same
evening nine more casters took a Nibelung build (every int spec on the page
but Elemental and Augmentation): Frost, Fire and Arcane Mage, Resto Shaman,
Shadow, the three warlocks, Devastation, +1.1% to +7.4% on their records. A
build may carry its own `consumables` when its run differs from the record's
(Resto's Nibelung run: Flask of Distilled Wisdom); the panel shows them.
Holy Priest and Resto Druid Nibelung reports were sent too, but those specs
have no entry on the page, so a build has no record to sit beside; held.
Then the weapon builds of the four Vibroblade records (Outlaw, Subtlety,
Enhancement, Survival), 2026-11-05: the off hand (Survival's main hand)
without Puncture Armor, one build an alternative weapon, all under the
record by 2% to 9%; the record pill reads "Vibroblade". These answer the
"what if I never get a Vibroblade" question the alternates used to carry.
Herald took its first builds on 2026-11-26: a WotLK build on Frost and Unholy Death Knight
(3,479 and 2,557), beside records whose pill reads "Standard". Fate's rule for it, in his words:
"the WotLK gear restriction follow this rule : Only use gear from Classic, TBC and WotLK". The
Herald list exempted necks, rings and trinkets from the era rule then, and has had no era rule
since 2026-12-02 (the ruling is with the landings below); the build exempts no slot, and
validate.js holds a build whose id is `wotlk` to it (ids up to 51999, ERA_ID_OK for a Wrath item
with a later id). Gems and enchants are not gear: both builds wear later gems and enchants, as
every list does. The pill's tag reads "Classic, TBC and WotLK gear only". The two reports came
named `<DPS> - <Class> <Spec> - WotLK`, a build's name, and were landed as builds for that
reason; whether the WotLK build was to become the Herald list itself was not ruled then, and
on 2026-12-02 Fate ruled that the two stand side by side. A `consumables` object takes `elixir` where a run has an elixir in its
flask's place (Frost's WotLK build, Darkmoon Firewater): the panel shows an Elixir line, the
SimC export writes flask=disabled and the elixir, and validate.js asks for a flask or an elixir.
Five more specs took the WotLK build on 2026-11-27: Devourer 4,556, Devastation 3,783, Balance
3,053, Havoc 2,749 and Beast Mastery 2,459, each beside a record whose pill reads "Standard".
Three of them (Beast Mastery, Devastation, Havoc) carry `consumables` of their own: their runs'
food is Skullfish Soup, Devastation's flask is the Obtainable list's, and Beast Mastery's and
Havoc's runs have a weapon buff, which their Herald panels do not list. One build row wears the
Socket Proc
badge on a belt (Devourer, Binding of the Tranquil Glade), an exception by name in
validate.js (Open rulings).
Three more on 2026-11-28: Frost Mage 3,580, Survival 3,415 and Feral 2,753. Survival and Feral
carry `consumables` of their own (Skullfish Soup and a main-hand stone alone on Survival;
Winterfall Firewater as `elixir` on Feral). Feral's build has a one-handed main hand and no Off
Hand row, an exception by name in validate.js (Open rulings). Ten specs have the build.
Fire and Arcane Mage followed the same day, 4,060 and 2,397 (Arcane with `consumables` of its
own, Flask of Supreme Power): twelve specs have the build.
Marksmanship made thirteen, 3,902, with Darkmoon Firewater as `elixir`.
Five more that night made eighteen: Fury 4,397, Affliction 3,490, Destruction 3,047, Arms 3,020
and Demonology 2,932. All but Arms carry `consumables` of their own; Fury's `oil` is the per-hand
form, a stone on the main hand and a Howling Rune (`token` howling_rune_3) on the off hand.
Restoration and Enhancement Shaman on 2026-11-29 made twenty, 4,992 and 2,991, both with
`consumables` of their own (Enhancement's has no `oil`, as its lists'). Enhancement's is the
second build row with the Socket Proc badge on a belt.
Elemental followed the same morning, 2,656, with `consumables` of its own (Flask of Supreme
Power, Skullfish Soup): twenty-one specs have the build.
The last six came on 2026-11-30: Shadow 4,384, Windwalker 3,825, Assassination 3,726, Outlaw
3,212, Retribution 2,774 and Subtlety 2,178, each with `consumables` of its own. Every spec
with a Herald list has the build, twenty-seven; Augmentation, listed on All-Time alone since
2026-12-11, has no Herald list. Six build rows wear the Socket Proc badge on a belt.
Outlaw and Subtlety were re-run the same evening with their off hands fixed, 3,495 and 2,189;
Outlaw's build then has no `consumables` of its own, its run being on its Herald list's.
Builds without a weapon followed on 2026-12-09 (patch 381; Standing rulings, A build without the
weapon): twelve, under the ids `non-vibroblade`, `non-jackhammer` and `wotlk-non-vibroblade`, each
with `consumables` of its own. Windwalker's is the first build on an Obtainable list
(`builds.obtainable`, `buildLabel.obtainable`), and a Herald list now holds up to three builds
beside its record. `wotlkOf`, the Rankings and the validator's rule that a Herald list reads above
its WotLK build read the id `wotlk` alone, so a `wotlk-non-vibroblade` build is in none of them; the
era rule alone reads it. Eight more followed on 2026-12-10 (patch 385), for the records that wore
the weapon before the weapon test. 67 builds: 25 on All-Time, five on Obtainable and 37 on Herald.
On 2026-12-30 (patch 388) the `non-jackhammer` builds of Retribution, Arms and Unholy became their
lists' records again and the runs with The Jackhammer left the page (Standing rulings, The
Jackhammer is off Retribution, Arms and Unholy): the three entries have no `builds.alltime` and no
`buildLabel.alltime`. 64 builds: 22 on All-Time, five on Obtainable and 37 on Herald.
`non-jackhammer` is left on Feral's All-Time list alone.
Rotation since patch 392 (2026-12-30): a record of `window.ROTATIONS` is `{ rows, rest, other }`.
A row is `[kind, id, name, when, casts, block, icon, share]`: block 1 is the Cooldowns table and
0 the Priority table, icon is the icon's file name (empty for "On-use trinkets"), share is the
ability's part of the run's damage in % (0 when it has none of its own). `rest` is the three
largest sources of damage that no row shows, `[name, %]`, and `other` what is left of 100. Fate's
rule for the Cooldowns table (2026-12-30, "this is perfect"): a potion, an on-use item, a racial,
and an ability cast fewer than 10 times in the fight over all its lines. He took the three changes
together from a list of eight (the other five, not done: an opener line, marking what differs on
a build, folding rare lines, the rotation in "Copy list as text", his review of the sentences).
Patch 393, the same evening: "Wrecking throw va dans les priorités". `PRIORITY_ALWAYS` in
`rotationdata.js` names the abilities that stay in the Priority table whatever their casts;
Wrecking Throw is the only one. He was asked about Shadow Word: Death in the same message and did
not name it: it stays in Cooldowns.
Patch 394, the same evening: the opener, the differences on a build, the folded rare lines and
"Copy rotation" (Fate, shown the four on two examples: "je prends tout"; of the Jackhammer rule
that keeps Raging Blow out of Fury's record: "C'est normal parce que un Jackhammer change la
priorité"). A record gains `open`, the opener's steps `[before the pull (1 or 0), [[kind, id,
name, icon], ...]]`, read by `rotationdata.js` from the report's sample sequence (`OPEN_STEPS`
steps, a step one instant; `PREPULL` names the buttons kept before the pull besides those the
rotation shows). The rest is drawn by the page from the rows: a build is compared to the record
of its list by ability and condition (`drawRotation`), a priority line of 2 casts or fewer is
folded (`rotRare`), and `rotText` writes the plain text. No toggle for the differences: they
show on every build that differs from its record.
The paragraph below is the section as patch 387 made it; its row shape is superseded.
Rotation (2026-12-29, patch 387): not in `index.html`. `assets/rotations.js` sets
`window.ROTATIONS`, a map from a record (`<entry id>|<list>|<build id>`, the build empty for the
number of record) to its rows `[kind, id, name, when, casts]`: kind `s` for a spell and `i` for an
item (a potion, an on-use trinket), the Wowhead id (0 for "On-use trinkets", a `use_items` line),
the sentence that says when (empty: whenever available) and the casts in the 300-second fight,
rounded. The page draws them under the gear table (`drawRotation`) and shows no section for a
record with no rows. The file is written by `rotationdata.js` (Tooling) and never by hand. Fate
asked for the section on 2026-12-29 ("une section pour les prio pour la rotation de DPS") and
chose its content (a priority list read from the report, one per list and per build) and its
place (under the gear table, full width, over a card in the panels band).
Spec level: `rawByList {list: N}` on a spec with effective-DPS lists — the raw
sim result behind the list's number. The page's "effective" tag reads it, and
validate.js holds it to the off-hand note and to `dpsByList`.

## Engine of record

**Ruled 2026-10-22: BracketSim (bracketsim.gg) is the engine of record,
and every list is fully buffed.** BracketSim is SimulationCraft 1210-01
(midnight) with a per-bracket hotfix layer of its own (the report lists
them beside the stock ones: "Fire Blast is learnt below level 30
(BracketSim)"), run from its Advanced tab on the character's export. The
four lists became three: All-Time inherits the Full buffed data (same item
pool, same buff set); the self-buffed All-time rail is retired to
`list/old/All-time`; Obtainable and Herald keep their Raidbots numbers,
self-buffed as simmed, until each is re-run. On the page a number not yet
from BracketSim carries "re-sim pending" beside its sim date (engine read
off the prov stamp); the Consumables panel keeps its "not included" note on
such an Obtainable or Herald number. The ruling of 2026-10-03 that the
Full buffed tab subtracts Power Infusion worth at render is withdrawn: the
number shown is the number of record, and a carried Raidbots All-Time
number therefore shows as simmed, PI included, until re-run. The Buff worth
panel stays on All-Time as information (measured on Raidbots, 2026-10).

The full-buffed set, as the two first BracketSim lists ran it (Resto
Shaman 5487, Shadow Priest 5385, both 2026-10-22): the Optimal Raid Buffs
preset (Arcane Intellect, Battle Shout, Mark of the Wild, Skyfury, each
where the class uses it), Drums of Fury (15% haste, 40 s at pull),
Hunter's Mark on the target (+3% damage taken); world buffs off except
Flame Cap where BracketSim offers it (fire casters; on for the Shaman); no
teammate armor debuff (Annihilator, Vibroblade, Phantom Blade off); no
external Power Infusion (the priest's own cast stays); consumables live;
Patchwerk 300 s, fixed length (vary fight length off); detailed report and
stat weights on. Open: whether Flame Cap belongs in the set (it is offered
only to fire casters, so it is an asymmetry across the Best-class view).
A profile of record is the export with its header: engine and build, the
result line, the report's file name, the sim date, the option block, the
stat weights. The report (Run + HTML Report) is kept beside the profile:
BracketSim's share links expire after 30 days, so the `/r/` address is not
a citation. A BracketSim profile is a `.simc` file, and a list folder holds
nothing else (ruled 2026-10-22, later the same day): the Raidbots-era files
whose numbers the page still carries sit in `list/old` by their old folder
names, so a list folder reads as the roster of what is on the new engine.
`rebase_list.js` turns a profile and its report into the page's number,
talents, stat panel and rows.

Since 2026-12-08 every record of the page ticks the same nine raid boxes: Arcane Intellect, Battle
Shout, Mark of the Wild, Skyfury, Drums of Fury, Hunter's Mark, Blessing of the Bronze, Power Word:
Fortitude and Bleeding; Chaos Brand, Mystic Touch and Power Infusion are never ticked. The Herald
records, Retribution's All-Time record and twelve Obtainable records ran so already (the wider buff
tables below); the other 61, whose headers ticked only the buffs their class uses, were run again
under the nine on Fate's ruling of that day (patch 370). What the wider set adds was measured there:
nothing a run of 20,000 can show, no record moving by more than 5 and as many down as up. The world
buffs, the armor debuffs and the consumables are as above.

Flame Cap is ticked on every record of the seven specs BracketSim offers it to, 34 records, since
Fire Mage's and Devastation's Herald WotLK builds were run again with it on 2026-12-08 (patch 374):
Restoration and Elemental Shaman, Fire Mage, the three Warlocks and Devastation, on their three
lists, their seven WotLK builds and the six Nibelung builds.

A run BracketSim splits across the cores (Batch Sim does, and so do some single runs since
2026-11-25) comes with a report of its first part alone, and says so in a banner over the
report: "BracketSim ran this sim on your PC in 31 parts at once, one per core. This detailed
report is the first part only: 322 iterations on one thread, so its numbers are less precise.
The DPS BracketSim shows (2,459) is from all 31 parts together, 9,969 iterations." The number of
record is the banner's, the mean of all parts (as ruled for Batch Sim on 2026-11-09), and the
file name carries it. The profile's header gives the result on two lines, the number with the
iterations and parts of the whole run, then the stored report's own figure, error and
iterations, and it labels the stat weights "first part". `rebase_list.js` holds the header to
the banner's number. The report's stat table and gear table do not depend on the iteration
count; its stat weights and ability tables do. First recorded this way on 2026-11-27 (the five
Herald WotLK builds); Demonology Obtainable, landed on 2026-11-25 as a 1,819-iteration run, was
such a report and its header was corrected the same day. Since 2026-12-11 a record that stands on
a run in parts is stamped "page sim" on the page, which prints "provisional" beside its number
until the list's whole run lands (Standing rulings, "Augmentation"); lint_profiles.js holds the
report's banner, the header's "in N parts" and the stamp together.

Earlier ruling, 2026-09-02: numbers of record come from Raidbots Advanced —
Fate's platform throughout the project and the one any reader can
reproduce. The local/parity midnight builds remain the calibration and
verification instruments (proc-rate rescaling, three-checks, stats
extraction; gear-derived stats are engine-identical). Cross-engine
deltas of a few percent are expected and are not drift; prov stamps
name the engine per number. Monotonicity is enforced per engine:
adjacent tiers on the same engine must order correctly, while a column
mid-migration may briefly invert — validate warns instead of failing
until the class's tiers share an engine again.

## Wave workflow

Since 2026-10-22 (BracketSim): Fate runs the character's export on the
Advanced tab with the full-buffed set, saves the profile with its header
and the report into the list folder as `<DPS> - <Class> <Spec>.simc` and
`.html`, and `node rebase_list.js --spec <id> --list <list> --profile
<file> --report <file>` rebases the page; the two gates run; a changelog
entry and a patch follow. Items the page has never shown get their source line by hand.
Obtainable began 2026-11-05 with fifteen lists (the first fully buffed numbers on that
list; the Raidbots ones were self-buffed without consumables, so the jump is +17% to
+73% and says nothing about gear). On a list wave the Consumables panel is rewritten
from each profile's potion/flask/food/temporary_enchant lines (a FLAT consumables
object becomes per-list), a one-gem, no-socket neck or ring is badged Socket Proc,
and an Outlaw/Vibroblade row's Raidbots "effective" note is replaced by the native
Puncture Armor note with the report's uptime. Twelve Obtainable lists and all of
Herald still carry Raidbots numbers. Havoc followed on 2026-11-16 at 3,026 (from 1,894), the first
of the twelve: its input was built from the All-Time record with the unfarmable pieces
replaced, and Fate ran it with Chain of the Green Flight on the neck and Band of Twisted
Bark in Ring 2. The run is 910 iterations (plus or minus 6.3 DPS), not the 20,015 of
the other records; a 20,015 run replaces it when one is made. Eleven Obtainable lists and
all of Herald still carry Raidbots numbers.
The eleven followed on 2026-11-25, and a 20,015-iteration Havoc run with them (3,028, in
place of the 910-iteration 3,026): Assassination 4,173 (from 2,623), Balance 3,452 (from
2,698), Demonology 3,307 (from 2,650), Arms 3,252 (from 2,416), Unholy 3,160 (from 2,619),
Enhancement 3,098 (from 2,408), Retribution 3,049 (from 2,895), Elemental 2,938 (from
2,297), Arcane 2,727 (from 2,271), Beast Mastery 2,583 (from 2,064), Subtlety 2,469 (from
1,496). Every Obtainable list is on BracketSim; all of Herald still carries Raidbots
numbers. Demonology's run is 19,989 iterations in 11 parts, and its stored report is the
first part alone, 1,819 iterations (plus or minus 2.9 DPS, 0.09%); this record and the profile's
header first gave the 1,819 as the whole run, an error corrected on 2026-11-27 (Engine of
record). Fate sent the twelve reports without their profiles, so each
profile of record is the one its report embeds, under the usual header and with the region
and server lines every stored export has. Five gear lines ran under the name of another item
(the id was changed and the name token left: Arcane's neck and Ring 2, Elemental's neck and
Ring 2, Balance's Ring 1, and Havoc's Ring 2 again); SimulationCraft goes by the id, the
report's gear table shows the id's item with the token in brackets, and the stored line and
the page row carry the id's name. rebase_list.js cannot read such a table line: it says the
slot has no line and takes the level from the profile, which is the same level. The reports
of this wave carry 40 to 85 CRLF pairs each, inside spell tooltips; they are stored with LF,
which is what git am leaves of them. A report's "Talent string:" line stops at the first +
or / of the string (Subtlety, Assassination, Demonology); its Talent row and the profile's
talents= line are whole.

The buff tables of these twelve reports, and of the Havoc report of 2026-11-16, show more
than the earlier records do: all six raid buffs on every class (Arcane Intellect, Battle
Shout, Mark of the Wild, Skyfury, Blessing of the Bronze, Power Word: Fortitude) and the
bleeding flag held on the target for the whole fight, where the reports of 2026-10-23 to
2026-11-06 show only the buffs their class uses and bleeding only while the spec's own
bleeds run. Drums, Hunter's Mark and Flame Cap (Elemental and Demonology here) are as
before; there is no external Power Infusion, no Chaos Brand or Mystic Touch from the raid
(Havoc applies its own Chaos Brand) and no teammate armor debuff. The headers of this wave
tick what the report shows. SimulationCraft's source (midnight, e549ab0) reads the bleeding
flag in two places, Survival's Bloodseeker and Feral's Merciless Claws, so none of these
twelve numbers depends on it; the other additions are stamina, movement speed, intellect on
a spec that does not use it and attack power on a caster, expected to move nothing and not
measured. A Feral or Survival list re-run under these options would carry the flag where its
record of 2026-11-05 does not.

Retribution's All-Time record was run again on 2026-11-25: 3,321, in place of the 3,238 of
2026-11-05, and the first All-Time record whose report shows the wider buff tables above. Fate
sent the report alone, so the profile of record is the one it embeds, with the region and server
lines. Three gear lines differ from the 3,238 record: Heart of Roccor reads ilevel=51 where it
read ilevel=36 (Open rulings, "Heart of Roccor at two item levels"), and the neck and Ring 2
lines carry no ilevel option where they read ilevel=33; the report's gear table shows both at
33, the level their bonus ids give, so the page rows do not move. The stat panel moves by the
trinket's crit (91 rating for 87) and by Fortitude (1,170 stamina for 1,114). Carried: the Buff
worth panel, measured on the 3,238 run. The report's 70 CRLF pairs are stored as LF.

The first Herald runs on BracketSim came on 2026-11-26, as WotLK builds (Data shape, Builds):
Frost Death Knight 3,479 and Unholy 2,557, 10,015 iterations each (plus or minus 3.2 and 1.5)
where the records ran 20,015. Fate built them on the Herald base of 2026-11-25, the Obtainable
profile with every gear line at item level 1 and its gems and enchants removed, which stays out
of the repo: so talents, action list and consumables are the Obtainable record's but for Frost's
elixir, and each gear line was written by hand, an id and an ilevel, with a bonus id on five
lines of Frost's and six of Unholy's. The reports came without profiles, so each profile of
record is the one its report embeds, under the header and with the region and server lines; the
reports' 42 and 58 CRLF pairs are stored as LF. Nine items were new to the page and took their
source lines by hand, each read on the web that day: Helm of the Unsubmissive (Naxxramas,
Sapphiron), Pauldrons of the Wardancer (Serpentshrine Cavern, Hydross the Unstable), Sabatons of
Sudden Reprisal (Naxxramas, Anub'Rekhan; Gluth drops them too), Gordok Nose Ring (Dire Maul,
Guard Mol'dar), Emerald Flame Ring (Dire Maul, Prince Tortheldrin), Amulet of the Stampede
(Gundrak, Gal'darah), Sunstrider Warboots (Magisters' Terrace, Kael'thas Sunstrider), Gauntlets
of Martial Perfection (Gruul's Lair, Gruul) and Ring of Demonic Guile (Dire Maul, Alzzin the
Wildshaper). The four necks and rings among them hold one gem on no socket (bonus 1808) and are
badged Socket Proc. gamedata.json was rebuilt at the commit on file (d38855b) for the nine and
the gem Leviathan's Eye of Strength, which also dropped the 28 entries (26 items, an enchant, an
enchant spell) that no list or profile names any more. What the runs lack is under Open rulings.

Five more WotLK builds came on 2026-11-27: Devourer 4,556, Devastation 3,783, Balance 3,053,
Havoc 2,749 and Beast Mastery 2,459. BracketSim ran each in 31 parts (19,969 iterations on
Devourer, 9,969 on the others) and the reports are first parts (646 iterations and 323), reading
4,560.6, 3,787.5, 3,049.9, 2,743.2 and 2,461.2; Engine of record says how such a run is
recorded. Beast Mastery's and Devastation's reports are from a newer BracketSim build (git
1d676a6), the three others from b474ea6, all on game build 12.1.5.70961. As on 2026-11-26 the
reports came without profiles and each profile of record is the one its report embeds; the
reports' 94, 50, 75, 83 and 40 CRLF pairs are stored as LF. Talents are the Obtainable records'.
Gems and enchants were chosen anew (Reckless Ametrine and Brilliant Cardinal Ruby on the casters;
Force Multiplier, Mongoose, Crusher, Greater Inscription of the Crag), and every slot the Herald
lists enchant is enchanted. Twenty-four items were new to the page and took their source lines
by hand. Eleven were read on the web that day. On the Warcraft Wiki: Charged Gear (Gnomeregan,
Mekgineer Thermaplugg), Fury of the Five Flights (Obsidian Sanctum, Sartharion, 25-player),
Barbed Ymirheim Choker (Pit of Saron, Forgemaster Garfrost), Shamblehide Chestguard (The
Underbog, The Black Stalker), Stygian Bone Amulet (Razorfen Kraul, Groyat, the Blind Hunter),
Greatstaff of the Nexus (The Eye of Eternity, Malygos, 10-player), Dying Curse (Naxxramas,
25-player: Maexxna, Gothik the Harvester, Heigan the Unclean and Grobbulus all drop it, and the
row names Maexxna) and Slasher's Amulet (Ahn'kahet: The Old Kingdom, Prince Taldaram). On
wowclassicdb: Cloak of the Inciter (Shadow Labyrinth, Blackheart the Inciter) and Gloves of
Quickening (Karazhan, on the loot of NPC 16457, Maiden of Virtue). In a Wowhead comment on the
item: Lavishly Jeweled Ring (The Deadmines, Admiral Ripsnarl; Gilnid dropped it in the dungeon
as it was before Cataclysm). Thirteen come from AtlasLootClassic's dungeon and raid tables
(Hoizame/AtlasLootClassic on GitHub, master, read the same day), which give the original drops
and so fit instances the game has not rebuilt: Rift Stalker Hauberk (Tempest Keep, Kael'thas
Sunstrider, by its token, Chestguard of the Vanquished Hero), Gronn-Stitched Girdle (Gruul's
Lair, Gruul), Midnight Legguards (The Slave Pens, Quagmirran, heroic), Boots of the Shifting
Sands (The Botanica, Laj), Rod of the Blazing Light (Magisters' Terrace, Vexallus, heroic), Claw
of the Watcher (Auchenai Crypts, Shirrak the Dead Watcher, heroic), Bracers of Finesse (Hellfire
Ramparts, Watchkeeper Gargolmar), The Prospector's Prize (Halls of Stone, Krystallus, heroic),
Brilliant Hailstone Amulet (Trial of the Champion, Argent Confessor Paletress), Abyssal Rune
(Trial of the Champion, Eadric the Pure; Paletress drops it too), Binding of the Tranquil Glade
(Trial of the Champion, Grand Champions), Band of Flesh (Stratholme, Ramstein the Gorger) and
Archaedic Stone (Uldaman, Archaedas). The 25 helms, necks, bracers and rings one gem over their
sockets wear the Socket Proc badge, which the tool writes since this landing where no row of the
page carries it. Skullfish Soup is item
33825 in SimulationCraft's item data, the Burning Crusade food; at level 30 its buff is 5.30
crit and 5.30 versatility, where Severed Sagefish Head gives 5.23 Intellect. gamedata.json was
rebuilt at the commit on file (d38855b) for the 24 items, the gem Brilliant Cardinal Ruby and
four enchants (Force Multiplier, Mongoose, Crusher and 3809), and dropped nothing. What the runs
carry that the lists do not is under Open rulings.

Three more came on 2026-11-28: Frost Mage 3,580, Survival 3,415 and Feral 2,753, in 31 parts
each (9,969 iterations, 19,969 on Feral), their reports first parts reading 3,574.8, 3,417.6 and
2,754.2, from a newer BracketSim build again (git 212d55d). Profiles are the reports' own; the
reports' 62, 42 and 70 CRLF pairs are stored as LF. Talents are the Obtainable records'. Five
items were new to the page, all Frost Mage's. Valorous Kirin Tor Leggings were read on the
Warcraft Wiki: the 10-player leg token, Leggings of the Wayward Vanquisher, is in the Cache of
Winter after Hodir, so the row's source is Ulduar, Hodir (token), and it carries hm "none", the
decision an Ulduar source asks for (the wiki's page of the warrior's legs adds that Emalon the
Storm Watcher drops them in the 10-player Vault of Archavon). At item level 40 the piece is
under the Herald cap; it is the first tier 8 piece on the page. The four others come from
AtlasLootClassic's tables: Symbol of Redemption (Trial of the Champion, The Black Knight,
heroic), Verdisa's Cuffs of Dreaming (The Oculus, Drakos the Interrogator), Soul-Strider Boots
and Sextant of Unstable Currents (Serpentshrine Cavern, Fathom-Lord Karathress). Winterfall
Firewater is item 12820 in SimulationCraft's item data; its buff is 7.99 attack power at level
30, where Flask of Endless Rage gives 7.32 and Darkmoon Firewater, on Frost Death Knight's run
of 2026-11-26, gave 7.01. gamedata.json was rebuilt for the five items and dropped nothing. What
the Feral and Survival runs lack is under Open rulings.

Fire and Arcane Mage came later on 2026-11-28: 4,060 and 2,397, in 31 parts (9,969 iterations
and 19,969), first parts reading 4,054.1 and 2,394.9, git 212d55d; the reports' 59 and 67 CRLF
pairs are stored as LF. Talents are those of both the Herald and the Obtainable records. Four
items were new to the page. Ring of the Empty Horizon was read on the web (Wowhead and
Wowpedia: looted from Sartharion in the Obsidian Sanctum, from the Obsidian Cache; Wowpedia
dates it to patch 8.0.1, and the item's id, 43999, is of the Wrath range). The three others come
from AtlasLootClassic's tables: Trousers of the Astromancer (Tempest Keep, High Astromancer
Solarian), Aran's Sorcerous Slacks (Old Hillsbrad, Lieutenant Drake, heroic) and Sigil-Laced
Boots (The Arcatraz, Harbinger Skyriss). Arcane's shoulders wear Master's Inscription of the
Crag (enchant 3836, spell 61118, in SimulationCraft's spell data), which joins SCRIBE_ENCH on
the page; its legs wear Temporal Spellthread (6544). Fire's missing Flame Cap is under Open
rulings.

Marksmanship came the same afternoon: 3,902 in 31 parts (9,969 iterations), the first part
reading 3,911.3 (plus or minus 13.1), git 212d55d; the report's 64 CRLF pairs are stored as LF,
and the upload's name spelt the spec "Marskmanship", which the stored files do not. Talents are
the Obtainable record's. One item was new to the page, The Dragon's Eye, read on the Warcraft
Wiki (the Shade of Eranikus, Temple of Atal'Hakkar) and in AtlasLootClassic's table alike. What
the run carries is under Open rulings.

Both Warrior specs and the three Warlock specs came that night, each in 31 parts (19,969
iterations), git 212d55d: Fury 4,397 (first part 4,392.9, plus or minus 9.8), Affliction 3,490
(3,491.6, 5.0), Destruction 3,047 (3,048.0, 4.6), Arms 3,020 (3,020.5, 9.2) and Demonology 2,932
(2,933.3, 4.9). The reports' CRLF pairs (107, 50, 43, 57 and 42) are stored as LF. Talents are
the Herald lists' own, which are their Obtainable lists' too, except Fury's, which are its
Obtainable record's alone. Races and pets are the records'.
Seven items were new to the page. Elder Magus Pendant (Dire Maul, Magister Kalendris) was read in
AtlasLootClassic's table and on wowclassicdb; Duskhallow Mantle (Magisters' Terrace, Priestess
Delrissa), Agamaggan's Clutch (Razorfen Kraul, Charlga Razorflank) and The Obliterator Greaves
(The Violet Hold, Zuramat the Obliterator, heroic) on the Warcraft Wiki and in the same table;
Leggings of Sapphiron (Naxxramas, Sapphiron, the 10-player raid) on Wowpedia and Wowhead,
AtlasLootClassic listing it only under its Titan Rune dungeons. Warbringer Shoulderplates and
Destroyer Breastplate are tier 4 and tier 5: their tokens, Pauldrons of the Fallen Defender and
Chestguard of the Vanquished Defender, sit under High King Maulgar and Kael'thas Sunstrider in
AtlasLootClassic's table.
Three consumables were new to the page, all on Fury's panel, Haste Potion on Affliction's too:
Haste Potion (22838) and Ghost Elixir (58084), ids from SimulationCraft's item table, and Howling
Rune at rank 3 (194820, read on Saddlebag Exchange's item page; `ITEM_VARIANT` tags it Rank 3).
The report gives Ghost Elixir 12.57 Versatility and the rune 9 Haste (151 on the stat table
against 142 summed over the gear). Fury's off hand reads 16 to 28 damage under the rune where the
Obtainable record's reads 28 to 40 under a stone: that is the stone's 12 damage, not a level. By
the run's weights the rune is about 70 DPS and a stone there about 54. Helm of the Corrupted Mind
ran at 38 on Arms and Fury as on Unholy's build, and its exception in validate.js (ILVL_SPLIT_OK,
39260) names the three. Herkuml War Token ran at 15 on both. Nothing on these five runs is open.

Restoration and Enhancement Shaman came on 2026-11-29, each in 31 parts (19,969 iterations), on a
newer BracketSim build, git 4becfb5 (212d55d until then): 4,992 (first part 4,992.7, plus or
minus 7.2) and 2,991 (2,991.6, 8.2). The reports' CRLF pairs (64 and 68) are stored as LF.
Restoration's talents are its Obtainable record's, Enhancement's the lists' own; Enhancement ran
temporary_enchant=disabled, as its records do. Two items were new to the page: Belt of Merciless
Cruelty (Trial of the Champion, The Black Knight), read on the Warcraft Wiki's loot page and in
AtlasLootClassic's table, and Drakeclaw Band, which that table puts under the four drakes of the
Temple of Atal'Hakkar and Guild Order's copy of the dungeon journal under their one encounter,
Wardens of the Dream, the name the page uses. Enchant 3810 was new too; gamedata.js already named
its spell (59937): 3 spell power and 1 crit in the report, where Restoration's Obtainable record
wears Master's Inscription of the Storm (3838), 4 and 1. Five caster builds wear a Sons of Hodir
inscription and five a Master's. Enhancement's belt is under Open rulings.

Elemental came the same morning: 2,656 in 31 parts (19,969 iterations), the first part reading
2,658.2 (plus or minus 7.1), git 4becfb5; the report's 68 CRLF pairs are stored as LF. Talents
are the lists' own, race and professions the Obtainable record's. No item or enchant was new to
the page and gamedata.json did not change; its shoulders wear enchant 3810, the sixth caster
build with a Sons of Hodir inscription. Nothing on the run is open.

The last six specs came on 2026-11-30, each in 31 parts (19,969 iterations), git 4becfb5: Shadow
4,384 (first part 4,386.9, plus or minus 5.3), Windwalker 3,825 (3,830.3, 9.4), Assassination
3,726 (3,724.1, 5.5), Outlaw 3,212 (3,211.5, 11.2), Retribution 2,774 (2,773.6, 8.3) and Subtlety
2,178 (2,175.5, 4.9). The reports' CRLF pairs (93, 111, 83, 117, 70 and 73) are stored as LF.
Talents are the Obtainable records' on Outlaw, Shadow and Windwalker, whose Herald lists differ,
and the lists' own on the other three.
Eight items were new to the page. Silverlaine's Family Seal (Shadowfang Keep, Baron Silverlaine)
was read in AtlasLootClassic's table and on Icy Veins' Cataclysm loot list for the boss; Mark of
Norgannon (The Eye of Eternity, Malygos, the 10-player raid) on the Warcraft Wiki's loot page and
in the same table; Esteemed Bindings (Naxxramas, Instructor Razuvious) on Wowpedia, which gives
the 25-player raid, and WoWDB. Valorous Leggings of Sanctification are tier 8 of the 10-player
raid, their token from Hodir's cache as Frost Mage's leggings of 2026-11-28, so the row reads
Ulduar, Hodir (token) with hm "none". Crystalforge War-Helm, Crystalforge Breastplate and
Justicar Shoulderplates are tier 5 and tier 4: their tokens (Helm and Chestguard of the
Vanquished Champion, Pauldrons of the Fallen Champion) sit under Lady Vashj, Kael'thas Sunstrider
and High King Maulgar in AtlasLootClassic's table, as Ironblade Gauntlets do under The Maker in
The Blood Furnace.
Three gem ids were new: Masterful Onyx 213499 on every socket of Retribution's run but two, Quick
Emerald 213487 and Quick Ruby 213453 on Assassination's. The page's other rows wear Masterful
Onyx 213500 and Quick Emerald 213488; the reports give 5 Mastery and 5 Haste for either id.
Shadow's belt line keeps bonus 9035 and two Brilliant Crimson Spinels (3 Intellect each) where
the rest of the run is gemmed with Artful Lava Coral, about 8 DPS by its weights; its buff table
has no Flame Cap, as its Obtainable record's has none. Each of the six has a Consumables panel of
its own: Outlaw a Weightstone on the main hand alone, Subtlety Skullfish Soup and the two weapon
buffs of its run, Assassination Skullfish Soup, Shadow Flask of Supreme Power, Retribution a
Sharpening Stone where its Herald list shows a Hissing Rune, Windwalker a Weightstone and a
Hissing Rune. What the runs carry is under Open rulings.

Outlaw and Subtlety were run again that evening on Batch Sim, with the six belts at two gems
beside them. A first batch (18:38) of bare profiles is not used: Batch Sim sims a file without an
option block self-buffed and with the fight length varying by 20%, and the eight read 20 to 25%
low. The second (18:59) carried the fight options and the option block that list/Buff
worth/make_batch.py writes, ticked as the builds' runs of record were, stat weights included. Its
reports are whole runs of 20,000 iterations with no parts banner, their number the one in
summary.csv: Outlaw 3,495 (plus or minus 2.3) and Subtlety 2,189 (0.9), git 4becfb5; their CRLF
pairs (117 and 73) are stored as LF. The batch sits on the single runs: the two-gem legs of
Assassination, Windwalker, Devourer and Enhancement, whose profiles were otherwise those of their
builds, read 30 to 45 DPS under them, one gem's worth by their stat weights. Windwalker's leg
kept its main-hand stone beside the off-hand rune. The profiles of record of the two builds are
the re-runs'; the files 3212 and 2178 are gone from list/Herald. What is left open is under Open
rulings.

The Herald lists themselves began on 2026-12-01, the list Fate calls Herald with no restrictions
(the Herald rule alone, where the WotLK build also holds necks, rings and trinkets to Classic,
TBC and WotLK): Fire Mage 4,339 in 31 parts (9,969 iterations), the first part reading 4,341.8
(plus or minus 7.4), git 4becfb5, from 2,970 on Raidbots. The report's 59 CRLF pairs are stored
as LF. It landed as the list, not as a build: number, stamp, stat panel and rows are the run's,
the pill beside the WotLK build keeps the name Standard, and the Raidbots-era profile stays in
list/old/Herald. Talents are the list's own, unchanged. Seven slots moved (neck, legs, feet, both
rings, the second trinket, and a staff where a main hand and an off hand were), so the list has
15 rows for 16. Two items were new to the page: Gutpunch Choker, which searches of Wowhead, the
Warcraft Wiki and WoWDB did not place and Fate gave from Wowhead's page (dropped by Araknath, the
Skyreach boss), and Pontiff's Pantaloons of Prophecy, under Captain Skarloc of heroic Old
Hillsbrad in AtlasLootClassic's table. The run is on Haste Potion where the list's panel had
Volcanic Potion: the Herald panel follows the run, and the WotLK build of 2026-11-28, simmed on
Volcanic Potion, takes the old panel as `consumables` of its own. Nothing on the run reads low:
Flame Cap is in the buff table and every slot is enchanted. Twenty-six Herald lists still carry
Raidbots numbers.

Frost and Arcane Mage followed on 2026-12-02: 3,741 and 2,511, each in 31 parts (19,969
iterations), the first parts reading 3,739.4 (plus or minus 7.4) and 2,513.5 (plus or minus 6.4),
git 4becfb5, from 3,184 and 1,967 on Raidbots. The reports' 62 and 67 CRLF pairs are stored as
LF. Both landed as the list; talents are the lists' own, unchanged, and neither run has Flame
Cap, as neither spec's records have. Both wear Aurelian Miter (56269, the heroic Throne of the
Tides helm) on the head, a Cataclysm item in a slot the Herald rule then held to Classic, TBC and
WotLK. Asked how a list with no restrictions lands beside that rule, Fate ruled: "There is a list
with WotLK restriction and a list that don't have that restriction". So Herald has two lists and
no third: the Herald list answers to the item-level cap alone and takes gear from any expansion,
and its WotLK build holds every slot to Classic, TBC and WotLK. validate.js follows: the era rule
reads a build whose id is `wotlk` and nothing else, ERA_EXEMPT_SLOTS is gone, and a later id put
in the head, the neck or a trinket of a WotLK build on a copy of the page failed each time.
CONFIG.heraldRule now ends "Gear from any expansion; the WotLK build takes Classic, TBC and WotLK
gear only." The 24 lists still on Raidbots were built under the old rule and pass the new one as
they are. Frost moved eight slots (head, neck, chest, legs, feet, a ring, the first trinket, and
a staff where a main hand and an off hand were) and Arcane nine (head, neck, wrists, legs, feet,
both rings, the second trinket, and a staff likewise); each list has 15 rows for 16. Three items
were new to the page: Aurelian Miter, under Lady Naz'jar on the Warcraft Wiki; Masquerade Gown,
under Romulo and Julianne in AtlasLootClassic's Karazhan table and given the Opera as its source,
as Blade of the Unrequited has it; and Balefire Branch, under Soulbound Goliath of Waycrest Manor
on the Warcraft Wiki. SimulationCraft's item table gives Aurelian Miter a required level of 32;
the same field reads 32 on Gale of Shadows and 40 to 60 on the later necks and rings the page
wears, and no check reads it. Frost's run is on Flask of Supreme Power where the list's panel had
Flask of Distilled Wisdom: the Herald panel follows the run, and the WotLK build of 2026-11-28,
simmed on Distilled Wisdom, takes the old panel as `consumables` of its own. Arcane's panel was
the run's already, and its build has had its own since 2026-11-28. Frost's shoulders wear enchant
3810 (Open rulings, the inscriptions by name). gamedata.json takes the three items and drops two
ids nothing has named since 2026-12-01, Hook Charm Necklace and Quick Sapphire. The record's pill
still reads Standard beside WotLK; Fate's name for the list is Herald with no restrictions, and
the label is his to change. Nothing on either run reads low: every slot that takes an enchant has
one. Twenty-four Herald lists still carry Raidbots numbers.

On 2026-12-02 Fate asked for every piece of the Herald WotLK builds still at item level 1. A read
of the 27 profiles and of the page's rows found three: Herkuml War Token on Beast Mastery's and
Marksmanship's builds, and Blade of the Unrequited in Survival's off hand; the 13 other builds
that wear the token have it at 15. He ran the three again on 2026-12-03 on Batch Sim, from files
carrying the fight options and the option block of list/Buff worth/make_batch.py, ticked as the
builds' runs of record were, stat weights included: Beast Mastery 2,475 (plus or minus 0.6),
Marksmanship 3,948 (1.6) and Survival 3,674 (1.1), whole runs of 20,000 iterations with no parts
banner, the number summary.csv's, git 4db89c4 on WoW 12.1.7.71263 (hotfix 2026-12-02), a newer
engine and game build than any record before (Open rulings). The embedded profiles are the files
sent, line for line. Two lines changed on Survival beside the level: the blade takes Dancing
Steel (4444), and the off hand a Hissing Rune, both as its Obtainable record has them; its three
Delicate Crimson Spinels are as run. The build's `consumables` shows the oil by hand, the rune
with its token. The reports' CRLF pairs (40, 64 and 42) are stored as LF. The profiles of record
are the re-runs'; the files 2459, 3902 and 3415 are gone from list/Herald. validate.js loses the
ILVL_SPLIT_OK entries of 50355 and 28572, which it refuses once the page shows a single level. No
gear line of a WotLK build is at item level 1 on the page or in a profile.

The same afternoon Fate ran Beast Mastery's and Marksmanship's old profiles unchanged on the new
build, 2,460 and 3,907: the build reads them as the old one did (Open rulings, closed). No number
of record came of it.

The three Hunter Herald lists followed that evening (18:48 to 18:50), single runs in 31 parts
(19,969 iterations) on the same build, git 4db89c4 on WoW 12.1.7.71263: Beast Mastery 2,461
(first part 2,461.6, plus or minus 3.3), Marksmanship 3,914 (3,917.3, 9.4) and Survival 3,599
(3,601.2, 6.0), from 1,878, 3,143 and 2,369 on Raidbots. They are the first lists of record on
that build. The reports' 40, 64 and 44 CRLF pairs are stored as LF. All three landed as the list,
ticked as their WotLK builds were, no Flame Cap. The runs' talents are the specs' All-Time and
Obtainable strings, which the WotLK builds already had; Beast Mastery's and Marksmanship's Herald
strings were other ones until now, so the page reads 40 distinct strings where it read 42. Beast
Mastery moved seven slots, Marksmanship four, Survival seven (a two-hander gave way to two
one-handers, 16 rows for 15). Two rings were new to the page: Dingy Wedding Band, under
Millificent Manastorm of Assault on Violet Hold in AtlasLoot's Legion table, and Arachnid Cipher
Ring, under Domina Venomblade of Plaguefall in its Shadowlands table. Beast Mastery's Herald
panel follows its run (Skullfish Soup, Superior Mana Oil) and Survival's gains the main-hand
stone; Marksmanship's was the run's already, and the three builds have had panels of their own.
Each run carries an item level 1 line and reads under its WotLK build for it (Open rulings).
Twenty-one Herald lists still carry Raidbots numbers.

Fate ran the three lists again within the half hour (19:08 to 19:13) on Batch Sim, from the files
sent with the landing: the embedded profiles are those files line for line, the option block
ticked as the first runs were, whole runs of 20,000 iterations with no parts banner, the number
summary.csv's. Beast Mastery 2,476 (2,476.1, plus or minus 0.6), Marksmanship 3,955 (3,955.1,
1.6) and Survival 3,860 (3,859.7, 1.2), where the builds' measures had put them at about 2,477,
3,955 and 3,860. They replace the runs of 18:48 as the lists' records; the files 2461, 3914 and
3599 are gone from list/Herald. One row changed on each list: the token at 15 on Beast Mastery
and Marksmanship, and on Survival the blade at 38 with Dancing Steel, its three Deadly Pyrestones
as run; Survival's Herald panel shows the oil by hand, the rune with its token. validate.js loses
the two ILVL_SPLIT_OK entries again, and no row of the page and no gear line of a profile in
list/Herald is at item level 1. Each list reads at or above its WotLK build: Marksmanship by 7,
Survival by 186, and Beast Mastery by 0.9 with 0.6 of error on each run, a tie, its list and its
build differing by a ring and by gems. The reports' CRLF pairs (40, 64 and 44) are stored as LF.

Feral, Balance and Devastation followed that night (19:59 to 20:42), single runs in 31 parts on
git 4db89c4, WoW 12.1.7.71263: Feral 3,363 (first part 3,361.7, plus or minus 6.8) and Balance
3,137 (3,137.8, 5.7) on 19,969 iterations, Devastation 3,867 (3,862.7, 9.5) on 9,969, from 2,340,
2,229 and 2,824 on Raidbots. The reports' 72, 75 and 50 CRLF pairs are stored as LF. All three
landed as the list, ticked as their WotLK builds were; Devastation has Flame Cap. The runs'
talents are the specs' All-Time and Obtainable strings, which the builds already had, so the page
reads 37 distinct strings where it read 40. Feral moved seven slots, Balance nine and Devastation
eight; Balance and Devastation give up a main hand and an off hand for a staff, 15 rows for 16.
One item was new to the page, Balance's Red Beam Cord, under Rajh of Halls of Origination in
AtlasLoot's Cataclysm table. Feral wears Blade of the Unrequited with nothing in the off hand, as
its WotLK build wears Eskhandar's Right Claw, and is named for it in ONE_HAND_ALONE_OK. Its belt
and Balance's are simmed with a socket proc beside the buckle (Open rulings, the belts).
Devastation's Herald panel takes the run's Flask of Supreme Power; Feral's and Balance's were the
runs' already, and Balance's WotLK build, which has no panel of its own, ran on that same panel.
Devastation's boots have no enchant (Open rulings). Each list reads above its WotLK build: by 610
on Feral, whose build ran with no enchant, 84 on Balance and 84 on Devastation. Eighteen Herald
lists still carry Raidbots numbers.

Fate ran Devastation's list again at 20:53 on Batch Sim, from the file sent with the landing,
Versatility (851) on the boots: 3,885, a whole run of 20,000 iterations (plus or minus 1.3), 18
over the 3,867 of the first run, whose 9,969 iterations left about 1.7 of error. It replaces that
run as the list's record; the files 3867 are gone from list/Herald and the report's 50 CRLF pairs
are stored as LF. One row changed, the boots'. Two things showed on the way. First, the rounding:
the run's mean is 3,885.47, the report's DPS cell reads 3,885.5 and summary.csv 3,885. The number
of record is summary.csv's, as for every Batch Sim run; a single run's shown number rounded the
cell instead (Devastation's Obtainable record: mean 4,087.47, cell 4,087.5, shown and filed as
4,088). rebase_list.js compared the header with the cell alone and warned here; it now reads the
sample table's mean as well and warns only when the header is neither. The six Hunter runs of
Batch Sim that day round the same either way. Second, the action list: Devastation's profile carries
its own actions, and BracketSim writes a line of its own into such a list
(actions+=/use_item,slot=trinket1,if=bracketsim_trinket_fallback.1). The file sent was the first
report's embedded profile, which already held that line, so the re-run's embedded profile holds
it twice; the second copy can never fire where the first did not, and the profile of record keeps
both, as embedded. A re-run file built from an embedded profile should drop BracketSim's line
first. Every other line is the file's.

Four more lists came on 2026-12-04 (11:40 to 11:43), single runs in 31 parts of 19,969 iterations
on a newer engine build again, git 0ffcdf6 on the same WoW 12.1.7.71263: Havoc 2,805 (first part
2,804.0, plus or minus 7.7), Devourer 4,600 (4,608.6, 8.3), Frost Death Knight 3,612 (3,600.7,
13.6) and Unholy 2,626 (2,626.6, 6.1), from 1,683, 2,943, 2,758 and 2,414 on Raidbots. The
reports' 85, 94, 44 and 60 CRLF pairs are stored as LF. All four landed as the list, ticked as
their WotLK builds were. The runs' talents are the specs' All-Time and Obtainable strings, which
the builds already had; Devourer's and Frost's Herald strings were other ones, so the page reads
35 distinct strings where it read 37. Havoc moved seven slots, Devourer nine, the Death Knights
four each. Five items were new to the page: The Bladefist, under Warchief Kargath Bladefist of
The Shattered Halls in AtlasLootClassic; Chain of a Hundred Maws and Loop of Eightfold Eyes,
under Mindflayer Kaahrj and Sael'orn of Assault on Violet Hold, and Cuffs of the Arcane Storm,
under Wrath of Azshara of Eye of Azshara, in AtlasLoot's Legion table; and Bloodied Ring of
Mytosis, which its Warlords table lists in every dungeon of that expansion and the page sources
to their shared boss loot. Havoc's off hand is The Bladefist where Vibroblade was, so its Herald
number stops being an effective one: rebase_list.js dropped rawByList.herald with the row's note,
and three effective lists remain, all Herald (Enhancement, Outlaw, Windwalker). Havoc's Herald
panel follows its run (Skullfish Soup, a weightstone on each hand), as its build's panel has
read; the other three panels were the runs' already, and Devourer's and Unholy's builds, which
have no panel of their own, ran on those. Devourer's belt is simmed with a socket proc, as on its
build (Open rulings, the belts). Both Death Knight lists lack the rune and the wrist enchant
(Open rulings, the two Death Knights). Each list reads above its WotLK build: Havoc by 56,
Devourer by 44, Frost by 133, Unholy by 69. Fourteen Herald lists still carry Raidbots numbers.

Fate ran the two Death Knight lists and the two builds again at 12:25 to 12:28 on Batch Sim, from
the files sent with the landing: 3368 on the weapon and 1885 on the wrists, nothing else changed,
the option block ticked as each run of record was. Whole runs of 20,000 iterations on git
29f34f0, WoW 12.1.7.71263, the fourth engine build in two days: Frost's list 4,059 (plus or minus
2.7) and Unholy's 2,951 (1.2), Frost's build 3,878 (2.5) and Unholy's 2,861 (1.2), the numbers
summary.csv's. They replace the runs of that morning and the builds' of 2026-11-26; the files
3612, 2626, 3479 and 2557 are gone from list/Herald, and the reports' CRLF pairs (44, 60, 42 and
58) are stored as LF. The lists' embedded profiles are the files sent line for line; the builds'
lack only the region and server lines the stored profiles carry and BracketSim does not write
back. Two rows changed on each of the four, and each gained 5 Strength on the gear. The two
enchants together are worth 447 DPS on Frost's list (12.4%), 325 on Unholy's (12.4%), 399 on
Frost's build (11.5%) and 304 on Unholy's (11.9%), where the rune alone had been put at 340 and
270 on 2026-11-26. The builds moved from WoW 12.1.5.70961 to 12.1.7.71263 in the same step, so
their gain is not the enchants' alone to the last point; the lists' is, bar the engine build.
Frost's build keeps its own panel (Darkmoon Firewater, no flask), as run. Each list reads above
its build, by 181 and 90, and under its Obtainable list. Besides Feral's WotLK build, run with no
enchant at all, no weapon or wrist row of the page lacks one.

The Warriors' lists came that night (23:33), single runs in 31 parts of 19,969 iterations on git
754d45e, the fifth engine build in three days, WoW 12.1.7.71263: Fury 4,513 (first part 4,524.0,
plus or minus 9.5) and Arms 3,073 (3,078.1, 9.1), from 3,524 and 2,221 on Raidbots. The reports'
109 and 59 CRLF pairs are stored as LF. Both landed as the list, ticked as their WotLK builds
were. Arms's talents are unchanged; Fury's Herald string becomes the one its Obtainable list and
its WotLK build carry (its All-Time list has another), so the page reads 34 distinct strings
where it read 35. Fury moved five slots and Arms seven, and no item is new to the page. Fury's
run is on its WotLK build's consumables (Haste Potion, Ghost Elixir with no flask, Skullfish
Soup, a stone on the main hand and a Howling Rune on the off hand), so the Herald panel takes
that panel; the build keeps its own. Arms's panel was the run's already. Both runs have Helm of
the Corrupted Mind at ilevel=38, as every BracketSim record that wears it. Every slot that takes
an enchant has one on both. Each list reads above its WotLK build, by 116 and 53, and under its
Obtainable list. Twelve Herald lists still carry Raidbots numbers.

Five more lists came on 2026-12-05 (17:07 to 17:13), single runs in 31 parts of 19,969 iterations
on git 754d45e, WoW 12.1.7.71263: Destruction 3,128 (first part 3,129.8, plus or minus 4.2),
Demonology 2,930 (2,927.7, 4.8), Affliction 3,573 (3,573.9, 4.6), Restoration 5,072 (5,070.7,
6.8) and Enhancement 3,031 (3,023.7, 8.9), from 2,509, 2,274, 2,848, 3,871 and 2,245 on Raidbots.
The reports' 43, 42, 50, 64 and 70 CRLF pairs are stored as LF. All five landed as the list,
ticked as their WotLK builds were; the four casters have Flame Cap. The runs' talents are the
specs' other strings; only Restoration's Herald string was another, so the page reads 33 distinct
strings where it read 34. Destruction moved nine slots, Demonology and Restoration eight,
Affliction seven and Enhancement six; the four casters give up a main hand and an off hand for a
staff, 15 rows for 16. Three items were new to the page: Chain of the Underking, under Dargrul
the Underking of Neltharion's Lair, and Band of Decaying Rubies, under Festerface of Assault on
Violet Hold, in AtlasLoot's Legion table; and Diamondglow Circle, which its Warlords table lists
in every dungeon of that expansion, sourced like Bloodied Ring of Mytosis to their shared boss
loot. Enhancement's off hand is Blackout Truncheon where Vibroblade was, so its Herald number
stops being an effective one, as Havoc's did; two effective lists remain, Outlaw's and
Windwalker's Herald. Its belt is simmed with a socket proc, as on its build (Open rulings, the
belts), and its run has no weapon buff line, as its build's and its other records'. The Herald
panels follow the runs: Destruction's food, Affliction's potion and food, Restoration's flask,
Enhancement's potion; Demonology's was the run's already, and each of the five builds has a panel
of its own. Four lists read above their WotLK builds: Destruction by 81, Affliction by 83,
Restoration by 80, Enhancement by 40. Demonology's reads 2 under its build's 2,932, where each
run of 19,969 iterations carries about 0.9 of error and the build's is of 2026-11-28, on an older
engine and game build: a tie, the list's gems, rings, second trinket, staff and food being other
than the build's. Seven Herald lists still carry Raidbots numbers: Retribution, Elemental,
Shadow, the three Rogues and Windwalker.

The last seven came on 2026-12-06 (09:42 to 09:46, Elemental at 10:37), single runs in 31 parts
of 19,969 iterations on git 754d45e, WoW 12.1.7.71263: Subtlety 2,225 (first part 2,224.7, plus
or minus 4.8), Outlaw 3,451 (3,462.2, 12.7), Shadow 4,506 (4,503.4, 5.3), Retribution 2,908
(2,908.6, 8.7), Assassination 3,793 (3,792.6, 5.5), Windwalker 3,915 (3,905.0, 10.0) and
Elemental 2,749 (2,745.6, 7.8), from 1,259, 2,140, 3,487, 2,702, 2,345, 2,693 and 2,021 on
Raidbots. The reports' 75, 119, 93, 72, 85, 113 and 68 CRLF pairs are stored as LF. All seven
landed as the list, ticked as their WotLK builds were; Elemental alone has Flame Cap. Every list
of the page is on BracketSim now, 27 specs on three lists: no number wears the re-sim tag and
rawByList is empty, Outlaw's and Windwalker's Herald numbers having been the last effective ones.
Outlaw keeps Vibroblade and Subtlety takes it; their notes give Puncture Armor 85% and 86% of the
fight from the reports, and Outlaw's notes on All-Time and Obtainable lose their mention of
Raidbots-era lists. Windwalker's off hand is Blackout Truncheon. The runs' talents are the specs'
other strings; Shadow's, Outlaw's and Windwalker's Herald strings were others, so the page reads
30 distinct strings where it read 33. Elemental moved nine slots, Subtlety nine, Shadow,
Retribution and Assassination eight, Outlaw and Windwalker seven; Shadow gives up a main hand and
an off hand for a staff. Seven items were new to the page: Wristguards of Ceaseless Regret (Trial
of the Champion, Argent Confessor Paletress), Shockwave Truncheon (Shadow Labyrinth, Murmur,
heroic) and Urn of Lost Memories (Naxxramas, The Four Horsemen) in AtlasLootClassic's tables;
Val'kyr Ascension Signet (Halls of Valor, Hyrja) and Lavadrip Pendant (Vault of the Wardens,
Ash'Golm) in AtlasLoot's Legion table; Windseal Necklace, which its Warlords table lists in every
dungeon of that expansion, sourced to their shared boss loot; and Vithrak, Gaze of the Deadman,
which the Warcraft Wiki gives to Flameweaver Koegler of heroic Scarlet Halls. Quick Ruby is a new
gem. The three Rogues' belts are simmed with a socket proc, as on their builds (Open rulings, the
belts). The Herald panels follow the runs: Outlaw's food; Assassination's Ghost Elixir, with the
flask disabled, and food; Shadow's potion and food; Retribution's Sharpening Stone where Hissing
Rune stood; Windwalker's Winterfall Firewater, with the flask disabled, its food and a
Weightstone on both weapons; Elemental's flask and food. Outlaw's WotLK build had no panel of its
own and read the list's, which was its run's; it keeps that panel as its own. Shadow's input held
BracketSim's injected trinket line twice already, so its profile holds it three times, without
effect. Six lists read above their WotLK builds: Retribution by 134, Shadow by 122, Elemental by
93, Windwalker by 90, Assassination by 67, Subtlety by 36. Outlaw's reads 44 under its build's
3,495: its off hand, Vibroblade, has no enchant_id, and Gale-Force Striking sits on the main hand
where every other Rogue record has Landslide or Mongoose there and Gale-Force on the off hand.
Subtlety ran the same two lines (Open rulings, a Herald list above its build). Every other slot
that takes an enchant has one on the seven runs.

The five re-runs came back the same morning (10:55 to 10:58, Batch Sim, whole runs of 20,000
iterations on git 754d45e, the lists as run with both weapons enchanted). Outlaw: Landslide on
Eskhandar's Right Claw and Gale-Force Striking on Vibroblade 3,614.0 (plus or minus 2.4),
Gale-Force and Landslide 3,581.5 (2.4). Subtlety: Mongoose on Heartrazor and Gale-Force on
Vibroblade 2,308.27 (0.9), Landslide and Gale-Force 2,307.87 (0.9), Gale-Force and Landslide
2,294.01 (0.9). So Gale-Force belongs on the off hand on both, by about 32 and 14, and the lists
as first run read 163 and 83 under the best of these. The two lists landed on the first of each,
3,614 and 2,308, from 3,451 and 2,225; Subtlety's Mongoose and Landslide are a tie, and the list
takes the one measured higher, which is also its WotLK build's. Profiles and reports are stored
under the new numbers; the morning's are in the history. Only the number, the two weapon rows and
the Vibroblade notes moved (Puncture Armor 84% and 85% of the fight); the stat panels are the
same, both enchants being procs. Outlaw reads 119 above its WotLK build and Subtlety 119 above
its own.

On 2026-12-04 at 17:47 BracketSim announced a change to weapon stones (Loot Finder and Best in
Slot give a weapon of the other kind the matching stone, where it had none; "with Adamantite on a
Level 30 Feral that made a staff look about 23% worse than it is"). Of the 128 stored runs 114
were older than that. Their reports were read first: every stone a profile names shows as a
temporary enchant on its weapon, none of the wrong kind, and the only weapons of physical specs
without a stone are eight off hands under a rune (Survival's five, Fury's Herald list and build,
Windwalker's WotLK build) and Enhancement's, whose imbues hold the slot. Fate had all 114 run
again on 2026-12-06 (11:23 to 12:08, Batch Sim, whole runs of 20,000 iterations on git 754d45e,
WoW 12.1.7.71263): each file the stored profile without its comments and without BracketSim's
injected trinket lines, the fight options of the lists, and the option block ticked as the stored
header. 113 are valid. The All-Time folder landed first, 47 records (patch 344): the lists read
5,559 Restoration, 5,446 Devourer, 5,417 Shadow, 5,372 Fury, 4,780 Fire, 4,609 Frost Death
Knight, 4,528 Feral, 4,387 Survival, 4,372 Windwalker, 4,363 Assassination, 4,333 Marksmanship,
4,328 Frost Mage, 4,228 Devastation, 4,142 Affliction, 4,087 Outlaw, 3,705 Destruction, 3,597
Balance, 3,433 Demonology, 3,421 Arms, 3,345 Unholy, 3,331 Retribution, 3,230 Enhancement, 3,130
Havoc, 3,047 Elemental, 2,834 Arcane, 2,680 Beast Mastery and 2,587 Subtlety. Feral is the stone
change itself: +771, the weapon line of its report 79.6 to 87.6 where it was 36 to 44 under the
same Weightstone. The losses are weapon procs reading lower than on the engines of 2026-10-23 to
2026-11-06, as the records of 2026-11-26 and later already had them: Eskhandar's Rage 44.1% from
50.9% on Outlaw, 30.0% from 44.0% on Havoc, 31.7% from 45.5% on Enhancement, 28.9% from 35.3% on
Windwalker; Puncture Armor 84.6% from 94.1% on Outlaw; Untamed Fury 90.3% from 93.9% on Fury and
79.3% from 85.6% on its With BRE build, its off-hand copy 60.1% from 85.7% on UTB + UTB;
Heartrazor's proc 27.3% from 41.3% on Survival's Heartrazor build. A point of crit and one to
three of stamina left the sheets of eight leather-wearing lists and six of their builds (Feral's
also a point of agility), the game data's. Gear, gems, enchants, talents and consumables are the
stored ones on all 47; eight weapon builds show Arcane Intellect in their buff tables where their
runs of 2026-11-01 to 2026-11-06 did not, on specs that do not use it. Fire's Nibelung build
reads 5,042.50 and files as 5,043, the half rounded up as BracketSim's summary has it. On the
page only numbers, stamps, stat panels and the four Vibroblade notes moved, and the All-Time
panels of Beast Mastery and Marksmanship gained the Superior Mana Oil line their records run.
All-Time rank: Feral 15th to 7th, Outlaw 12th to 15th.

The Obtainable folder followed, 27 lists (patch 345): 5,336 Restoration, 5,222 Devourer, 5,193
Shadow, 4,743 Fury, 4,635 Fire, 4,360 Frost Death Knight, 4,355 Feral, 4,232 Survival, 4,214
Windwalker, 4,172 Assassination, 4,169 Marksmanship, 4,157 Frost Mage, 4,095 Devastation, 4,005
Affliction, 3,916 Outlaw, 3,593 Destruction, 3,460 Balance, 3,312 Demonology, 3,265 Arms, 3,166
Unholy, 3,099 Enhancement, 3,056 Retribution, 3,027 Havoc, 2,944 Elemental, 2,731 Arcane, 2,583
Beast Mastery and 2,470 Subtlety. Feral +760 on the stone; Outlaw -160 (Eskhandar's Rage 43.9%
from 50.8%, Puncture Armor 84.6% from 94.0%), Windwalker -70 (Eskhandar's Rage 28.1% from 34.2%)
and Fury -43 (Untamed Fury 79.4% from 85.7%), their records being of 2026-11-01 and 2026-11-06.
The twelve records of 2026-11-25 and 2026-11-26 moved by 13 at most. Demonology's was a run in 31
parts and is a whole run now. Four of the old reports named a ring or a neck by the token of
Fate's input; the re-runs carry the id's name, as the stored profiles did, and the ids are the
same. Survival's Vibroblade row carries no uptime note and was left so; its panel's Hissing Rune
gained the token its All-Time panel has. Every list stays under its All-Time number and above its
Herald one.

The Herald folder closed it, 39 records (patch 346): 13 lists and 26 WotLK builds; the other 14
lists are of 2026-12-04 to 2026-12-06 and were not in the batch. Lists: Devourer 4,600, Fire
4,350, Frost Death Knight 4,057, Marksmanship 3,955, Devastation 3,884, Survival 3,859, Frost
Mage 3,752, Feral 3,683, Balance 3,136, Unholy 2,951, Havoc 2,805, Arcane 2,513 and Beast Mastery
2,477. WotLK builds: Restoration 5,000, Devourer 4,568, Fury 4,422, Fire 4,072, Marksmanship
3,948, Frost Death Knight 3,880, Windwalker 3,829, Devastation 3,792, Assassination 3,726,
Survival 3,674, Frost Mage 3,586, Affliction 3,496, Outlaw 3,495, Feral 3,138, Balance 3,053,
Destruction 3,048, Arms 3,023, Enhancement 2,993, Demonology 2,942, Unholy 2,860, Retribution
2,779, Havoc 2,751, Elemental 2,659, Beast Mastery 2,475, Arcane 2,400 and Subtlety 2,188. Feral
again is the stone: its list's Blade of the Unrequited reads 27.6 to 31.6 where it read 18 to 22
under the same Sharpening Stone (+320), its build's Eskhandar's Right Claw 40.2 to 45.2 where 21
to 26 (+385). Fury's build gains 25 and nothing else moves by more than 12; 10 records read the
same number, 26 of the 39 were runs in 31 parts and are whole runs now. Shadow's WotLK build is
the one run of the 114 that is not a record: mksimc.py ticked Power Infusion in a header whenever
the report's buff table showed it, which on a priest is its own cast; the headers of Shadow's
Herald list and WotLK build said [x] for runs with 15% uptime, the batch file copied the tick,
and the re-run carried an external Power Infusion (30%, 4,574). mksimc.py now ticks the box on a
priest only above its own cast's uptime, the two headers read [ ], and the build keeps 4,384.
With this every record but that one is a run of 2026-12-04 to 2026-12-06 on git 754d45e. The
re-runs also re-read the rule of 2026-12-05 (Open rulings, a Herald list above its build).

Shadow's WotLK build came back at 12:28 (patch 347): 4,355.71 (plus or minus 0.9), a whole run of
20,000 iterations on git 754d45e with the Power Infusion box off and the priest's own cast up 15%
of the fight, against the 4,384 of 2026-11-30 (31 parts, first part 4,386.9). The profile is the
stored one line for line, BracketSim's injected trinket lines apart (four in the stored profile,
two in the run's, Mark of Norgannon's first in both), and the buff tables are the same; Void
Volley is up 18.5% of the fight where 19.7%, and haste weighs 10.59 where 7.99. It is the one
Shadow record that reads lower on this engine, by 28; the list (4,506) is 150 above it. All 128
records are now runs of 2026-12-04 to 2026-12-06 on git 754d45e, WoW 12.1.7.71263.

Demonology's Herald list followed (patch 348), which closes the rule of 2026-12-05 (Open rulings, a
Herald list above its build). Two Batch Sim sets, every run whole, 20,000 iterations on git 754d45e.
The first (12:14 to 12:20) was the build's profile with a trinket from after WotLK in Dying Curse's
place, each written at item level 33: Fearwurm Relic (84070) 3,091.82, Fearwurm Relic with Maizer
Leaf (81830) in the Pendant's place 3,090.97, Moonstone Luck Token (113160) 2,963.75, Empowered
Shark's Tooth (159765) 2,948.11, and a control, 2,941.41. They were the leaders of a local screen
(SimulationCraft 97d8498, the same game build, with stand-ins for BracketSim's flask, potion, drums
and Flame Cap and a local model of Pendant of the Violet Eye; an instrument, never a number of
record): every later piece the other lists wear, swapped into the build one slot at a time, read
under the build's piece, and of 2,550 trinkets from after WotLK only these read above Dying Curse.
None of the first set was landed. Wowhead marks Fearwurm Relic, Maizer Leaf and Lucky Springtail
Foot as not available to players; they belong to a family of Pandaria uncommon trinkets whose procs
are flat in the game data (189.66 haste for 20 seconds on Fearwurm Relic), and the others of the
family were not looked up one by one. Moonstone Luck Token, a reward of the Draenor quest Forbidden
Love, is flagged Alliance-only, and the list is an orc's. Empowered Shark's Tooth, the reward of
Beneath the Waves in Zuldazar (quest 48026) and flagged Horde-only, had been written at the wrong
level: 33 is a rare item's level at 30, and it is uncommon (Standing rulings, Items are explicit).
The second set (13:17 to 13:22) ran it at 30 and at 36 with a control: 2,944.15 (plus or minus 0.8),
2,961.45 (0.9) and 2,941.17. The list takes the run at 30: 2,944, from the 2,930 of 2026-12-05. Its
record is the build's but for trinket 1 and the actor's name (Open rulings), with the build's gems,
enchants, talents and consumables, and the report's profile is the file that ran, BracketSim's
injected trinket line apart. At 30 the trinket has 7 Intellect and its proc, Shark's Bite, is 43.37
critical strike, up 51.6% of the fight (45.21 at 33; 47.28 and 8 Intellect at 36); Dying Curse was 9
critical strike and 72.35 spell power, up 20.2%. The build read 2,941.77 (its record, 11:32),
2,941.41 and 2,941.17 on the day, so the list is 2.4 to 3.0 above it with 0.8 of error on each run,
2 on the page. On the page the list's 15 rows are the build's but Trinket 1, the page's first quest
reward and first uncommon row; the Herald Consumables panel takes Skullfish Soup, as the run has it
and as the build's own panel does; gamedata.json gains the item, rebuilt at the commit on file.
validate.js holds the rule from this landing on. All 128 records remain runs of 2026-12-04 to
2026-12-06 on git 754d45e.

Feral's weapons followed (runs of 13:02 to 13:13, patch 349): 48 Batch Sim files, whole runs of
20,000 iterations, each of Feral's four records as stored with one main hand of the pool the
repository knows (15 weapons a druid can wield), the stone of its kind (Weightstone on staves,
maces and fist weapons, Sharpening Stone on daggers and polearms), the record's gem in every
socket of the weapon, Superior Impact (1896) on a two-hander and Gale-Force Striking (5950) on a
one-hander, none on the WotLK build, which runs no enchant. All-Time, 15 files: The Jackhammer
4,892 (4,891.6, plus or minus 2.5), control Distant Land 4,530, Bloodfall 4,496, Black Ice 4,361,
Eskhandar's Right Claw 4,196, Greatstaff of the Nexus 4,140, The Bladefist 4,139, Rod of the
Blazing Light 4,138, Hand of the Deceiver 4,133, Blackout Truncheon 4,130, Blade of the
Unrequited 4,075, Heartrazor 4,070, Heartpierce 4,061, Claw of the Watcher 4,046, The Night Blade
4,016. Obtainable, 13: control Distant Land 4,357, Bloodfall 4,327, Black Ice 4,194, Eskhandar's
Right Claw 4,028, then 3,979 to 3,850. Herald, 10: Black Ice 3,962 (3,962.01, 1.4), Eskhandar's
Right Claw 3,788, Rod of the Blazing Light 3,755, Greatstaff of the Nexus 3,744, The Bladefist
3,736, Blackout Truncheon 3,727, Heartrazor 3,683, control Blade of the Unrequited 3,683, Claw of
the Watcher 3,655, The Night Blade 3,630. WotLK build, 10: control Eskhandar's Right Claw 3,138,
Black Ice 3,128, The Bladefist 3,082, Blackout Truncheon 3,049, then 3,015 to 2,935, the two
staves last. The four controls read their records within 2. The weapon line of a report gives
what the stone does: The Jackhammer 75.6 to 80.6, Black Ice 72.6 to 86.6 and Distant Land 79.6 to
87.6 at 3.6 speed, against 40.2 to 45.2 on Eskhandar's Right Claw at 2.6; The Jackhammer leads on
its haste proc, up 51% of the fight. The All-Time and Herald lists landed on their winners, 4,892
and 3,962, from 4,528 and 3,683: only the main-hand row, the number, the stamp and the stat panel
move, and both keep their stone's kind (Weightstone, Sharpening Stone). Black Ice is new to
gamedata.json and takes the source the Raidbots-era Herald lists gave it, The Eye of Eternity,
Malygos; its line was written by id and level, and Bloodfall's (50727) on the model of Distant
Land's (bonus 9051, level 47), which the report took. With a two-hander on Feral's Herald list
the exception druid/herald leaves ONE_HAND_ALONE_OK; the WotLK build's stays. Not run: The
Jackhammer and Heartpierce on Obtainable, Herald and the WotLK build, no list of those wearing
them; any enchant but the two; any weapon the repository has no line for. Feral's Herald list now
reads 824 above its WotLK build, which without enchants ranks its weapons by another measure than
the lists do. All-Time rank: Feral 7th to 5th; Herald: 13th to 7th.

Buff worth was measured again the same afternoon (14:02 to 15:31, patch 350): 1,976 Batch Sim
files, whole runs of 20,000 iterations on git 754d45e, written by list/Buff
worth/make_batch_all.py from the 128 records as stored (the 27 specs on three lists, 20 All-Time
builds, 27 Herald WotLK builds). Legs: baseline; no Skyfury, no Mark of the Wild, no Battle Shout
or no Arcane Intellect by the spec's main stat, no Drums of Fury; no Flame Cap on the 32 records
that run it; no Potion, no Flask (no Elixir on 7), no Food, no Weapon Buff (122, Enhancement
having none) and no Consumables; bare, everything off together; with Power Infusion, and for the
six specs whose rotation line never fires at 30 a second file with the line out (30 files); the
three armor scenarios. The spec's own cast is forced off as in November (SimC's override, and a
mage's precombat line). Each file's option block is ticked as the stored header, so the All-Time
and Obtainable records of October and November run with the boxes their headers show. The results
zip was 687 MB and came in four parts; the numbers are summary.csv's. Every run was read against
its file: all 1,976 are whole runs on the engine of record with no notice, each report's mean is
the summary's number, every stone a file names shows on its weapon (no file lost one this time),
and each report's buff tables differ from its baseline's by what the leg switches and nothing
else (Arcane's familiar goes with Arcane Intellect; the bleeding state stays where the spec's own
bleeds hold it). The baselines read their records: 59 the same number, 126 within 3, Fury's With
BRE build 4 under and Windwalker's WotLK build 7 under. A cell is the baseline minus the leg, or
the leg minus the baseline for Power Infusion and armor; its percentage is of the number of
record; Hunter's Mark is computed as before. 1,946 rows replace 945: 62 records had a panel and
66 have their first (12 Obtainable lists, 27 Herald lists, 27 WotLK builds). Of the 945 old cells
931 are within half a point. The others: Feral's stone, 875 (17.9%) on All-Time and 761 (17.5%)
on Obtainable where 227 (6.0% and 6.3%), with its Consumables and Total rows, the engine's new
reading of stones; three own-cast cells that November read high and that now sit where the buff
sits for every other spec, Battle Shout on Fury (259, 4.8%, from 348) and Arms (165, 4.8%, from
355) and Mark of the Wild on Feral (141, 2.9%, from 329), their legs' buff tables showing the one
buff gone and no more; Outlaw's Annihilator rows (310 and 298 alone, 7.6%, from 5.8% and 5.9%),
Puncture Armor being up 85% of the fight where it was 94%; and Feral's Skyfury, 9.3% from 8.7%.
Ranges on the 128 records: Total 18.2% to 40.2% (Feral's WotLK build), a weapon stone 5.3% to
20.7%, an oil 1.6% to 10.8%, Skyfury 0 (Restoration, its own) to 14.7%, Mark of the Wild 2.4% to
3.0%, Battle Shout 4.5% to 4.9%, Arcane Intellect 2.3% to 6.4%, Bloodlust 1.3% to 3.8%, Flame Cap
0.2% to 2.5%, Power Infusion 2.2% to 7.4%, the armor pair up to 33.6% (Windwalker's WotLK build)
and nothing on casters. Seven Herald records have an Elixir row (Fury's list and build,
Assassination's and Windwalker's lists, the WotLK builds of Frost Death Knight, Feral and
Marksmanship). The weapon row keeps its two names, Sharpening Stone for any stone or rune and
Weapon Oil for an oil, which the all-specs charts read. The page's code is unchanged but for a
comment; the panel and the charts already read rows from any list.

Feral's follow-up batch came back that evening (runs of 16:25 to 16:26, patch 351): 17 Batch Sim
files, whole runs of 20,000 iterations on git 754d45e with no notice, each report's profile the
file that was sent, BracketSim's injected trinket lines apart. A, the weapon enchant on each
list's weapon of record, twelve files: Superior Impact (1896), the enchant of record, stays first
on all three. All-Time, The Jackhammer at 4,892: Gale-Force Striking 4,757 (4,757.35, plus or
minus 2.4), Dancing Steel 4,722, Mongoose 4,703, Landslide 4,689. Obtainable, Distant Land at
4,355: 4,230, 4,208, 4,186, 4,174 in the same order. Herald, Black Ice at 3,962: 3,834, 3,820,
3,795, 3,784. The weapon line of the reports shows why: Superior Impact is 14.4 weapon damage
(The Jackhammer 61.2 to 66.2 without it, 75.6 to 80.6 with), and weapon damage is the first stat
weight on every run, 52 to 73 DPS a point; Gale-Force Striking is up 43% of the fight, Dancing
Steel 44%, Landslide 28 to 31%. B, The Jackhammer with a Weightstone where no list wears it,
three files: Obtainable 4,713 (4,713.18, 2.4) against Distant Land's 4,355, Herald 4,444
(4,444.28, 2.3) against Black Ice's 3,962, both with Superior Impact, and the WotLK build as it
was, with no enchant, 3,647 (3,647.11, 2.3) against 3,138; its haste proc is up 51% of the fight
on the lists and 47% on the build. None of the three landed: The Jackhammer (Uldaman, trash) is
on the page's All-Time lists only, Fury's and Feral's, and Fury's Obtainable and Herald lists and
its WotLK build do without it. C, the WotLK build with the enchant the Herald list has on each of
ten slots (neck Mark of the Claw, shoulders Lesser Inscription of the Axe, back Minor Power,
chest Waking Stats, wrists Greater Assault, hands Major Agility, legs Primal Leg Reinforcements,
feet Greater Agility, two Accords of Haste), two files: Black Ice with Superior Impact and a
Sharpening Stone 3,694 (3,694.31, 1.3), Eskhandar's Right Claw with Gale-Force Striking and a
Weightstone 3,621 (3,621.25, 1.6). The build landed on the first, 3,694 from 3,138: eleven rows
gain what the run has (ten enchants and the main hand), the number, the stamp and the stat panel
move (Agility 211 to 242), the Consumables panel takes the Sharpening Stone, and the rest of the
build is what it was (Winterfall Firewater, no flask). Black Ice is a WotLK item (40497, The Eye
of Eternity), so the build's rule holds, and the list reads 268 above the build where it read
824. With a two-hander on the build ONE_HAND_ALONE_OK is empty. The build's Buff worth rows were
those of the 3,138 record (Total 40.2%, the highest of the 128) and were removed with it: 127
records have a panel, 1,931 rows, and the Total now runs from 18.2% to 37.8% (Feral's Herald
list). Fifteen files for the new record, cut by make_batch_all.py from this tree, went to Fate
with the landing. Not run: The Jackhammer on the WotLK build with enchants; any enchant but the
five.

The build's Buff worth came back within the hour (runs of 16:35, patch 352): the 15 files, whole
runs of 20,000 iterations on git 754d45e with no notice, each report's profile the file that was
sent (the override that forces Mark of the Wild off is a sim option and is not in a report's
profile; both runs that carry it show the buff gone), each mean the summary's number, the stone
on the weapon wherever the file names it, and each report's buff tables differing from the
baseline's by what the leg switches. The baseline reads 3,695 (3,695.05, plus or minus 1.3) on a
record of 3,694. Rows, of 3,694: Total 1,343 (36.4%), Consumables 760 (20.6%), Potion 20, Elixir
58, Food 42, Sharpening Stone 637 (17.2%), Hunter's Mark 108 computed, Skyfury 316 (8.6%), Mark
of the Wild 105 (2.8%, own cast), Battle Shout 175 (4.7%), Bloodlust 94 (2.5%), Power Infusion
154 (4.2%), armor pair 979 (26.5%), Annihilator 765 (20.7%), Phantom Blade 131 (3.5%). The stone
is 637 on Black Ice where it was 648 on the claw without enchants, 20.7% of that smaller number;
with ten enchants on, every measured share but the armor's is a little lower. 128 records have a
panel, 1,946 rows, and the Total runs from 18.2% to 37.8%. The summary sits in list/Buff worth
beside the batch's, whose 15 rows for this build are those of the 3,138 record.

Frost Death Knight's All-Time record was run again on 2026-12-07 with its neck at item level 33
(runs of 19:03 to 19:07, patch 363; M7 of the site pass, Open rulings). The neck's line, as
Asimiir's export gave it, carried bonus 13642 in place of 7978 and no ilevel=, and the engine ran it
at 30; the record of 2026-12-06 was still that run, and ILVL_SPLIT_OK had named it since 2026-10-28.
Sixteen Batch Sim files went to Fate with patches 354 to 362: the stored record with ilevel=33 on
the line and nothing else, ticked as its header with stat weights on, and the 15 legs list/Buff
worth/make_batch_all.py writes for it, cut from a copy of the tree with the line changed. All
sixteen came back as whole runs of 20,000 iterations with no notice, on git d57cd60 (WoW
12.1.7.71263, hotfix 2026-12-02), each report's profile the file that was sent (region= and server=
are not written back into a report's profile), each mean the summary's number, the stone on the
weapon wherever the file names it (13 of 16), and each report's buff tables differing from the
baseline's by what the leg switches. The record reads 4,629 (4,628.73, plus or minus 3.1) from 4,609
(4,609.34): its gear table shows the neck at 33 with +7 Haste and +15 Mastery where it showed 30
with +6 and +14, and no other line differs; the stat panel moves by those two points (haste 20.58%
from 20.36%, mastery 65.33% from 64.93%); the weights read Wdps 75.27 > Str 14.97 > AP 12.63 >
Mastery 9.52 > Haste 7.98 > Vers 7.41 > Crit 5.98. Eight leaves of the dataset move with the record
(the number twice, the stamp, four of the stat panel, the neck's level) and no other row; Frost
stays 7th of 27 on All-Time. The profile of record is the stored one with nine lines changed (five
of the header, the neck, three of the gear summary), and the same text is the header followed by the
report's own profile with region= and server= put back; the report's 32 CRLF pairs and the summary's
17 are stored as LF. The legs' baseline reads 4,624 (4,624.14, plus or minus 3.1), 5 under the
record it repeats, the widest gap of the 128 after Windwalker's WotLK build (7 under). Rows, of
4,629: Total 1,204 (26.0%), Consumables 461 (10.0%), Potion 24, Flask 87, Food 68, Sharpening Stone
272 (5.9%), Hunter's Mark 135 computed, Skyfury 309 (6.7%), Mark of the Wild 127 (2.7%), Battle
Shout 219 (4.7%), Bloodlust 94 (2.0%), Power Infusion 152 (3.3%), armor pair 248 (5.4%), Annihilator
191 (4.1%), Phantom Blade 34 (0.7%); 22 leaves, and no cell moves by more than 9 DPS or 0.2 of a
point. A cell is the difference of two runs whose error is about 3 each, and this baseline is 4.6
under its record, so the moves say nothing of the neck: the cells that fell while the list rose
(Potion, Flask, Food, the stone, Skyfury, Mark of the Wild, by 3 to 4) and the armor pair's 9 are of
that size. The rule is the batch's and is kept: a cell is the baseline minus the leg, its percentage
of the number of record. All 1,946 rows of the page come out of the three stored summaries by it.
The summary of the 16 runs sits in list/Buff worth beside the batch's, whose 15 rows for this record
are the 4,609 run's; run on this tree, make_batch_all.py writes the 15 legs as they were run, their
second comment line apart. The Buff worth view still dates its rows 6 December
(CONFIG.buffWorthDate), the day of the 127 other panels. 127 records are runs of 2026-12-04 to
2026-12-06 on git 754d45e and this one a run of 2026-12-07 on d57cd60 (Open rulings).

Fate ran every record again on 2026-12-07, the evening patch 363 left Frost Death Knight's All-Time
record alone on git d57cd60 ("generate a batch to sim for every spec and every builds"). 128 Batch
Sim files went to him at 19:42, one a record, cut from the tree of patch 363: the baseline leg
list/Buff worth/make_batch_all.py writes for the record (the stored profile without its comments and
without BracketSim's injected trinket lines, the fight options of the lists, the option block ticked
as the stored header), with the stored actor's name back and stat weights on, as the record's file
of patch 363 was made. Fourteen gear lines of eleven records carried no ilevel= (lint_profiles.js
warns of them since patch 362) and went out with ilevel=33 written after bonus_id=: each stored
report shows the item at 33, and every stored run of the same line with the level written, 1 to 21
of them by item, reads the same stats. The runs came back at 20:41 (19:49 to 20:41): 128 whole runs
of 20,000 iterations with no notice, on git d57cd60 (WoW 12.1.7.71263, hotfix 2026-12-02). Each was
read against its file and its stored record. The report's own profile is the file that was sent
(region= and server= are not written back, and BracketSim's injected trinket lines are its own), its
mean is the summary's number, its gear table is the stored report's item for item, level for level
and stat for stat, its constant buffs, Drums, Flame Cap, stat table and talents are the stored
report's, and the stone or oil is on every weapon the file names. Two runs fail the last. Survival's
All-Time record lost its main-hand stone (the report's profile reads
temporary_enchant=off_hand:hissing_rune_3; Vibroblade 7 to 15 where 19 to 27, 96 crit where 100;
4,048) and Outlaw's Blackout Truncheon build its off-hand stone
(temporary_enchant=main_hand:adamantite_weightstone; Blackout Truncheon 9 to 13 where 21 to 25, 66
crit where 70; 3,651). It is the flake Batch Sim showed in November (list/Buff worth/README.md),
again on Survival's All-Time file. Both runs are void. The two files went back at 20:50, two copies
each, with the 15 legs of Feral's All-Time Buff worth batch, and ran at 20:52 to 20:57: 19 whole
runs on the same build, every stone on, each report's profile the file that was sent, each leg's
buff tables differing from the baseline's by what the leg switches. Survival reads 4,387 (4,387.27,
plus or minus 1.9) and 4,385 (4,384.89), Outlaw's build 3,722 (3,722.46, 2.3) and 3,724 (3,723.94):
the first run of each is the record, and both numbers are those of 2026-12-06. Frost Death Knight's
record ran as the control, on the file of patch 363: 4,629 (4,628.54, 3.1) where its record is
4,628.73, and the record stays the run of 19:03.

Of the 127 records run again, 126 read within 4 DPS of their number on 754d45e: 52 the same, 105
within 1, 122 within 2. Feral's All-Time record is the one that moved, 4,615 (4,615.18, plus or
minus 2.4) from 4,892 (4,891.60). Its report shows The Jackhammer with the Weightstone on (75.6 to
80.6, as stored) and the same sheet (243 Agility, 134 haste, 107 crit); of its buffs only the
weapon's haste proc moves, 7.8 starts and 4.7 refreshes a fight where 10.1 and 12.5, up 32.70% where
51.06% (Mark of the Claw 28.96% where 28.93%, Dragonspine Flurry 29.42% where 29.99%). The weights
follow: Wdps 67.21 > Agi 11.83 > AP 11.21 > Crit 7.61 > Vers 7.54 > Haste 6.63 > Mastery 4.35, where
Wdps 71.24 > Agi 12.54 > AP 11.88 > Crit 8.24 > Vers 8.00 > Haste 6.19 > Mastery 4.61. Over the 128
pairs of reports, the control's included, 1,574 buff and debuff rows have an uptime in both: none
moves by a point but this one and, on the same record, Sabertooth on the target (41.95% where
44.20%). Fury's Jackhammer, in the off hand, is up 81.16% where 81.30%. What follows from it is an
open ruling (BracketSim's build of 2026-12-07).

The All-Time folder landed first (patch 364): 26 lists and 20 builds, every record but Frost Death
Knight's. Lists: 5,560 Restoration, 5,444 Devourer, 5,417 Shadow, 5,370 Fury, 4,780 Fire, 4,615
Feral, 4,387 Survival, 4,371 Windwalker, 4,363 Assassination, 4,333 Marksmanship, 4,327 Frost Mage,
4,230 Devastation, 4,141 Affliction, 4,085 Outlaw, 3,705 Destruction, 3,596 Balance, 3,433
Demonology, 3,419 Arms, 3,345 Unholy, 3,332 Retribution, 3,231 Enhancement, 3,130 Havoc, 3,047
Elemental, 2,833 Arcane, 2,680 Beast Mastery and 2,589 Subtlety. Eleven read the same number, five
rise by 1 or 2 and nine lose 1 or 2. Builds: seven the same, eight up by 1 or 2, five down by 3 at
most (Outlaw's Night Blade 3,753 from 3,756); Enhancement's Blackout Truncheon build reads 3,148,
the number of its Hand of the Deceiver build. All-Time rank: Feral 5th to 7th, behind Fire and Frost
Death Knight. Gear, gems, enchants, talents, consumables and stat panels are the stored ones on all
46; only numbers and stamps move on the page, 89 leaves. Ten of the fourteen gear lines are in this
folder (Fury's two rings, Retribution's neck and second ring, the first trinket of Balance,
Affliction and Devastation, the first ring of Outlaw's three builds), and the linter's warnings fall
from 14 to 4. A report's CRLF pairs are stored as LF, 2,906 over the 46. Feral's Buff worth panel is
its 15 new legs' (baseline 4,616 on a record of 4,615). Rows, of 4,615: Total 1,743 (37.8%),
Consumables 985 (21.3%), Potion 25, Flask 75, Food 55, Sharpening Stone 826 (17.9%), Hunter's Mark
134 computed, Skyfury 441 (9.6%), Mark of the Wild 133 (2.9%, own cast), Battle Shout 215 (4.7%),
Bloodlust 127 (2.8%), Power Infusion 199 (4.3%), armor pair 1,235 (26.8%), Annihilator 962 (20.8%),
Phantom Blade 164 (3.6%). The shares are those of the 4,892 record to 0.3 of a point. On the other
All-Time panels a cell is what the batch of 2026-12-06 measured and its percentage is of the new
number of record, which moves 15 of them by a tenth of a point. The summary of the 19 runs sits in
list/Buff worth; 128 records have a panel, 1,946 rows, and the Buff worth view still dates its rows
6 December (CONFIG.buffWorthDate), the day of 126 panels. After this patch 47 records are runs of
2026-12-07 on git d57cd60 and the 81 of the Obtainable and Herald folders are on 754d45e.

The Obtainable folder followed (patch 365): the 27 lists, runs of 20:22 to 20:41 in the same batch.
Lists: 5,337 Restoration, 5,220 Devourer, 5,192 Shadow, 4,743 Fury, 4,634 Fire, 4,361 Frost Death
Knight, 4,356 Feral, 4,231 Survival, 4,212 Windwalker, 4,172 Assassination, 4,169 Marksmanship,
4,157 Frost Mage, 4,094 Devastation, 4,005 Affliction, 3,915 Outlaw, 3,592 Destruction, 3,461
Balance, 3,313 Demonology, 3,265 Arms, 3,166 Unholy, 3,099 Enhancement, 3,056 Retribution, 3,028
Havoc, 2,944 Elemental, 2,731 Arcane, 2,583 Beast Mastery and 2,468 Subtlety. Twelve read the same
number, six gain 1 and nine lose 1 or 2 (Devourer, Windwalker and Subtlety lose 2). Gear, gems,
enchants, talents, consumables and stat panels are the stored ones on all 27; on the page 42 leaves
of numbers and stamps move, and four Buff worth percentages follow their list's number by a tenth of
a point. The four other gear lines without a level are in this folder (Outlaw's off hand,
Devastation's first trinket, Marksmanship's shoulders and legs), and the linter reads the 128
profiles with no warning. 1,728 CRLF pairs are stored as LF over the 27 reports. Every list stays
under its All-Time number and above its Herald one. After this patch 74 records are runs of
2026-12-07 on git d57cd60 and the 54 of the Herald folder are on 754d45e.

The Herald folder closed it (patch 366): 27 lists and 27 WotLK builds, runs of 20:04 to 20:35 in the
same batch. Lists: 5,073 Restoration, 4,599 Devourer, 4,513 Fury, 4,505 Shadow, 4,351 Fire, 4,058
Frost Death Knight, 3,961 Feral, 3,955 Marksmanship, 3,918 Windwalker, 3,885 Devastation, 3,859
Survival, 3,793 Assassination, 3,751 Frost Mage, 3,616 Outlaw, 3,573 Affliction, 3,136 Balance,
3,127 Destruction, 3,072 Arms, 3,031 Enhancement, 2,951 Unholy, 2,945 Demonology, 2,907 Retribution,
2,803 Havoc, 2,748 Elemental, 2,514 Arcane, 2,477 Beast Mastery and 2,309 Subtlety. WotLK builds:
5,000 Restoration, 4,565 Devourer, 4,421 Fury, 4,356 Shadow, 4,072 Fire, 3,948 Marksmanship, 3,878
Frost Death Knight, 3,825 Windwalker, 3,792 Devastation, 3,727 Assassination, 3,695 Feral, 3,675
Survival, 3,586 Frost Mage, 3,497 Affliction, 3,494 Outlaw, 3,053 Balance, 3,048 Destruction, 3,023
Arms, 2,994 Enhancement, 2,941 Demonology, 2,860 Unholy, 2,779 Retribution, 2,749 Havoc, 2,658
Elemental, 2,476 Beast Mastery, 2,400 Arcane and 2,188 Subtlety. Nine lists read the same number,
nine rise by 1 to 3 (Windwalker 3,918 from 3,915) and nine lose 1 or 2; thirteen builds read the
same, six gain 1 and eight lose 1 to 4 (Windwalker 3,825 from 3,829, Devourer 4,565 from 4,568).
Eleven lists were runs in 31 parts whose stored report was the first part alone, 646 iterations
(Fury and Arms of 2026-12-04, the three Shamans and two Warlocks of 2026-12-05 and 2026-12-06,
Retribution, Shadow, Assassination and Windwalker of 2026-12-06): their reports are whole runs now,
their headers give one result line, and their stat weights are the whole run's. Every list reads
above its WotLK build, as validate.js holds: Beast Mastery by 1 (2,477 and 2,476, each a whole run
with an error of 1 or less), Demonology by 4 (2,945 and 2,941), Marksmanship by 7 and the 24 others
by 34 (Devourer) to 279 (Fire). Subtlety's WotLK build files as 2,188, the summary's number: its
report prints the mean as 2,188.50, and rebase_list.js, which warned of a header under its report,
now takes a mean printed at a half on either side (Fire's Nibelung build was 5,042.50, filed as
5,043, on 2026-12-06). Gear, gems, enchants, talents, consumables and stat panels are the stored
ones on all 54; Shadow's list carried BracketSim's injected trinket line three times in its stored
profile and carries it once. On the page 86 leaves of numbers and stamps move; 23 Buff worth leaves
follow their record's number (21 percentages by a tenth of a point, Hunter's Mark 89 from 90 on
Arms's list and 111 from 112 on Windwalker's WotLK build); and Outlaw's Vibroblade note says 85%
where it said 84%, Puncture Armor being on the target 84.51% of the fight in the new report where
84.45% (the eight other Vibroblade notes hold: Survival 71%, Outlaw 85% and 85%, Subtlety 87%, 86%
and 85%, Enhancement 82% and 82%). 3,730 CRLF pairs are stored as LF over the 54 reports. With this
the 128 records are runs of 2026-12-07 on git d57cd60 (WoW 12.1.7.71263, hotfix 2026-12-02): Frost
Death Knight's All-Time record of 19:03, 125 of the batch of 19:49 to 20:41, and Survival's All-Time
record and Outlaw's Blackout Truncheon build of 20:55 and 20:57. 126 Buff worth panels are the
batch's of 2026-12-06 on 754d45e, with their percentages of today's numbers, and two are of
2026-12-07 on d57cd60 (Frost Death Knight's and Feral's All-Time).

A control followed the same evening (patch 367), on the open ruling's second point. One Batch Sim
file went to Fate at 21:17: Feral's All-Time record as stored, with the main-hand line of the list
before 2026-12-06 (Distant Land 50695 at 47, three Delicate Crimson Spinels, Superior Impact 1896)
under the record's Weightstone, so the file is the record's of 19:42 but for that line and two lines
of comment. It ran at 21:59: a whole run of 20,000 iterations on git d57cd60 with no notice, the
report's profile the file that was sent, its gear table the record's but the main hand (Distant Land
79.6 to 87.6 at 3.6 with the stone on, as on 2026-12-06), its buff tables the record's without The
Jackhammer's haste proc. It reads 4,529 (4,529.27, plus or minus 1.6), with Wdps 61.77 > Agi 10.96 >
AP 10.38 > Vers 7.40 > Crit 7.36 > Haste 7.24 > Mastery 4.29. The same profile, under the actor's
name Promoting, was the list's record of 2026-12-06 on 754d45e (run of 11:55): 4,528 (4,527.59,
1.6), with Wdps 61.74 > Agi 10.95 > AP 10.38 > Crit 7.45 > Vers 7.40 > Haste 7.31 > Mastery 4.29,
and it read 4,530 as the control of that day's weapon runs. Between that record's report and this
one the gear table, the stat table (259 Agility, 117 crit, 144 haste) and the buff tables are the
same, and the 12 buffs and debuffs with an uptime agree to a tenth of a point (Mark of the Claw
28.97% where 28.87%, Sabertooth 39.10% where 39.09%). So the build reads Feral as the one before it
did when The Jackhammer is not worn, and The Jackhammer's 4,615 (4,615.18, 2.4) leads Distant Land
by 86 on runs of one build, where it led by 362 (4,892 and 4,530). Nothing on the page changes: the
list wears The Jackhammer and its row carries no figure. The report is in Fate's results zip of
22:00 and is not stored.

The Buff worth board was measured again that night (patch 368), asked by Fate at 23:26 ("a batch to
resim all the consummables and all the buffs for every build and spec"). The batch is the batch of
2026-12-06 written again by list/Buff worth/make_batch_all.py on the tree of patch 367: 1,976 files
for the 128 records, the same legs under the same file names, 14 to 17 a record. One thing is new: a
file carries the character of its class (Standing rulings, Characters), where the batch of
2026-12-06 named its actor after the entry. It went to Fate at 23:32, checked by a script written
apart from the generator (each file's profile is its stored record's with the leg's one change, its
option block the stored header's but for the leg; 20 injected defects, 20 found) and against the
same batch written earlier that evening on the tree of patch 363, the 14 item levels of patches 364
and 365 written in: 1,976 files met, differing in the actor line (1,976), the comment that names a
record whose number had changed (1,165) and server= (401).

It ran from 23:45 on 2026-12-07 to 01:10 on 2026-12-08. The results zip was 655 MB and came in four
parts, as on 2026-12-06; the numbers are summary.csv's. Every run was read against its file: all
1,976 are whole runs of 20,000 iterations on git d57cd60 (WoW 12.1.7.71263, hotfix build 2026-12-02)
with no notice, and each report's mean is the summary's number. The profile a report prints is the
file that was sent, but for the override line of an own cast, which 98 reports do not print back and
whose buff is gone from their tables. Each gear table is its stored record's but for the weapon
buffs: 252 weapon lines read without their stone by the leg's own doing (no Weapon Buff, no
Consumables, bare), every one 12 damage under its stored line (43.2 on Feral's four records, 12 at
3.6 speed), and ten runs lost a buff their file names. Each report's buff tables differ from its
baseline's by what the leg switches and nothing else: Arcane's familiar goes with Arcane Intellect
(5 files), a class's own bleed shows on the target once a bare run unticks the Bleeding box (22),
and a demon hunter's own Chaos Brand stays through Devourer's bare runs (4).

The ten void runs are Batch Sim's flake of the earlier batches: Survival's All-Time record and its
Heartrazor build on baseline, no Battle Shout, no Drums of Fury and no Mark of the Wild (the
record's files ran with the off-hand rune alone, the build's with neither buff; their no Skyfury
files, run in the same seconds, kept both), and the baselines of Havoc's Herald list and WotLK build
(the off-hand Weightstone). They read 66 to 489 under their runs of record. The ten files went back
to Fate at 01:42, two copies each, and ran at 01:44: all twenty are whole runs with their buffs on,
the second copy within 2 DPS of the first, and the first copy of each is the row of record. So four
panels read their baseline from the second summary, and Survival's two read three more legs from it.

The baselines read their records: 54 the same number, 103 within 1, 127 within 3, and Windwalker's
All-Time 6 under (4,365 for 4,371). Leg for leg the batch reads as the board before it did (the
batch of 2026-12-06 on 754d45e, with the legs run since for Feral's WotLK build, Frost Death
Knight's All-Time and Feral's All-Time): of the 1,976 files 714 read the same number, 1,860 within 2
and 1,975 within 10, and Windwalker's All-Time no Consumables reads 12 under (3,792 where 3,804).
The four Windwalker entries scatter by 4 to 5 DPS leg for leg where no other scatters by more than
2.4 (the median entry by 1.0).

A cell is the baseline minus the leg, or the leg minus the baseline for Power Infusion and armor,
the file with the rotation's line out being the Power Infusion leg where there is one; its
percentage is of the number of record; Hunter's Mark is computed. All 128 panels take the batch's
cells. Of 1,946 rows, 619 keep their DPS, 1,295 move by 1 to 5, 28 by 6 to 10 and four by 12 to 14:
Battle Shout, Sharpening Stone and Mark of the Wild on Windwalker's WotLK build (188 from 174, 375
from 362, 114 from 102) and Armor: Annihilator on its All-Time list (1,155 from 1,143). 599
percentages move, 563 by a tenth of a point, 30 by two and six by three or four, all six on
Windwalker. No Hunter's Mark row moves. CONFIG.buffWorthDate says 2026-12-08, the day 1,647 of the
1,976 runs of record were made, and every panel is of one batch again, on the build of its record.
The two summaries are in list/Buff worth as they came, the line ends apart; the reports are not
stored.

Fate's answers of 2026-12-08, 09:57 (patch 369), to the seven things then left. (1) The Jackhammer's
proc on a druid reads as meant: the open ruling on the build is closed. (2) The 61 records without
the three boxes are made again with them; the batch went to him at 10:00 (the open ruling on the
re-run of 2026-12-06, its third point). (3) Feral's Obtainable main-hand note comes off the page.
(4) Beast Mastery's Herald list reading 1 above its WotLK build is correct as it is. (5)
Demonology's Herald list is to be settled now. (6) The hidden class notes are deleted (M5). (7) The
open items of late November were not understood as put and are to be explained to him one by one.
Patch 369 does (3) and (6) on the page. The note under Distant Land on Feral's Obtainable list is
gone and its row is otherwise as it was. The 18 class notes on ten classes are deleted with the
three empty fields, the hidden box, its three style rules and the three statements that filled it:
nothing showed them (D11 kept them hidden for the stat priorities of to-do H3, and D36 did not take
a stat priority up). No number, item, gem or enchant changes: 14 fields of the dataset go, 22 leaves
in all (the note, the 18 class notes and three empty lists), and none is added or changed. All 264
renders of the page are clean at 1,400 and 390 pixels, and their text is what it was but for the
notice line and, on Feral's Obtainable view, the note. The notes are in the tree of patch 368
(5b62e01) for whoever wants one back.

The 61 records under the whole raid set (patch 370, 2026-12-08). Fate ran the batch of that morning
from 10:34 to 11:34 and sent its results at 13:10: 1,007 runs, each a whole run of 20,000 iterations
on git d57cd60, each report printing the file that was sent, each mean the summary's number. No run
lost a weapon buff, Survival's All-Time record and its Heartrazor build included, which lost theirs
in the batch of the night before. The 61 record runs show the stored reports' gear, talents and
weapon buffs. Their buff tables gain what was ticked and nothing else: on the player Blessing of the
Bronze, Power Word: Fortitude and the primary buff that was missing; on the target the same without
Blessing of the Bronze, and `bleeding` as a constant flag, which 18 records showed before only while
their own bleeds ran. Their stat tables move where those buffs act: Stamina and Health by 5% on all
61, Intellect by 1.5 to 3% on the 23 that gained Arcane Intellect, Attack Power from about 70 to 73
on six of the 30 that gained Battle Shout (the two Devourer records and four caster shaman ones; the
others print none, or 1 to 4). The numbers say the boxes are worth nothing a run of 20,000 can show:
17 stay, 31 move by 1, 8 by 2, 4 by 3 and one by 5 (Frost Death Knight's All-Time list, 4,629 to
4,624, whose baseline legs read 4,624 on 2026-12-07 and 4,626 in both batches since), 23 up and 21
down, and no ranking changes on any list. The bleeding flag, which SimulationCraft reads for Feral
and Survival, moves neither: Feral 4,615 and 4,615 on All-Time, 4,356 and 4,357 on Obtainable;
Survival 4,387 and 4,386, its Heartrazor build 4,148 and 4,149, its Obtainable list 4,231 and 4,230.
Landed: the 61 profiles and reports of record, 44 under a new number, each header ticking the nine
boxes, so that the 128 records tick one set (Engine of record); the page's numbers, stamps and stat
panels by rebase_list.js, on 41 lists and 20 builds, where Stamina is the one stat line that moves;
the five Vibroblade notes that quote Puncture Armor's uptime, read against the new reports and left
as they are (71, 85, 87, 82 and 85%). The 61 Buff worth panels are the batch's 946 legs by the rule
of record: of 930 rows 304 keep their DPS, 498 move by 1 or 2, 114 by 3 to 5, 12 by 6 to 10 and two
by 11, Windwalker's Consumables rows; every baseline reads within 3 of its record but Windwalker's
Obtainable one, 4 under. The summary is in list/Buff worth as it came, the line ends apart; the
legs' reports are not stored. 14 of the 61 profiles took their character's name or realm from the
files that ran (five warrior, eight warlock, Feral's All-Time), and Frost Mage's All-Time record
lost the stray space after its name; 14 stored profiles still differ from the roster (Standing
rulings, Characters). 100 share pages follow the numbers. Read back: every record of the tree
against its own report (128 records, 11,781 checks, none disagrees); the 128 panels from the three
stored summaries by the rule (1,946 rows, none disagrees); the dataset leaf for leaf against patch
369 (1,063 leaves change, all under a number, a stamp, a Stamina line or a Buff worth row of those
61, none added or removed).

Demonology's Herald list under its character (patch 371, 2026-12-08). With the results of the 61,
Fate sent five runs of 13:07 that day, cut that morning for the trinket's open points (Open
rulings): the list and its WotLK build as stored, each under Fatecastr on Zul'jin with stat weights
on, and three variants of the list's trinket line. All five are whole runs of 20,000 on git d57cd60
and print the files that were sent; the two records show the gear, talents, buff tables and stat
tables of the reports they replace. The list reads 2,944 (2,944.10 ± 0.8; 2,944.77 on 2026-12-07)
and the build 2,941 (2,940.78; 2,941.25), so the list is above its build by 3.3 ± 1.1, as Fate's
rule of 2026-12-05 wants. Landed: the two profiles and reports of record, the list's under its new
number and under Fatecastr where it carried the batch name L01, both on `server=zuljin`; on the page
the list's number and the two stamps, three leaves in all. The two Buff worth panels are the batch's
rows of 2026-12-08, already run under Fatecastr, and no percentage of theirs moves. Five share pages
follow. The changelog entry is filed under the two of the landing of the 61, so that the page's
notice line keeps naming that landing. The three variants are not on the page and their reports are
not stored; their numbers are in the open ruling.

Fate's rulings of 2026-12-08, 13:38 (patch 372). He applied patches 370 and 371 and answered the
eight questions of that morning in one message: the Shark's Tooth is item level 30 in game; no rare
or epic turn-in on the list; find the Alliance's equivalent and show it on the page; Heart of Roccor
is 51; some belts can carry a socket proc; rename the 74 inscription rows to Greater; run the two
builds again with Flame Cap; test both ways of the two builds on Darkmoon Firewater and keep the
higher. Patch 372 does what needs no run. The 74 rows are renamed with the two spell names of
gamedata.js, and nothing else of them changes. Demonology's Herald trinket row carries a note, the
page's first on faction, and the page links Moonstone Luck Token in it at item level 30 (a literal
beside Nibelung's among the names a note may link, and a level for the tooltip, since no list wears
the item). The open rulings on the trinket and on the inscriptions are closed, a standing ruling on
quest rewards and faction is written, and the rulings that ask for runs are noted where each was
open. Looking for other faction items, SimulationCraft's item table (d38855b) was read for the 222
items the page wears: two more ids carry a faction flag, both Solace of the Fallen. sharepages.js
--check now sets line ends apart (it called all 155 pages out of date on a checkout with
core.autocrlf=true). The batch for the runs went with the patch, `rulings-2026-12-08.zip`, 184 files
cut from 8e51c48 by the repository's generator on copies of the tree: 14 records and 170 legs.
Roccor at 51 on five All-Time records (82 files); Flame Cap on two WotLK builds (35, a no-Flame-Cap
leg on each); the flask and Winterfall Firewater on Marksmanship's and Frost Death Knight's WotLK
builds (64) with the two builds as stored and Marksmanship's Herald list on Winterfall Firewater as
three controls. Each file was read against the generator's file from the tree as stored: it differs
by its ruling's change, its two comment lines and, on a record, the stat-weights box. Put to Fate
with it, as numbered questions: which belts; Solace of the Fallen's rows; whether the WotLK build
beside the Herald list stays as ruled on 2026-12-05; the weapon sweep; the 12 stored profiles still
under another name; the README's three mentions of a pending re-sim.

Fate's answers of 2026-12-08, 14:14 (patch 373), to the seven questions put with patch 372, which he
had applied. (1) The three belts can carry a socket proc beside the buckle: validate.js rules them
by item and its 13 exceptions are gone; the rule was tried on four defects written into a copy of
the page (the badge off a ruled belt, a fourth gem on it, the badge on two gems, a gem too many on
another belt) and catches each. (2) Solace of the Fallen's rows say that it is the Horde's name and
Solace of the Defeated the Alliance's, each linked: the page pairs 47271 with 47041 and the heroic
47432 with 47059 (the heroic flag of the item table), and draws the note under each row that wears
the trinket, at the row's own level: 26 rows on 23 views (the 27th of the count is on Augmentation's
hidden entry), each read in a browser with its two links. (3) The Herald list and its WotLK build
stay side by side. (4) The weapon test is wanted for every physical spec, on the weapons the page
already wears. (5) The 12 records stored under another name or realm are run again now under their
character. (6) The README's mentions of a number tagged re-sim pending are removed; there were two,
not three as the account above says. (7) If Winterfall Firewater wins on the two WotLK builds of the
batch that is out, it is tested on the 63 records that run Flask of Endless Rage. One correction to
patch 372: the note it put on Demonology's Herald trinket quoted 2,960, the Alliance trinket's own
number, and validate.js warns of a number in a note that is not the list's; the gates were read for
PASSED alone and the warning went out with the patch. The note now gives the gap as about 0.5%, and
the validator runs without a warning. No number of the page changes.

The rulings batch landed (2026-12-08, patch 374). Fate applied patch 373 and sent back the results
of `rulings-2026-12-08.zip`: 184 whole runs of 20,000 iterations on git d57cd60, made from 14:15 to
14:29, 14 records with stat weights and 170 legs. Each report was read against the file that ran:
its mean is the summary's number and it prints the file; its gear table is the stored report's, but
for Heart of Roccor at 51 on the 82 runs of that ruling; a leg's buff tables are its baseline's but
for what the leg switches; every weapon the file gives a stone or an oil has it. Seven records land.
Five All-Time records wear the trinket at 51 (7a): Arms 3,496 (3,496.08, from 3,419), Fury's With
BRE build 5,073 (5,073.24, from 4,961) and UTB + UTB build 4,761 (4,761.26, from 4,656), Frost Death
Knight 4,745 (4,744.81, from 4,624) and Unholy 3,433 (3,433.03, from 3,345). Two Herald WotLK builds
tick Flame Cap (7d): Fire Mage 4,170 (4,169.51, from 4,072) and Devastation 3,836 (3,836.46, from
3,792), each under its list. A stored profile is the batch's copy of the one it replaces, with the
run's own header lines and the body its report prints. Against the stored one the five differ by the
result, report and stat-weight lines, the trinket's line and the two figures the report derives from
the gear (the mean item level, up by 1.00, or by 0.94 on Fury's sixteen slots, and the crit rating,
up by 4); the two differ by the same three header lines, the sim date and the Flame Cap box. The
page takes 27 leaves from the records: the seven numbers (ten leaves, a list's number being written
twice), five rows at 51, the crit rating and share of five stat panels, and the sim date of the two
builds. The seven Buff worth panels are set from the batch's legs by the rule: 105 rows measured
again and two added, the Flame Cap rows of the two builds (98 DPS, 2.4%, and 42, 1.1%), placed after
Bloodlust (Drums) as on the 32 panels that had one. On the two builds the Total rows grow by 99 and
42, the Flame Cap they now hold, and the 28 other rows move by 7 at most. On the five All-Time
panels the Total rows grow by 15 to 34 DPS and the armor rows by 1 to 33; of the 55 other rows 51
move by 10 at most, and the four others are on Fury's builds: Consumables on both (433 from 413, and
377 from 365), and Food (70 from 53) and Battle Shout (249 from 232) on With BRE, whose baseline
reads 3.4 over its record run. Those rows were looked at again and hold. The three batches before
this one agree on them within 3 (Food 50, 53 and 53; Battle Shout 232, 235 and 232), the legs'
reports show the stat tables of the morning's legs but for the trinket's 4 crit (all 77, table for
table), and the Consumables and Total legs move with them. The cause is in the engine's whole
numbers (Standing rulings): SimulationCraft rounds total attack power after Battle Shout's 5%, so a
flask's 7 points count for 7 or 8 and a food's 5 Strength for 5 or 6 according to the Strength under
them, which the trinket moves by 7. Worked on the stat tables' figures, with ten stacks of Iron
Strength, no other proc and no weapon term, the food goes from 5 to 6 attack power on Fury's builds
and from 6 to 5 on Arms, and the flask from 7 to 8 and from 8 to 7, the way the rows move (Food 53
to 70 and 45 to 53 on Fury, 50 to 45 on Arms; Flask 74 to 84 and 61 to 68, and 68 to 63). On the
All-Time board Arms passes Demonology (3,434) and is 18th, and Unholy, at 3,433, stays 20th one DPS
under Demonology; among the WotLK builds Devastation's passes Windwalker's (3,825) and is 8th. The
entry of 231456 is out of ILVL_SPLIT_OK, as validate.js asks once the page shows one level; the
Signet and the Seal remain. 16 share pages follow: the three specs' own pages and their three
lists', Fury's two builds and the two WotLK builds. The summary is stored as it came in list/Buff
worth (`2026-12-08 rulings - summary.csv`, its rows in the order Batch Sim returned them) with a
README entry: 117 rows of record and 67 of the elixir test. That test (7e) is closed under Open
rulings, Marksmanship's Herald WotLK build: the three ways read alike on both builds, each run
within its error of the others, and the baselines put the flask over the elixir that read over it in
the record runs. The reason was read in the stat tables (the same attack power under buffs printed
as 7.01, 7.32 and 7.99) and then in SimulationCraft's source, which truncates a stat buff's amount:
each of the three is 7 attack power, and it is a standing ruling now. Both builds stay as stored,
and the test on the 63 records that run the flask is not cut. The figures this record gave for the
gap on 2026-11-26 and 2026-11-28 (about 3 DPS, then 4 and 12) were worked out from printed amounts
and a stat weight, not run, and were wrong. Read back before the patch went out: the 128 stored
records against their own reports and the page (11,783 checks, none disagrees); every Buff worth row
from the four stored summaries by the rule, with a script written apart from the one that set them
(128 panels, 1,948 rows, none disagrees); the dataset leaf for leaf against patch 373's (200 leaves
on six specs: the 27 above and 173 in the seven panels, nothing else); in a browser, 132 views at
1400, 390 and 320 px without a script error or a sideways overflow, the Buff worth card of each of
the 128 list and build views against its panel at 1400 and 390 px, the six rows of the trinket at
51, the rankings, and the Flame Cap chart of the WotLK view, which reads 7 of 7 specs. validate.js
runs without a warning (1,262 rows), lint_profiles.js reads 0 errors and 0 warnings on 128 profiles,
and gamedata.js, talentdata.js and sharepages.js pass their checks. The changelog entry's first
sentence has 91 characters. Out with Fate after this patch: the batches `names-2026-12-08.zip` (12
files) and `weapons-2026-12-08.zip` (635 files).

The twelve names and the weapon test (2026-12-08, patch 375). Fate applied patch 374 and sent back
both batches at 19:05. `names-2026-12-08.zip`: twelve whole runs of record (14:33 to 14:39, git
d57cd60, stat weights on), each printing the file sent, with the gear, buff tables, stats and
talents of the stored report it replaces; the new means are within 3 of the stored ones. They land
as stored under the roster's character: a profile differs from the one it replaces by its result,
report, sim-date and stat-weight lines and by its actor or server line (Kleaveland to gilgammeshh
and thrall to moonguard on five, thrall to zuljin on five, FH01 and F16 to Promoting). Eight numbers
move, by 2 at most (the changelog lists them); no place changes on a board; each Herald list stays
above its WotLK build. The page takes 25 leaves: eight numbers, twelve sim dates and five Buff worth
leaves, the shares taken again on the new numbers with the cells left as measured (four shares by
0.1 point, and Arms's Herald Hunter's Mark, which is computed from the number, 90 from 89). The two
Obtainable records of the twelve were on the full-raid-set batch, whose legs stay their rows; their
number is now this run's. All 128 stored profiles carry the roster. 19 share pages follow.
`weapons-2026-12-08.zip`: 635 whole runs (14:41 to 15:18, git d57cd60), read against file, control
and stored record; the rules, the reading and the table are in list/Weapon test/README.md beside the
summary as it came, and the result is under Open rulings, point (4) of Feral's item. 36 rows came
without a number: Subtlety with no dagger in its main hand reads 0 DPS, and the reports' own lines
showed 173 candidates refused by a spec's abilities (Standing rulings, weapons a spec's abilities
refuse); the batch's rule had asked only whether the class can wield the weapon. A report prints a
weapon line's options in its own order (the enchant before the drop level), which is not a
difference. 25 candidates read above their control on 15 records; none is a change of the page yet.
`weapons2-2026-12-08.zip` went to Fate with this patch (274 files, cut from 20035c4, sha256 84a0aca6
and on): 15 runs of record with stat weights and their 229 Buff worth legs, each the stored record
with the winning weapon as the test's file had it, and 30 runs to rank in `5 pairs`: the same weapon
in both hands on twenty records (two Vibroblades on Windwalker, Survival, Enhancement and Outlaw,
two Night Blades on Assassination) and ten controls, the ten other pairs having theirs in the
winner's baseline. Where the test had no file for a pair's second hand, the line is the record's own
for the weapon in its other hand, with the hand's enchant and the stone of the weapon's type where
the hand has a stone. Each file was read against the generator's file for the stored record: it
differs by its comment lines, the hand line or lines, the stone where the weapon's type changes it,
and the stat-weights box on a run of record. Read back before the patch went out: the 128 stored
records against their own reports and the page (11,783 checks, none disagrees); every Buff worth row
from the four stored summaries by the rule (128 panels, 1,948 rows, none disagrees); the dataset
leaf for leaf against patch 374's (the 25 leaves above on six specs, nothing else); in a browser,
132 views at 1400, 390 and 320 px without a script error or a sideways overflow, and the Buff worth
card of each of the 128 list and build views against its panel at 1400 and 390 px. validate.js runs
without a warning (1,262 rows), lint_profiles.js reads 0 errors and 0 warnings on 128 profiles, and
gamedata.js, talentdata.js and sharepages.js pass their checks. The changelog entry's first sentence
has 85 characters.

The weapon winners landed (2026-12-08, patch 376). Fate applied patch 375 and sent back the results
of `weapons2-2026-12-08.zip` at 23:00, without a word on the pairs: 274 whole runs on git d57cd60,
made from 22:33 to 23:00. Each report was read against its file: the mean is the summary's number,
the file is printed back (a weapon line's options in the report's own order aside, and on the
shaman's own Skyfury leg an override line it does not print), a record run has the stored report's
gear, talents and buffs but for the hand and its procs, a leg's buff tables are its baseline's but
for what the leg switches, and every stone is on its weapon. Three legs of Arms stand apart and are
right: without the stone the Mag'har Orc's Ancestral Call never grants its crit buff (Rictus of the
Laughing Skull), because the racial follows the character's stats and the stone carries crit. The
fifteen record runs confirm the test's readings, within 2 but on Windwalker, whose four read 3 to 6
under the test and whose three readings of the All-Time record spread over 9 (4,738.22, 4,744.28 and
4,747.12 for a printed error of 1.8): the number of record is the record run's, by the rule. Landed:
Vibroblade in the main hand of Windwalker's All-Time, Obtainable, Herald and WotLK records (4,738,
4,545, 4,214 and 4,136, from 4,369, 4,212, 3,918 and 3,825) and of Survival's Herald and WotLK ones
(4,035 and 3,888, from 3,859 and 3,675); Vibroblade in the off hand of Enhancement's Herald and
WotLK records (3,068 and 3,041, from 3,031 and 2,994) and of Subtlety's WotLK build (2,278, from
2,188); The Night Blade in the off hand of Assassination's Herald and WotLK records (3,883 and
3,808, from 3,793 and 3,727); The Jackhammer on the All-Time records of Retribution (3,433, from
3,332), Arms (3,565, from 3,496) and Unholy (3,445, from 3,433); The Bladefist in the off hand of
Havoc's WotLK build (2,752, from 2,749). A stored profile differs from the one it replaces by the
run's header lines, the hand's line, the temporary_enchant line where the stone changes with the
weapon's type (eight records) and the figures the report derives from the gear. rebase_list.js
rewrote the fifteen weapon rows (item, level, source, the hand's enchant kept, gems gone where the
new weapon has no socket); none of the replaced rows carried a note. It does not touch the
Consumables panel: validate.js refused the eight panels whose stone no longer fitted the weapon, and
they were set from each profile's temporary_enchant line. The nine new Vibroblade rows take the note
the page's other Vibroblade rows carry, with the share of the fight Puncture Armor is up in their
own report (69% and 72% on Survival, 81% on Enhancement, 85% on Subtlety, 90% and 91% on
Windwalker), and their panels' three armor rows take the note of every list that holds the weapon.
The fifteen Buff worth panels are set from the batch's 229 legs by the rule; on the nine Vibroblade
records the Annihilator rows fall by more than half (Windwalker All-Time 306 from 1,155), which is
the note's point. Places: Windwalker is 7th on All-Time and 6th on Obtainable, Herald and among the
WotLK builds, from 9th on each; Survival is 8th on Herald and among the WotLK builds, from 11th and
12th; Unholy passes Demonology on All-Time and Enhancement's WotLK build passes Arms's. Each Herald
list stays above its WotLK build. Claw of the Watcher is on no row any more. The pairs: the same
weapon in both hands loses on all twenty records, by 117 to 542 DPS against its control (list/Weapon
test/README.md has the table), so the question put to Fate with the batch needs no answer and it is
a standing ruling now. The summary is stored whole in list/Buff worth (`2026-12-08 weapon winners -
summary.csv`: 244 rows of record, 30 of the pairs). 34 share pages follow. The weapon test's point
(4) and its item are closed under Open rulings. Read back before the patch went out: the 128 stored
records against their own reports and the page (11,783 checks, none disagrees); every Buff worth row
from the five stored summaries by the rule (128 panels, 1,948 rows, none disagrees); the dataset
leaf for leaf against patch 375's (597 leaves on nine specs: 19 number leaves, 92 of the weapon
rows, 41 of the stat panels, 11 sim dates, 36 of the Consumables panels, 398 of the Buff worth
panels, nothing else); in a browser, 132 views at 1400, 390 and 320 px without a script error or a
sideways overflow, and the Buff worth card of each of the 128 list and build views against its panel
at 1400 and 390 px. validate.js runs without a warning (1,262 rows), lint_profiles.js reads 0 errors
and 0 warnings on 128 profiles, and gamedata.js, talentdata.js and sharepages.js pass their checks.
The changelog entry's first sentence has 88 characters. Nothing is out with Fate after this patch.

Unholy All-Time on Fate's own run (2026-12-09, patch 377). Fate sent a report of his own at 00:04
("voici all-time Unholy DK"): the list run from BracketSim's page, 3,621 (3,620.61, plus or minus
1.8), on git 0429222, with the neck, both rings, the second trinket, the food and the rings' enchant
changed from the record of patch 376 (3,445). It was not landed as sent: lint_profiles.js refused
the profile, three lines naming one socket under two gems (Open rulings has the item), and an
exception needs a ruling, not a promise. A batch went out instead with the question
(`unholy-2026-12-09.zip`, 49 files cut from d1d9484 by the repository's own generator on copies of
the tree that hold his profile in the record's place): the profile as sent as a control, and three
readings of the sockets, each a run of record with its 15 legs. Batch Sim's Run button was grey on
it at 00:30; a second cut that gave every file a name of its own (`unholy2-2026-12-09.zip`, the same
bytes) was grey too at 00:35; the first ran from 00:45 to 00:55 and its results came back at 00:56,
with no letter. All 49 are whole runs of 20,000 iterations on git 0429222. Each report prints the
file sent and its mean is the summary's number; a leg's gear is that of its reading's record run and
its buff tables are its baseline's but for what the leg switches; the stone is on the weapon but on
the nine legs that take it off; the four runs that are not legs have the gear, buffs and talents of
Fate's report but for their reading's bonus ids and gems. The control reads 3,621 (3,620.51), as his
run did. Reading A, two gems on the three with the second socket named (bonus 10878 beside 1808),
reads 3,620: the label moves nothing, as the linter's note says. B reads 3,582 and C 3,507, so the
three second gems are worth 113. Reading C is landed, as he had been told it would be: Embershard
Pendant, Bloodclot Band and Stormrage Signet Ring at item level 51 with one gem each and the Socket
Proc badge, which rebase_list.js set; Chaos Talisman for Dragonspine Trophy; Skullfish Soup for
Beer-Basted Crocolisk; Accord of Mastery for Accord of Haste on both rings. The list reads 3,507
from 3,445 and stays 19th of 27, between Arms (3,565) and Demonology (3,434); reading A would pass
Arms and Balance (3,596). The stored profile differs from the one it replaces by the run's header
lines, the food line, the four gear lines and the figures the report derives from the gear. The
three pieces were new to the page and to gamedata.json, and the page tool refused their rows until
the file was rebuilt (`node gamedata.js --fetch`: SimulationCraft 99d9e8f and game build
12.1.7.71319, from d38855b and 12.1.5.70783; Embershard Pendant, Bloodclot Band, Stormrage Signet
Ring and Inscribed Pyrestone in, Claw of the Watcher out, no other entry changed). Their sources
were written by hand: Lord Roccor and Bael'Gar of the anniversary raid, from a loot table of the
raid read on the web, and Illidan Stormrage of Black Temple Timewalking (150524 is the Timewalking
version of the ring; the boss is the original's). None of the four replaced rows carried a note. The
food of the Consumables panel was set by hand, the tool leaving that panel alone. The Buff worth
panel is set from reading C's 15 legs by the rule (Total 915 from 892, Skyfury 253 from 226,
Annihilator with Phantom Blade 450 from 421), and the summary is stored whole in list/Buff worth
(`2026-12-09 unholy sockets - summary.csv`: 16 rows of record, 33 of the control and the two other
readings). The Buff worth view keeps its date of 8 December: 127 panels are of that day and this one
of the 9th. Four share pages follow. Read back before the patch went out: the 128 stored records
against their own reports and the page (11,783 checks, none disagrees; 127 records on d57cd60 and
one on 0429222); every Buff worth row from the six stored summaries by the rule (128 panels, 1,948
rows, none disagrees); the dataset leaf for leaf against patch 376's (75 leaves, all of them
Unholy's: 2 number leaves, the sim date, 33 of the four rows, 10 of the stat panel, 2 of the
Consumables panel, 27 of the Buff worth panel); in a browser, 132 views at 1400, 390 and 320 px
without a script error or a sideways overflow, the list's Buff worth card against its panel at 1400
and 390 px, and the 127 other cards against their text in patch 376's sweep, unchanged. validate.js
runs without a warning (1,262 rows), lint_profiles.js reads 0 errors and 0 warnings on 128 profiles,
and gamedata.js, talentdata.js and sharepages.js pass their checks. The changelog entry's first
sentence has 83 characters. Out with Fate after this patch: the ruling on the three sockets and the
new build (Open rulings, the last two items).

Unholy All-Time to its two-gem reading (2026-12-09, patch 378). Fate applied patch 377 at 01:17 (a
`git am` left open by an earlier try had to be aborted first) and at 02:14 and 02:15 sent four runs
of his own page: Retribution 3,535, Windwalker 4,881 and Arms 3,724 on All-Time, Windwalker 4,576 on
Obtainable, each a run in 31 parts whose report is the first part alone. The three All-Time profiles
wear the item-level-51 rings (Bloodclot Band, Stormrage Signet Ring, Band of the Abyssal Lord) and,
on Arms, Embershard Pendant, every one with two gems under bonus 1808, as his Unholy profile had.
The question of patch 377 was looked at again and what stood against the second socket did not hold:
hotfix notes of 2 October 2024 fix the Magnificent Jeweler's Setting on Timewalking raid items, a
fortnight after the forum reports that had been read (Open rulings has the item, closed; Standing
rulings has the rule). So Unholy All-Time moves to reading A of the batch of patch 377, with no new
run: the record is that batch's run of record for the reading (3,620.34, plus or minus 1.7, a whole
run of 20,000 iterations on git 0429222), its three lines naming the second socket
(`bonus_id=1808/10878`), and the panel is the reading's 15 legs (Total 943 from 915, Skyfury 260
from 253). 3,620 from 3,507: the list is 17th of 27, past Arms (3,565) and Balance (3,596). The
three rows show two gems and lose the Socket Proc badge, which rebase_list.js took off; the stat
panel gains 6 strength and 6 mastery. The stored profile differs from patch 377's by the run's
header lines, the three gear lines and the two figures the report derives from them. In list/Buff
worth the summary's folder of record is `A two gems` now, and its README says so. The four new runs
are not landed by this patch: a batch went to Fate at 02:22 (`records-2026-12-09.zip`, 66 files cut
from 566b8d4) with each as a whole run of record and its legs, the three All-Time profiles with
their second sockets named. Four share pages follow. Read back before the patch went out: the 128
stored records against their own reports and the page (11,783 checks, none disagrees; 127 records on
d57cd60 and one on 0429222); every Buff worth row from the six stored summaries by the rule (128
panels, 1,948 rows, none disagrees); the dataset leaf for leaf against patch 377's (39 leaves, all
of them Unholy's: 2 number leaves, 8 of the three rows, 3 of the stat panel, 26 of the Buff worth
panel); in a browser, 132 views at 1400, 390 and 320 px without a script error or a sideways
overflow, the list's Buff worth card against its panel at 1400 and 390 px, and the 127 other cards
against their text in patch 377's sweep, unchanged. validate.js runs without a warning (1,262 rows),
lint_profiles.js reads 0 errors and 0 warnings on 128 profiles, and gamedata.js, talentdata.js and
sharepages.js pass their checks. The changelog entry's first sentence has 88 characters. Out with
Fate after this patch: the batch of the four runs, and the new build (Open rulings, the last item).

Four records on Fate's runs of 02:14 (2026-12-09, patch 379). Fate applied patch 378 at 02:30 and
ran the batch of patch 378's account (`records-2026-12-09.zip`, 66 files) from 02:45 to 03:12; the
results came back at 06:48. All 66 are whole runs of 20,000 iterations on git 0429222. Each report
prints the file sent and its mean is the summary's number; a leg's gear is that of its record run
and its buff tables are its baseline's but for what the leg switches; the weapon buffs are on but on
the twelve legs that take them off; the four runs of record have the gear, constant buffs and
talents of the reports Fate sent, the bonus ids of the seven lines whose second socket was named
apart. No run is flagged. The runs of record read 4,883 for Windwalker All-Time (4,883.23, plus or
minus 1.9; Fate's page run in 31 parts read 4,881), 3,722 for Arms All-Time (3,722.37, 2.3; 3,724),
3,532 for Retribution All-Time (3,532.07, 2.1; 3,535) and 4,576 for Windwalker Obtainable (4,575.79,
1.8; 4,576): his page runs and the whole runs agree within 3. All four land. Windwalker All-Time,
4,883 from 4,738, is 5th of 27 past Fire Mage and Frost Death Knight (7th before); Arms All-Time,
3,722 from 3,565, is 16th past Destruction, Unholy and Balance (19th); Retribution All-Time, 3,532
from 3,433, is 20th past Demonology (21st); Unholy is 18th; Windwalker Obtainable, 4,576 from 4,545,
stays 6th. On the three All-Time lists the item-level-51 necks and rings hold two gems under
`bonus_id=1808/10878` and their rows wear no badge (Standing rulings); on the Obtainable list Loop
of Eightfold Eyes holds the one gem of its socket proc under the badge, as Frayed Scoundrel's Cap
does on both Windwalker lists. Three pieces were new to the page and to gamedata.json, rebuilt with
them from SimulationCraft 99d9e8f (no other entry changed): Band of the Abyssal Lord (150459, the
Black Temple Timewalking ring; Supremus by the original's loot table, read on the web), Vengeful
Gladiator's Plate Chestpiece (33728, at 44 as the page's two other Vengeful pieces, with their
source) and Apocalypse's Advance (54578, at 47 with the source of Umbrage Armbands). The item levels
Fate pinned agree with the page's rows for the same pieces or families. Set by hand, the page tool
leaving them alone: the three sources; the Consumables panels (Windwalker All-Time takes Winterfall
Firewater where it had Flask of Endless Rage, the two being 7 attack power each at level 30 by the
standing ruling, Skullfish Soup, and a Hissing Rune on the off hand; Windwalker Obtainable the rune;
Arms Skullfish Soup); and the note of the two Vibroblade rows, Puncture Armor being up 92% of the
fight in both new reports (91% and 90% before). None of the replaced rows carried a note. The four
Buff worth panels are set from the batch's 62 legs by the rule (Windwalker All-Time's Total 1,413
from 1,356, with an Elixir row in the Flask row's place; Arms 1,181 from 1,140; Retribution 934 from
883; Windwalker Obtainable 1,345 from 1,316), and the summary is stored whole in list/Buff worth
(`2026-12-09 four records - summary.csv`). Twelve share pages follow. Read back before the patch
went out: the 128 stored records against their own reports and the page (11,783 checks, none
disagrees; 123 records on d57cd60 and five on 0429222); every Buff worth row from the seven stored
summaries by the rule (128 panels, 1,948 rows, none disagrees); the dataset leaf for leaf against
patch 378's (308 leaves, all of the four lists: 7 number leaves, 4 sim dates, 143 of the rows, 40 of
the stat panels, 14 of the Consumables panels, 100 of the Buff worth panels); in a browser, 132
views at 1400, 390 and 320 px without a script error or a sideways overflow, the four Buff worth
cards against their panels at 1400 and 390 px, and the 124 other cards against their text in patch
378's sweep, unchanged. validate.js runs without a warning (1,262 rows), lint_profiles.js reads 0
errors and 0 warnings on 128 profiles, and gamedata.js, talentdata.js and sharepages.js pass their
checks. The changelog entry's first sentence has 85 characters. Out with Fate after this patch: the
new build and its control batch (Open rulings, the last item).

Ten Herald records on Fate's runs of the morning (2026-12-09, patch 380). Fate applied patch 379 at
06:58 and went on with the fifteen records of the weapon test (patch 376), whose stored profiles he
had asked for at 00:51 to test on his own page: five had landed overnight from his runs (Unholy's
All-Time record, sent at 00:04, patches 377 and 378; the four of patch 379), and the ten others came
in three sendings. At 09:39: the Herald lists of Survival, Windwalker, Enhancement and Assassination
and the WotLK builds of Windwalker, Enhancement and Assassination. At 10:37: the WotLK builds of
Havoc and Subtlety, and Assassination's again. At 10:51, after he had asked which of the fifteen had
not come back and been told it was that one: Survival's WotLK build. Each is a run of his page in 31
parts on git 0429222, 19,969 iterations, its report the first part alone. Two are the stored records
line for line, Havoc's WotLK build (2,754 on his page, 2,752 stored) and Subtlety's (2,278 and
2,278): they were cut as records run again as stored, and Fate was told they were unchanged.
Assassination's WotLK build came twice with one profile (3,821 at 09:38, 3,822 at 10:36). A batch
was cut from 6c12716 at each sending and the last replaced the two before it
(`herald-2026-12-09-v3.zip`, 170 files: the ten runs of record with stat weights, their 152 legs,
the ten baselines among them, and as a build control the stored records of the eight changed entries
as they stood). Before the first cut went out, and again with all ten, the profiles were put on a
copy of the page with Fate's reports and passed validate.js and lint_profiles.js: nothing in them
needed a ruling. Fate ran the batch from 11:01 to 11:21 and the results came back at 11:29. All 170
are whole runs of 20,000 iterations on git 0429222. Each report prints the file sent and its mean is
the summary's number; a leg's gear is that of its record run and its buff tables are its baseline's
but for what the leg switches; the eight records that carry weapon buffs have them on but on the 24
legs that take them off (Enhancement's two carry none); the ten runs of record have the gear,
constant buffs and talents of the reports Fate sent; the eight controls have the gear and buff
tables of the stored reports. No run is flagged. The runs of record read, on the lists, 4,102 for
Survival (4,102.08, plus or minus 1.8; Fate's page run read 4,103), 4,236 for Windwalker (4,236.47,
1.7; 4,235), 3,088 for Enhancement (3,088.48, 1.5; 3,090) and 3,891 for Assassination (3,890.58,
1.2; 3,891); on the WotLK builds, 3,947 for Survival (3,947.47, 1.8; 3,947), 4,147 for Windwalker
(4,147.09, 1.7; 4,145), 3,058 for Enhancement (3,058.34, 1.5; 3,057), 3,820 for Assassination
(3,819.78, 1.2; 3,822 and 3,821), 2,754 for Havoc (2,753.80, 1.3; 2,754) and 2,279 for Subtlety
(2,278.77, 0.9; 2,278): his page runs and the whole runs agree within 2. All ten land. On Herald,
Survival, 4,102 from 4,035, is 7th of 27 past Frost Death Knight (8th before); Windwalker, 4,236
from 4,214, stays 6th; Assassination, 3,891 from 3,883, is 11th past Devastation (12th);
Enhancement, 3,088 from 3,068, is 18th past Arms (19th). Among the 27 WotLK builds, Survival's,
3,947 from 3,888, stays 8th, one under Marksmanship's; Windwalker's, 4,147 from 4,136, stays 6th;
Assassination's, 3,820 from 3,808, stays 11th; Enhancement's, 3,058 from 3,041, is 16th past
Balance's and Destruction's (18th); Havoc's, 2,754 from 2,752, and Subtlety's, 2,279 from 2,278,
stay 23rd and 27th. Each list reads above its WotLK build: by 155 on Survival, 89 on Windwalker, 71
on Assassination, 49 on Havoc, 30 on Enhancement and on Subtlety. The controls, read against the new
profiles on one build, give what the gear is worth: 69 on Survival's list (4,102 against 4,033) and
61 on its build (3,947 against 3,886), 20 on Enhancement's list (3,088 against 3,068) and 17 on its
build (3,058 against 3,041), 17 on Windwalker's list (4,236 against 4,219) and 9 on its build (4,147
against 4,138), 13 on Assassination's build (3,820 against 3,807) and 6 on its list (3,891 against
3,885). Windwalker's WotLK build is the one entry whose two runs of the new profile disagree past
their error, 4,147.09 on the run of record and 4,141.66 on the baseline leg: its new neck is worth 4
to 9. What the controls say of the engine build is in Open rulings, the last item. One piece was new
to the page and to gamedata.json, rebuilt from SimulationCraft 81cc2a0 where it was 99d9e8f, on the
same game build: Deep Fathom Ring in (6463, no socket of its own), Quick Ruby out (213453, no record
holding one any more), no other entry changed. The ring's source, Wailing Caverns, Mutanus the
Devourer, was read on the web (warcraft.wiki.gg) and written by hand. The eleven other pieces new to
their rows were on the page already, at the item level Fate pins here, and brought their source.
Belt of Merciless Cruelty on Survival's WotLK build and Binding of the Tranquil Glade on
Windwalker's list hold three gems under the badge, as the rows that wore them already (Standing
rulings, Socket procs on belts): eleven rows wear the binding and three the belt. Also set by hand,
the page tool leaving them alone: four Consumables panels (Enhancement's list takes Skullfish Soup,
as its build; Assassination's list Darkmoon Firewater where it had Ghost Elixir; Windwalker's list a
Hissing Rune on the off hand where it had Adamantite Weightstone; Survival's WotLK build Skewered
Eel, as its list), after which the ten panels were read against the profiles that ran; and the note
of five Vibroblade rows, Puncture Armor being up 70% of the fight on Survival's list and build (69%
and 72% before), 91% on Windwalker's list (90%) and 82% on Enhancement's list and build (81%), while
Windwalker's build (91%) and Subtlety's (85%) keep theirs. None of the replaced rows carried a note.
The ten Buff worth panels are set from the batch's 142 legs by the rule (Totals: Survival 1,220 from
1,211 on the list and 1,204 from 1,161 on the build; Windwalker 1,255 from 1,250 and 1,229 from
1,227; Enhancement 784 from 774 and 778 from 773; Assassination 1,374 from 1,378 and 1,356 from
1,354; Havoc's build 949 from 951; Subtlety's 811, as before), and the summary is stored whole in
list/Buff worth (`2026-12-09 ten herald records - summary.csv`). With it no panel reads the weapon
winners' summary any more. 22 share pages follow. Read back before the patch went out: the 128
stored records against their own reports and the page (11,783 checks, none disagrees; 113 records on
d57cd60 and fifteen on 0429222); every Buff worth row from the eight stored summaries by the rule
(128 panels, 1,948 rows, none disagrees); the dataset leaf for leaf against patch 379's (481 leaves,
all of the ten records: 10 number leaves, 10 sim dates, 165 of the rows, 66 of the stat panels, 9 of
the Consumables panels, 221 of the Buff worth panels); in a browser, 132 views at 1400, 390 and 320
px without a script error or a sideways overflow, the ten Buff worth cards against their panels at
1400 and 390 px, and the 118 other cards against their text in patch 379's sweep, unchanged.
validate.js runs without a warning (1,262 rows), lint_profiles.js reads 0 errors and 0 warnings on
128 profiles, and gamedata.js, talentdata.js and sharepages.js pass their checks. The changelog
entry's first sentence has 86 characters. Seen with it: validate.js says nothing of a row whose
source is still the page tool's placeholder; the tool's own message is the one warning. The batch's
170 files ran in 20 minutes, where the 66 of the night before took 27. Out with Fate after this
patch: the engine build (Open rulings, the last item) and its control batch.

Twelve builds without Vibroblade or The Jackhammer (2026-12-09, patch 381). At 12:35 Fate asked for
them: "Need a build for vibroblade and jackhammer that doesn't use it. Use their old build but name
them non-[weapon's name] build". The old build of a record is the one it had before the weapon test
of 2026-12-08 gave it the weapon (patch 376; the tree of patch 375 is f606176). Twelve of that
test's fifteen winners took one of the two: Vibroblade in the main hand of Windwalker's All-Time,
Obtainable, Herald and WotLK records, where Eskhandar's Right Claw was, and of Survival's Herald and
WotLK ones, where Heartrazor was; Vibroblade in the off hand of Enhancement's Herald and WotLK
records, where Blackout Truncheon was, and of Subtlety's WotLK build, where Eskhandar's Right Claw
was; The Jackhammer on the All-Time records of Retribution, Arms and Unholy, where Bonereaver's Edge
was. The three others took The Night Blade and The Bladefist. Fate had run all twelve again since
(patches 378 to 380) and changed eleven, by up to 13 gear lines besides the hand; Subtlety's WotLK
build alone is still the old build with the new off hand. So two builds without the weapon could be
made of each record, the old build as stored and today's record with the old weapon back, and only
the first was measured. A batch was cut from 8512b6a to measure the second
(`non-weapon-builds-2026-12-09.zip`, 196 files: twelve runs of record with stat weights and their
184 legs, the twelve baselines among them). Each file is today's record with the line of the old
hand in the hand's place, the stone that the old weapon takes (a weightstone on Eskhandar's Right
Claw), and today's common gem in a socket of the old weapon that held the old list's (Blackout
Truncheon on Enhancement: Deft Ametrine). It went out at about 12:45 with what it ran and what it
left out, and with the other way named: the old profiles as stored need no run, and "as is" would
land them. Fate ran the batch from 12:51 to 13:10 and the results came back at 13:53. All 196 are
whole runs of 20,000 iterations on git 0429222. Each report prints the file sent and its mean is the
summary's number; a leg's gear is that of its record run and its buff tables are its baseline's but
for what the leg switches; the weapon buffs are on wherever a profile names them, the legs that take
them off aside; the twelve runs of record wear their record's gear slot for slot but for the hand,
which holds the old weapon with the stone its file names, under the record's constant buff tables
and talents. No run is flagged. Against the old builds as stored, whole runs of 2026-12-07 and
2026-12-08 on git d57cd60, today's gear with the old weapon reads: on Windwalker, 4,458.00 against
4,369.11 on All-Time, 4,171.05 against 4,211.52 on Obtainable, 3,914.72 against 3,918.05 on Herald
and 3,825.84 against 3,824.59 on the WotLK build; on Survival, 3,883.17 against 3,859.17 on Herald
and 3,758.04 against 3,674.57 on the WotLK build; on Enhancement, 3,016.50 against 3,031.20 on
Herald and 2,982.07 against 2,993.64 on the WotLK build; on Subtlety's WotLK build, 2,187.35 against
2,188.50; on Retribution 3,327.57 against 3,331.57, on Arms 3,459.99 against 3,496.08 and on Unholy
3,404.08 against 3,433.03 (plus or minus 0.9 to 1.8 each, at 95%). The old build reads higher on
five: by 40 on Windwalker's Obtainable list, 36 on Arms, 29 on Unholy, 15 and 12 on Enhancement. The
two are within 4 on four: Windwalker's Herald list and WotLK build, Retribution and Subtlety.
Today's gear reads higher on three: by 89 on Windwalker's All-Time list, 24 on Survival's Herald
list and 83 on its WotLK build. On the five, what Fate changed since was chosen with the new weapon
in hand and reads lower with the old one: Deft Ametrine in the sockets that held Adept Lava Coral
(Windwalker's Obtainable list, with Frayed Scoundrel's Cap, Loop of Eightfold Eyes and a Hissing
Rune on the off hand; Enhancement's two, with Skullfish Soup on the list and Elder Magus Pendant and
Band of Flesh on the build), and Chaos Talisman where Dragonspine Trophy was, with Embershard
Pendant, Bloodclot Band, Stormrage Signet Ring and Skullfish Soup (Arms, which also changed its
chest and feet, and Unholy). A list's gear follows its weapon, so a build without the weapon is not
the record with another weapon in the hand. On Subtlety the two are one profile: the batch's file
and the stored old build have the same lines but for the comments, and its three runs (2,187.35 on
the run of record and 2,187.91 on the baseline leg on git 0429222, 2,188.50 on d57cd60) are an
eleventh reading of the engine build (Open rulings). The landing: nine builds are the old builds as
stored, which is what Fate asked for. Three are today's record with the old weapon, where its run of
record reads more than 5 above the old build: Windwalker's All-Time list, Survival's Herald list and
its WotLK build. Under 5 the two cannot be told apart, and the old build stays: two runs of one
profile differ by up to 2 on most specs and by more on Windwalker, whose run of record and baseline
leg, the same file but for the stat weights box, read 6.0 apart on the All-Time build in this batch
(4,458.00 and 4,451.99) and 7.4 apart on the WotLK one (3,825.84 and 3,833.23). The exception for
the three is not in Fate's words and is his to keep or to undo (Open rulings, the last item). The
nine were put back from f606176 under the build's name: the profile and its report (`<DPS> - <Class>
<Spec> - Non-Vibroblade.simc` and `.html`, and so for the two other labels; the profile's lines are
the old record's but for its title, which gains the build's name, and its Report line), and on the
page the rows, stat panel, talents, sim date, Consumables panel and Buff worth panel that the record
had at that commit, leaf for leaf. Their numbers are those records' numbers: 4,212, 3,918 and 3,825
on Windwalker, 3,031 and 2,994 on Enhancement, 2,188 on Subtlety, 3,332 on Retribution, 3,496 on
Arms and 3,433 on Unholy. The three others land from the batch's runs of record by `rebase_list.js
--build`: 4,458 on Windwalker's All-Time list (4,458.00, plus or minus 1.7), 3,883 on Survival's
Herald list (3,883.17, 1.3) and 3,758 on its WotLK build (3,758.04, 1.2). Their rows are the
record's but for the hand, with the sources and badges the page had for every piece; set by hand,
the page tool leaving them alone, their Consumables panel (the record's, with an Adamantite
Weightstone on Windwalker's main hand) and their Buff worth panel, from the batch's 48 legs by the
rule, the armor rows under the plain note since no Vibroblade is worn (Totals 1,288, 1,197 and
1,191). The nine keep the panels of f606176, whose legs are in the summaries of 2026-12-08 under the
record's entry name (Totals: 1,213, 1,157 and 1,137 on Windwalker's Obtainable list, Herald list and
WotLK build; 759 and 751 on Enhancement; 783 on Subtlety; 852 on Retribution, 1,089 on Arms and 883
on Unholy). Each of the twelve carries a Consumables panel of its own. Every build reads under its
record, by 57 (Enhancement's Herald list) to 425 (Windwalker's All-Time list); no rule holds that, a
build being allowed to out-sim its record. On the page each is a pill beside its record:
`Non-Vibroblade` (id `non-vibroblade`), `Non-Jackhammer` (`non-jackhammer`) and `WotLK
Non-Vibroblade` (`wotlk-non-vibroblade`, with the WotLK build's tag, "Classic, TBC and WotLK gear
only"). The record's pill reads Vibroblade on Windwalker's All-Time and Obtainable lists and With
The Jackhammer on the three All-Time lists (`buildLabel`), and Standard on Herald as before.
Windwalker's Obtainable list is the first Obtainable list with a build, and a Herald list now shows
up to four pills. validate.js held the era rule to the id `wotlk` alone; it now holds it to an id
that begins with `wotlk-` too, and was tried on a copy of the page with a later item on such a
build, where it stops. The WotLK ranking and the rule that a Herald list reads above its WotLK build
still read the id `wotlk` alone, so a build without the weapon is in no ranking. How to read this
gains a sentence on the two builds. One thing was found in the browser and fixed: the line under the
number (DPS, the list, the build) did not wrap, and with the longer names it ran past a narrow
screen: by 55 px at 320 px and 15 px at 360 px on the four WotLK Non-Vibroblade views, and by 6 px
at 320 px on the three Non-Vibroblade views of Herald. Under 700 px it now breaks before the build's
name, which stays whole. The summary is stored whole in list/Buff worth (`2026-12-09 non-weapon
builds - summary.csv`): 51 of its rows are of record, the 145 of the nine other entries feed no
panel. 12 share pages are added (167). Not covered, and told to Fate with the batch: a record that
wore the weapon before the weapon test has no old build without it. Thirteen records: the All-Time
lists of Survival, Enhancement, Outlaw, Subtlety and Fury, which carry builds without it under the
name of their weapon (Heartrazor; Blackout Truncheon and Hand of the Deceiver; Night Blade,
Heartrazor and Blackout Truncheon; Night Blade and Heartpierce; With BRE and UTB + UTB), and eight
with none: the Obtainable lists of Survival, Enhancement, Outlaw and Subtlety, the Herald lists of
Outlaw and Subtlety, Outlaw's WotLK build and Feral's All-Time list (Subtlety's Herald page now
shows the WotLK Non-Vibroblade build, which its list may wear). Read back before the patch went out:
the 140 stored records against their own reports and the page (12,897 checks, none disagrees; 122
records on d57cd60 and eighteen on 0429222); every Buff worth row from the nine stored summaries by
the rule (140 panels, 2,126 rows, none disagrees), the nine old builds on the board as it stood
before the weapon winners' summary; the Consumables panels of the twelve builds against the profiles
that ran; the dataset leaf for leaf against patch 380's (3,028 leaves, all of them new: the twelve
builds and five record labels; no leaf of patch 380 is changed or gone); in a browser, 144 views at
1400, 390, 360 and 320 px without a script error or a sideways overflow, the twelve new Buff worth
cards against their panels at 1400 and 390 px, and the 128 other cards against their text in patch
380's sweep, unchanged. validate.js runs without a warning, lint_profiles.js reads 0 errors and 0
warnings on 140 profiles, and gamedata.js, talentdata.js and sharepages.js pass their checks;
gamedata.json is unchanged, every piece being on the page already. The changelog entry's first
sentence has 89 characters. Out with Fate after this patch: the three builds on today's gear and the
engine build (Open rulings, the last two items), the engine build's control batch, and a consumables
test he asked for at 11:47 (`consumables-2026-12-09.zip`, 68 files, sent at 11:51: the ten Herald
records of patch 380 under Potion of the Tol'vir and Haste Potion, each with a stone or a Hissing
Rune on either hand), whose results may change the consumables of the Herald records these builds
sit beside.

A record must have its files (2026-12-09, patch 382). At 20:59 Fate asked what was left and got nine
points; he answered at 21:08. One of the nine was a gap found while answering: no gate noticed a
record without its profile or its report. On the tree of patch 381 (ea2028a), with the two files of
one build removed (Subtlety's WotLK Non-Vibroblade), validate.js passed, lint_profiles.js read 139
profiles and no error, and sharepages.js and gamedata.js passed their checks; CI runs the first
three. The linter read the profiles it found and nothing asked for the ones it did not find. A rule
for it had been proposed on 2026-10-12 (T14 of the project's list of that month) and never built.
Fate: "ok". lint_profiles.js now holds a list folder to the page the other way round: every record
the page stamps as a BracketSim run, a list of an entry or a build of one, has one .simc in its
folder and the .html report of that run beside it under the same name, and a report with no profile
beside it is an error too. list/old is not held, no gate running there, nor an entry another engine
stamped: the hidden Augmentation preview, whose profile is in list/old. A run on one folder holds
that folder's records alone. The tree passes as it stands: 140 records, 140 profiles each with its
report, and no other file in the three folders. The rule was tried on eleven copies of the tree with
one thing changed, and each came out as meant: a build without its two files and a list without its
two files (one error each, naming the record and the file that belongs there), a profile without its
report, a report without its profile (two errors), a second profile for one record, a stray report,
a file under another number (the older rule alone speaks), the Herald folder alone as it stands,
alone with a build gone, and alone with an All-Time record gone, which it does not read. With
list/old/All-time passed by hand the linter says what it said before, 332 errors and 12 warnings on
the Raidbots-era files. No page data, profile or number changes. Fate's other answers, for the
record. The consumables test: "go"; the batch of 11:51 is his to run, and patches 381 and 382 change
none of its ten records. The three builds on today's gear: he asked which build reads higher, and
was told that today's gear does on all three; the item stays open (Open rulings, the last item). The
eight records with no build without the weapon: "batch", to be cut on his okay ("attends mon okay
avant de faire le batch"). The engine build and a rule for a source left as the page tool's
placeholder: he asked for both to be explained again; no word yet. Augmentation: "do nothing for
now"; the entry stays a hidden preview. The two items of before BracketSim that are still listed
open (the health-timeline standard and the paladin proc inference) and gen_profiles.js: he asked
what was wanted of him, which is a word to close them. The project's list of what is left
(claude/site-todo.md, of 2026-10-13) is replaced on his word by the list of this evening. Read back
before the patch went out: the gates on the tree (validate.js without a warning, lint_profiles.js 0
errors and 0 warnings on 140 profiles, gamedata.js, talentdata.js and sharepages.js passing), and
the patch applied to two fresh clones of ea2028a, one with core.autocrlf on, with every gate on
each.

Fate's answers of the evening, and one batch for all that needs a run (2026-12-09, patch 383). At
21:25 he answered the points left open at 21:08. The builds without the weapon: "c'est le plus haut
que je veux". The three on today's gear stay as landed, the open ruling is closed, and the standing
ruling now says which build it is: the one that reads highest, the old build where the two cannot be
told apart, and, for a record with no old build, the record with the best other weapon in the hand.
The eight records with no build without the weapon, the consumables test and the engine build's
control: "fait un seul batch avec tout dedans", three times, with "control" on the last. One batch
went out at 21:31 (`all-in-one-2026-12-09.zip`, 318 files, cut from ea2028a), its three parts kept
apart by their folders. Folders A0 to A3: the consumables test of 11:51 as it was cut, its 68 files
byte for byte; patches 381 to 383 change none of its ten records. Folders B0 to B4: a build without
the weapon for each of the eight, the record as it stands with one line changed, the hand's, cut as
a run of record with stat weights and its Buff worth legs (8 and 120 files). The weapon is the best
other one the weapon test of 2026-12-08 read in that hand, on records that have not changed since:
Heartrazor in the main hand on Survival's Obtainable list (4,004 in the test, against a control of
4,228); Blackout Truncheon in the off hand on Enhancement's Obtainable list (3,016 against 3,099;
Hand of the Deceiver read 3,013); The Night Blade in the off hand on Outlaw's Obtainable list,
Herald list and WotLK build (3,599, 3,326 and 3,220 against 3,915, 3,616 and 3,495) and on
Subtlety's Obtainable and Herald lists (2,387 and 2,228 against 2,469 and 2,309). Feral was not in
that test: its All-Time list takes Distant Land, the main hand it wore before 2026-12-06, with its
three gems and Superior Impact (4,529 on Fate's control run of 2026-12-07, against 4,615). No stone
changes, each weapon being of the kind of the one it replaces, and each socket of a weapon holds its
record's common gem. The builds keep their record's other gear, which the landing of patch 381
showed is not always the best under another weapon; Fate was told, and may send profiles of his own.
Folder C: the baseline leg of each of the 122 records still on git d57cd60, as the repository's
generator cuts it, to be read against the baseline each has in the stored summaries. Read back
before it went out: all 318 files carry the roster's character and realm; the 68 are the consumables
batch's; the 122 are the stored profiles under the run options, less the trinket line BracketSim
writes itself; the 120 legs are their record's legs but for the hand's line and two title lines. At
the return: the consumables part by the plan of the morning (a gain must pass the scatter of two
runs of one profile); the eight builds landed under the labels Non-Vibroblade (six), WotLK
Non-Vibroblade (Outlaw's WotLK build) and Non-Jackhammer (Feral); the control read spec by spec, and
only a spec that moves run again with its legs. Also on his word that evening. validate.js fails a
row whose source is still the page tool's placeholder ("ok"): for an item the page has never shown,
rebase_list.js writes "SOURCE?" and says so, the source is written by hand, and nothing held that
step. The rule was tried on four copies of the page (the placeholder on a list row and on a build
row, an empty source, no source at all), and each stops the validator on the row; the 2,175 rows of
the page, builds and the hidden preview counted, have a source and none is the placeholder. The two
items of before BracketSim are closed and gen_profiles.js is dropped ("close"). Augmentation stays
as it is (his word of 21:08). Read back before the patch went out: the gates on the tree
(validate.js without a warning, lint_profiles.js 0 errors and 0 warnings on 140 profiles,
gamedata.js, talentdata.js and sharepages.js passing), and patches 382 and 383 applied in order to
two fresh clones of ea2028a, one with core.autocrlf on, with every gate on each. No page data,
profile or number changes.

The consumables test, read (2026-12-09, patch 384). Fate ran the test on its own, from the batch of
11:51 (`consumables-2026-12-09.zip`, 68 files), from 21:57 to 22:01, and sent the results at 23:46;
the single batch of 21:31, which held the same 68 files as its first part, had not been run. All 68
are whole runs of 20,000 iterations on git 0429222. Each report prints the file sent, wears its
record's gear, shows on each hand the buff its file names (a stone or a Hissing Rune, read in the
gear table) and the potion buff its file names, and has the stored record's constant buff tables; no
run is flagged. The grid is two potions (Potion of the Tol'vir, Haste Potion) by four pairings of
the hands (a stone or a Hissing Rune on each), eight cells a record; Enhancement runs no weapon buff
and has two. Potion of the Tol'vir reads above Haste Potion on all ten records: by 15.3 and 13.8 on
Windwalker's Herald list and WotLK build, 9.4 on Havoc's WotLK build, 9.2 and 8.2 on Enhancement's,
8.4 and 7.9 on Survival's, 2.9 on Subtlety's WotLK build, 2.2 and 2.7 on Assassination's. On the
main hand a stone reads 165 to 338 above a rune on the eight records that buff their weapons (165 on
Havoc, 212 on Subtlety, 239 and 258 on Survival, 278 and 268 on Windwalker, 337 and 338 on
Assassination). On the off hand the rune is ahead on Survival (by 9.2 and 6.6) and on Windwalker's
list (4.3), the two are level on Windwalker's WotLK build (the stone 1.1 ahead, inside the scatter
of that spec's runs), and the stone is ahead on Havoc (23.0), Subtlety (29.9) and Assassination
(50.9 and 53.1). So eight of the ten already run their best cell, as landed in patch 380: 4,100.81
and 3,945.00 on Survival, 4,235.53 and 4,140.98 on Windwalker, 3,890.20 and 3,819.43 on
Assassination, 2,752.83 on Havoc's WotLK build and 2,279.14 on Subtlety's (each within 2.5 of its
run of record but Windwalker's WotLK build, 6.1 under it, as its baseline leg was 5.4 under that
morning). The two others are Enhancement's, the only two on Haste Potion: on Potion of the Tol'vir
the list reads 3,097.31 against 3,088.15 and the WotLK build 3,064.29 against 3,056.14, plus or
minus 1.5 to 1.6 each at 95%. The stat weights of their runs of record had put the gain at 5.4 and
5.2. Nothing lands from the test itself: a record's number is its run of record, and a Buff worth
panel is measured on the consumables its record runs. The single batch was cut again at 23:53
(`all-in-one-v2-2026-12-09.zip`, 317 files) and replaces the first cut. Parts B and C are the first
cut's, byte for byte (the eight builds without the weapon, 128 files; the control of the 122 records
on d57cd60). The consumables part is out. Part D is Enhancement's four Herald records and builds on
Potion of the Tol'vir, each as a run of record with its Buff worth legs (4 and 56 files): the list
and its WotLK build, which the test has settled, and their two builds without Vibroblade, which were
not in the test and land on the potion only if it reads higher on them too (their baselines as
landed are in part C). Part E is one cell for each of the seven other Herald records that run Haste
Potion (Fury's list and WotLK build, Fire's list, Restoration's WotLK build, Shadow's list,
Affliction's list and WotLK build), with the potion its spec's All-Time list runs, Golemblood Potion
on Fury and Volcanic Potion on the casters, to be read against the record's baseline in part C.
Those seven were not in the test Fate asked for; by the stat weights of their runs of record the
other potion would read 0 to 8 higher (Fire 8, Restoration, Shadow and Affliction 3 to 6, Fury 0 to
2), where the same sum gave 5 for Enhancement and the runs gave 8 to 9. A cell that wins needs a run
of record before anything lands. Read back before the batch went out: all 317 files carry the
roster's character and realm; the 250 of parts B and C are the first cut's; the 56 legs of part D
are their record's legs but for the potion; the seven cells of part E are their record's baseline
with the other potion. The test's summary is stored in list/Buff worth (`2026-12-09 consumables test
- summary.csv`); it feeds no panel. No page data, profile or number changes. The patch was cut a few
minutes past midnight. Its changelog entry is filed under 2026-12-09, the day of the test, of its
reading and of the batch, and is kept to six lines: so the page's date does not move for a patch
that changes nothing on the page, and the day's newest entry for visitors (patch 381's) keeps its
first sentence inside the first 4 KB the header reads. A first draft of fifteen lines pushed that
entry to byte 4,710, and the page then read the whole file, over 400 KB, for the same line. Seen
with it, and written with the open rulings: the page takes the first 4 KB as soon as they hold an
entry for visitors, and nothing checks that the entry's first sentence is whole in them. Read back
before the patch went out: every cell named here against the reading of the 68 reports; the header's
line as the page computes it from the first 4 KB of the new file (patch 381's sentence, whole); the
gates on the tree; and patches 383 and 384 applied in order to two fresh clones of dce6d15 (patch
382 as Fate applied it), one with core.autocrlf on, with every gate on each.

The single batch, read and landed (2026-12-10, patch 385). Fate applied patches 383 and 384 (146c8a6
and 5a82d90), ran the batch's second cut (`all-in-one-v2-2026-12-09.zip`) from 00:21 to 00:50 and
sent the results at 00:52. All 317 files came back, none with an error: whole runs of 20,000
iterations on git 0429222. Each report prints the file that was sent. On 97 of them one gear line is
printed with the same options in another order: the hand's line of six of the eight builds, written
here with enchant_id last, which SimulationCraft prints before drop_level. The readers now take a
gear line with the same options as the same line. The eight runs of record of the builds (folder B0,
stat weights on) wear their record's gear slot for slot but for the hand, which holds the weapon as
cut with the buff the file names, and have the record's talents, race and constant buff tables.
Their 120 legs (B1 to B4) wear their build's gear, and each leg's buff tables differ from its
baseline's by what the leg switches and by nothing else. The 122 control runs (C) wear the stored
report's gear and have its buff tables. Enhancement's four runs of record on Potion of the Tol'vir
(D0) are the stored profiles but for the potion line, with the record's gear, talents and constant
buff tables, and the potion's own buff where Haste Potion's was; their 56 legs (D1 to D4) read as
legs do. The seven potion cells (E) are the control's files but for the potion line, and their runs
differ from the control's by the potion's buff alone. No run is flagged. The eight builds.
Survival's Obtainable list with Heartrazor in the main hand reads 4,004.85 (4,005 on the page; 4,230
with Vibroblade); Enhancement's with Blackout Truncheon in the off hand 3,015.50 (filed as 3,015,
the summary's number; 3,099); with The Night Blade in the off hand, Outlaw's Obtainable list
3,599.02 (3,915), its Herald list 3,324.01 (3,616) and its WotLK build 3,219.77 (3,220; 3,494),
Subtlety's Obtainable list 2,386.08 (2,468) and its Herald list 2,227.77 (2,228; 2,309); Feral's
All-Time list with Distant Land 4,526.58 (4,527; 4,615 with The Jackhammer). The reading each weapon
was chosen on is the weapon test of 2026-12-08 for seven (4,003.97, 3,015.94, 3,599.28, 3,325.50,
3,219.93, 2,386.53 and 2,228.19, in that order) and Fate's control of 2026-12-07 for Feral (4,529):
each run of record is within 2.5 of it, across the two engine builds. Each build lands under its run
of record on its record's header, the title line naming the build: `list/Obtainable/4005 - Hunter
Survival - Non-Vibroblade`, `list/Obtainable/3015 - Shaman Enhancement - Non-Vibroblade`,
`list/Obtainable/3599 - Rogue Outlaw - Non-Vibroblade`, `list/Herald/3324 - Rogue Outlaw -
Non-Vibroblade`, `list/Herald/3220 - Rogue Outlaw - WotLK Non-Vibroblade`, `list/Obtainable/2386 -
Rogue Subtlety - Non-Vibroblade`, `list/Herald/2228 - Rogue Subtlety - Non-Vibroblade` and
`list/All-time/4527 - Druid Feral - Non-Jackhammer`. rebase_list.js wrote the eight on the page;
every item was on it already, so no source was to write. It said one thing, as expected: Outlaw's
WotLK Non-Vibroblade build eats Skewered Eel, like the WotLK build it is cut from, where the Herald
list eats Skullfish Soup. Each of the eight carries a Consumables panel of its own, its record's, no
stone or rune changing with the weapon, and a Buff worth panel from its own legs by the rule, on its
record's rows, the armor rows with the plain note on the seven that held Vibroblade. The record's
pill is named on the five lists that had no build: Vibroblade on the four Obtainable lists, With The
Jackhammer on Feral's All-Time list. Subtlety's Herald builds are put in the order the other specs
have (WotLK, Non-Vibroblade, WotLK Non-Vibroblade), and the lists of builds stand in the page's
order on the five specs. A build keeps its record's gear, which was chosen with the weapon in hand:
Fate was told on 2026-12-09 that a build with gear of its own could read higher, and a profile of
his would take its place. Enhancement on Potion of the Tol'vir. Runs of record on the potion against
the runs of record on Haste Potion: the Herald list 3,095.60 against 3,088.48, its WotLK build
3,064.12 against 3,058.34, its Non-Vibroblade build 3,034.73 against 3,031.20 and its WotLK
Non-Vibroblade build 2,997.82 against 2,993.64, plus or minus 1.5 to 1.6 each, the last two against
runs on d57cd60. Like for like, baseline legs on git 0429222: 3,097.63 against the consumables
test's 3,088.15 and 3,063.89 against its 3,056.14 for the list and the WotLK build; and for the two
builds without Vibroblade, which the test had not read, 3,035.29 against the control's 3,030.60 and
2,998.46 against the control's 2,991.89, so 4.7 and 6.6 higher, where the error of two runs allows
2.2. All four land on the potion: the rule written with patch 384 was that the two builds follow
only if it reads higher on them too. They are filed under 3096, 3064, 3035 and 2998 (git mv from
3088, 3058, 3031 and 2994), and on the page nothing moves but the number, the stamp, the potion of
the four Consumables panels and the Buff worth figures: the gear, the talents and the stat panels
are the same, the report's stat table being read before the potion is drunk. The four Buff worth
panels are the new legs on the new numbers: 56 rows, none moving by more than 10, the Potion row
reading 22, 19, 19 and 20 where Haste Potion's read 13, 14, 15 and 14. The note of the two
Vibroblade rows stands: Puncture Armor is up 82.11% and 81.93% of the fight in the new reports, and
the note says 82%. The list stays above its WotLK build, and its ranks do not move (18th of 27 on
Herald, 16th of the 27 WotLK builds). The seven potion cells, each against its record's control run
in the same batch, where the error of a difference is 1.1 to 2.5: on Volcanic Potion Fire reads
4,309.81 against 4,350.45 (40.6 lower), Shadow 4,483.89 against 4,504.67 (20.8 lower), Affliction's
WotLK build 3,489.64 against 3,496.68 (7.0 lower), Restoration's WotLK build 4,996.57 against
5,001.33 (4.8 lower) and Affliction 3,571.27 against 3,573.50 (2.2 lower); on Golemblood Potion
Fury's WotLK build reads 4,418.45 against 4,420.84 (2.4 lower) and Fury's list 4,514.87 against
4,511.49 (3.4 higher). Nothing changes on the seven. Fury's list is the one cell above its control,
by a little more than the error of its two runs (2.4), while the WotLK build of the same spec reads
lower on the same potion: Fate is told, and a run of record with its legs (17 files) would settle it
if he wants it. The stat weights had put the other potion 0 to 8 higher on these seven (the account
of patch 384): that sum does not read what a potion is worth, on Fire least of all (8 higher by the
sum, 41 lower by the run). The engine build's control is read in Open rulings, where its item is
closed: against the baselines they had, the 122 records read 0.1 lower on average on the new build,
and no spec moves. 148 records since this patch, 81 lists and 67 builds: 28 are runs on git 0429222
and 120 on d57cd60; by the day of their run, 44 of 2026-12-07, 76 of 2026-12-08, 16 of 2026-12-09
and 12 of 2026-12-10. The page's code changes in one place, the update line under the header (Open
rulings, the item of patch 384, closed): parseChangelogTop says whether the text holds the day
whole, and headIsEnough takes the first 4 KB of the changelog only when they give the line the whole
file would give. Tried on every cut from 200 to 24,000 bytes of six changelogs (the files of patches
383, 384 and 385, and three made for it: a long entry above the day's newest for visitors, a day
that holds one entry about the repository, and a first sentence astride byte 4,096): of 142,806 cuts
the new rule takes 125,891 and never shows another line than the whole file's, where the rule it
replaces took 103,015 and showed another line on 613. In a browser, five cases: on this patch's file
the line is this patch's sentence from one request of 4 KB, and the list of the day opens on one
read of the whole file; with the entry pushed out or the sentence astride, the whole file is read at
once and the sentence is whole (the page of patch 384 showed "Twelve Non-Vibroblade and Non-J" on
the second); a day held whole in the 4 KB is read once, where it was read twice; a server that
ignores Range is read once. The changelog entry's first sentence has 87 characters. Drawn by the
page's own code at every width from 320 to 1,920 px, the header keeps under it the height it has
under the timeless notice at all but 27 widths (322 to 334 and 459 to 472 px), none a common
screen's; on real loads at 23 widths from 1,920 to 320 px the page does not move. A first draft of
115 characters moved the page by 19 px at 169 widths, 360, 375, 390 and 393 px among them, and the
sentence of patch 381 would move it at 39 under this day's date. Stored: the batch's summary
(`list/Buff worth/2026-12-10 single batch - summary.csv`, 317 rows, with its entry in that folder's
README), of which 188 rows are of record. 8 share pages are new and 7 are written again
(Enhancement's seven, a list's page naming the spec's two other numbers): 175. gamedata.json is
unchanged. Read back before the patch went out: every record of the tree against its own report (148
records, 13,644 checks, none disagrees); the 148 Buff worth panels from the ten stored summaries by
the rule (2,245 rows, none disagrees); the 148 Consumables panels against the profiles that ran,
every record's where patches 380 and 381 had read 22 (none disagrees); the dataset view by view
against patch 384's (eight views added; sixteen changed, which are Enhancement's four Herald views
in the leaves named above, the five lists that take a pill for their record and a first build,
Outlaw's and Subtlety's Herald lists for their new builds, and the order of the lists of builds on
the five specs; nothing else); 760 renders, the 148 list and build views and the four overviews at
320, 360, 390, 768 and 1,400 px, none with a script error or a sideways overflow; the Buff worth
cards at 1,400 and 390 px (148 cards as their panels; 136 read as in the sweep of patch 381,
Enhancement's four changed and eight are new); the copy buttons on five views (Enhancement's Herald
list copies potion=potion_of_the_tolvir); the gates on the tree (validate.js without a warning,
lint_profiles.js 0 errors and 0 warnings on 148 profiles, gamedata.js, talentdata.js and
sharepages.js passing); and the patch applied to two fresh clones of 5a82d90 (patch 384 as Fate
applied it), one with core.autocrlf on, with every gate on each.

Augmentation's Solo build, published (2026-12-11, patch 386). Fate sent two All-Time runs of
Augmentation on 2026-12-10, Solo and Support, each made on BracketSim's own page ("Run on my PC")
and split in 31 parts, and asked the next day: "est-ce que tu peux publier les deux build?". Asked
where and which, he chose the All-Time list with the other specs ("Dans la liste All-Time") and the
first alone for now ("Solo seulement"), Support waiting for the batch (Standing rulings,
"Augmentation"). The entry evoker_augmentation loses hidden:true and the preview it had been since
the Raidbots days (2,304, a group sim on Raidbots Advanced, whose profile stays in list/old) and
takes the Solo run through rebase_list.js: 2,036, the talents, the stat panel (Intellect 306,
Stamina 1,182, crit 28.87%, haste 31.31%, mastery 2.99%, versatility 9.49%) and 15 rows. The number
is the banner's, 2,036 from all 31 parts together (19,969 iterations); the stored report is the
first part alone (2,037.7, error 6.8, 646 iterations), on git 0429222 and WoW 12.1.7.71263. Its
boxes are the record set with Flame Cap: the report's table of constant buffs is Devastation's, line
for line. The record is the last of 28 on All-Time (Subtlety, 27th, reads 2,587). Twelve rows carry
a source the page already had for the item at that level, and three were written by hand: Lightning
Etched Specs (Crafted, Engineering), Planewalker Treads (Ulduar, Algalon the Observer, HM only as
every piece of that boss on the page) and Sunblood Amethyst (Halls of Atonement, Halkias, the
Timewalking version at 47, as Signet of the False Accuser of the same dungeon). The stored profile
is the one the report prints, 119 lines, but for four things: region=us and server=thrall (the
roster rule), and the neck and the two rings, which ran as bonus_id=1808 under two gems and are
written 1808/10878 under a comment that says so. The standing ruling has such a profile run again
with the second socket named before it lands; this one lands ahead of that run on Fate's word, which
is what "provisional" says, and the Solo file of the batch names the socket. The page's code changes
are these. PROF_WEAR names an item that asks its wearer for a profession (Lightning Etched Specs,
Engineering): profsOf adds "Engineering (to wear the head)" to the Professions line, the row wears
an "Engineer only" badge with its line in the key, and the text copy says both. pageSimTag prints
"provisional" beside a number whose stamp says "page sim". An entry draws the tabs of the lists it
has, where only a hidden entry did: Augmentation shows All-Time alone, and an address of a list it
lacks opens the class's best spec on that list, as a hidden entry's did (evoker/augmentation/herald
opens Devastation's Herald list). "How to read this" says what a provisional number is (Numbers) and
names the new badge (Badges). The two descriptions say 28 specs and the share image is redrawn with
28 from the project's source (Cinzel and IBM Plex Mono, the source's fonts): the same drawing of the
27 source is the repository's assets/og.png byte for byte, and the new file differs from it in 338
pixels, all inside the digit's box; the two image addresses read og.png?v=4 so that a cache takes
the new file. The rest of the code is as it was: the class list, Rankings, Best per class and the
share pages already left out a spec with no number on a list. Not on the page yet: a Buff worth
panel for the record (the Buff worth view reads 27 specs on All-Time, as before) and the Support
build. Support is BracketSim's group mode, "max support": Fatedefile beside a Fury Warrior, a Shadow
Priest, a Devourer Demon Hunter and a Marksmanship Hunter with a Protection Warrior tanking, the
Evoker's number being what its buffs add to the others; Fate's run read 1,741 with the socket proc
he then refused on Hail-Strung Belt. BracketSim's option block took two lines for it on 2026-12-11:
Fate asked that morning for a proposal of what the string should carry, and the block he pasted at
noon ends with the comment lines "Augmentation mode: max support" and "Augmentation group: Fury
Warrior, Shadow Priest, Devourer Demon Hunter, Marksmanship Hunter", after the consumables, whose
last line is now "Weapon off hand". Not confirmed on a run yet: that Batch Sim reads the two lines,
and the word for the solo mode, since Fate pasted the max support block only. A batch of 36 files
for the two builds was cut and sent to Fate the same day (17 legs a build and the two records; its
Solo files write "Augmentation mode: solo", a guess), then held on his word: one batch when every
Augmentation build is made. list/Buff worth/make_batch_all.py does not write these lines yet, so it
leaves Augmentation's records out and names them; run on this tree it writes the 2,282 files of the
148 other records, each byte for byte as the tree of patch 385 gives it. Rules new with this patch,
each tried on deliberate faults: validate.js's LISTS_CARRIED and PROF_WEAR with SKILL_PROF (15
faults, all caught: the exception removed, naming a list the page lacks, another list, a list that
does not exist, none, a spec that is not listed or is hidden again, a spec with three lists, a
reason that promises; the item out of PROF_WEAR, another profession, a skill line SKILL_PROF does
not name, an item that asks for none, a crafted source of another profession, the table gone), and
the linter's rule that a stored run in parts, the "in N parts" of its header and the stamp's "page
sim" go together (4 faults, all caught: the stamp without the words, the header without the parts, a
whole run's report in the report's place, a whole run stamped "page sim"). gamedata.json is rebuilt
for three items (34355, 45615 and 178826; simulationcraft/simc 59dceae, 266 items). 149 records
since this patch, 82 lists and 67 builds: 29 are runs on git 0429222 and 120 on d57cd60; by the day
of their run, 44 of 2026-12-07, 76 of 2026-12-08, 16 of 2026-12-09 and 13 of 2026-12-10; 148 are
whole runs of 20,000 iterations and one is the run in parts. 2 share pages are new
(evoker/augmentation/ and evoker/augmentation/alltime/) and the 175 others are written again for the
image's address: 177. The changelog entry's first sentence has 90 characters. Drawn by the page's
own code at every width from 320 to 1,920 px, the header keeps under it the height it has under the
timeless notice at all but 6 widths (322 to 325 and 457 to 458 px), none a common screen's; on real
loads at 18 widths from 1,920 to 320 px the page does not move. Read back before the patch went out:
every record of the tree against its own report (149 records, 13,868 checks, none disagrees), and
the new profile against the profile its report prints (the four differences named above and no
other); the dataset view by view against patch 385's (two views changed, the entry and its All-Time
list, and nothing else); 765 renders, the 149 list and build views and the four overviews at 320,
360, 390, 768 and 1,400 px, none with a script error or a sideways overflow, with the new view,
Rankings, the Buff worth view and the opened "How to read this" panel looked at; the four copy
buttons of the new view (Copy link gives evoker/augmentation/alltime/, Copy SimC the four consumable
lines of the profile, the text copy the Professions line and "Engineer only"); the gates on the tree
(validate.js without a warning, with the note of the list exception; lint_profiles.js 0 errors and 0
warnings on 149 profiles; gamedata.js, talentdata.js and sharepages.js passing); and the patch
applied to two fresh clones of e91c237 (patch 385 as Fate applied it), one with core.autocrlf on,
with every gate on each.

Retribution, Arms and Unholy back on Bonereaver's Edge (2026-12-30, patch 388). Fate passed a note
that morning ("Revert UH, Ret and Arms to BRE because Jackhammer oversimming, Druidman doesn't have
uptime data for those specs, the same reason why Feral was oversimming") and asked whether it could
be done as asked. It took no run: each list's Non-Jackhammer build is its record of before the
weapon test, with its report and its panels. A first draft, shown to him and not published, made
that build the record and kept the run with The Jackhammer beside it as a build tagged "Uncalibrated
proc"; he ruled the build out (Standing rulings, The Jackhammer is off Retribution, Arms and
Unholy). On the three entries the All-Time record takes the build's whole field set as the page held
it (number, stamp, talents, stat panel, rows, Consumables and Buff worth panels) and
`builds.alltime` and `buildLabel.alltime` go: the lists read 3,332, 3,496 and 3,433. In
list/All-time the three runs with The Jackhammer are removed and the three others take the record's
name, each profile's title and Report lines with it. rotationdata.js and sharepages.js write their
files again: 146 records and 1,377 lines, the 143 other records' rows unchanged; 174 pages, the
three build pages removed and twelve written again for the lists' numbers. CONFIG.updated moves; no
other line of the page outside the dataset changes. 146 records since this patch, 82 lists and 64
builds: 26 are runs on git 0429222 and 120 on d57cd60; by the day of their run, 44 of 2026-12-07, 76
of 2026-12-08, 13 of 2026-12-09 and 13 of 2026-12-10. On the All-Time board Arms is 18th (from
16th), Unholy 20th (from 18th) and Retribution 21st (from 20th); each still reads above its
Obtainable list. The changelog entry's first sentence has 94 characters. Read back before it went
out: rebase_list.js, run on each of the three records against the page as changed, writes the same
page byte for byte and warns of nothing (number, date, talents, stats and rows, from the profile and
its report); the three reports are byte for byte the files of the tree before, and each profile
differs from its file there in the two header lines alone; the dataset against the tree before (on
the three entries the All-Time record is the old build's field set and the list has no build; no
other entry and no other list moves; outside the dataset the date alone); each Buff worth Total
against the number it is a share of; validate.js prints the same notes as on the tree before; the
gates on the tree (validate.js, lint_profiles.js with 0 errors and 0 warnings on 146 profiles,
sharepages.js, rotationdata.js, gamedata.js and talentdata.js); and 35 renders in Chrome, the three
lists, Best per class, Rankings, Buff worth and the opened "How to read this" panel at 1,400, 1,024,
768, 390 and 320 px, none with a script error or a sideways overflow. The old address of each of the
three builds, as a path through 404.html and in its "#" form, opens its list. Landed by a push from
the working session on Fate's go, with no patch file for him to apply: he had asked the same morning
whether reports could be checked and the site updated directly.

Demonology on BracketSim's build git e0781a7 (2026-12-30, patch 389). Fate sent a share link for his
Demonology Obtainable list that afternoon and asked for the checks and a direct update (Open
rulings, BracketSim's build git e0781a7). The link's run could be read and not filed, so the records
come from the batch he ran from 14:12 to 14:25 (`demonology-control-2026-12-30.zip`): Demonology's
five runs of record with stat weights, their 85 legs and 140 control runs. All 230 are whole runs of
20,000 iterations on git e0781a7 and each mean is the summary's number. Each run was read against
the file that ran: the talents, consumables and gear lines its report prints are the file's on 226
(the four others are Devourer's control runs, whose printed talent string lacks two granted nodes),
no weapon buff is missing, each of the 150 record runs, baselines and control runs shows the buff
tables of its stored report (Enhancement's nine list Flametongue Weapon as well) and each leg its
baseline's tables but for what it switches. The five records: All-Time 3,467 (3,466.62, plus or
minus 0.9; it read 3,434), its Nibelung build 3,706 (3,705.75, 2.2; 3,673), Obtainable 3,345
(3,344.79, 0.9; 3,312), Herald 2,979 (2,978.71, 0.8; 2,944) and its WotLK build 2,974 (2,974.44,
0.8; 2,941). The link's run of the day before read 3,344.3 on the same build. In each report the
Felguard's Legion Strike carries the gain (32 or 33 DPS, 54.9 to 57.0 casts from 42.0) and no other
line moves by more than 3. Each report prints the stored profile line for line (region= and server=
aside, which a report never prints), so a profile of record is the stored file with five header
lines written again: the engine build, the result, the report's name, the sim date and the stat
weights. Haste gains 0.12 to 0.31 in the weights of the five and now reads above versatility on
All-Time and Obtainable and above crit on the Nibelung build and the Herald list. The reports' 42
CRLF pairs each are stored as LF, and so are the summary's 231. rebase_list.js changes eleven values
on the page, the five numbers with the entry's own copy of All-Time's and the five stamps, and warns
of nothing; talents, stat panels and rows stay as they were. The five Buff worth panels are written
from the batch's rows by the rule (a cell is the baseline minus the leg, or the leg minus the
baseline for Power Infusion with the rotation's line out and for the armor debuffs; Hunter's Mark is
the number times 3/103): 73 of the 80 cells change, by 16 at most. The same reading of the stored
summaries gives the five panels the page had, cell for cell (the two All-Time panels from
`2026-12-08 full raid set`, the three others from `2026-12-08 batch`), and twelve other panels of
the page from `2026-12-10 single batch`. rotationdata.js writes one line anew (Shadow Bolt on the
Obtainable list, 93 casts from 94; the section shows the warlock's own lines, not the pet's) and
sharepages.js six pages. 146 records since this patch, 82 lists and 64 builds: 5 are runs on git
e0781a7, 26 on 0429222 and 115 on d57cd60; by the day of their run, 44 of 2026-12-07, 71 of
2026-12-08, 13 of 2026-12-09, 13 of 2026-12-10 and 5 of 2026-12-30. On the Herald board Demonology
is 20th (from 21st, passing Unholy); it stays 19th on All-Time, 18th on Obtainable and 20th among
the WotLK builds. The changelog entry's first sentence has 86 characters and was measured with the
page's own fonts (Cinzel and IBM Plex, served from their npm copies; the session's network reaches
neither Google's fonts nor the live site): at every width from 320 to 1,920 px the header keeps the
height it has under the timeless notice but at 431 to 435 px, where it is one line shorter, and on
real loads at 24 widths from 1,920 to 320 px the page moves at 433 px alone. The sentence of patch
388 (94 characters) went out unmeasured: by the same measure it made the header one line taller at
320 to 325 and 436 to 498 px, which ends with this entry taking its place as the day's first. Read
back before it went out: rebase_list.js, run again on each of the five records against the page as
changed, writes the same page byte for byte; the dataset against the tree before (Demonology alone
moves, and on it the numbers, the stamps and the panels' cells alone; outside the dataset the page
is the same file); each record's number against the summary, its report's mean and its file name,
and its stamp against the day of its run; each profile against its file in the tree before (lines 5,
6, 8, 9 and 26 differ and no other) and against the profile its report prints; each stored report
and the stored summary against the batch's file (the same bytes but for the line endings); each
panel against the stored summary by the rule, its Total against baseline minus bare and each share
against its cell; the gates on the tree (validate.js, lint_profiles.js with 0 errors and 0 warnings
on 146 profiles, sharepages.js, rotationdata.js, gamedata.js and talentdata.js); the generator on
the tree (2,237 files for 145 records, as before); and 50 renders in Chrome, Demonology's five
views, Rankings, the Buff worth view on All-Time and on Herald, the home view and the opened "How to
read this" panel at 1,400, 1,024, 768, 390 and 320 px, none with a script error or a sideways
overflow, the Rankings row reading 19th at 3,467, 18th at 3,345, 20th at 2,979 and 20th at 2,974. It
goes out by a push from the working session on Fate's go, as patch 388 did. Affliction's and
Destruction's lot (`affliction-destruction-2026-12-30.zip`) is handed to him with it.

Affliction, Destruction and two All-Time fixes on git e0781a7 (2026-12-30, patch 390). Fate passed a
message of server58's that afternoon, a screenshot dated 11 December that listed eleven Obtainable
links and four All-Time items (the Bonereaver's Edge revert of patch 388, and links for Feral,
Destruction and Windwalker), with "Now do those. Don't do demo lock since it's the same link and
don't do the revert because they are already done". The fourteen links were read in a browser, each
a run of 20,015 iterations on git e0781a7 kept until 28 January. The eleven Obtainable links are the
page's Obtainable lists: the same item, item level, bonus ids, enchant and gems on every slot (Beast
Mastery's Herkuml War Token aside, bonus 6710 on the link and no bonus_id on the stored line) and
the number within 1 (Assassination 4,172, Balance 3,462 against 3,461, Retribution 3,056, Arcane
2,731, Unholy 3,165 against 3,166, Subtlety 2,469 against 2,468, Elemental 2,943 against 2,944,
Enhancement 3,100 against 3,099, Arms 3,264, Beast Mastery 2,584 against 2,583, Havoc 3,028); their
talents and action lists were not read, and nothing lands from them. The three All-Time links differ
from their records: Feral's (NFi2vnivf8, a run of a character named Serverman, 4,623) by the neck's
first gem and both rings' enchant; Destruction's (gqes3hBdqU, a run of Fatecastr, 3,810) by the
boots and both rings; Windwalker's by more than gear (Open rulings, Windwalker's rotation and
talent). A link's report cannot be brought into the tree, so each change was written on Fate's
stored profile and run: a lot of 75 files (the two fixes as runs of record with their legs, each
also on the build beside its record, and nine Windwalker test runs), which he asked to have in one
archive with the lot of patch 389 ("make everything in one zip please"), 245 files run from 16:29 to
16:39 (`all-in-one-2026-12-30.zip`; list/Buff worth/README.md). All 245 are whole runs of 20,000
iterations on git e0781a7 and each mean is the summary's number (four print at a half and are a
finer figure in the csv: Affliction's All-Time record, 4,276.50, is 4,276). Each run was read
against the file that ran: the talents, consumables and gear lines its report prints are the file's
on all 245, no weapon buff is missing, each of the 28 record runs and baselines shows the buff
tables of its stored report and each leg its baseline's but for what it switches (Feral's two bare
runs keep `bleeding` on the target, the druid's own). The eleven records: Affliction's All-Time list
4,276 (4,276.50, plus or minus 1.0; it read 4,142), its Nibelung build 4,485 (4,484.60, 2.1; 4,349),
Obtainable 4,138 (4,137.51, 0.9; 4,005), Herald 3,682 (3,682.39, 0.8; 3,573) and its WotLK build
3,594 (3,594.00, 0.8; 3,497); Destruction's All-Time list 3,811 (3,811.06, 0.9; 3,704), its Nibelung
build 3,923 (3,923.29, 1.7; 3,850), Obtainable 3,669 (3,668.80, 0.9; 3,592), Herald 3,165 (3,165.42,
0.8; 3,127) and its WotLK build 3,100 (3,100.09, 0.8; 3,048); Feral's All-Time list 4,623 (4,622.61,
2.5; 4,615). On the nine run as stored the imp's Firebolt carries the gain: all of it on
Affliction's five (100.0 to 104.4 casts from 79.0, no other line moving by 3), and 33 to 67 of it on
Destruction's four (86.6 to 93.7 casts), where Lake of Fire adds 3 to 7 and no other line moves by
more than 4. A record run and its baseline leg, two runs of one file, are 0 to 3 apart. The two
fixes, each read against the list as it was on the same build. Destruction's All-Time list: 3,811.06
with the three pieces against 3,794.87 as it was (a run of record of the same batch; 3,795.67 in the
afternoon's control), 16 apart on errors under 1; Lake of Fire, Chaos Bolt and Cataclysm gain 19
(11, 5 and 3) and Incinerate loses 7, on 73 haste rating where the list had 92, 87 crit from 70 and
55 versatility from 50. On the Nibelung build the three pieces read 3,908.03 against 3,923.29, so
that build keeps its boots and rings (the higher lands: Standing rulings, A build without the
weapon). Feral's All-Time list: 4,622.61 with the gem and the enchants (4,620.56 on its baseline
leg) against 4,614.81 as it was (the control), 6 to 8 apart on errors of 2.5, over the 5 that tells
two whole runs apart; on the Non-Jackhammer build the change reads 4,521.57 (4,521.87) against
4,529.02 in the control and 4,527 on the page, so that build stays. The Jackhammer's line keeps
`bonus_id=6710` as stored where the link writes 9051 at the same item level 33. Signet of the
Highborne Magi (134537) is new to the page: at 47 it is the Timewalking version of a Darkheart
Thicket ring, legal on All-Time alone as Arch-Druid's Tainted Seal of the same dungeon is (Standing
rulings, Timewalking pieces), with one gem and the Socket Proc badge. Its source reads "Darkheart
Thicket — Shade of Xavius (Timewalking)": Wowhead's item page, the Warcraft Wiki and WoWDB name that
boss (read 2026-12-30; the ring of the same name that The War Within added is another id, 246201).
gamedata.json was rebuilt for it and for Versatile Ruby (213461) by `node gamedata.js --fetch`, at
the head of SimulationCraft's midnight branch (2b8e9c6, WoW 12.1.7.71586, the build of BracketSim's
git e0781a7; it was 59dceae, 12.1.7.71401): two ids in, four out that only the three runs with The
Jackhammer had named (150524, 32217, 33728, 54578), and no entry that stays changed, at that commit
or at 59dceae. A profile of record is the stored file with five header lines written again (the
engine build, the result, the report's name, the sim date and the stat weights) on the nine, and
with three gear lines changed as well on the two fixes; each report prints its profile line for line
(region= and server= aside). The reports' CRLF pairs (43 on Destruction's, 50 on Affliction's, 72 on
Feral's) are stored as LF, and so are the summary's 246. rebase_list.js changes 58 values on the
page: the eleven numbers (with each entry's own copy of All-Time's) and stamps, and on the two fixed
lists the stat panel and three rows; it warns of nothing once the ring's source is written, and
names two notes it carries on Affliction's Obtainable and Herald lists, both still true of them. The
eleven Buff worth panels are written from the batch's rows by the rule: 161 of the 175 cells change,
Power Infusion by 16 to 23 and Drums by 10 to 18 on the ten warlock panels, where no other row but
Total and Consumables moves by more than 8, and Feral's by 8 at most. rotationdata.js writes two
lines anew (Incinerate at 110 casts from 115 on Destruction's All-Time list, Shred at 157 from 159
on Feral's) and sharepages.js seventeen pages. 146 records since this patch, 82 lists and 64 builds:
16 are runs on git e0781a7, 26 on 0429222 and 104 on d57cd60; by the day of their run, 44 of
2026-12-07, 60 of 2026-12-08, 13 of 2026-12-09, 13 of 2026-12-10 and 16 of 2026-12-30. On the boards
Affliction is 13th on All-Time and on Obtainable (from 14th, passing Devastation) and 14th on Herald
(from 15th, passing Outlaw), Destruction 16th on Herald (from 17th, passing Balance) and still 16th
on the two others, Feral still 8th on All-Time; among the WotLK builds Affliction is 13th (from
14th) and Destruction 16th (from 18th). During the work Fate wrote "make sure that all the names,
realm and region are mine in all the reports": the tree and the batch were read against his list and
lint_profiles.js holds it from this patch on (Standing rulings, Characters). The rule was tried on
Fury's All-Time record, one change at a time: another name, another region, another realm, no
server= line, a second actor line, another class's actor line, a report of another character and a
report whose heading alone names another each fail, and the name in another case passes the roster
and fails on the report. The changelog entry's first sentence has 85 characters and was measured
with the page's own fonts: at every width from 320 to 1,920 px the header keeps the height it has
under the timeless notice but at 432 to 435 px, where it is one line shorter, and on real loads at
24 widths the page moves at 433 px alone. Read back before it went out: rebase_list.js, run again on
each of the eleven records against the page as changed, writes the same page byte for byte; the
dataset against the tree before (25 entries are identical, the page outside the dataset is the same
file, and on the three entries only the numbers, stamps and panel cells of the eleven runs move,
with the stat panel and three rows of each fixed list, each of those rows read field by field); each
record's number against the summary, its report's mean and its file name, and its stamp against the
day of its run; each profile against its file in the tree before (lines 5, 6, 8, 9 and 26 differ,
and the three gear lines of a fix) and against the profile its report prints; each profile and
report against Fate's list; each stored report and the stored summary against the batch's file (the
same bytes but for the line endings); each panel against the stored summary by the rule, its Total
against baseline minus bare and each share against its cell; the order of the lists and of each
WotLK build under its Herald list; the gates on the tree (validate.js, lint_profiles.js with 0
errors and 0 warnings on 146 profiles, sharepages.js, rotationdata.js, gamedata.js and
talentdata.js) and on a fresh clone, with and without core.autocrlf; the generator on the tree
(2,237 files for 145 records, as before); and 85 renders in Chrome, the eleven views of the records,
Feral's Non-Jackhammer build, Rankings, the Buff worth view on All-Time and on Herald, the home view
and the opened "How to read this" panel at 1,400, 1,024, 768, 390 and 320 px, none with a script
error or a sideways overflow, the Rankings rows reading as above. It goes out by a push from the
working session on Fate's go. Windwalker's lot (`windwalker-2026-12-30.zip`) is handed to him with
it.

Windwalker on the rotation fix and Crane Vortex (2026-12-30, patch 391). Fate ran the lot handed
with patch 390 from 17:22 to 17:35 (`windwalker-2026-12-30.zip`; Open rulings, Windwalker's rotation
and talent; list/Buff worth/README.md): the eight runs of record with stat weights and their 128
legs. All 136 are whole runs of 20,000 iterations on git e0781a7, all Fateruler's, and each mean is
the summary's number (three legs print a mean at a half). Each run was read against the file that
ran: the talents, consumables and gear lines its report prints are the file's on all 136, no weapon
buff is missing, each of the 16 record runs and baselines shows the buff tables of its stored report
but for Mortal Wounds on the target (no Rising Sun Kick is cast), and each leg its baseline's but
for what it switches; the leg with Power Infusion and the list's own line in shows no Power
Infusion, as on the old list. The eight records: All-Time 5,232 (5,232.40, plus or minus 1.7; it
read 4,883), its Non-Vibroblade build 4,775 (4,774.75, 1.7; 4,458), Obtainable 4,902 (4,902.47, 1.6;
4,576), its Non-Vibroblade build 4,580 (4,579.68, 1.6; 4,212), Herald 4,573 (4,572.78, 1.6; 4,236),
its WotLK build 4,472 (4,471.83, 1.6; 4,147), its Non-Vibroblade build 4,254 (4,254.24, 1.6; 3,918)
and its WotLK Non-Vibroblade build 4,124 (4,123.58, 1.6; 3,825). Against its test run of 16:29 on
the same list with Rising Star, each reads 98 to 128 higher, what 15% of its Spinning Crane Kick
came to (98 to 129); Spinning Crane Kick is 750 to 986 DPS on the eight, 18.2 to 19.1% of the
damage. A record run and its baseline leg, two runs of one file, are 2.6 to 7.3 apart, beyond their
stated error, as Windwalker's runs were before (the four beyond 3 in the afternoon's control were
its own). The All-Time Non-Vibroblade build reads 32 above the link's 4,743 and keeps its gear. A
profile of record is the file of the lot under its header: the stored profile with five header lines
written again, its 134 action lines replaced by the 146 of the new list, the talents line, and the
actor line on the two that wrote fateruler; each report prints it line for line (region= and server=
aside). The reports' CRLF pairs (107 on the two WotLK builds, 109 on the six others) are stored as
LF, and so are the summary's 137. rebase_list.js changes 25 values on the page, the eight numbers
(with the entry's own copy of All-Time's), stamps and talent strings, and names the four notes it
carries on the Vibroblade rows. Those quoted Puncture Armor's time on the target from the old
reports and are written again by hand from the new ones: 94.66% and 94.71% on All-Time and
Obtainable, "95%" where the notes said 92, and 94.13% and 94.11% on Herald and its WotLK build,
"94%" where they said 91. Stat panels and rows stay. The eight Buff worth panels are written from
the batch's rows by the rule, the Power Infusion cell from the leg with the rotation's line out: all
120 cells change, Total by 35 to 71 more, Drums by 18 to 48 less on seven (the old list cast Zenith
under Bloodlust), a teammate's Annihilator with Phantom Blade by 101 to 128 more on the four builds
without Vibroblade. rotationdata.js asked for six sentences and named twelve that no record reads:
rotationtext.js has them (Zenith when it is down and Fists of Fury is less than 3 seconds away;
Tiger Palm below 3 Chi with Fists of Fury less than a global cooldown away, and below 5 Chi when
Energy is about to cap; Blackout Kick and Spinning Crane Kick during Zenith; Spinning Crane Kick at
3 Chi or more). Each of the eight sections shows 13 lines where it showed 16 or 17: Spinning Crane
Kick 32 to 35 casts from 4 to 6, Blackout Kick 66 or 67 from 49 or 50, Fists of Fury 19 to 21 from
16 to 18, Zenith 5 as before, and Rising Sun Kick, 39 to 42 before, gone. assets/rotations.js holds
1,347 lines for 146 records (1,377 before). The new talent string is a legal level-30 build by
talentdata.js, and the page draws Crane Vortex taken and Rising Star not. sharepages.js writes nine
pages. 146 records since this patch: 24 are runs on git e0781a7, 21 on 0429222 and 101 on d57cd60;
by the day of their run, 42 of 2026-12-07, 59 of 2026-12-08, 8 of 2026-12-09, 13 of 2026-12-10 and
24 of 2026-12-30. On the boards Windwalker is 4th on Obtainable (from 6th, passing Fury and Fire),
3rd on Herald (from 6th, passing Fury, Shadow and Fire) and 3rd among the WotLK builds (from 6th),
and stays 5th on All-Time. The changelog entry's first sentence has 86 characters and was measured
with the page's own fonts: at every width from 320 to 1,920 px the header keeps the height it has
under the timeless notice but at 435 px, where it is one line shorter, and on real loads at 24
widths the page does not move. Read back before it went out: rebase_list.js, run again on each of
the eight records against the page as changed, writes the same page byte for byte; the dataset
against the tree before (27 entries are identical, the page outside the dataset is the same file,
and on Windwalker only the numbers, stamps, talent strings, panel cells and the four notes move);
each record's number against the summary, its report's mean and its file name, and its stamp against
the day of its run; each profile against its file in the tree before (lines 5, 6, 8, 9 and 26 of the
header, the action lines, the talents line and the actor line differ, and no other), against the
list its own test run printed and against the profile its report prints; each profile and report
against Fate's list; each note on Vibroblade against the report it quotes; each stored report and
the stored summary against the batch's file (the same bytes but for the line endings); each panel
against the stored summary by the rule, its Power Infusion cell against the leg with the rotation's
line out, its Total against baseline minus bare and each share against its cell; the order of the
lists and of the WotLK build under its Herald list; the gates on the tree (validate.js,
lint_profiles.js with 0 errors and 0 warnings on 146 profiles, sharepages.js, rotationdata.js,
gamedata.js and talentdata.js) and on a fresh clone, with and without core.autocrlf; the generator
on the tree (2,237 files for 145 records, as before); and 65 renders in Chrome, Windwalker's eight
views, Rankings, the Buff worth view on All-Time and on Herald, the home view and the opened "How to
read this" panel at 1,400, 1,024, 768, 390 and 320 px, none with a script error or a sideways
overflow, the Rankings row reading 5th at 5,232, 4th at 4,902, 3rd at 4,573 and 3rd at 4,472. It
goes out by a push from the working session on Fate's go. With it, every item of server58's message
is on the site or answered: the eleven Obtainable links matched the page, the revert was patch 388,
Demonology patch 389, Feral and Destruction patch 390, Windwalker this one.

The batch of 2027-01-02: Restoration Druid, a Windwalker link and the stone token. Fate passed three
BracketSim links at 03:00, each a whole run of that night on one of his characters, on git b7d043b,
the build of every record: Restoration Druid's All-Time list without Nibelung (QCCswRShH5, 3,594.6)
and with it (AhW7xjGFqY, 4,013.1) on Promoting, and "Wastewalker simmed higher for WW with Vibro"
(MdRdQYLRdm, 5,210.8) on Fateruler. Each was read in the cloud browser, its share page for the gear
and its full report for the build, the talents and the printed profile (a link's report cannot be
filed: the shell does not reach bracketsim.gg). The Windwalker link is the All-Time record (5,176)
with three things changed, Wastewalker Helm, Flask of Endless Rage and Skewered Eel, on the record's
talents; its Gear table prints "enchant: { +6 Crit }" on the helm. The druid's two links hold one
talent string and differ by the staff (Abracadaver at 45, Nibelung at 47) and the boot enchant
(Precision, Haste); the first prints `enchant=6crit` on its head line and names its second ring
`bloodoath_signet` beside the id of Ritual Commander's Ring. The token explained the Windwalker link
before any run: at the link's own crit weight (8.63 a point) 6 crit is 52 DPS, and 5,211 less 52 is
under the record, as the 272 runs of 2026-12-30 had the helm, the flask and the food. The lot
`resto-druid-and-tests.zip` (60 files, sha256
d7420787a0842bbd0b0642a8ed949068018122ac7cd752037bb75184cdc3fe94) was cut the same night on a
scratch copy of the tree in which the spec existed (a provisional entry, the two profiles under
Balance's option boxes, Arcane Intellect for the spec in make_batch.py), so that the repository's
generator wrote the druid's 30 legs as it writes any record's: folder `0 record`, the two runs of
record with stat weights; folders 1 to 4, the legs; folder `5 tests`, 28 runs that change one thing
each (Windwalker's record, the link as run, the link without the token and the record with the helm
alone, three runs of each; the druid's two links as run; its boot enchants crossed; and Havoc, Arms
and Unholy on All-Time and Obtainable as stored and without their token). The lot was read back
before it left against sources other than the scripts that wrote it: the links' item links slot by
slot, the first link's printed profile line by line (two lines differ, the token and the ring's
name), the generator's baselines and the stored records. Fate ran it from 10:42 to 10:44. 60 whole
runs of 20,000 iterations on git b7d043b, none with an error, each on the roster's character of its
class, each report printing its file; the only notes are the known ones (Mystic Touch on a monk's
target and Chaos Brand on a Havoc's with their boxes unticked, a food printed under another name on
six runs). The druid: 3,558.9 (its baseline leg 3,558.8) and 3,974.6 with Nibelung (3,976.5); the
links as run 3,593.4 and 4,011.3, within 2 of what they read that night; Haste on the record's feet
3,553.0, Precision on the Nibelung build's 3,974.6. Windwalker: record 5,180.0, 5,180.9 and 5,179.3;
link as run 5,212.9, 5,216.5 and 5,207.3; link without the token 5,163.4, 5,166.0 and 5,162.4;
record with the helm 5,169.5, 5,168.8 and 5,163.8. The six records as stored read within 2 of their
numbers of record. Landed from it, on Fate's go: the two stored runs (each profile is what its
report prints under the header, region and server written, by the rule that rebuilds Balance's
stored file from its report byte for byte), the entry druid_restoration after druid_balance (its
fields that no run gives taken from Balance: colour, the Consumables panel, the rows of the Buff
worth panel, the Power Infusion row's note being the plain one since this rotation has no line of
its own for it), the list and the build through rebase_list.js (15 rows each, every source carried
from a row the page had, no SOURCE? to write), the two panels by the panel rule from the batch's csv
numbers, and the share image, redrawn from the project's source (claude/share-image.svg) by the
method its header gives: the same drawing with 28 is the repository's file byte for byte, and the
new one differs from it in 315 pixels, all inside the digit's box. Windwalker is not touched. The
six records keep their token until the run of their correction lands: Fate ruled it with the go
(Open rulings). Checked before the go: the dataset by entry id (28 entries as they were, one new);
validate.js (1,277 rows, 29 specs), lint_profiles.js (0 errors and 0 warnings on 149 profiles),
sharepages.js (178 pages), rotationdata.js (1,364 lines for 149 records), gamedata.js and
talentdata.js (31 strings, all legal level-30 builds) on the tree and on a fresh clone with and
without core.autocrlf; the generator on the tree; and the page in Chrome at 1,400, 1,024, 768, 390
and 320 px with no script error and no sideways overflow: the druid's list and its Nibelung build,
its address without a list and on the two lists it lacks (which open Feral's), Balance's and Feral's
views, Rankings (18th at 3,559), the Buff worth view and the home view.

Until 2026-10-22 (Raidbots):

Fix set is cut per list directory and linted to zero. Sims run at 50k
iterations (`calculate_scale_factors=0` halves runtime when weights aren't
needed). Three checks on every report before a number is accepted: every
`*_proxy` fires near its calibration in the proc details, `power_infusion`
is absent from the buff tables, and no augment rune appears. Files are then
renamed to the new DPS prefix (the prefix drives rail ordering — use
Vibroblade-inclusive numbers as-is), the list directory is replaced
wholesale, and the page rebases DPS, stats, and talents from the reports,
gated on `validate.js` monotonicity against the untouched lists.

## Tooling

- `node validate.js index.html` — page dataset gate (blocking in CI).
  Since 2026-10-11 it holds every row to the game data in `gamedata.json`.
  Since 2026-10-12 it fails a row whose alternates were measured on a
  number its list no longer has. Since 2026-11-27 a belt simmed with a
  socket proc beside its buckle is an exception by name (BELT_PROC_OK),
  data like the item-level exceptions: printed on every run, and failing
  once the page no longer shows the row that way. Since 2026-11-28 a list
  simmed with a one-handed main hand and nothing in the off hand is one
  too (ONE_HAND_ALONE_OK). Since 2026-12-06 a Herald list must read above
  its WotLK build (the build whose id is `wotlk`); equal fails. Since
  2026-12-07 it holds CONFIG.buffWorthDate, the day the Buff worth view
  states (there when the page carries rows, a real date, not after
  CONFIG.updated); fails an item that names two sources at one item
  level, a build's rows counted; and warns of a row note that has
  outlived what it was written beside: one that says "below" or "these
  numbers" on a row with no alternate, or that quotes a four-digit
  number its list does not show (a date is not one).
  Since 2026-12-09 it holds a build whose id begins with `wotlk-` to the
  WotLK build's era rule (patch 381), and fails a row whose source is
  still `rebase_list.js`'s placeholder, "SOURCE?", or that has no source
  (patch 383).
  Since 2026-12-11 (patch 386) a listed spec that carries fewer than
  three lists is an exception by name too (LISTS_CARRIED, with the lists
  it has), and an item whose wearer needs a profession must be named in
  the page's PROF_WEAR with the profession of its skill line
  (SKILL_PROF); until then any such item failed.
- `node talentdata.js --fetch` — rebuilds assets/talents.js, the talent
  trees the Talents card draws (since 2026-11-24): node order per class
  and, for the rows 11 class and 10 spec points can reach, each talent's
  place, spell, ranks and icon, and the lines that leave it. Sources:
  SimulationCraft's trait_data.inc, WoWAnalyzer's talent tables (icon
  names) and Raidbots' talents.json (places, lines, active or passive;
  since 2026-11-25). A run that cannot reach Raidbots
  carries the places on file over and says so. The page reads
  a list's string against the file in the browser, so a new string needs
  no rebuild; a game patch that changes a tree does. `node talentdata.js
  --check` reads every string on the page and exits 1 on one that is not
  a legal level-30 build of a known spec. Not a CI gate.
- `node gamedata.js <simc checkout>` or `node gamedata.js --fetch` —
  rebuilds `gamedata.json` from SimulationCraft's client tables, for the
  ids the page and the list profiles name. Run it when a row or a profile
  line brings in a new item, gem or enchant: both gates fail on an id the
  file does not hold. `--check` only reports what is missing.
- `node lint_profiles.js [--advisory] [--page index.html] <dir>...` —
  profiles vs page and rulings. CI runs it on the three list folders and
  an error blocks (the `--advisory` flag is for trying a rule out). Since
  2026-10-22 a `.simc` file with the BracketSim header is held to the page
  (filename DPS, prov engine, talents, every gear line against its row) and
  to none of the Raidbots house-style rulings; a `.txt` file in a list
  folder is an error (they live in `list/old`, where the old rulings still
  apply if a folder there is passed by hand). Since
  2026-10-11 it compares every gear line with its page row: id, item
  level, gems and enchant, rings, trinkets and proxy lines included,
  and holds each calibrated proc to the encoding solved for its spec.
  Since 2026-10-12 it fails a list that wears the Helm and Pauldrons of
  Desolation without the 2-piece token on its head line, any other head
  token that is not the crit of a Full buffed list's weapon stones, and a
  line that leaves a socket of its item empty. Since 2026-12-07 it reads
  the shoulders= and wrists= lines of a BracketSim profile, which it had
  taken for no gear line at all (its list of slots knew the Raidbots
  spellings, shoulder= and wrist=): 256 lines on the 128 profiles had
  been held to nothing, and all were found to agree with their rows. The
  same day it began to fail a spec whose records are not all simmed as
  one race, the record ruled to differ being an exception by name with
  its ruling (RACE_OK: Restoration's All-Time record, a Pandaren among
  four Orcs), and a BracketSim profile with no race= line; and to warn
  of a BracketSim gear line with no ilevel=, whose level the engine
  picks (15 lines that day, Frost DK's All-Time neck among them, to be
  written as each record is re-run). A run on one folder reads the races
  of that folder alone.
  Since 2026-12-09 (patch 382) it holds a list folder to the page the
  other way round: every record the page stamps as a BracketSim run, a
  list or a build, has one profile in its folder and the report of that
  run beside it under the same name, and a report with no profile beside
  it is an error. Until then a record whose two files were gone passed
  every gate. `list/old` is not held (the Raidbots-era profile of the
  Augmentation preview stays there; since 2026-12-11 the entry is a
  BracketSim record in `list/All-time` and is held like the others),
  and a run on one folder holds that folder's records alone.
  Since 2026-12-11 (patch 386) a record whose stored report is the first
  part of a run in parts must say "in N parts" in its header's Result
  line and be stamped "page sim" on the page; a whole run carries
  neither.
  Since 2026-12-30 (patch 390) it holds a profile of record to Fate's
  character of its class (Standing rulings, Characters): the actor line's
  name, case aside, `region=` and `server=` against ROSTER, and the report
  beside the profile to the name the profile writes, in its heading and in
  the profile it prints.
- `node stale.js --simc <path to simc>` — the staleness screen: runs
  every list profile unchanged on a local SimulationCraft build and lists
  those more than 5 DPS, and three standard errors, from the number on
  file. An instrument, not a gate, and never a number of record. Run it
  after a SimC data update that retunes a class: about an hour on two
  cores at 10,000 iterations, and an interrupted run resumes.
- `node diffdata.js old.html new.html` — dataset delta between two builds;
  run on HEAD~1 vs HEAD before pushing a rebase.
- `talent_sim_gen.cpp` — level-30 legal-build enumerator for profileset
  sweeps (`--tree both`, `--list`, `--exclude-file`).
- `node rebase_list.js --spec <page id> --list <list> --profile <.simc>
  --report <.html> [--dry]` — rebases one list on a BracketSim run: number,
  talents, prov, stat panel and rows from the profile and its report; names
  and qualities from `gamedata.json`, sources, enchant spells and badges
  carried from rows the page already has. Says what it could not resolve
  (an item never shown before, an enchant with no spell on file) and exits
  1 until those are written by hand. Since 2026-10-22. Since 2026-11-27 it
  holds a report BracketSim split in parts to the number its banner gives
  for all parts, carries from a build's rows as from a list's, writes the
  Socket Proc badge on a helm, bracers, a neck or a ring one gem over its
  item's sockets, and gives a new build none of its record's row notes
  (Devourer's WotLK build had taken the Standard list's note on Pendant of
  the Violet Eye, a Raidbots-era trinket race). Since 2026-11-28 its
  consumables check reads the elixir line too, says when a profile switches
  off a flask or an elixir the panel shows, and reads a build against the
  panel the build carries. Since 2026-12-07 it names every row note it
  carries, to be read against the new run, and reports as a problem a
  note whose item the run no longer wears; a new build, which takes no
  note from its record, reports none.
  Since 2026-12-07 (patch 366) it also takes a mean the report prints at
  a half on either side: Batch Sim's summary rounds a finer figure than
  the report shows (2,188.50 is 2,188 on Subtlety's WotLK build).
- `node sharepages.js`: writes the share pages (since 2026-12-07): a
  small page for every list and build of a listed spec, at the words of
  its view as a path (`warrior/fury/herald/`,
  `warrior/fury/herald/wotlk/`, and `warrior/fury/` for the spec alone,
  which is its All-Time list): 177 pages for 28 specs, 82 lists and 67
  builds, a spec having a page for each list it carries. A page carries
  the view's card (title with the number of record or the build's, a
  description, the class's colour, the site's
  share image) and one line of script that sends a visitor to the view;
  a link preview reads the card and runs no script. Everything a card
  says is read off index.html, the site's address from its rel=canonical
  and the image from its og:image, so the pages are written again after
  any change of a number, a name, a build or a spec: after
  `rebase_list.js`, in the same patch. `node sharepages.js --check`
  fails on a page that is missing, differs from what would be written,
  or is left over from a view that is gone, and is a CI gate. The script
  removes its own leftovers and touches no file it did not write (its
  pages carry a mark). The page's Copy link button gives these
  addresses; an address with no page, a build since renamed say, falls
  to 404.html, which sends it to the view by its name.
- `rotationdata.js` since patch 392 (2026-12-30) also reads each report's damage table for the
  shares (a row with rows under it at its bracketed total; pets' rows added to the button of the
  same name; pets scaled when a pet that is not out all fight makes the table pass 100%), sorts
  rows into Cooldowns and Priority (`RACIALS`, `CD_CASTS`), and takes each icon from
  `rotationicons.json`. That file is written by hand: spell icons from WoWAnalyzer's
  `src/common/SPELLS` and `TALENTS` (by id, by name where the id differs), item icons from
  Wowhead's tooltip data. A new ability or item with no icon stops the tool, which names it; add
  the icon name Wowhead shows on its page. Two more errors: a damage table that does not add up to
  100% within 1.5, and an id with no icon.
- `node rotationdata.js` writes `assets/rotations.js`, the Rotation section's rows (2026-12-29,
  patch 387); `--check` exits 1 when the file is not what a rebuild would write and is a CI step;
  `--dump` prints every record's lines with their conditions as simplified. Run it in every patch
  that lands or re-runs a record: the rows are read from the record's report, so a new report
  means new rows, and the check fails until they are rebuilt. For each record it reads the report
  beside the profile: the action priority list with each line's count, the spell each executed
  line resolves to, and the talents taken. The rotation is the lines with a count of 0.5 or more,
  in the list's order, a called list read where it is first called by a line that can be true (a
  list the report leaves out because none of its own lines executed is read from the profile).
  Lines that are not a button are left out (variables, list calls, auto attack, pooling, fragment
  pickup, the external Power Infusion line), and so is the pre-combat list. A condition is
  simplified before its sentence is looked up: a talent the report does not list is false, there
  is one enemy, no hero tree, no tier set, no raid event, level 30, and `equipped.` and
  `trinket.N.is.` are read off the profile. The sentences are in `rotationtext.js`, written by
  hand, keyed by entry id and by the line as `--dump` prints it (`action|condition`; `action|*`
  for the action under any condition; `@list` for a list called under a condition, put in front
  of its lines' own). Four things are errors that name the line and stop the write: a line that
  fires with no sentence; a sentence no record reads any more; a line that fired although its
  condition simplifies to "never", which means a rule about the character is wrong; and a list
  with executed lines that no call can reach. A sentence says what the condition says at level 30
  and no more: where a condition rests on a talent the build lacks, the sentence is what is left
  ("On cooldown" for a cooldown held for a talent nobody takes at 30). When a record's talents
  change, its conditions simplify differently and ask for sentences of their own.
- `gen_profiles.js` (page-to-profile generation, planned in October,
  druid pilot first) is dropped (Fate, 2026-12-09: "close"). It was
  never started: the profiles of record are BracketSim's exports of
  Fate's characters, and `rebase_list.js` goes from the profile to the
  page.

Every commit that modifies index.html also adds a dated CHANGELOG.txt
entry stating what changed — the page-facing record of ruling B.
CHANGELOG.txt is the single canonical file, served by the site and
linked relatively from the header. The header notice reads the first
4 KB of that file when the page loads (a Range request) and shows the
first sentence of the newest entry, 120 characters at most, so an
entry's first sentence is what a visitor reads; the newest day's other
entries are read, with the rest of the file, when a visitor opens the
list, or at once if the first request fails. Since 2026-12-07 (patch
355) the line and the list are the visitor's: an entry tagged repo,
tooling or docs is in neither, so the line shows the newest entry that
is not one of those, and the whole file is read at once when the first
4 KB hold none. CONFIG.notice is only
what shows until the feed
loads, or in its place when the fetch cannot run (file://, offline). It
stays timeless, and about as long as a feed line so the page does not
jump when the feed replaces it; no commit needs to touch it.

Commit messages are prose paragraphs — what changed and why, with
flagged-but-not-applied items listed separately.
