// The sentence of each rotation line, read by rotationdata.js (2026-12-29).
//
// A key is a spec's line as rotationdata.js --dump prints it: the action, a bar,
// and the line's condition once simplified for the level-30 character. "action|*"
// is the sentence of that action under any condition, and "@list" the sentence of
// a list that is called under a condition; it is put in front of its lines' own.
// An empty sentence says that the line is used whenever it is available. A
// sentence is written by hand from the condition: when a report brings a line
// that has none, rotationdata.js stops and names it.
module.exports = {
  "warrior": {
    "charge|time<=0.5":
      "At the pull",
    "potion|target.time_to_die>300|buff.recklessness.up|target.time_to_die<25":
      "In the last 25 seconds of the fight",
    "wrecking_throw|buff.enrage.up":
      "While Enraged",
    "rampage|buff.enrage.remains<gcd":
      "Enrage is down or about to drop",
  },
  "warrior_arms": {
    "charge|time<=0.5":
      "At the pull",
    "potion|gcd.remains=0&debuff.colossus_smash.remains>8|target.time_to_die<25":
      "Right after Colossus Smash, or in the last 25 seconds",
    "ancestral_call|debuff.colossus_smash.up":
      "With Colossus Smash on the target",
    "mortal_strike|buff.colossal_might.stack<10":
      "Below 10 stacks of Colossal Might",
    "rend|dot.rend_dot.remains<=gcd|cooldown.colossus_smash.remains<2&dot.rend_dot.remains<=10":
      "Rend is about to drop, or has 10 seconds or less left just before Colossus Smash",
    "rend|dot.rend_dot.remains<=gcd*5":
      "Rend has 5 global cooldowns or less left",
  },
  "paladin": {
    "@finishers": "",
    "potion|buff.avenging_wrath.up|fight_remains<30":
      "With Avenging Wrath, or in the last 30 seconds",
    "divine_toll|cooldown.avenging_wrath.remains>15|fight_remains<8":
      "Avenging Wrath is more than 15 seconds away",
  },
  "deathknight": {
    "potion|variable.cooldown_check|fight_remains<25":
      "At the pull",
    "antimagic_shell|runic_power.deficit>40&death_knight.first_ams_cast<time":
      "For its Runic Power, when more than 40 short of the cap",
    "empower_rune_weapon|(rune<2|!buff.killing_machine.react)&runic_power<35":
      "Fewer than 2 runes or no Killing Machine, and under 35 Runic Power",
    "blood_fury|variable.cooldown_check":
      "On cooldown",
    "obliterate|buff.killing_machine.react=2|buff.killing_machine.react&rune>=3":
      "At 2 stacks of Killing Machine, or 1 stack with 3 or more runes",
    "howling_blast|buff.rime.react":
      "On a Rime proc",
    "frost_strike|!variable.rp_pooling&runic_power.deficit<30":
      "Within 30 Runic Power of the cap",
    "obliterate|buff.killing_machine.react&!variable.rune_pooling":
      "With Killing Machine",
    "obliterate|!variable.rune_pooling":
      "",
    "frost_strike|!variable.rp_pooling":
      "",
  },
  "deathknight_unholy": {
    "@racials": "",
    "blood_fury|buff.dark_transformation.up":
      "During Dark Transformation",
    "outbreak|dot.dread_plague.active_dots=0&fight_remains>gcd.max*2":
      "Dread Plague is not on the target",
    "dark_transformation|(variable.st_planning|variable.adds_remain)&!buff.blightfall.up|buff.blightfall.up&(fight_remains<3|buff.dark_transformation.up&buff.dark_transformation.remains<gcd*2|trinket.1.proc.any_dps.up&trinket.1.proc.any_dps.remains<gcd*2|trinket.2.proc.any_dps.up&trinket.2.proc.any_dps.remains<gcd*2|cooldown.dark_transformation.remains<3)":
      "On cooldown",
    "festering_strike|fight_remains>10&(buff.festering_scythe.up&(buff.festering_scythe.remains<=3|buff.festering_scythe_tt.remains<3)|!buff.festering_scythe.up&buff.festering_scythe_tt.remains<3)":
      "When Festering Scythe is ready, before it runs out",
    "death_coil|buff.sudden_doom.react|runic_power.deficit<=10":
      "On a Sudden Doom proc, or within 10 Runic Power of the cap",
    "death_coil|buff.dark_transformation.up|buff.forbidden_knowledge.up|buff.essence_of_the_blood_queen.remains<5&!buff.vampiric_strike.react":
      "Whenever there is Runic Power for it",
    "scourge_strike|buff.lesser_ghoul_ready.stack>=1":
      "With a Lesser Ghoul ready",
  },
  "hunter": {
    "potion|buff.trueshot.up&(buff.bloodlust.up|fight_remains<120)|fight_remains<31":
      "With Trueshot, under Bloodlust or in the last 2 minutes",
    "trueshot|variable.trueshot_ready":
      "On cooldown",
    "aimed_shot|buff.trueshot.up&buff.precise_shots.down":
      "During Trueshot, without Precise Shots",
    "arcane_shot|buff.precise_shots.up":
      "With Precise Shots",
  },
  "hunter_survival": {
    "potion|target.time_to_die<25|cooldown.takedown.ready":
      "At the pull",
    "kill_command|buff.tip_of_the_spear.stack=0":
      "No stack of Tip of the Spear",
    "boomstick|buff.tip_of_the_spear.up":
      "With Tip of the Spear",
    "wildfire_bomb|debuff.sentinels_mark.remains|full_recharge_time<4":
      "About to reach 2 charges",
    "kill_command|cooldown.takedown.remains<gcd&buff.tip_of_the_spear.stack<2":
      "Below 2 stacks of Tip of the Spear",
    "raptor_strike|cooldown.boomstick.remains>gcd*2|focus>=action.boomstick.cost+action.raptor_strike.cost":
      "Boomstick is more than 2 global cooldowns away, or there is Focus for both",
  },
  "hunter_beast_mastery": {
    "potion|cooldown.bestial_wrath.ready|fight_remains<31":
      "With Bestial Wrath",
    "barbed_shot|cooldown.bestial_wrath.remains<gcd|full_recharge_time<gcd":
      "Bestial Wrath is about to come off cooldown, or Barbed Shot is about to reach 2 charges",
    "barbed_shot|focus<75|full_recharge_time<gcd":
      "Below 75 Focus, or about to reach 2 charges",
    "cobra_shot|cooldown.bestial_wrath.remains>gcd":
      "Filler",
  },
  "mage": {
    "frozen_orb,line_cd=9999|": "At the pull",
    "ray_of_frost,line_cd=9999|": "At the pull",
    "blood_fury|variable.ff_trinket_timing|variable.ss_trinket_timing":
      "Right after Frozen Orb, or just before Ray of Frost",
    "potion|variable.ff_trinket_timing|variable.ss_trinket_timing|fight_remains<35":
      "Right after Frozen Orb, or just before Ray of Frost",
    "flurry|buff.brain_freeze.react&buff.thermal_void.down":
      "On a Brain Freeze proc",
    "glacial_spike|buff.glacial_spike.react|time-buff.rapid_refreezing.last_trigger<1.5":
      "When Glacial Spike is ready",
    "ice_lance|buff.fingers_of_frost.react":
      "With Fingers of Frost",
    "ice_lance|debuff.freezing.react>=6":
      "Target has 6 or more stacks of Freezing",
    "ray_of_frost|buff.icicles.react<=3":
      "At 3 Icicles or fewer",
    "flurry|cooldown_react":
      "Whenever it has a charge",
  },
  "mage_fire": {
    "potion|buff.combustion.up|target.health.pct>90|target.time_to_die<25":
      "At the pull, then with Combustion",
    "combustion|buff.hot_streak.up&!buff.combustion.up&target.health.pct<=90&(action.meteor.in_flight_remains<0.1&action.meteor.in_flight_remains>0|cooldown.meteor.remains>variable.combustion_meteor_delay&action.meteor.in_flight_remains=0)":
      "With Hot Streak, target at 90% health or less, as Meteor lands",
    "meteor|cooldown.meteor.ready&(buff.combustion.up&buff.combustion.remains>2|cooldown.combustion.remains>variable.meteor_combustion_delay|cooldown.combustion.remains<2&buff.hot_streak.up&!(target.health.pct>90))":
      "During Combustion, or when Combustion is more than 25 seconds away",
    "pyroblast|buff.hot_streak.up&!(cooldown.combustion.remains<variable.hold_hot_streak&!(target.health.pct>90))":
      "On Hot Streak",
    "fire_blast|buff.heating_up.up&!buff.hot_streak.up&!(action.scorch.executing&buff.heating_up.up)":
      "On Heating Up, to make a Hot Streak",
    "use_item|cooldown.combustion.remains<8":
      "Combustion is less than 8 seconds away",
  },
  "mage_arcane": {
    "potion|cooldown.arcane_surge.ready|fight_remains<35":
      "With Arcane Surge",
    "arcane_barrage|fight_remains<gcd.max*2&buff.arcane_charge.stack=4":
      "At 4 Arcane Charges, as the fight ends",
    "use_item|bracketsim_trinket_fallback.2":
      "On cooldown",
    "use_item|bracketsim_trinket_fallback.1":
      "On cooldown",
    "touch_of_the_magi|(prev_gcd.1.prismatic_bolt|prev_gcd.1.arcane_barrage|buff.arcane_surge.up&buff.arcane_surge.remains<12)&(buff.arcane_surge.up|cooldown.arcane_surge.remains>30)":
      "Right after Arcane Barrage, with Arcane Surge up or more than 30 seconds away",
    "arcane_surge|buff.lustrous_gleam.stack>=2|buff.lustrous_gleam.down":
      "On cooldown",
    "arcane_missiles|buff.clearcasting.react&buff.arcane_salvo.stack<12":
      "On a Clearcasting proc, below 12 stacks of Arcane Salvo",
    "arcane_barrage|buff.arcane_charge.stack=4&(((cooldown.arcane_orb.charges_fractional>0.95|cooldown.arcane_pulse.charges_fractional>0.95)&1>=variable.aoe_count|buff.clearcasting.react)&buff.arcane_salvo.react>=12|(buff.arcane_surge.remains>gcd.max|buff.arcane_surge.down)&buff.arcane_salvo.react=25)|buff.arcane_soul.up|buff.arcane_salvo.react>8&cooldown.touch_of_the_magi.ready":
      "At 4 Arcane Charges with Arcane Salvo high (12 with Clearcasting or an Arcane Orb charge, 25 otherwise), or above 8 with Touch of the Magi ready",
    "arcane_orb|buff.arcane_charge.stack<3":
      "Below 3 Arcane Charges",
    "arcane_barrage|!buff.arcane_surge.up":
      "Outside Arcane Surge, when nothing above can be cast",
  },
  "druid": {
    "@builder": "At 4 combo points or fewer",
    "tigers_fury|cooldown.bs_inc.remains<=1|cooldown.bs_inc.remains>10|variable.holdBerserk":
      "On cooldown",
    "rake|buff.prowl.up|buff.shadowmeld.up":
      "From stealth, at the pull",
    "potion|buff.bs_inc.up|fight_remains<32|buff.tigers_fury.up&!variable.holdPot":
      "With Tiger's Fury",
    "rip|combo_points>=5&refreshable&(buff.tigers_fury.up|remains<cooldown.tigers_fury.remains)":
      "At 5 combo points, when Rip can be refreshed",
    "ferocious_bite|combo_points>=5":
      "At 5 combo points",
    "rake|(buff.tigers_fury.up|remains<cooldown.tigers_fury.remains)&(refreshable&persistent_multiplier>=pmultiplier|remains<2|persistent_multiplier>pmultiplier)":
      "When Rake can be refreshed, or made stronger with Tiger's Fury",
  },
  "druid_balance": {
    "potion|variable.opener|variable.cds|fight_remains<=30":
      "At the pull",
    "berserking|buff.eclipse.up|buff.ca_inc.up|fight_remains<cooldown.ca_inc.remains":
      "During Eclipse",
    "sunfire|remains<2|refreshable&buff.eclipse.down&target.time_to_die>10":
      "Under 2 seconds left; outside Eclipse, as soon as it can be refreshed",
    "moonfire|buff.harmony_of_the_grove.down&(remains<2|refreshable&!buff.eclipse.up&!cooldown.force_of_nature.remains<dot.moonfire.remains)&target.time_to_die>10":
      "Under 2 seconds left; outside Eclipse, as soon as it can be refreshed",
    "eclipse|variable.eclipse_timings&(astral_power>60|charges_fractional=2)|fight_remains<15+buff.ca_inc.duration*(cooldown.ca_inc.remains<fight_remains-20)":
      "At 2 charges, or above 60 Astral Power",
    "starsurge|buff.eclipse.down&astral_power.deficit<20|buff.eclipse.up&action.starsurge.cost>1&(astral_power.deficit<10|cooldown.force_of_nature.remains>5+buff.eclipse.remains|buff.ascendant_stars.up)|buff.touch_the_cosmos.react|buff.starweavers_weft.react":
      "Outside Eclipse, within 20 Astral Power of the cap; during Eclipse, within 10",
    "use_items|buff.eclipse.up":
      "During Eclipse",
  },
  "shaman": {
    "healing_rain,line_cd=17|": "Every 17 seconds, for Acid Rain",
    "flame_shock|dot.flame_shock.refreshable":
      "When it can be refreshed",
    "ascendance|dot.flame_shock.ticking":
      "With Flame Shock on the target",
    "potion|dot.flame_shock.ticking":
      "At the pull, once Flame Shock is on the target",
    "lava_burst|buff.lava_surge.up":
      "On a Lava Surge proc",
    "lava_burst,line_cd=6.5|buff.lava_surge.up|dot.flame_shock.ticking":
      "Off cooldown, with Flame Shock on the target",
    "blood_fury|dot.flame_shock.ticking":
      "On cooldown",
  },
  "shaman_elemental": {
    "potion|buff.bloodlust.up|cooldown.ascendance.ready|fight_remains<31":
      "At the pull",
    "stormkeeper|cooldown.ascendance.remains>10|cooldown.ascendance.remains<gcd|fight_remains<20":
      "On cooldown",
    "flame_shock|!buff.master_of_the_elements.up&dot.flame_shock.refreshable":
      "When it can be refreshed",
    "lava_burst|!buff.master_of_the_elements.up&maelstrom.deficit>15&cooldown.lava_burst.charges_fractional>1.8&(!buff.storm_elemental.up|buff.wind_gust.stack=4)>=1":
      "About to reach 2 charges, more than 15 Maelstrom short of the cap",
    "lava_burst|!buff.master_of_the_elements.up&maelstrom.deficit>15&maelstrom>52":
      "Above 52 Maelstrom, more than 15 short of the cap",
    "earth_shock|buff.master_of_the_elements.up|maelstrom.deficit<15":
      "With Master of the Elements, or within 15 Maelstrom of the cap",
    "flame_shock|buff.master_of_the_elements.up&dot.flame_shock.refreshable":
      "When it can be refreshed",
    "use_item|!variable.trinket_2_special&variable.trinket_2_buffs&(cooldown.ascendance.remains>trinket.2.cooldown.duration-5|cooldown.ascendance.ready&!buff.stormkeeper.up|fight_remains<21)":
      "On cooldown",
  },
  "shaman_enhancement": {
    "flame_shock|!ticking":
      "Not on the target",
    "crash_lightning|!buff.crash_lightning.up":
      "Its buff is down",
    "lava_lash|!debuff.lashing_flames.up&time<5":
      "In the first 5 seconds",
    "lightning_bolt|buff.maelstrom_weapon.stack>=8&(cooldown.voltaic_blaze.remains<=gcd.max|cooldown.crash_lightning.remains<=gcd.max)":
      "At 8 or more Maelstrom Weapon, with Crash Lightning about to come off cooldown",
    "lightning_bolt|buff.maelstrom_weapon.stack>=5":
      "At 5 or more Maelstrom Weapon",
  },
  "demonhunter": {
    "@reaps": "With 4 or more souls to consume",
    "use_item|*": "Out of Metamorphosis, at full Void Metamorphosis stacks, just before Void Ray",
    "metamorphosis|*": "Right after Void Ray",
    "potion|buff.metamorphosis.up|fight_remains<=30":
      "During Metamorphosis",
    "void_ray|!buff.metamorphosis.up&buff.void_metamorphosis_stack.at_max_stacks&bracketsim_cast_stack_window_remains>0":
      "Out of Metamorphosis, at full Void Metamorphosis stacks",
    "collapsing_star|fury<void_metamorphosis_base_drain_ps*2|fight_remains<10":
      "When Fury is about to run out",
    "soul_immolation|active_dot.soul_immolation=0&(buff.metamorphosis.up&fury<void_metamorphosis_base_drain_ps)":
      "In Metamorphosis, when Fury is about to run out",
  },
  "demonhunter_havoc": {
    "vengeful_retreat|gcd.remains<0.3&cooldown.metamorphosis.remains&cooldown.eye_beam.remains<gcd.max*0.3&!buff.initiative.up|cooldown.metamorphosis.up&cooldown.eye_beam.remains&cooldown.blade_dance.remains&!buff.eternal_hunt.up":
      "Just before Eye Beam, or with Metamorphosis ready while Eye Beam and Blade Dance are on cooldown",
    "potion|cooldown.metamorphosis.up|fight_remains<=30":
      "With Metamorphosis",
    "metamorphosis|(!buff.metamorphosis.up|buff.metamorphosis.remains<gcd.max)&!action.death_sweep.demonsurge_available&!action.annihilation.demonsurge_available":
      "On cooldown, when not already in Metamorphosis",
  },
  "priest": {
    "@cds": "Once the damage over time effects are up",
    "potion|buff.voidform.up&buff.power_infusion.up&(fight_remains>=320|time_to_bloodlust>=320|buff.bloodlust.react)|fight_remains<=30":
      "In Voidform with Power Infusion under Bloodlust, or in the last 30 seconds",
    "blood_fury|buff.voidform.up&buff.power_infusion.up|fight_remains<=15":
      "In Voidform with Power Infusion",
    "power_infusion|buff.voidform.up&!buff.power_infusion.up":
      "In Voidform",
    "voidform|active_dot.shadow_word_pain>=active_dot.vampiric_touch":
      "On cooldown",
    "use_items|buff.voidform.up|buff.power_infusion.remains>=10|fight_remains<20":
      "In Voidform",
    "shadow_word_pain|time<gcd.max&!dot.shadow_word_pain.ticking&action.tentacle_slam.in_flight":
      "At the pull, behind Tentacle Slam",
    "shadow_word_madness|active_dot.shadow_word_madness<=1&dot.shadow_word_madness.remains<=gcd.max|insanity.deficit<=35&(cooldown.voidform.remains>25|target.time_to_die<25|insanity.deficit<=5)|buff.mind_devourer.react|target.time_to_die<=10|buff.entropic_rift.up|buff.voidform.up":
      "In Voidform, or within 35 Insanity of the cap with Voidform more than 25 seconds away",
    "tentacle_slam|dot.vampiric_touch.refreshable&(!in_flight|active_dot.vampiric_touch+6<1)|cooldown.tentacle_slam.full_recharge_time<=gcd.max*2":
      "When Vampiric Touch can be refreshed, or about to reach 2 charges",
    "shadow_word_pain|refreshable&target.time_to_die>12&(dot.vampiric_touch.ticking|action.tentacle_slam.in_flight)":
      "When it can be refreshed",
    "shadow_word_death|target.health.pct<20":
      "Target below 20% health",
    "void_volley|bracketsim_cast_stack_window_remains<5":
      "Within 5 seconds of its window closing",
  },
  "warlock": {
    "unstable_affliction|soul_shard&fight_remains<8":
      "With a Soul Shard, in the last 8 seconds",
    "potion|variable.cds_active|fight_remains<32":
      "At the pull",
    "blood_fury|variable.cds_active|fight_remains<17":
      "On cooldown",
    "agony|remains<3":
      "Under 3 seconds left",
    "corruption|remains<3":
      "Under 3 seconds left",
    "dark_harvest|soul_shard<3&execute_time<dot.agony.remains<?dot.corruption.remains":
      "Below 3 Soul Shards, with Agony and Corruption lasting through the cast",
    "unstable_affliction|soul_shard|buff.shard_instability.react":
      "With a Soul Shard",
  },
  "warlock_demonology": {
    "potion|pet.demonic_tyrant.active|fight_remains<=30":
      "In the last 30 seconds",
    "power_siphon|buff.demonic_core.stack<=1|fight_remains<10":
      "At 1 Demonic Core or none",
    "hand_of_guldan|soul_shard>=3&cooldown.summon_demonic_tyrant.remains>5|soul_shard=5":
      "At 5 Soul Shards",
    "demonbolt|soul_shard<4&buff.demonic_core.react":
      "On a Demonic Core proc, below 4 Soul Shards",
    "use_item|variable.trinket_2_buffs&(!pet.demonic_tyrant.active&trinket.2.cast_time>0|!trinket.2.cast_time>0)&(!trinket.1.has_cooldown|trinket.1.cooldown.remains|variable.trinket_priority=2)|variable.trinket_2_buff_duration>=fight_remains":
      "On cooldown",
  },
  "warlock_destruction": {
    "conflagrate|action.conflagrate.charges>=2":
      "At 2 charges",
    "conflagrate|soul_shard<=4.2&buff.backdraft.stack<1":
      "No Backdraft",
    "immolate|(dot.immolate.remains<dot.immolate.duration*0.3|refreshable)&cooldown.cataclysm.remains>dot.immolate.remains&target.time_to_die>8":
      "When it can be refreshed, unless Cataclysm is about to apply it",
    "conflagrate|soul_shard<=4.4&buff.backdraft.stack<1":
      "No Backdraft",
    "chaos_bolt|soul_shard>=4|buff.malevolence.up|pet.infernal.active|fight_remains<=15":
      "At 4 or more Soul Shards, or in the last 15 seconds",
    "use_item|(variable.trinket_priority=2|!trinket.1.has_cooldown|(trinket.1.cooldown.remains|variable.trinket_priority=1&cooldown.summon_infernal.remains>20&!variable.infernal_active&trinket.1.cooldown.remains<cooldown.summon_infernal.remains))&variable.trinket_2_buffs|variable.trinket_2_buff_duration+1>=fight_remains":
      "On cooldown",
  },
  "rogue": {
    "@finish": "At the combo point cap, or 1 below",
    "adrenaline_rush|!buff.adrenaline_rush.up":
      "On cooldown",
    "roll_the_bones|!buff.roll_the_bones.up|rtb_buffs=1+(buff.loaded_dice.up&cooldown.between_the_eyes.ready)":
      "With no Roll the Bones buff, or only one",
    "blade_rush|energy.base_time_to_max>2":
      "When Energy is more than 2 seconds from the cap",
    "potion|buff.bloodlust.react|fight_remains<30|buff.adrenaline_rush.up":
      "With Adrenaline Rush",
    "pistol_shot|buff.opportunity.up&(energy.base_deficit>energy.regen*1.5|combo_points.deficit<=1)":
      "On an Opportunity proc",
  },
  "rogue_assassination": {
    "@vanish": "",
    "@generate": "Below 5 combo points",
    "@spend": "At 5 or more combo points",
    "deathmark|dot.garrote.ticking&dot.rupture.ticking&cooldown.kingsbane.remains<=2&buff.envenom.remains>2&(target.time_to_die>10|fight_remains<20)":
      "With Garrote and Rupture on the target and Envenom's buff up",
    "potion|dot.rupture.ticking&(buff.bloodlust.react|fight_remains<30|debuff.deathmark.up)":
      "With Deathmark",
    "vanish|variable.single_target&dot.garrote.pmultiplier<=1&(dot.deathmark.ticking|cooldown.deathmark.remains>target.time_to_die-10)":
      "During Deathmark, to reapply Garrote from stealth",
    "garrote|(buff.improved_garrote.up|stealthed.rogue)&(pmultiplier<=1|remains<=20+4*!variable.single_target)":
      "From stealth, when the Garrote on the target is not the empowered one",
    "garrote|combo_points.deficit>=1&(pmultiplier<=1|!variable.single_target)&refreshable&target.time_to_die-remains>12":
      "When it can be refreshed",
    "rupture|combo_points>=4&refreshable&target.time_to_die-remains>12&(!buff.darkest_night.up|!dot.rupture.ticking)":
      "At 4 or more combo points, when it can be refreshed",
    "envenom|buff.envenom.remains<=1|buff.deathmark.up":
      "When Envenom's buff is about to drop, and freely during Deathmark",
  },
  "rogue_subtlety": {
    "@finish": "At the combo point cap, or 1 below",
    "@build": "",
    "potion|buff.shadow_blades.up|fight_remains<30":
      "With Shadow Blades",
    "shadow_blades|variable.dance_condition&cooldown.shadow_dance.charges_fractional>=0|(fight_remains<=20|target.time_to_die.remains<=20)":
      "On cooldown, out of stealth with Slice and Dice up",
    "shadow_dance|fight_remains<=10|target.time_to_die-remains<=9":
      "In the last 10 seconds",
    "shadow_dance|variable.dance_condition&cooldown.secret_technique.ready|(fight_remains<=10|target.time_to_die-remains<=9)":
      "With Secret Technique ready, out of stealth with Slice and Dice up",
    "vanish|!variable.stealth&energy>=50&!buff.subterfuge.up&combo_points<=2":
      "Out of stealth, at 50 Energy or more and 2 combo points or fewer",
    "shadowmeld|energy>=50&!variable.stealth&combo_points.deficit>=2":
      "Out of stealth, at 50 Energy or more, 2 or more combo points short of the cap",
    "eviscerate|buff.darkest_night.up|!buff.slice_and_dice.up":
      "Slice and Dice is down",
    "secret_technique|buff.shadow_dance.up":
      "During Shadow Dance",
    "eviscerate|cooldown.secret_technique.remains>=3|cooldown.shadow_dance.remains>=3|buff.shadow_dance.up|buff.shadow_blades.up|debuff.deathstalkers_mark.stack>1|debuff.deathstalkers_mark.stack=0&buff.shadow_techniques.stack>=5":
      "",
    "shadowstrike|variable.targets<=2|variable.priority_rotation":
      "From stealth or Shadow Dance",
    "backstab|variable.targets<2&!variable.stealth":
      "Out of stealth",
  },
  "monk": {
    "@opener": "In the first 2 seconds",
    "potion|buff.invoke_xuen_the_white_tiger.remains>15|fight_remains<=30":
      "In the last 30 seconds",
    "tiger_palm|combo_strike&chi<4":
      "Below 4 Chi",
    "blood_fury|buff.invoke_xuen_the_white_tiger.remains>15|buff.zenith.remains>14|fight_remains<20":
      "With more than 14 seconds of Zenith left",
    "zenith|buff.bloodlust.remains>10&(cooldown.rising_sun_kick.remains|buff.rushing_wind_kick.up)&(!buff.zenith.up|!cooldown.fists_of_fury.remains&!buff.heart_of_the_jade_serpent.up&!buff.heart_of_the_jade_serpent_unity_within.up)":
      "Under Bloodlust, with Rising Sun Kick on cooldown",
    "zenith|variable.patchwerk&!buff.zenith.up&cooldown.fists_of_fury.remains<10&(cooldown.whirling_dragon.remains<10|cooldown.strike_of_the_windlord.remains<10)&(cooldown.rising_sun_kick.remains|chi<2&energy<50)&cooldown.zenith.full_recharge_time<30&(!trinket.1.has_use_buff&!trinket.2.has_use_buff|trinket.1.has_use_buff&trinket.1.cooldown.remains>30|trinket.2.has_use_buff&trinket.2.cooldown.remains>30)&(fight_remains>120|fight_remains<50&fight_remains>cooldown.zenith.full_recharge_time)":
      "Just before Fists of Fury, with Rising Sun Kick on cooldown and the next charge under 30 seconds away",
    "zenith|fight_remains<=23&cooldown.rising_sun_kick.remains":
      "In the last 23 seconds",
    "tiger_palm|combo_strike&!buff.zenith.up&chi<5&energy.time_to_max<=gcd.max*3&(!buff.bloodlust.up|chi<1)&buff.combo_breaker.stack<2":
      "Outside Zenith, below 5 Chi, when Energy is about to cap",
    "fists_of_fury|cooldown.zenith.full_recharge_time>2":
      "On cooldown",
    "tiger_palm|combo_strike&chi<3&!cooldown.fists_of_fury.remains":
      "Below 3 Chi with Fists of Fury ready",
    "rising_sun_kick|combo_strike&!cooldown.whirling_dragon_punch.remains&(!buff.dance_of_chiji.up|!buff.unbroken_rhythm.up)":
      "On cooldown",
    "spinning_crane_kick|combo_strike&buff.zenith.up&(buff.dance_of_chiji.up|chi>3)":
      "During Zenith, above 3 Chi",
    "tiger_palm|combo_strike&chi<2":
      "Below 2 Chi",
    "blackout_kick|combo_strike&buff.zenith.up&chi>3":
      "During Zenith, above 3 Chi",
    "tiger_palm|combo_strike&chi<5":
      "Below 5 Chi",
    "spinning_crane_kick|chi>4&combo_strike":
      "At 5 Chi or more",
    "blackout_kick|combo_strike":
      "Filler. Never the same ability twice in a row (Combo Strikes)",
  },
  "evoker": {
    "@es": "",
    "eternity_surge,empower_to=1|": "Empower rank 1",
    "fire_breath,empower_to=1|": "Empower rank 1",
    "deep_breath|buff.strafing_run.remains<=gcd.max*2":
      "On cooldown",
    "tip_the_scales|action.fire_breath.ready":
      "With Fire Breath ready",
    "living_flame|9999>execute_time|buff.hover.up":
      "Filler",
    "use_item|bracketsim_trinket_fallback.1":
      "On cooldown",
    "use_item|bracketsim_trinket_fallback.2":
      "On cooldown",
  },
  "evoker_augmentation": {
    "hover|gcd.remains>=0.5":
      "Between casts",
    "ebon_might|buff.ebon_might_self.remains-cast_time<=buff.ebon_might_self.duration*variable.ebon_might_pandemic_threshold":
      "When it is about to run out",
    "prescience|debuff.prescience.remains<gcd.max*2&time<=8":
      "At the pull",
    "potion|variable.eons_remains<=0|cooldown.breath_of_eons.remains>=90|fight_remains<=30":
      "With Breath of Eons",
    "use_item|variable.trinket_1_buffs&!variable.trinket_1_manual&!variable.trinket_1_exclude&(debuff.temporal_wound.up|prev_gcd.1.breath_of_eons|variable.spam_on_use_trinket&(!cooldown.breath_of_eons.up|variable.eons_remains>=10)|variable.trinket_2_buffs&!trinket.2.cooldown.up&(prev_gcd.1.fire_breath|prev_gcd.1.upheaval)&buff.ebon_might_self.up)&(variable.trinket_2_exclude|!trinket.2.has_cooldown|trinket.2.cooldown.remains|variable.trinket_priority=1)|trinket.1.proc.any_dps.duration>=fight_remains":
      "With Breath of Eons",
    "use_item|!variable.trinket_2_buffs&!variable.trinket_2_manual&!variable.trinket_2_exclude&(variable.damage_trinket_priority=2|trinket.1.cooldown.remains|variable.eons_remains>=20|trinket.1.cooldown.duration=0|variable.trinket_1_exclude)&!variable.trinket_2_ogcd_cast":
      "On cooldown",
    "tip_the_scales|(!cooldown.breath_of_eons.up|!cooldown.allied_virtual_cd_time.up&variable.enforce_timings=1)&cooldown.fire_breath.up":
      "With Fire Breath ready, once Breath of Eons is used",
    "breath_of_eons|target.time_to_die>=20&!variable.enforce_timings|variable.enforce_timings&cooldown.allied_virtual_cd_time.up":
      "On cooldown",
    "fire_breath,empower_to=1|buff.ebon_might_self.up&cooldown.upheaval.up&&target.time_to_die>duration+0.2":
      "Empower rank 1, during Ebon Might, with Upheaval ready",
    "fire_breath,empower_to=1|buff.ebon_might_self.up&!cooldown.upheaval.up&&target.time_to_die>duration+0.2":
      "Empower rank 1, during Ebon Might",
    "upheaval,empower_to=1|buff.ebon_might_self.up&buff.magnified_fate.remains<=duration&&target.time_to_die>duration+0.2":
      "Empower rank 1, during Ebon Might",
    "prescience|debuff.prescience.remains<=gcd.max*2":
      "When it is about to run out on the ally",
    "eruption|buff.ebon_might_self.remains>execute_time":
      "During Ebon Might, if the cast ends inside it",
  },
};
