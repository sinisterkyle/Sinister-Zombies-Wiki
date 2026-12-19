# Sinister Armory

<nav class="sa-hub" aria-label="Sinister Armory pages">
  <a class="on" aria-current="page" href="./"><img class="sa-hub-render" src="../../assets/mobs/sinisterarmory/heads/ranger_helmet.png" alt=""><span><strong>Armor Sets</strong><small>22 sets</small></span></a>
  <a href="../sinister-headgear/"><img src="../../assets/icons/sinisterarmory/night_vision_goggles.png" alt=""><span><strong>Goggles &amp; Gas Masks</strong><small>28 goggles · 14 masks · NVG</small></span></a>
  <a href="../sinister-shields/"><img src="../../assets/icons/sinisterarmory/riot_shield.png" alt=""><span><strong>Shields</strong><small>6 steel shields</small></span></a>
  <a href="../sinister-drones/"><img class="sa-hub-render" src="../../assets/mobs/sinisterarmory/drones/void_drone.png" alt=""><span><strong>Drones</strong><small>4 combat + AEGIS guard</small></span></a>
  <a href="../sinister-backpacks/"><img src="../../assets/icons/sinisterarmory/steel_pack.png" alt=""><span><strong>Tactical Backpacks</strong><small>14 designs</small></span></a>
  <a href="../sinister-healing/"><img src="../../assets/icons/sinisterarmory/first_aid_kit.png" alt=""><span><strong>Healing</strong><small>4 medical supplies</small></span></a>
  <a href="../../tacz/sinister-armory-weapons/"><img class="sa-hub-render" src="../../assets/icons-hd/tacz/sinisterarmory_ray_mk2.png" alt=""><span><strong>Custom Weapons</strong><small>10 TaCZ guns</small></span></a>
  <a href="throwables/"><img src="../../assets/icons/sinisterarmory/frag_grenade.png" alt=""><span><strong>Throwables</strong><small>3 field grenades</small></span></a>
</nav>

**Sinister Armory** (by xky9kx and AllenPlays) is the Sinister Zombies add-on for Marbled's Arsenal. It adds military gear and combat supplies to the pack.



This page covers the **22 military armor sets**. Each has its own GeckoLib model, and every set has the **same protection as Marbled's Winter and Desert Military armor**, so you can pick purely on looks and mix pieces freely with Marbled's gear (see [how the armor fits together](../index.md#how-the-armor-fits-together)).

**Click a set** to see its stats and the four crafting recipes. Every set also has matching [goggles](../sinister-headgear.md#tactical-goggles) made from the same block.

{{ sa_sets }}

## How the recipes work

Every set uses the same four patterns: **Steel Ingots**, **Steel Sheets** and **one block that gives the set its look**, shown on each card above (Crying Obsidian for Void Operator, Magma Block for Magma, and so on).

| Piece | Steel Ingots | Steel Sheets | Set block |
|---|:-:|:-:|:-:|
| Helmet | 3 | 2 | 1 |
| Chestplate | 8 | – | 1 |
| Leggings | 7 | – | 1 |
| Boots | 2 | 2 | 1 |
| **Full set** | **20** | **4** | **4** |

**Prismatic** is the exception: it takes **Hardened Steel Ingots** in place of Steel Ingots and a **Nether Star** as its set block, so a full set costs 20 Hardened Steel Ingots and 4 Nether Stars. Its protection is the same as every other set; you pay for the rainbow look and its epic (purple) name.

Steel comes from Marbled's API; see [Steel & Materials](../steel.md). Any item in the forge:ingots/steel tag works as a Steel Ingot.

## Stats

| Piece | Armor | Toughness | Knockback res. | Durability |
|---|:-:|:-:|:-:|:-:|
| Helmet | 7 | 3 | 30% | 363 |
| Chestplate | 11 | 3 | 30% | 528 |
| Leggings | 9 | 3 | 30% | 495 |
| Boots | 7 | 3 | 30% | 429 |
| **Full set** | **34 (30 counts)** | **12** | **100% (capped)** | |

- A full set reaches Minecraft's **30 armor cap** with 4 points to spare, so you can swap the helmet for [goggles or a gas mask](../sinister-headgear.md) (2 armor) and still sit at 29.
- **Knockback resistance** adds up to 120%, which the game caps at 100%: in a full set nothing knocks you back. Three pieces already give 90%.
- Pieces repair with **Steel Ingots** in an anvil and take enchantments like diamond armor.
- **Glowing sets:** Void Operator, Crimson Reaper, Cyber Ghost, Phantom, Snow Wraith, Frost Tech, Blood Hunter, Lavender Spectre, Toxic, Magma, Sakura Sentinel, Spring Wisp, Briar Rose, Cotton Candy, Prismatic and Stormcaller have parts that glow in the dark. The renders on this wiki show those parts in their normal colors, not glowing ([why](../../about/sources.md#glowing-parts-in-the-sinister-armory-renders)).

## New in 1.2.7

- **Ten custom weapons built on TaCZ infrastructure**, with custom ammunition, weapon stats and Gun Smith Table recipes. See the [Sinister Armory weapons page](../../tacz/sinister-armory-weapons.md).
- Three [field throwables](throwables.md): the Fragmentation Grenade damages nearby targets, the Flash Grenade blinds and interrupts hostile mobs, and the Smoke Grenade blocks hostile targeting. The page includes item-use details and in-game crafting previews.

## New in 1.2.6

- Four [healing items](../sinister-healing.md), each with its own crafting recipe and use effect.

## New in 1.2.4

- The [Night Vision Goggles](../sinister-headgear.md#night-vision-goggles) got a **night vision switch** (++x++). Their lenses flip up on standby, and they have a night-vision screen effect and a status readout in the corner.
- Goggles **batteries**: 60 minutes of night vision per charge. Recharge with a **Portable Battery Pack** or in a **Tactical Charging Station** ([details](../sinister-headgear.md#battery)).

## New in 1.2.3

- Eight [tactical backpacks](../sinister-backpacks.md) now have their own **camo textures** instead of a plain color: Shadow, Woodland, Olive, Coyote, Slate, Crimson, Steel and Void Operator. The camo shows on the pack in your inventory, on your back and when it's placed down.
- The **Ashwing Interceptor** [drone](../sinister-drones.md) now also takes **Fire Charges** as ammo, as well as Explosive Powder.
- The drones have bigger hitboxes (0.9 to 1 block wide instead of 0.6), so they're easier to hit and to click on.

## New in 1.2.0

- Six new sets: **Sakura Sentinel**, **Spring Wisp**, **Briar Rose**, **Cotton Candy**, **Prismatic** and **Stormcaller**.
- [Goggles and gas masks](../sinister-headgear.md): 28 tactical goggles that give Night Vision, 14 gas masks that block Poison, and the end-game **Night Vision Goggles**.
- Six steel [shields](../sinister-shields.md).
- Four [drones](../sinister-drones.md) for K-Turrets.
- Fourteen [tactical backpack](../sinister-backpacks.md) designs for Sophisticated Backpacks, in every tier.

