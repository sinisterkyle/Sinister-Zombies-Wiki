# Blades

BankaiMC adds **six blade types in eight tiers**, two extra swords and the **Netherite Striker**: 50 weapons in all. They work like swords (sweeping attacks, Sharpness and other sword enchantments) and every one of them can [awaken a spirit](index.md#how-a-blade-awakens).

{{ itemgrid mod=bankaimc match=_(katana|hengdao|machete|longsword|shamshir|guduo|sword|striker)$ search=yes }}

## Damage and speed

Attack damage as shown in the item tooltip. **Speed** is attacks per second (vanilla swords are 1.6).

| Type | Speed | Wooden | Stone | Copper | Iron | Steel | Golden | Diamond | Netherite |
|---|---|---|---|---|---|---|---|---|---|
| **Katana** | 1.4 | 4 | 5 | 5 | 6 | 6.5 | 4 | 7 | 8 |
| **Hengdao** | 1.8 | 3.5 | 4.5 | 4.5 | 5.5 | 6 | 3.6 | 6.6 | 7.7 |
| **Machete** | 2.0 | 3 | 4 | 4 | 5 | 5.5 | 3 | 6 | 7 |
| **Longsword** | 1.2 | 5 | 6 | 6 | 7 | — | 5 | 8 | 9 |
| **Shamshir** | 1.6 | 3.5 | 4.5 | 4.5 | 5.5 | 6 | 3.5 | 6.5 | 7.5 |
| **Guduo** | 0.9 | 6 | 7 | 7 | 8 | 8.5 | 6 | 9 | 10 |
| **Sword** | 1.6 | — | — | 5 | — | 6.5 | — | — | — |

The **Netherite Striker** deals **11** damage at **0.8** speed. There is no Steel Longsword.

| Tier | Wooden | Stone | Copper | Iron | Steel | Golden | Diamond | Netherite |
|---|---|---|---|---|---|---|---|---|
| Durability | 59 | 131 | 190 | 250 | 600 | 32 | 1561 | 2031 |

Copper blades are repaired with Copper Ingots and Steel blades with Steel Ingots. Netherite blades don't burn in lava, like other netherite gear.

## Materials

Every blade except the plain Copper and Steel Swords uses a **Grip** (String + Stick) as its handle. **Steel Ingots** are made by blasting Iron Ingots.

{{ recipe bankaimc:sword_handle bankaimc:steel_ingot_blasting }}

## Blade patterns

Each blade type has its own shape. The material slot takes Planks (wooden), Cobblestone-type stone (stone), Copper Ingot, Iron Ingot, Steel Ingot, Gold Ingot or Diamond. The iron versions are shown; every other tier uses the same pattern.

{{ recipe bankaimc:iron_katana bankaimc:iron_hengdao bankaimc:iron_machete bankaimc:iron_longsword bankaimc:iron_shamshir bankaimc:iron_guduo }}

The two plain swords use a Stick instead of a Grip:

{{ recipe bankaimc:copper_sword bankaimc:steel_sword }}

??? note "All tiers (wooden, stone, copper, steel, golden, diamond)"
    {{ recipes mod=bankaimc kind=crafting output=^bankaimc:(wooden|stone|copper|steel|golden|diamond)_(katana|hengdao|machete|longsword|shamshir|guduo)$ search=yes }}

## Netherite blades

Netherite blades are upgraded from diamond ones at a Smithing Table with a Netherite Upgrade template and a Netherite Ingot. The **Netherite Striker** is a further upgrade of the Netherite Guduo using a whole **Block of Netherite**.

{{ recipes mod=bankaimc kind=smithing search=no }}

## Heilig Bogen

<div class="figure-render" style="max-width:160px"><img src="../../assets/icons-hd/bankaimc_heilig_bogen.png" alt="Heilig Bogen" style="image-rendering:pixelated;width:96px"></div>

The **Heilig Bogen** is a Quincy spirit bow. It doesn't count as a blade and has no spirit, but it is the only ranged weapon in BankaiMC.

- **No arrows needed.** It fires Reishi arrows made of spirit energy. Holding the draw keeps firing, one fully charged arrow every 1.5 seconds.
- **Damage:** 14 per fully charged shot, +2.4 per level of Power (up to Power V).
- Press ++v++ while holding it to cast **Licht Regen**, a rain of spirit arrows (6 s cooldown, costs 5 durability).
- Its tooltip tracks kills made with the bow.
- 1,200 durability. Accepts Power, Unbreaking and Mending. Repaired with Diamonds.
- Crafted from Diamonds and String, or dropped by [Hollows](hollows.md) (5% chance, plus 1 percentage point per level of Looting in the current config).

{{ recipe bankaimc:heilig_bogen }}
