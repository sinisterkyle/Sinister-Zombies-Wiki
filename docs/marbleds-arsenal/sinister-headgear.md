# Goggles & Gas Masks

{{ sa_hub current=headgear }}

Sinister Armory 1.2.0 adds **43 pieces of headgear**: 28 tactical goggles, 14 gas masks and the end-game Night Vision Goggles. They all go in the **helmet slot**, so you wear them *instead of* a helmet, and their bonus only works while they're on your head.

| | Armor | Toughness | Knockback res. | Durability | While worn |
|---|:-:|:-:|:-:|:-:|---|
| [Tactical goggles](#tactical-goggles) | 2 | 0 | 0% | 330 | Night Vision |
| [Gas masks](#gas-masks) | 2 | 0 | 0% | 330 | Immune to Poison |
| [Night Vision Goggles](#night-vision-goggles) | 3 | 3 | 10% | 555 | Haste II, Strength; Night Vision on a [switch](#switching-night-vision-on-and-off) |
| *A Sinister Armory helmet, for comparison* | 7 | 3 | 30% | 363 | – |

!!! tip "Goggles with a full set"
    A full [armor set](sinister-armory/index.md) gives 34 armor, 4 over the 30 cap. Swapping the helmet for goggles or a mask leaves you at **29**, so you give up almost no protection, but you do lose that helmet's 30% knockback resistance (3 pieces still give 90%).

All of them repair with **Steel Ingots** in an anvil.

## Tactical goggles

Every one of the 22 [armor sets](sinister-armory/index.md) has matching goggles, made from the same set block, plus six plain colors made with dye. **Night Vision** stays on for as long as you wear them (the game tops it up whenever it drops below 11 seconds, so the screen never flickers). Take them off and it runs out within 15 seconds.

**Recipe:** 2 Steel Ingots, 2 Steel Sheets, 1 Glass Pane and the set block (or a dye) in the middle. Click any goggles for the exact recipe.

{{ sa_gallery kind=goggles }}

## Gas masks

Gas masks make you **immune to Poison**: new Poison is refused, and putting a mask on clears any Poison you already have. That covers cave spiders, poisonous potions and arrows, and anything else that applies the vanilla Poison effect. They don't protect against [infection](../hordes-infection/infection.md), Wither or other effects.

**Recipe:** 2 Steel Sheets, 1 Glass Pane, 2 Charcoal and a block that sets the look.

{{ sa_gallery kind=mask }}

## Night Vision Goggles

The end-game headgear: **Haste II** (faster mining) and **Strength** (+3 melee damage) for as long as you wear them, **Night Vision** whenever you switch it on, and 3 armor, 3 toughness and 10% knockback resistance. They **survive fire and lava** like netherite. In game they're called **Tactical Night Vision Goggles**.

**Recipe:** 4 Hardened Steel Ingots, a Nether Star, 2 Eyes of Ender, a Netherite Ingot and a Steel Sheet.

{{ sa_gallery kind=nvg }}

### Switching night vision on and off

Since 1.2.4, night vision has an on/off switch: press ++x++ (**Toggle Night Vision Goggles**, under *Sinister Armory* in Controls). Haste and Strength stay on either way.

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/sinisterarmory/heads/night_vision_goggles.png" alt="Night Vision Goggles switched on"></div><div class="mob-text"><strong>Active</strong><span>Lenses down over the eyes</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/sinisterarmory/heads/night_vision_goggles_standby.png" alt="Night Vision Goggles on standby"></div><div class="mob-text"><strong>Standby</strong><span>Lenses flipped up, night vision off</span></div></div>
</div>

- **On screen:** while they're on you get a green night-vision tint, a dark vignette round the edges, film grain and the odd burst of static, plus a click when they switch on.
- **The goggles readout:** a small box in the bottom-left corner shows whether they're **ACTIVE** or on **STANDBY**, the battery level, how long you've worn them and the toggle key. It turns orange at 15% battery and red at 5%.
- **The tooltip** shows the goggles' serial number, time worn, status, battery and how many times they've been recharged.
- **Your own settings:** `config/sinisterarmory-nvg-client.toml` moves, resizes or fades the readout and turns down the tint, vignette, grain and static. It only changes what *you* see.

### Battery

The goggles run on a battery: **60 minutes of night vision** on a full charge. It only drains while night vision is **on**, so switch to standby when you don't need it; Haste and Strength never use it. When it hits **0%** night vision switches off and won't come back on until you recharge. There are two ways to recharge:

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/sinisterarmory/misc/battery_pack.png" alt="Portable Battery Pack" style="max-height:120px"></div><div class="mob-text"><strong>Portable Battery Pack</strong><span>Right-click while wearing the goggles: back to 100%</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/sinisterarmory/misc/charging_station.png" alt="Tactical Charging Station with three pairs of goggles and battery packs"></div><div class="mob-text"><strong>Tactical Charging Station</strong><span>Charges 4 pairs at once, empty to full in 2 minutes</span></div></div>
</div>

**Portable Battery Pack.** Hold it and right-click while you're **wearing** the goggles: they're fully recharged ("NVG battery recharged") and the pack is used up. Nothing happens, and the pack isn't used, if the goggles are already full. Packs stack to 16.

**Tactical Charging Station.** A two-block-tall rack, so it needs a free block above it. The top half has **4 docks** for goggles; the bottom half stores up to **4 stacks of Battery Packs**. The stored packs are just kept there, they don't charge anything.

- Right-click a **dock** with goggles in your hand to put them straight in, or right-click a **battery slot** with packs. Right-clicking anywhere else opens its menu.
- Every docked pair charges at the same time and needs no power: **2 minutes from empty to full** (a half-empty pair takes 1 minute). It chimes when a pair is done.
- **Hoppers** can feed in goggles and battery packs from any side, but only pull out goggles that are **fully charged**.
- Breaking the station drops everything in it.

Recharged goggles come back on **standby**; press ++x++ to switch them on.

{{ recipe sinisterarmory:battery_pack sinisterarmory:charging_station }}
