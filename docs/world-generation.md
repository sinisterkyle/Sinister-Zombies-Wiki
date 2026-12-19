# World Generation

The Sinister Zombies overworld is a **Lost Cities** world: ruined cities, highways and railways laid over **Terralith** terrain, with extra structures, ores and decorations from several other mods. This page covers what generates and what you'll find in it.

## Lost Cities

The server's world uses the **Lost Cities** world type (version 7.5.4) with its **Default** profile: *"common cities, explosions"*.

### Cities, roads and rails

- **City areas** spread across the map wherever the terrain allows; between them is normal Terralith countryside.
- Inside a city, about **30%** of lots are buildings, up to **8 floors** high with up to **3 cellar levels** below. Other lots are streets, open lots and **parks** (20%), with the odd **fountain**.
- **Highways** link cities, raised on supports a few levels above the streets, with **bridges** over water.
- **Railways** run underground between cities, with **stations** (some reaching the surface) and rare **rail dungeons** (1% of rail sections).

### Ruins and explosion damage

The cities are already wrecked when you find them:

- **Big blasts** (0.2% chance per chunk) tear 15–35-block craters through buildings.
- **Small blasts** (3% chance per chunk) knock 5–12-block holes in walls and floors.
- **5% of buildings** are standing ruins, cut off at 80–100% of their height, and streets are covered in **rubble** and leaves.

Explosion damage only happens inside cities. Expect missing floors, broken stairs and open drops when you explore.

### Loot

{{ items minecraft:diamond minecraft:gold_ingot minecraft:emerald minecraft:diamond_sword tacz:gun/taurus943 tacz:ammo/22wmr }}

Building chests pick one of several loot tables at random. About **1 building in 5 has no loot**, and **1 chest in 5** is empty even in buildings that do.

| Where | What the chest uses | Chance per chest |
|---|---|---|
| Any floor | Dungeon loot (iron, bread, saddles, music discs, golden apples…) | about **48%** on low floors |
| Any floor | One of 32 other vanilla tables: villages, temples, shipwrecks, strongholds, mansions, end cities… | about **1.6% each** |
| Floor 4 and up, or deep cellars | **Lost City chest**: 2–4 rolls of diamonds (1–5), gold (1–5), emeralds (1–3) and sometimes a diamond sword | about **11%** |
| Rail dungeons | **Rail dungeon chest**: diamonds (2–9), iron (3–10), gold, emeralds, sometimes a diamond axe | Most of their chests |

!!! tip "Guns in city chests"
    One of the 32 vanilla tables is the **bonus chest** table, which TaCZ adds a **Taurus 943 revolver** (".22 Modle 943 Revolver" in game) and 38–45 rounds of **.22 WMR** to. That gives every city chest roughly a **1.6%** chance of a free gun. For more reliable guns, kill [Hollows](bankaimc/hollows.md) (see [Mob Drops](mob-drops.md)) or build a [Gun Smith Table](tacz/index.md#getting-guns).

The current gunpack also adds separate firearm, ammo, attachment and medical-supply rolls to specific structure chests, Lost Cities building chests and rail dungeons. See [Natural Chest Loot](world-loot.md) for locations, item lists and per-chest chances. These additions do not replace the original chest loot.

Higher floors pay off: the Lost City chest table only appears from floor 4 up, so climb the tall buildings.

### Spawners

Lost Cities buildings contain **monster spawners**: zombies, skeletons and spiders in most places, and **blazes** or **witches** in harder spots. Break or light them up before looting a floor.

## Terrain and biomes

- **[Terralith](https://www.stardustlabs.net/)** (2.4.11) replaces the overworld's terrain and biomes with nearly 100 new biomes, so the land between cities can be mountains, canyons, volcanic fields, skylands and more.
- **[Ecologics](https://www.curseforge.com/minecraft/mc-mods/ecologics)** adds coconut and walnut trees, beaches with coconut crabs, squirrels, penguins and more.
- **[Project: Vibrant Journeys](https://www.ordered-chaos.dev/)** scatters decorations: fallen logs, rocks, bones, ferns, cattails and other ground clutter.
- **Regrowth**: grass, flowers and mushrooms slowly regrow and spread on their own.
- **[Serene Seasons](serene-seasons.md)** changes the colors and weather of the whole world through the year.

## Structures

| Mod | Adds |
|---|---|
| **YUNG's Better Dungeons** | Large themed dungeons (spider caves, undead fortresses, skeleton dungeons) replacing the vanilla monster room |
| **YUNG's Better Mineshafts** | Varied mineshafts with themed supports, workstations and minecart loot |
| **YUNG's Better Strongholds** | A much larger stronghold with libraries, prisons, traps and treasure |
| **Philips Ruins** | Ruined buildings and towers scattered through the wild |
| **Create** | Zinc ore underground |
| **Lost Cities** | The cities, highways, rail lines and rail dungeons above |

## Overworld Netherite

The **Netherite Ore** mod puts **Ancient Debris in the overworld**, so you don't need the Nether for [Hardened Steel](marbleds-arsenal/steel.md#hardened-steel) or netherite gear:

| Ore | Found | Per chunk |
|---|---|---|
| Ancient Debris ore (stone) | y −12 to 32 | 1 vein of up to 4 |
| Deepslate Ancient Debris ore | y −60 to 16 | 2 veins of up to 4 |
| Single Ancient Debris blocks | y −60 to 16 | 1 |

## Night events

**Enhanced Celestials** adds special moons. Each night has a chance of one:

| Moon | Chance | Effect |
|---|---|---|
| **Blood Moon** | 10% (at least 4 nights apart) | **2.25×** monster spawns, monsters spawn on the surface, **no sleeping** |
| **Super Blood Moon** | 5%, full moon only (at least 20 nights apart) | **4.5×** monster spawns, no sleeping |
| **Harvest Moon** | 10% | Crops drop **double** |
| **Blue Moon** | 10% (at least 4 nights apart) | Luck I (better fishing and chest loot) |
| **Super Harvest Moon** | 5%, full moon only | Crops drop **4×** |
| **Super Blue Moon** | 5%, full moon only | Luck V |
| **Super Moon** | 5%, full moon only | A huge bright moon; slimes spawn everywhere |

A Blood Moon on your [horde night](hordes-infection/hordes.md) stacks with the horde, so check the sky at dusk.
