# Armor

Every armour piece in Marbled's Arsenal, with its protection from the mod's code and its recipe. All pieces repair and enchant like normal armour.

**Reading the tables**

- **Armor** is armour points (each 2 is one chestplate icon on your HUD). Minecraft caps your total at **30**.
- **Toughness** reduces the damage of big hits (diamond armour has 2 per piece, netherite 3).
- **Knockback res.** is the chance to resist being knocked back; it adds up across pieces.

[Full suits](#full-suits) · [Plate carriers](#plate-carriers) · [Combat helmets](#combat-helmets) · [Gas masks](#gas-masks) · [Berets](#berets)

## Full suits

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/arsenal/riot.png" alt="Riot Armor"></div><div class="mob-text"><strong>Riot</strong><span>Steel + gray dye</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/arsenal/swat.png" alt="SWAT Armor"></div><div class="mob-text"><strong>SWAT</strong><span>Steel + blue dye</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/arsenal/winter_military.png" alt="Winter Military Armor"></div><div class="mob-text"><strong>Winter Military</strong><span>Steel + Snow Block</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/arsenal/desert_military.png" alt="Desert Military Armor"></div><div class="mob-text"><strong>Desert Military</strong><span>Steel + Sand</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/arsenal/hazmat.png" alt="Hazmat Armor"></div><div class="mob-text"><strong>Hazmat</strong><span>Leather + Rubber</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/arsenal/olive_juggernaut.png" alt="Olive Juggernaut Armor"></div><div class="mob-text"><strong>Olive Juggernaut</strong><span>Hardened Steel</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/arsenal/black_juggernaut.png" alt="Black Juggernaut Armor"></div><div class="mob-text"><strong>Black Juggernaut</strong><span>Hardened Steel</span></div></div>
</div>

### Riot and SWAT

The first full steel suits. Same stats; only the colour differs.

{{ gear match=(riot|swat)_armor }}

{{ recipes mod=marbledsarsenal output=(riot|swat)_armor search=no }}

### Winter and Desert Military

A step up from Riot and SWAT: 1 more armour on the helmet and boots, and more knockback resistance.

{{ gear match=(winter|desert)_military }}

{{ recipes mod=marbledsarsenal output=(winter|desert)_military search=no }}

### Hazmat

Light protection from Leather and Rubber, no steel needed.

{{ gear match=hazmat }}

{{ recipes mod=marbledsarsenal output=hazmat search=no }}

### Juggernaut

The heaviest gear: **4 toughness** on every piece (more than netherite) and the best durability. Made from Hardened Steel and dye (green for Olive, black for Black), with an Armor Plate in the chestplate.

{{ gear match=juggernaut }}

{{ recipes mod=marbledsarsenal output=juggernaut search=no }}

## Plate carriers

Chest armour built around Armor Plates. Craft Tier 1, then upgrade it with **4 more Armor Plates** per tier. Wear one with a combat helmet or a helmet gas mask.

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/arsenal/black_plate_carrier.png" alt="Black Plate Carrier Tier 3 with Helmet CM-8M Gas Mask"></div><div class="mob-text"><strong>Black Plate Carrier T3</strong><span>Shown with a Helmet CM-8M Gas Mask</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/arsenal/olive_plate_carrier.png" alt="Olive Plate Carrier Tier 3 with Olive Combat Helmet"></div><div class="mob-text"><strong>Olive Plate Carrier T3</strong><span>Shown with an Olive Combat Helmet</span></div></div>
</div>

{{ gear ids=black_plate_carrier_t1,black_plate_carrier_t2,black_plate_carrier_t3,olive_plate_carrier_t1,olive_plate_carrier_t2,olive_plate_carrier_t3 }}

{{ recipes mod=marbledsarsenal output=plate_carrier search=no }}

## Combat helmets

Combat helmets are made from iron and steel: plain, **U.N.** (blue dye) or **Olive** (green dye). Put **red dye** above any of them in a crafting grid for the **medical** version.

{{ gear ids=combat_helmet,un_combat_helmet,olive_combat_helmet,medical_combat_helmet,medical_un_combat_helmet,medical_olive_combat_helmet }}

{{ recipes mod=marbledsarsenal output=combat_helmet$ search=no }}

## Gas masks

A gas mask on its own is light head armour. Put a **combat helmet above a CM gas mask** in a crafting grid to get a helmet gas mask with full combat-helmet protection. Every helmet colour (plain, U.N., Olive and their medical versions) works with every CM mask, which is why there are 18 of them.

!!! info "Looks only"
    Gas masks don't protect you from potion effects, smoke or anything else in this version; they're armour with a different look.

### Masks

{{ gear ids=cm6m_gas_mask,cm7m_gas_mask,cm8m_gas_mask,white_gp5_gas_mask,black_gp5_gas_mask }}

{{ recipes mod=marbledsarsenal output=(:cm[678]m_gas_mask|gp5_gas_mask) search=no }}

### Helmet gas masks

All 18 helmet gas masks have the same stats:

{{ gear ids=helmet_cm6m_gas_mask,helmet_cm7m_gas_mask,helmet_cm8m_gas_mask,un_helmet_cm8m_gas_mask,olive_helmet_cm8m_gas_mask,medical_helmet_cm8m_gas_mask }}

{{ recipes mod=marbledsarsenal output=helmet_cm[678]m_gas_mask search=yes }}

## Berets

{{ gear match=beret }}

{{ recipes mod=marbledsarsenal output=beret search=no }}
