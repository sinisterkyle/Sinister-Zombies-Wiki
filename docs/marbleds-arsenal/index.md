# Military Gear: Marbled's Arsenal

**Marbled's Arsenal** (version 2.1.0c, with **Marbled's API** 1.0.7 and GeckoLib) adds modern military and police gear: **66 armour pieces** and **15 melee weapons**, almost all made from **steel**. This page covers steel and the other crafting materials, from raw iron to the toughest armour.

- **[Armor](armor.md)**: full suits, plate carriers, combat helmets, gas masks and berets, with their protection stats and recipes.
- **[Melee Weapons](weapons.md)**: crowbars, machetes, katanas, sledgehammers and more.

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/arsenal/riot.png" alt="Riot Armor"></div><div class="mob-text"><strong>Riot Armor</strong><span>Steel · first full steel suit</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/arsenal/black_plate_carrier.png" alt="Plate carrier with helmet and gas mask"></div><div class="mob-text"><strong>Plate Carrier</strong><span>Steel + Armor Plates, three tiers</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/arsenal/black_juggernaut.png" alt="Black Juggernaut Armor"></div><div class="mob-text"><strong>Juggernaut Armor</strong><span>Hardened Steel · the toughest suit</span></div></div>
</div>

## The steel path

| Step | You make | From | How |
|---|---|---|---|
| 1 | {{ item marbledsapi:raw_steel }} | 2 Iron Ingots + 3 Coal | Crafting table |
| 2 | {{ item marbledsapi:steel_ingot }} | Raw Steel | Furnace, or a Create Encased Fan blowing through lava (not a Blast Furnace: there is no blasting recipe) |
| 3 | {{ item marbledsapi:steel_sheet }} | 2 Steel Ingots → 4 sheets | Crafting table, or 1 ingot → 1 sheet in a Create Mechanical Press |
| 4 | {{ item marbledsarsenal:armor_plate }} | 6 Steel Sheets + 1 Steel Ingot | Crafting table |
| 5 | {{ item marbledsapi:hardened_steel_ingot }} | 5 Steel Ingots + 4 Netherite Scrap → 2 ingots | Crafting table |

Steel Ingots also fill the `forge:ingots/steel` tag, so steel from other mods that use the same tag works in these recipes too.

### 1. Raw Steel and Steel Ingots

{{ recipe marbledsapi:raw_steel marbledsapi:steel_ingot }}

Store steel as blocks: 9 ingots make a Block of Steel, and a block breaks back down into 9 ingots.

{{ recipe marbledsapi:steel_block marbledsapi:steel_block_to_steel_ingot }}

### 2. Steel Sheets

Sheets are what most armour and weapons need. The crafting recipe turns **2 ingots into 4 sheets**. A Create **Mechanical Press** only makes **1 sheet per ingot**, so crafting is the better deal, but the press can be automated.

{{ recipe marbledsapi:steel_sheet marbledsapi:steel_sheet_pressing }}

### 3. Armor Plates

Armor Plates go into plate carriers and Juggernaut chestplates.

{{ recipe marbledsarsenal:armor_plate }}

### 4. Hardened Steel

Hardened Steel needs **Netherite Scrap** from Ancient Debris in the Nether. It's only used for **Juggernaut armour**.

{{ recipe marbledsapi:hardened_steel_ingot }}

!!! note "Hardened Steel Sheet"
    A Hardened Steel Sheet item exists, but its only recipe (pressing in Create) points to an item id that doesn't exist, so the game rejects it and the sheet can't be made in survival. Nothing uses it either.

## Other materials

{{ recipe marbledsapi:rubber marbledsarsenal:gas_mask_filter }}

- **Rubber** is cooked from any log on a **campfire** (10 seconds). It's used for Hazmat armour.
- **Gas Mask Filters** go into every gas mask.

## Where it fits

| Gear | Made from | Total armour (full set) |
|---|---|---|
| Hazmat suit | Leather + Rubber | 19 |
| Plate carrier + combat helmet | Steel, Armor Plates | 12–13 |
| Riot / SWAT suit | Steel | 32 (30 counts) |
| Winter / Desert Military suit | Steel | 34 (30 counts) |
| Juggernaut suit | Hardened Steel + Armor Plate | 31 (30 counts) |

Minecraft stops counting armour at **30 points**, so the heavy suits all hit the cap; they differ in **toughness**, **knockback resistance** and durability. See [Armor](armor.md) for every piece.
