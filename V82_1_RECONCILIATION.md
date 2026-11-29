# V82.1 — Complete Mechanical Reconciliation

## Catalogue disposition — completed; release validation pending

- 318 Traits, 203 Talents, 704 equipment records: 1,225 named records.
- All 128 original V82 holds have explicit custom house-rule dispositions: 15 Traits and 113 equipment, including all 17 previously held variable items. 69 are source-informed adaptations and 59 use the previously recorded profiles/custom proposals because Ariadna and Yu Jing supplements are unavailable. These are NOT claims of official printed mechanics or verified provenance.
- Of 481 additional legacy equipment records scanned, 162 were changed to explicit playable effects or reference/workshop dispositions, with original descriptions retained under v821LegacyReview. The remaining 319 were not rewritten.
- 46 previously excluded eligible names restored to loadout lists, 48 configurable entries total, 57 V82 fixed-rank variants preserved. No new equipment records were added.
- Original V82 approval fixture preserved. The V82.1 overlays are tests/fixtures/v821-resolved-holds.json (128 records) and tests/fixtures/v821-legacy-conversions.json (162 records). The former Hold proposals remain audit metadata, not active rules.
- Static read-back: no empty active mechanic, duplicate catalogue name within group, active HOLD prefix, invalid loadout-list record, or source combat-dice symbol / unresolved Xd6/Xd20 in eligible equipment. All 523 V82 decision rows, 57 fixed variants, 128 resolved hold entries and 162 legacy conversion entries matched the stored data. This is data validation, not proof of gameplay balance or browser behaviour.

## Implementation and constraints

- 2–5d20; D0–D5; distinct Momentum/Heat; existing 5 Weapon / 10 Equipment slots; no main-skill Focus. Preserve approved V81/V82 permanent skill grants and ranked effects. Contextual bonuses remain GM-adjudicated.
- Skeletal Reinforcement rank I–III now applies the highest Brawn augmentation, subject to the existing main-rating cap, to Brawn and its subskills; no duplicate accumulation with generic Brawn augmentation.
- Explicit rank/configuration selection uses existing per-slot UI, autosave/XML and print code. Complex or reference-only configurations (e.g. vehicles, modules, hosts and facilities) are recorded manually with the GM or in an existing workshop profile. Not all new workshop profiles are implemented; garage automation remains separate.
- Creation-only currency, track-cap modifications, contextual conditions, timing and damage remain manually adjudicated. No automatic combat engine, track refills, or new inventory capacity is introduced.
- Reference-only records are removed from new loadout lists without removing catalogue names or legacy saves. Previously held/newly restored items remain excluded from random builds pending balance playtest.
- Legacy source tables and prices are retained as metadata, not invented source verification. New damage, dice, action, cost and duration values are GM house-rule adaptations. Some intentionally simplify or replace source traits, e.g. complications, soak, XP and host body mechanics. Do not treat source-informed as individually source-verified for every entry.
- Existing V82 build identifier retained for candidate branch compatibility; the V82.1 report and overlays identify the revision.

## Source review and examples

Supplied ALEPH, Nomads, PanOceania and Haqqislam books were consulted directly for selected mechanics; previous source-locator triage follows below. For instance: Amygdawire now affects Infowar with a mental damage drawback (Nomads PDF p72); AnyRez is prepaid resurrection coverage (Nomads PDF p72); Flashsocket, Idaho and Null are explicitly configured hacking upgrades (ALEPH PDF p76); Mother-Forge is portable fabrication equipment (ALEPH PDF p73); Haqqislam adolescent event effects (PDF p83) convert to the simplified HP/Mental Stress/Discipline conventions. Source missing entries are deliberately custom conversions, not transcriptions. The 162 legacy adaptations use existing catalogue descriptions, not an exhaustive page-by-page source audit.

## Release gate

Do not merge until browser regression, autosave/XML migration, print/mobile and workshop/faction checks pass; then deploy and verify live asset hashes. Static catalogue reconciliation is complete; full automated integration and playtest balance are not yet certified.

---

## Historical V82.1 initial triage (superseded status; retained for source audit)

# V82.1 — Complete Mechanical Reconciliation (work in progress)

## Verified baseline

V82 approval fixture: 342 converted abilities (214 Traits, 128 Talents), 53 converted gear records, 57 fixed-rank variants, 29 configured gear entries, 128 holds (15 Traits, 113 gear). Actual catalogue: 318 Traits, 203 Talents, 704 gear records. All 523 decision rows in the four fixture groups were matched against actual V82 data (229 + 128 + 46 + 120); no proposal/effect mismatch under the existing approval rules. The 128 holds remain explicit; this is not a claim that every original source effect has been translated or balanced.

## Implementation changes

- Clear all five weapon and ten equipment slots and their notes before restoring any legacy snapshot. Restore the original item and valid per-slot configuration without carrying over another character's gear.
- Save a configuration only when it belongs to the item currently selected in that slot.
- Free-text configuration no longer claims automatic GM approval.
- Agora Suite and Karkata Remote are reference-only for new personal loadouts. Existing names, warning text and legacy notes remain recoverable. This implements R11 without deleting either catalogue record.
- Regression tests cover sparse saves, invalid rank, nonstacking duplicate attribute augments, disabling a cyber augment, and legacy reference-only records.

## Held record triage

The supplied project source set includes ALEPH, Nomads, PanOceania and Haqqislam. The 69 holds attributed to those sources (64 gear and 5 Traits) have a source-file route for further review. The remaining 59 (49 gear and 10 Traits) are associated with the missing Ariadna/Yu Jing supplements or their custom derivatives; the sourcebook-specific rules are not verified. Do not substitute the N4 skirmish rules for the 2d20 RPG.

