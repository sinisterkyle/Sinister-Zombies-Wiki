# Hollows

Hollows are BankaiMC's bosses: towering masked monsters, **14–16 blocks tall**, each with its own boss bar and attack set. There are five kinds.

<div class="mob-row">
  <div class="mob-card" id="horned"><div class="mob-img"><img src="../../assets/mobs/hollows/horned.png" alt="Horned Hollow"></div><div class="mob-text"><strong>Horned Hollow</strong><span>300 health · green boss bar</span></div></div>
  <div class="mob-card" id="cero"><div class="mob-img"><img src="../../assets/mobs/hollows/cero.png" alt="Cero Hollow"></div><div class="mob-text"><strong>Cero Hollow</strong><span>400 health · purple boss bar</span></div></div>
  <div class="mob-card" id="serpent"><div class="mob-img"><img src="../../assets/mobs/hollows/serpent.png" alt="Serpent Hollow"></div><div class="mob-text"><strong>Serpent Hollow</strong><span>350 health · blue boss bar</span></div></div>
  <div class="mob-card" id="stalker"><div class="mob-img"><img src="../../assets/mobs/hollows/stalker.png" alt="Stalker Hollow"></div><div class="mob-text"><strong>Stalker Hollow</strong><span>350 health · white boss bar</span></div></div>
  <div class="mob-card" id="glutton"><div class="mob-img"><img src="../../assets/mobs/hollows/glutton.png" alt="Glutton Hollow"></div><div class="mob-text"><strong>Glutton Hollow</strong><span>450 health · yellow boss bar</span></div></div>
</div>

## When and where they spawn

- Only in the **Overworld**, only at **night**, and only on the surface (open sky above).
- Only **one Hollow within 64 blocks** at a time.
- By default they only spawn naturally within **80 blocks of a player who has unlocked a Bankai**, and they only hunt those players. Anyone who attacks a Hollow will still be fought back.

## How stalking works

BankaiMC 1.0.10 added long-range stalking. A Hollow can pick up the trail of a Bankai user within **64 blocks** and slowly follow at **60% of its normal walking speed**. It switches to its attack behavior when it can see you within **24 blocks**.

Only **one Hollow stalks each player at a time**. Other Hollows stay put until you come within their 24-block attack range. Running away can buy time, but it does not necessarily make the stalker lose your trail. Stalking can be disabled or tuned by the server in `config/bankaimc-common.toml` (`hollowStalking`, `hollowStalkRange`, `hollowStalkSpeed` and `hollowAggroRange`).

| Hollow | Spawn weight | Share of Hollow spawns |
|---|---|---|
| Horned | 3 | 30% |
| Cero | 1 | 10% |
| Serpent | 2 | 20% |
| Stalker | 2 | 20% |
| Glutton | 2 | 20% |

## Stats

| Hollow | Health | Melee damage | Height | Attacks |
|---|---|---|---|---|
| Horned | 300 | 18 | 15.8 | Ground slam up close; a long **rush** that throws you into the air from 14–40 blocks away |
| Cero | 400 | 12 | 16.0 | Fires **Cero** beams from 10–64 blocks (two in a row when enraged) and rapid **Bala** shots; uses **Sonido** to blink around you |
| Serpent | 350 | 16 | 16.0 | Tail sweep, a **dive**, poison **spit** and a lunge that inflicts Poison II |
| Stalker | 350 | 16 | 15.0 | Lashes, a long **pounce** and thrown thorns |
| Glutton | 450 | 20 | 15.0 | Slam, and **Devour**: a vacuum that drags everything within 22 blocks toward its mouth, chewing anything that gets close |

**Enrage:** below **50% health** a Hollow enrages: it speeds up by 25%, darkens the sky and fills the area with fog. Its attack cooldowns also recover twice as fast, so special attacks come twice as often.

All Hollows give **247 XP** when killed.

## Drops

The current BankaiMC config has one Hollow drop. The mod now lets server owners customize this list with `hollowDrops`; this pack's current config still uses the default Heilig Bogen drop.

