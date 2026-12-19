# TaCZ Guns

**Timeless and Classics Zero (TaCZ)** (version **1.2.0** for 1.20.1) adds modern firearms with 3D models, recoil, reloading, attachments and real calibers. This section documents its built-in **TaCZ default gun pack**: **70 guns**, **25 ammo types** and **128 attachments**, all read from the pack's own data files.

{{ items tacz:gun_smith_table tacz:ammo_workbench tacz:attachment_workbench tacz:gun/ak47 tacz:gun/glock_17 tacz:ammo/762x39 }}

## Getting guns

There are two ways to get a gun in Sinister Zombies:

1. **Loot.** Every new player starts with a **P320** and a **DB-4 Ursus** ([starter kit](../getting-started/index.md#what-you-start-with)). Lost Cities chests have about a **1.6%** chance of a **Taurus 943 revolver** with ammo ([Lost Cities loot](../world-generation.md#loot)), and **Cero and Glutton Hollows** can drop a P320, M870, AK-47 or M4A1 ([Mob Drops](../mob-drops.md#hollows)).
2. **Crafting.** Build the **Gun Smith Table** and craft guns from raw materials. Place your workbenches inside your **Cadmus claim** so other players can't break or use them (see [Getting your first gun](../getting-started/index.md#getting-your-first-gun)).

## The three workbenches

Each TaCZ workbench is a block you place in the world and right-click to open. Each recipe lists the materials it takes; you need all of them in your inventory.

| Workbench | Crafts | Page |
|---|---|---|
| {{ item tacz:gun_smith_table }} | Guns | [Weapons](weapons.md) |
| {{ item tacz:ammo_workbench }} | Ammunition | [Ammo](ammo.md) |
| {{ item tacz:attachment_workbench }} | Scopes, muzzles, stocks, grips, lasers, extended magazines | [Attachments](attachments.md) |

{{ recipe tacz:gun_smith_table tacz:ammo_workbench tacz:attachment_workbench }}

The Ammo Assembly Table takes any Ammo Box (iron, gold or diamond) in its recipe.

!!! warning "Gunfire draws a crowd"
    Every shot angers **hostile mobs within 32 blocks** and neutral mobs within 24 blocks of you. Bullets also **break glass and glass panes**, and explosive rounds destroy blocks.

## Controls

| Key | Action |
|---|---|
| Left mouse | Shoot |
| Right mouse | Aim down sights |
| ++r++ | Reload |
| ++alt+r++ | Unload ammo |
| ++g++ | Switch fire mode (semi / auto / burst, where the gun has them) |
| ++z++ | Refit: open the attachment screen for the held gun |
| ++h++ | Inspect |
| ++v++ | Melee (bayonet / stock bash), or zoom on scopes with several zoom levels |
| ++c++ | Crawl |
| ++o++ | Interact with a block or entity while holding a gun |
| ++alt+t++ | TaCZ settings |

!!! note "Shared keys with BankaiMC"
    BankaiMC also uses ++r++ (release) and ++v++ (ability) by default. Each mod only reacts while you hold its own weapon (a gun or a blade), so they don't interfere, but you can rebind either set under *Options → Controls → Key Binds*.

## Ammo storage

{{ recipe tacz:iron_ammo_box tacz:gold_ammo_box tacz:diamond_ammo_box tacz:ammo_storage }}

Ammo Boxes hold loose rounds of one caliber; Ammo Storage is a block for storing ammunition. Gold and Diamond Ammo Storage are upgrades of the basic block; their recipe is defined in the mod's code rather than a recipe file, so it isn't drawn here.

## Decoration and training

{{ recipe tacz:gun_pegboard tacz:glow_gun_pegboard tacz:gun_display_case tacz:target tacz:target_minecart tacz:statue tacz:gunpowder }}

!!! info "Other gun packs"
    These pages cover the guns in TaCZ's **default** gun pack. The pack also includes **Elite X Quality Guns**, which adds six more (variants of the AK-47, Benelli shotgun, Colt M1911, FAMAS, M4 SOPMOD and MCX Spear); they aren't documented here yet.