The following page numbers are **PDF page numbers, one-based**, not printed book pagination (usually PDF page minus five). These are located text hits, not blanket approval of the proposed conversions. Table and prose references both need review where present.

| Source | Held entry / group | PDF page(s) |
|---|---|---|
| Haqqislam | Crushing Expectations; Freeze Response; Sālik!; Vengeful; Weak Immune System | 83 |
| Haqqislam | Fanous Remote | 71 |
| PanOceania | Alpenstock | 73, 82 |
| PanOceania | Mobility Armour | 76, 81 |
| PanOceania | Rippa Board | 78, 83 |
| PanOceania | Strides | 80, 81 |
| Nomads | Khat/un Augmentation | 76, 82 |
| Nomads | Nomad Spear | 78, 83 |
| Nomads | Amygdawire Augmentation | 72, 82 |
| Nomads | AnyRez D0–D4 | 72–73, 84 |
| Nomads | CLAW-2 Black Widow | 73 |
| Nomads | Fulgor Rifle | 75, 83 |
| Nomads | Garn Grub | 75, 84 |
| Nomads | Glavar Powder | 76, 83 |
| Nomads | J-Tabby Socks; Krab Gauntlet | 76, 82 |
| Nomads | Lizard Suit | 77, 82, 84 |
| Nomads | MaiSa Armour | 77–78, 82 |
| Nomads | Mess | 77, 83 (candidate) |
| Nomads | Mgomo Tube | 77–78, 83 |
| Nomads | Naught / Naughties | 78, 84 |
| Nomads | Neurocinetics Augmentation | 78, 82 |
| Nomads | Old Steely | 78, 83 |
| Nomads | Slag-cannon; Slammer | 79, 83 |
| Nomads | Spektr Armour | 79, 82 |
| Nomads | Sputnik Lunokhod; Sputnik Tsyklon | 80, 83 |
| Nomads | SWORD-1 Fritz | 80 |
| Nomads | Toque-Farra Spines | 81, 83 |
| Nomads | Fadeware; Solifugae | 81, 84 |
| ALEPH | Aditya i-Lhost; Bodhisattva Lhost | 71, 77 |
| ALEPH | AECM | 75, 78 |
| ALEPH | Agamemnon | 72, 78 |
| ALEPH | Agora Suite | 71, 78 |
| ALEPH | Bocce Grenade | 71, 77 |
| ALEPH | Flammenspeer; GemmaGeist; Karkata Remote | 72, 78 |
| ALEPH | Flashsocket; Idaho; Null; Vertexpert Journal | 76, 78 |
| ALEPH | Khonsu | 74, 78 |
| ALEPH | L-gland | 73, 77 |
| ALEPH | Mother-Forge | 73, 75, 78 |
| ALEPH | Multithreaded Consciousness | 73 |
| ALEPH | Proxy Mk.1–5 | 77 |
| ALEPH | Skaði Lhost | 75, 77 |
| ALEPH | Smart Grenade Launcher | 71, 75 |
| ALEPH | Smart MULTI Pistol | 75, 78 |
| ALEPH | Smart MULTI Sniper Rifle | 69, 75 |
| ALEPH | Sparrowfall | 71–72, 78 |
| ALEPH | Tattletale Grenade | 76, 77 |

## Confirmed discrepancies that prevent automatic release

- Haqqislam, printed p78: Crushing Expectations changes Vigour and Discipline; Sālik! and Vengeful change Resolve. The proposed conversion to maximum HP / Mental Stress requires track-cap and stacking decisions. Freeze Response originally changes social complication range rather than Difficulty; Weak Immune System changes contagion damage Momentum, not a flat extra d6. The current proposed effects are custom adaptations and not direct source reproductions.
- Haqqislam, printed p78 also contains a separate It Takes One to Know One event option (jail or Asset debt). It is not proof of the Ariadna variant with Thievery increase.
- PanOceania, printed pp68, 77: Alpenstock is a heritage climbing weapon. Original profile has four combat dice plus base damage and additional qualities; the V82 proposed 4d6/recognition benefit is a simplified conversion, not the whole original stat block. A rank-specific profile is needed before activation.
- Nomads, printed p67: Amygdawire is a neural hacking augmentation with an activation cost, Infowar bonus and additional quantronic vulnerability, not the proposed Discipline/fear bonus.
- Nomads, printed p73: Neurocinetics affects the cost of Warfare reactions and carries a physical drawback. The proposed defensive bonus die is not a direct conversion.
- Nomads, printed p67–68: AnyRez is prepaid black-market resurrection coverage; D0–D4 cannot safely be treated as portable medical items or independent automatic revivals.
- Nomads, printed p71: Khat/un modifies advancement costs with maintenance and drawbacks. No immediate Rating increase. Conversion must use the simplified advancement economy.
- Nomads, printed p73: Nomad Spear X specifies configurable qualities; the proposed set is not a source-identical list.
- ALEPH, printed p66: Agora Suite is a staffed negotiation facility for confidential data, not a general Analysis aid or portable gear. R11 reference-only classification applied.
- ALEPH, printed p67: Karkata is a pilot-operated remote; not a portable personal item. R11 reference-only classification applied. Workshop combat profile remains held.

## Release gate

Full Playwright suite, browser autosave and reload, XML/JSON migration, actual print/PDF output, mobile and faction/workshop filters remain unverified until CI reports results. Do not merge or advertise V82.1 as complete until the outstanding mechanical/source verification and test gates are satisfied. Existing V82 build identifier remains in place for candidate-branch test compatibility; no deployment is implied.
