# Gameplay Mechanics

The numbers behind Sinister Zombies' systems in one place. These are the **default** values shipped with each mod's config; the server may tune them. Each section links to the full explanation.

## Hordes

| Mechanic | Value |
|---|---|
| Horde schedule | Every **10** days of a player's own playtime (not on day 0) |
| Start / end | **Midnight** (tick 18000) until sunrise (lasts 6000 ticks) |
| Waves | Every **1000 ticks** (~50 s) → 6 waves per night |
| Mobs per wave | **25**, ×**1.05** after every natural horde |
| Max horde mobs alive | **160** |
| Spawn distance | ~**75** blocks |
| Several players close together | Each horde scaled to **80%** |
| Sleeping | Not possible on a horde night |
| Timer when nobody is online | Paused |

→ [Horde Nights](hordes-infection/hordes.md)

## Infection

| Mechanic | Value |
|---|---|
| Chance per hit | Mob infectivity × (1 − resistance) |
| Infectivity | Husk 80% · Zombie 75% · Drowned 70% · Zombified Piglin 70% · Zoglin 50% |
| Player base resistance | **25%** |
| Armour | ×1.05 (leather, chainmail) to ×1.20 (netherite) resistance per piece |
| Stages | **4** stages × **5 min** (6000 ticks); then death |
| Stage effects | Hunger drain each stage; −10% / −20% / −30% speed at stages II / III / IV |
| Cures | Golden Apple, Enchanted Golden Apple |
| Immunity | Enchanted Golden Apple: **150 s** |
| Repeat infections | Each previous cure makes stages 5% shorter (resets on death) |

→ [Infection](hordes-infection/infection.md)

## BankaiMC

| Mechanic | Value |
|---|---|
| Shikai | ≥ **500** kills on the blade, then **0.4%** per kill; guaranteed at **1,500** |
| Bankai | ≥ **3,000** kills, then **0.1%** per kill; guaranteed at **8,000** |
| Kills that count | Hostile mobs and players |
| Bankai duration / rest | **60 s** / **180 s** (90 s duration with a Captain's Haori) |
| Bankai ability damage | Base × **4** |
| Urahara's Hat | Ability cooldowns −20% |
| Hollow spawns | Night, surface, within 80 blocks of a Bankai user, one per 64 blocks |
| Hollow health | 300–450 · enrage below 50% |
| Heilig Bogen drop | 5% (+1% per Looting) from Hollows |

→ [BankaiMC](bankaimc/index.md) · [Spirits](bankaimc/spirits.md) · [Hollows](bankaimc/hollows.md)

## Insane Pets

| Mechanic | Value |
|---|---|
| Pets out / carried | **2** / **10** (Pet Managers hold up to 100 each) |
| Lure timing | A pet every **30–90 s** while a player is within **24** blocks |
| Lure uses | **3** |
| Lure rarity weights | Common 40 · Uncommon 25 · Rare 15 · Epic 8 · Legendary 4 |
| Lured pet waits | **5 min** |
| Taming chance per feeding | Common 1/3 · Uncommon 1/5 · Rare 1/8 · Epic 1/12 · Legendary 1/20 |
| Needs (per minute while out) | Hunger −1 · Cleanliness −0.75 · Boredom −1.5 (¼ speed while resting) |
| Unhappy | Below **30%** happiness: no fighting or digging, 60% speed |
| Levels | Up to **100**; XP = killed mob's max health; damage 1.0 → 4.5 |
| Digging | About every **4 min** when fully happy |
| Hat chance | **10%** (Crown 0.3%) |
| Hard crop growth | Blazepepper 40% · Soulcap 17.5% · Hearthberry 45% · Gearbloom 30% of wheat speed |

→ [Insane Pets](insane-pets/index.md) · [Care, Homes & Trading](insane-pets/care.md)

## Undead behaviour (The Hordes)

| Setting | Default |
|---|---|
| Zombies and drowned burn in sunlight | No |
| Skeletons and strays burn in sunlight | No |
| Zombie villagers can be cured | No |
| Zombie horses hostile | Yes |
| Zombified piglins hostile | Yes |
| Piglins and illagers hunt zombies | Yes |

## Alex's Mobs taming

| Animal | Taming item | Chance |
|---|---|---|
| Bald Eagle | Fish Oil | 50% per use |
| Capuchin Monkey | Banana | 1 in 5 |
| Cosmaw, Crow, Gorilla, Grizzly Bear, Raccoon | Cosmic Cod, Pumpkin Seeds, Banana, Salmon, Egg | 30% each |
| Elephant, Warped Toad | Acacia Blossom, Crimson Mosquito Larva | 1 in 3 |
| Mudskipper, Sugar Glider | Lobster Tail, Sweet Berries | 50% |
| Kangaroo | Carrots | 50% after 10; certain by the 16th |
| Mantis Shrimp | Tropical Fish | 1 in 6 after 10; certain by the 31st |
| Mimic Octopus | Lobster Tail | 50% after 5; certain by the 9th |
| Tarantula Hawk | Spider Eyes | 1 in 6 from the 15th; certain by the 26th |
| Flutter | Different flowers | 1 in 3 from the 4th kind; certain by the 7th |
| Komodo Dragon | A stack of Rotten Flesh | Stack must be bigger than 58–73 (random each time) |
| Crocodile, Caiman | Hatch the egg near you | Always |

→ [Alex's Mobs Pets](alexs-mobs/index.md)

## Seasons (Serene Seasons)

| Setting | Default |
|---|---|
| Sub-season / season / year | 8 / 24 / 96 days |
| Out-of-season crop growth | 1 in 6 growth steps succeed |
| Greenhouse glass | Up to 16 blocks above the crop |
| Always-fertile depth | Below y 48 with no sky view |
| Seasons in | Overworld only |

→ [Serene Seasons](serene-seasons.md)