| Item | Amount | Chance | Recipe and item details |
|---|---:|---:|---|
| [![Heilig Bogen](../../assets/icons/bankaimc/heilig_bogen.png){ width=32 } Heilig Bogen](blades.md#heilig-bogen) | 1 | **5%**, plus **1 percentage point per Looting level** | Click the item to see its stats and crafting recipe. |

At Looting III, the configured chance is **8%**. The drop table is configurable, so a separate server config can change the live server's drops.

### Additional server drops

The modpack adds these custom Hollow drops through **In Control**. These rules roll only when a player kills a Hollow, and each chance is independent, so a kill can award more than one drop. Click an item to see its catalog details where available.

#### Any Hollow

| Item | Amount | Chance |
|---|---:|---:|
| {{ item minecraft:enchanted_book label="Enchanted Book — Sharpness V" }} | 1 | **4%** |
| {{ item minecraft:enchanted_book label="Enchanted Book — Protection IV" }} | 1 | **4%** |
| {{ item minecraft:enchanted_book label="Enchanted Book — Unbreaking III" }} | 1 | **3%** |
| {{ item minecraft:enchanted_book label="Enchanted Book — Mending I" }} | 1 | **1.25%** |
| {{ item minecraft:enchanted_book label="Enchanted Book — Looting III" }} | 1 | **2%** |
| {{ item minecraft:enchanted_book label="Enchanted Book — Power V" }} | 1 | **2.5%** |
| {{ item minecraft:enchanted_book label="Enchanted Book — Fire Aspect II" }} | 1 | **2%** |
| {{ item minecraft:enchanted_book label="Enchanted Book — Feather Falling IV" }} | 1 | **2%** |
| {{ item tacz:attachment/extended_mag_2 label="Heavy Ammo Extended Mag" }} | 1 | **2.5%** |
| {{ item tacz:attachment/muzzle_silencer_ursus label="Ursus Military Standard Silencer" }} | 1 | **2%** |
| {{ item tacz:attachment/scope_acog_ta31 label="TA31 2x ACOG" }} | 1 | **1.5%** |
| {{ item tacz:attachment/laser_peq15 label="PEQ-15 Laser" }} | 1 | **1.5%** |
| {{ item minecraft:ender_eye label="Eye of Ender" }} | 2–4 | **2%** |
| {{ item minecraft:shroomlight label="Shroomlight" }} | 2–4 | **1%** |
| {{ item minecraft:crying_obsidian label="Crying Obsidian" }} | 1–3 | **0.5%** |
| {{ item minecraft:end_crystal label="End Crystal" }} | 1 | **0.1%** |

#### Serpent and Stalker Hollows

| Item | Amount | Chance |
|---|---:|---:|
| {{ item tacz:attachment/extended_mag_3 label="Heavy Ammo Extended Mag" }} | 1 | **2%** |
| {{ item tacz:attachment/muzzle_silencer_phantom_s1 label="Phantom S1 Silencer" }} | 1 | **1.5%** |
| {{ item tacz:attachment/scope_elcan_4x label="Elcan 4x Scope" }} | 1 | **1.25%** |
| {{ item tacz:attachment/scope_hamr label="HAMR 3x Scope" }} | 1 | **1%** |
| {{ item tacz:attachment/muzzle_silencer_wraith label="Wraith Silencer" }} | 1 | **1%** |
| {{ item minecraft:enchanted_book label="Enchanted Book — Sharpness V" }} | 1 | **1%** |
| {{ item minecraft:enchanted_book label="Enchanted Book — Protection IV" }} | 1 | **1%** |
| {{ item minecraft:enchanted_book label="Enchanted Book — Mending I" }} | 1 | **0.75%** |
| {{ item tacz:ammo/556x45 label="5.56×45mm ammunition" }} | 12–24 | **15%** |
| {{ item tacz:ammo/762x39 label="7.62×39mm ammunition" }} | 12–24 | **15%** |
| {{ item tacz:ammo/57x28 label="5.7×28mm AP ammunition" }} | 8–16 | **8%** |

#### Horned Hollows

| Item | Amount | Chance |
|---|---:|---:|
| {{ item bankaimc:steel_katana label="Steel Katana" }} | 1 | **2%** |
| {{ item bankaimc:steel_hengdao label="Steel Hengdao" }} | 1 | **2%** |
| {{ item bankaimc:steel_machete label="Steel Machete" }} | 1 | **2%** |
| {{ item bankaimc:steel_shamshir label="Steel Shamshir" }} | 1 | **1.5%** |
| {{ item bankaimc:steel_guduo label="Steel Guduo" }} | 1 | **1.5%** |
| {{ item bankaimc:steel_sword label="Steel Sword" }} | 1 | **1.5%** |
| {{ item bankaimc:diamond_katana label="Diamond Katana" }} | 1 | **1%** |
| {{ item bankaimc:diamond_longsword label="Diamond Longsword" }} | 1 | **1%** |
| {{ item tacz:attachment/scope_hamr label="HAMR 3x Scope" }} | 1 | **1.25%** |
| {{ item tacz:attachment/muzzle_silencer_wraith label="Wraith Silencer" }} | 1 | **1.25%** |
| {{ item tacz:ammo/556x45 label="5.56×45mm ammunition" }} | 16–32 | **25%** |
| {{ item tacz:ammo/762x39 label="7.62×39mm ammunition" }} | 16–32 | **25%** |
| {{ item tacz:ammo/30_06 label=".30-06 Springfield ammunition" }} | 6–12 | **12%** |
| {{ item tacz:ammo/57x28 label="5.7×28mm AP ammunition" }} | 12–24 | **15%** |

#### Cero and Glutton Hollows

| Item | Amount | Chance |
|---|---:|---:|
| {{ item bankaimc:diamond_katana label="Diamond Katana" }} | 1 | **3%** |
| {{ item bankaimc:diamond_hengdao label="Diamond Hengdao" }} | 1 | **2.5%** |
| {{ item bankaimc:diamond_machete label="Diamond Machete" }} | 1 | **2.5%** |
| {{ item bankaimc:diamond_longsword label="Diamond Longsword" }} | 1 | **2.5%** |
| {{ item bankaimc:diamond_shamshir label="Diamond Shamshir" }} | 1 | **2%** |
| {{ item bankaimc:diamond_guduo label="Diamond Guduo" }} | 1 | **2%** |
| {{ item bankaimc:netherite_katana label="Netherite Katana" }} | 1 | **1.25%** |
| {{ item bankaimc:netherite_longsword label="Netherite Longsword" }} | 1 | **1%** |
| {{ item bankaimc:netherite_striker label="Netherite Striker" }} | 1 | **1%** |
| {{ item tacz:gun/p320 label="P320" }} | 1 | **1%** |
| {{ item tacz:gun/m870 label="M870" }} | 1 | **0.75%** |
| {{ item tacz:gun/ak47 label="AKM" }} | 1 | **0.75%** |
| {{ item tacz:gun/m4a1 label="M4A1 Carbine" }} | 1 | **0.75%** |
| {{ item minecraft:enchanted_book label="Enchanted Book — Mending I" }} | 1 | **2.5%** |
| {{ item minecraft:enchanted_book label="Enchanted Book — Looting III" }} | 1 | **2.5%** |
| {{ item tacz:ammo/556x45 label="5.56×45mm ammunition" }} | 24–40 | **35%** |
| {{ item tacz:ammo/762x39 label="7.62×39mm ammunition" }} | 24–40 | **35%** |
| {{ item tacz:ammo/30_06 label=".30-06 Springfield ammunition" }} | 10–20 | **25%** |
| {{ item tacz:ammo/57x28 label="5.7×28mm AP ammunition" }} | 16–32 | **20%** |

Defeat one to earn **Konso**; defeat all five kinds for **Menos Hunter**.

## Spawn eggs

Each Hollow has a spawn egg in the BankaiMC creative tab:

{{ items bankaimc:horned_hollow_spawn_egg bankaimc:cero_hollow_spawn_egg bankaimc:serpent_hollow_spawn_egg bankaimc:stalker_hollow_spawn_egg bankaimc:glutton_hollow_spawn_egg }}


