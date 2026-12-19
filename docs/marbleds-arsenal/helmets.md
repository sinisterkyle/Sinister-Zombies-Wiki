# Helmets & Gas Masks

Everything here goes in the **head slot**. You can only wear one head item, so Marbled's Arsenal lets you **combine** a helmet and a gas mask in the crafting grid instead.

| You want | Wear | Armor | Toughness |
|---|---|:-:|:-:|
| Just protection | A [combat helmet](#combat-helmets) | 4 | 0.1 |
| Just the mask look | A [gas mask](#gas-masks) | 2 | 0 |
| Both | A [helmet gas mask](#helmet-gas-masks): combat helmet above a CM gas mask | 4 | 0.1 |
| Style | A [beret](#berets) | 3 | 0 |
| Maximum protection | A [suit helmet](suits.md) or a [Sinister Armory](sinister-armory/index.md) helmet (no mask) | 6–7 | 3–4 |

!!! info "Gas masks are looks only"
    Gas masks don't block potion effects, smoke or anything else in this version. They're armor with a different look.

## Combat helmets

Made from iron and steel: plain, **U.N.** (blue dye) or **Olive** (green dye). Put **red dye** above any of them for the **medical** version.

{{ setblock ids=combat_helmet,un_combat_helmet,olive_combat_helmet,medical_combat_helmet,medical_un_combat_helmet,medical_olive_combat_helmet }}

## Gas masks

Three CM masks and two GP-5 masks, all needing a [Gas Mask Filter](steel.md#rubber-and-gas-mask-filters). Only the **CM** masks combine with helmets.

{{ setblock ids=cm6m_gas_mask,cm7m_gas_mask,cm8m_gas_mask,white_gp5_gas_mask,black_gp5_gas_mask }}

## Helmet gas masks

Place a **combat helmet above a CM gas mask**. Every helmet color (plain, U.N., Olive and the medical versions) works with every CM mask, which is why there are 18. They all have the combat helmet's stats.

{{ setblock match=helmet_cm[678]m_gas_mask }}

## Berets

{{ setblock match=beret }}
