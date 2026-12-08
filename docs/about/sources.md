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
| The Hordes | 1.20.1-1.6.3 | Modrinth (latest 1.20.1 Forge build) |
| Atlas Lib | 1.20.1-1.1.12 | Modrinth |
| Alex's Mobs (with Citadel 2.6.3) | 1.22.8 | JAR supplied by the pack team |
| Serene Seasons | 9.0.0.46 | JAR supplied by the pack team |
| TaCZ and its default gun pack | 1.2.0 hotfix | JAR supplied by the pack team |
| Marbled's Arsenal / Marbled's API | 2.1.0c / 1.0.7 | JARs supplied by the pack team; rendered with GeckoLib 4.8.6 |
| Tissou's Mutants Addon Pack | 1.3 | ZIP supplied by the pack team; rendered with Mutant Monsters 8.0.8 |

## Item and block icons

Icons were rendered by **Minecraft itself**: the 1.20.1 Forge client was started with the mods above plus the Icon Exporter mod, and `/iconexporter export 128` saved every item in the creative menu as a 128 × 128 transparent PNG using the game's own item renderer. Blocks therefore appear exactly as they do in your inventory or in JEI: 3D, with the game's lighting and model rotation. The wiki uses those renders scaled to 64 × 64.

TaCZ guns, ammo and attachments are each one item told apart by NBT data; Icon Exporter renders one icon per variant, and the wiki matches them up by their `GunId`, `AmmoId` and `AttachmentId`. Guns are shown with the attachments they come with.

Icon Exporter only covers items in the creative menu, so the 38 items Create hides from it (dyed seats and valve handles, contraption items and sequenced-assembly intermediates) were given to a player in the same client and exported from the inventory with the [Item Icon Exporter](https://modrinth.com/mod/item-icon-exporter) mod at the same size and camera angle. Rendering one visible item both ways gave the same image. Marbled's Arsenal and Marbled's API items were all exported this way. Twenty TaCZ items missing from the creative menu (the SCAR-H, SCAR-L and MCX Spear LT, and 17 attachments, mostly the factory parts that come fitted to guns) were exported the same way; those three guns are shown without attachments.

## Mob images

Mobs were photographed in the same game client: each one was summoned with its AI switched off in an empty, evenly lit room, screenshotted, and cut out against a screenshot of the empty room taken from the same spot. Pets were summoned without hats. The Mutant Zombie was photographed twice, with Tissou's Mutants Addon Pack off and then on.

## Recipes

Recipes are read from the `data/<mod>/recipes/` JSON files inside each JAR, including Create's processing recipes. Tag ingredients (such as `#minecraft:planks`) are resolved with the item tags from vanilla, Forge and the mods. Recipes that only switch on when another mod is installed (Create has many) are left out unless that mod is part of this documentation. Each panel shows the recipe id it came from. TaCZ workbench recipes (`tacz:gun_smith_table_crafting`) come from the default gun pack's `data/tacz/recipes/` files; their material counts are shown on the slots. Gun stats come from the gun pack's `data/tacz/data/guns/` files (TaCZ's JSON with comments).

## Mechanics and numbers

- **Config values** come from the default config files each mod writes on first launch (`petmod-server.toml`, `bankaimc-common.toml`, `hordes-common.toml` and The Hordes' data files).
- **Behaviour that isn't in a data file** (spirit abilities, Hollow attacks, pet taming, infection stages, Alex's Mobs taming chances, Serene Seasons crop fertility) was read from the mods' compiled code.
- **Marbled's Arsenal** armour and weapon stats come from its item registrations and Marbled's API armour materials (`tools/arsenal_stats.py` writes `data/arsenal.json`); armour durability is the material multiplier × vanilla's per-slot base. Better Combat movesets come from the mod's `weapon_attributes` files.
- **Serene Seasons** values come from its default `seasons.toml`, `fertility.toml` and `sereneseasons-server.toml`.
- Names come from each mod's `en_us.json` language file.

## Not yet verified

| Topic | Status |
|---|---|
| The server's own config values | The wiki uses **mod defaults**. If the server changed horde timing, infection chances, Bankai thresholds or pet settings, those pages need updating. |
| The Hordes version in the current pack | The wiki documents 1.20.1-1.6.3, the newest 1.20.1 build at the time of writing. |
| The Lost Cities generation settings | Not documented yet (see [Exploration](../exploration.md)). |
| Other mods in the pack | Improved Mobs, Better Combat, SecurityCraft, K-Turrets, Cadmus, SeasonTracker, SportsMC and others aren't documented yet. Some of them may change mobs, combat or recipes described here. |
| Lost Cities loot | That guns appear in Lost Cities loot chests comes from the pack team. TaCZ's default pack only adds a pistol to the spawn bonus chest, so gun loot depends on the server's own loot setup and wasn't checked here. |
| Marbled's Arsenal riot shields | The mod ships recipes for a Riot Shield, a Heavy Riot Shield and a Hardened Steel Sheet press recipe that point at items this version doesn't register. The game rejects them, so they aren't shown. |
| Extra TaCZ gun packs | Only TaCZ's default gun pack is documented. |
| TZP alternative skins | The 29 random Mutant Zombie skins need OptiFine or Entity Texture Features and weren't rendered. |

## Rebuilding the data

The extraction tools live in `tools/` in the wiki repository. `tools/build_data.py` reads extracted JARs and the Icon Exporter output, and writes `data/items.json`, `data/recipes.json` and the icons under `docs/assets/icons/`. A MkDocs hook (`hooks/sz_hooks.py`) turns placeholders such as `{{ recipe petmod:pet_manager }}` into the recipe panels when the site is built.
