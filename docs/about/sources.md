# How This Wiki Is Made

Everything on this wiki comes from the mods themselves. Nothing is drawn by hand, generated or guessed.

## Versions documented

| Component | Version | Source |
|---|---|---|
| Minecraft | 1.20.1 | Mojang |
| Forge | 47.4.x (rendered with 47.4.10) | Minecraft Forge |
| Insane Pets (Pet Mod) | 1.43.0 | JAR supplied by the pack team |
| BankaiMC | 1.0.9 | JAR supplied by the pack team |
| Create | 0.5.1.f | JAR supplied by the pack team |
| The Hordes | 1.20.1-1.4.0 | The pack's own copy (pack instance supplied by the pack team) |
| Atlas Lib | 1.20.1-1.1.12 | Modrinth |
| Alex's Mobs (with Citadel 2.6.3) | 1.22.8 | JAR supplied by the pack team |
| Serene Seasons | 9.0.0.46 | JAR supplied by the pack team |
| TaCZ and its default gun pack | 1.2.0 hotfix | JAR supplied by the pack team |
| Marbled's Arsenal / Marbled's API | 2.1.0c / 1.0.7 | JARs supplied by the pack team; rendered with GeckoLib 4.8.6 |
| Sinister Armory | 1.2.4 | JAR supplied by the pack team |
| Ultimate Car Mod | 1.20.1-1.0.8 | JAR supplied by the pack team; recipes from its data files, car stats, fuel use, machines and trades from its decompiled code and default server config; cars rendered in game from parts lists |
| Supply Drops & Radio Tower | 1.0.0-beta | JAR and the pack's `config/supplycrates/` files supplied by the pack team; drop timings, waves, loot, the order menu and towers from that config; how drops, lock-picking, waves, fuses and the uplink behave from the decompiled code; items exported in game and a Radio Tower placed with `/place structure` and photographed |
| Cure Inc. | 1.0.0 | JAR supplied by the pack team; recipes from its data files, the brewing step and every vaccine's effects from its decompiled code |
| K-Turrets (with Satako 7.0.14) | 3.0.21 | From the pack's mods folder; needed for the Sinister drones and their recipes |
| Sophisticated Backpacks / Sophisticated Core | 3.20.5.1044 / 0.6.22.611 | From the pack's mods folder; needed for the Sinister backpacks and their recipes |
| Tissou's Zombie Pack | 2.7 (1.20.1) | ZIP supplied by the pack team; skins mapped onto the in-game zombie, husk and drowned models |
| Tissou's Mutants Addon Pack | 1.3 | ZIP supplied by the pack team; rendered with Mutant Monsters 8.0.8 |

### Drone pictures

The four Sinister drone pictures come from the pack team's own showcase image of the drones in game, cut out from its background. They replace the wiki's earlier renders.

### Night Vision Goggles battery

Battery drain is a server setting in Sinister Armory 1.2.4 (`serverconfig/sinisterarmory-server.toml`, off by default). The wiki describes the pack with it **on**, using the mod's default numbers: 60 minutes of night vision per charge, 2 minutes in a Charging Station, and a full charge from a Battery Pack.

### Backpack pictures

The fourteen tactical backpack pictures are the packs' own 3D inventory models, exported from the game at 256 pixels with the Icon Exporter mod (Sinister Armory 1.2.3, so the camo designs show their camo).

The Prismatic and Stormcaller packs change color over time. The game draws them as texture × shading × a tint color, and only the tint changes, using formulas in Sinister Armory's code. Their animations take the exported picture and re-apply the tint the mod uses at each moment: the Prismatic loop is one full 6-second trip round the color wheel, and the Stormcaller loop is 10 seconds of the mod's real flash timing with two lightning flashes (in game the flashes come at random). Rebuilding one exported pack from the other this way matches the game's picture to within one shade.

### Glowing parts in the Sinister Armory renders

Many Sinister Armory sets, goggles, masks and drones have parts that glow in the dark (GeckoLib "glowmask" textures). The headless graphics driver used to take the wiki's renders draws that glow layer as solid black, so for those renders the glow layer was switched off with a small test resource pack. The glowing parts therefore appear in their **normal texture colors** (the same colors they glow in), just not glowing.

## Item and block icons

Icons were rendered by **Minecraft itself**: the 1.20.1 Forge client was started with the mods above plus the Icon Exporter mod, and `/iconexporter export 128` saved every item in the creative menu as a 128 × 128 transparent PNG using the game's own item renderer. Blocks therefore appear exactly as they do in your inventory or in JEI: 3D, with the game's lighting and model rotation. The wiki uses those renders scaled to 64 × 64.

TaCZ guns, ammo and attachments are each one item told apart by NBT data; Icon Exporter renders one icon per variant, and the wiki matches them up by their `GunId`, `AmmoId` and `AttachmentId`. Guns are shown with the attachments they come with.

