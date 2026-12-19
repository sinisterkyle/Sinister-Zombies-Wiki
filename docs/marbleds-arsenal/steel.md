# Steel & Materials

Nearly every piece of military gear starts as **steel** from Marbled's API. This page follows it from iron to Hardened Steel, plus the two other crafting materials.

| Step | You make | From | How |
|---|---|---|---|
| 1 | {{ item marbledsapi:raw_steel }} | 2 Iron Ingots + 3 Coal | Crafting table |
| 2 | {{ item marbledsapi:steel_ingot }} | Raw Steel | Furnace, or a Create Encased Fan blowing through lava (not a Blast Furnace: there is no blasting recipe) |
| 3 | {{ item marbledsapi:steel_sheet }} | 2 Steel Ingots → 4 sheets | Crafting table, or 1 ingot → 1 sheet in a Create Mechanical Press |
| 4 | {{ item marbledsarsenal:armor_plate }} | 6 Steel Sheets + 1 Steel Ingot | Crafting table |
| 5 | {{ item marbledsapi:hardened_steel_ingot }} | 5 Steel Ingots + 4 Netherite Scrap → 2 ingots | Crafting table |

Steel Ingots also count as `forge:ingots/steel`, so steel from any other mod that uses that tag works in these recipes too.

## Raw Steel and Steel Ingots

{{ recipe marbledsapi:raw_steel marbledsapi:steel_ingot }}

Store steel as blocks: 9 ingots make a Block of Steel, and a block breaks back down into 9 ingots.

{{ recipe marbledsapi:steel_block marbledsapi:steel_block_to_steel_ingot }}

## Steel Sheets

Sheets go into most armor and weapons. Crafting turns **2 ingots into 4 sheets**. A Create **Mechanical Press** only makes **1 sheet per ingot**, so crafting is the better deal, but the press can be automated.

{{ recipe marbledsapi:steel_sheet marbledsapi:steel_sheet_pressing }}

## Armor Plates

Armor Plates go into [plate carriers](plate-carriers.md) and [Juggernaut chestplates](suits.md#juggernaut).

{{ recipe marbledsarsenal:armor_plate }}

## Hardened Steel

Hardened Steel needs **Netherite Scrap** from Ancient Debris in the Nether. It's only used for [Juggernaut armor](suits.md#juggernaut).

{{ recipe marbledsapi:hardened_steel_ingot }}

!!! note "Hardened Steel Sheet"
    A Hardened Steel Sheet item exists, but its only recipe (pressing in Create) points to an item id that doesn't exist, so the game rejects it and the sheet can't be made in survival. Nothing uses it either.

## Rubber and Gas Mask Filters

{{ recipe marbledsapi:rubber marbledsarsenal:gas_mask_filter }}

- **Rubber** is cooked from any log on a **campfire** (10 seconds). It's used for [Hazmat armor](suits.md#hazmat).
- **Gas Mask Filters** go into every [gas mask](helmets.md#gas-masks).
