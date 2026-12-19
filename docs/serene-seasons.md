# Serene Seasons

**Serene Seasons** (version 9.0.0.46) gives the overworld four seasons. They change the color of grass and leaves, the weather, snow and ice, and most importantly **which crops grow**. Plan your farms around the calendar.

<div class="grid cards season-grid" markdown>

- ![Spring](assets/seasons/spring.webp){ loading=lazy }
  **Spring**
- ![Summer](assets/seasons/summer.webp){ loading=lazy }
  **Summer**
- ![Autumn](assets/seasons/autumn.webp){ loading=lazy }
  **Autumn**
- ![Winter](assets/seasons/winter.webp){ loading=lazy }
  **Winter**

</div>

<small>The same scene in mid spring, summer, autumn and winter, rendered in game with Serene Seasons' color changes. Snow isn't shown: it builds up over time during winter.</small>

## The calendar

| | Length |
|---|---|
| Sub-season (early, mid, late) | 8 days |
| Season | 24 days |
| Full year | 96 days |

The year starts in **early spring**. Seasons are shared by everyone on the server and keep moving while nobody is online. Seasons only exist in the **overworld**; the Nether and the End don't have them.

{{ recipe sereneseasons:calendar sereneseasons:season_sensor }}

- The **Calendar** shows the current season and how far through it you are.
- The **Season Sensor** is a redstone block whose signal changes with the season, useful for automating farms.

!!! tip "SeasonTracker"
    The pack's own **SeasonTracker** mod shows the current season and day right on your Xaero's minimap, so you don't need to carry a calendar.

## Crops and seasons

Every crop has seasons in which it's **fertile**. Outside them, it grows very slowly: only about **1 in 6** of its normal growth steps happen. Bone meal still works on out-of-season crops. Hover over seeds in your inventory to see their seasons on the tooltip.

| Crop | Spring | Summer | Autumn | Winter |
|---|:-:|:-:|:-:|:-:|
| {{ icon minecraft:wheat_seeds size=24 }} Wheat |  | ✓ | ✓ |  |
| {{ icon minecraft:carrot size=24 }} Carrots | ✓ |  | ✓ |  |
| {{ icon minecraft:potato size=24 }} Potatoes | ✓ |  |  |  |
| {{ icon minecraft:beetroot_seeds size=24 }} Beetroot |  |  | ✓ |  |
| {{ icon minecraft:pumpkin_seeds size=24 }} Pumpkins |  |  | ✓ |  |
| {{ icon minecraft:melon_seeds size=24 }} Melons |  | ✓ |  |  |
| {{ icon minecraft:sugar_cane size=24 }} Sugar cane |  | ✓ |  |  |
| {{ icon minecraft:cactus size=24 }} Cactus |  | ✓ |  |  |
| {{ icon minecraft:cocoa_beans size=24 }} Cocoa |  | ✓ |  |  |
| {{ icon minecraft:bamboo size=24 }} Bamboo | ✓ | ✓ |  |  |
| {{ icon minecraft:sweet_berries size=24 }} Sweet berries | ✓ | ✓ | ✓ |  |
| {{ icon minecraft:torchflower_seeds size=24 }} Torchflowers, {{ icon minecraft:pitcher_pod size=24 }} Pitcher plants |  | ✓ |  |  |
| {{ icon minecraft:oak_sapling size=24 }} Saplings, mushrooms, nether wart, kelp, glow berries | ✓ | ✓ | ✓ | ✓ |

Winter has no normal farm crops, so stock up in autumn or build a greenhouse.

### Ways around the seasons

- **Greenhouses.** Any glass (the `forge:glass` tag) up to **16 blocks directly above** a crop makes it grow at full speed in any season, in any biome.
- **Underground farms.** Crops **below y 48** with no view of the sky are always fertile.
- **Hot biomes.** In deserts, badlands, savannas, jungles, mangrove swamps, mushroom fields and warm oceans it's always summer for crops: summer crops grow all year, and the others only grow slowly.
- **Cold biomes.** Where it snows instead of rains, only crops that grow in winter (saplings, mushrooms and so on) are fertile, in every season. Everything else needs a greenhouse or an underground farm there.

### Insane Pets crops

The pet crops (Frostbloom, Cloudpuff, Sunleaf, Blazepepper and the rest) aren't on any season list, so they grow all year round in normal biomes, with these differences:

- In **cold, snowy biomes** they count as out of season. That includes **Frostbloom**, which otherwise grows twice as fast in snowy biomes. Put glass above your snowy Frostbloom farm to get the full speed bonus.
- Underground below y 48 and under glass they always grow at full speed.

See [Crops & Lures](insane-pets/crops-and-lures.md) for each pet crop's own growth bonuses.

## Weather, snow and ice

- Rain, snow and thunderstorms are more or less common depending on the season.
- In **winter**, snow falls and water freezes in temperate biomes that normally only get rain. Hot biomes stay snow-free. Snow and ice melt again as spring arrives.
- Grass, leaves and birch leaves change color through the year, as in the images above.

## Commands

Operators can change the season:

| Command | Does |
|---|---|
| `/season set <sub-season>` | Jump to a sub-season, for example `/season set early_winter` |

The sub-seasons are `early_`, `mid_` and `late_` followed by `spring`, `summer`, `autumn` or `winter`.

!!! info "Settings used here"
    The crop and weather rules on this page match the pack's own Serene Seasons config. Season length is stored in the world folder, so the timings here are Serene Seasons' defaults.