Icon Exporter only covers items in the creative menu, so the 38 items Create hides from it (dyed seats and valve handles, contraption items and sequenced-assembly intermediates) were given to a player in the same client and exported from the inventory with the [Item Icon Exporter](https://modrinth.com/mod/item-icon-exporter) mod at the same size and camera angle. Rendering one visible item both ways gave the same image. Marbled's Arsenal, Marbled's API, Sinister Armory, K-Turrets and Sophisticated Backpacks items were all exported this way. Twenty TaCZ items missing from the creative menu (the SCAR-H, SCAR-L and MCX Spear LT, and 17 attachments, mostly the factory parts that come fitted to guns) were exported the same way; those three guns are shown without attachments.

## Mob images

Mobs were photographed in the same game client: each one was summoned with its AI switched off in an empty, evenly lit room, screenshotted, and cut out against a screenshot of the empty room taken from the same spot. Pets were summoned without hats. The Mutant Zombie was photographed with Tissou's Mutants Addon Pack off, on, and once for each of the pack's 29 alternate skins (each loaded through a small test resource pack followed by a resource reload).

## Recipes

Recipes are read from the `data/<mod>/recipes/` JSON files inside each JAR, including Create's processing recipes. Tag ingredients (such as `#minecraft:planks`) are resolved with the item tags from vanilla, Forge and the mods. Recipes that only switch on when another mod is installed (Create has many) are left out unless that mod is part of this documentation. Each panel shows the recipe id it came from. TaCZ workbench recipes (`tacz:gun_smith_table_crafting`) come from the default gun pack's `data/tacz/recipes/` files; their material counts are shown on the slots. Gun stats come from the gun pack's `data/tacz/data/guns/` files (TaCZ's JSON with comments).

## Mechanics and numbers

- **Config values** come from the **pack's own config folder** where the pack ships one (`hordes-common.toml` and The Hordes' data files, In Control! rules, Improved Mobs, We Got Runners, Mutant Monsters, TaCZ, Lost Cities, Serene Seasons, the starter kit), and otherwise from the defaults each mod writes on first launch (for example `petmod-server.toml`, which lives in the world folder).
- **Behavior that isn't in a data file** (spirit abilities, Hollow attacks, pet taming, infection stages, Alex's Mobs taming chances, Serene Seasons crop fertility) was read from the mods' compiled code.
- **Marbled's Arsenal** armor and weapon stats come from its item registrations and Marbled's API armor materials (`tools/arsenal_stats.py` writes `data/arsenal.json`); armor durability is the material multiplier × vanilla's per-slot base. Better Combat movesets come from the mod's `weapon_attributes` files. Sinister Armory stats come from its `ArmorTier` and `ArmorSet` classes.
- **Serene Seasons** values come from its default `seasons.toml`, `fertility.toml` and `sereneseasons-server.toml`.
- Names come from each mod's `en_us.json` language file.

## Not yet verified

| Topic | Status |
|---|---|
| World-specific config | Settings stored in the server's world folder (`serverconfig/`, such as Insane Pets' server config and Serene Seasons' season length) weren't in the pack and use the mods' defaults. |
| Other mods in the pack | Improved Mobs, Better Combat, SecurityCraft, K-Turrets, Cadmus, SeasonTracker, SportsMC and others aren't documented yet. Some of them may change mobs, combat or recipes described here. |
| Lost Cities | The server overworld uses the Lost Cities **Default** profile (confirmed by the pack team; the world folder itself wasn't available). Chest loot chances assume Lost Cities picks a chest's table by weight among the tables whose conditions match. |
| Marbled's Arsenal riot shields | The mod ships recipes for a Riot Shield, a Heavy Riot Shield and a Hardened Steel Sheet press recipe that point at items this version doesn't register. The game rejects them, so they aren't shown. |
| Extra TaCZ gun packs | Only TaCZ's default gun pack is documented. |
| Tissou's Zombie Pack skins | The wiki shows the main skin plus 29 alternate skins per mob, picked by script for color, contrast and variety out of the 1,779 alternate skins in the pack. They weren't each screenshotted. The zombie, husk and drowned models were photographed in game wearing test textures that record, for every screen pixel, which skin pixel it shows and how brightly it's lit; each skin was then painted through that map. Real in-game renders of three skins matched the result (99.8% of zombie and husk pixels and 98% of drowned pixels within 8 color levels). Glow layers and ETF behavior weren't checked. |
| TZP alternative skins | The 29 alternate Mutant Zombie skins were rendered one at a time by loading each into Mutant Monsters' texture slot. Whether OptiFine or Entity Texture Features actually pick them up from the pack's Minecraft-namespace path, and their glow layers, wasn't checked. |

## Rebuilding the data

The extraction tools live in `tools/` in the wiki repository. `tools/build_data.py` reads extracted JARs and the Icon Exporter output, and writes `data/items.json`, `data/recipes.json` and the icons under `docs/assets/icons/`. A MkDocs hook (`hooks/sz_hooks.py`) turns placeholders such as `{{ recipe petmod:pet_manager }}` into the recipe panels when the site is built.
