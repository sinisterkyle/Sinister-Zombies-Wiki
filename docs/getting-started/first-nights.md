# Your First Nights

Sinister Zombies changes several vanilla rules. The numbers below are the mods' **default** settings; the server may tune them.

## What is different from vanilla

| Change | Why it matters | Source |
|---|---|---|
| **Zombies, drowned and skeletons do not burn in daylight** | Morning does not clear the streets. Undead stay a threat all day. | The Hordes (`zombiesBurn = false`, `skeletonsBurn = false`) |
| **Zombie bites can infect you** | An untreated infection kills you after four stages and leaves a zombie copy of you behind. | [Infection](../hordes-infection/infection.md) |
| **Horde nights** | Every 10 in-game days of your playtime a horde hunts you from midnight to dawn, in waves. | [Horde Nights](../hordes-infection/hordes.md) |
| **No sleeping through a horde** | Beds are disabled during your horde event. | The Hordes (`canSleepDuringHorde = false`) |
| **Zombie horses are hostile** | Treat them like any other zombie. | The Hordes (`aggressiveZombieHorses = true`) |
| **Zombie villagers cannot be cured** | Infected villagers are lost for good. | The Hordes (`zombieVillagersCanBeCured = false`) |
| **Hollows hunt Bankai users** | Once you unlock a Bankai, huge Hollow bosses can spawn near you at night. | [Hollows](../bankaimc/hollows.md) |

## A safe first week

1. **Get off the street before the first night.** Wood, a crafting table and a door are still the fastest shelter. Zombies won't burn at sunrise, so wall in your base rather than waiting them out.
2. **Wear armour early.** Every vanilla armour piece also raises your infection resistance. With no armour a zombie hit has a 56% chance to infect you; full iron lowers that to about 47%, full netherite to about 36%. See the [table on the Infection page](../hordes-infection/infection.md#armour-and-infection).
3. **Find gold.** One golden apple cures an infection. Keep at least one on you at all times.
4. **Pick up a sword or katana and keep it.** Kills are counted on the weapon itself. After 500 kills with the same blade it may start to awaken. See [BankaiMC](../bankaimc/index.md).
5. **Grow your first pet crop.** Four snowballs and wheat seeds make Frostbloom Seeds, the first step to an Ice Lure and a penguin. See [Crops, Lures & Toys](../insane-pets/crops-and-lures.md).
6. **Mark day 10.** By default the first horde comes after 10 days of play, at midnight. Have walls, light and a fallback room ready.

{{ recipe petmod:frostbloom_seeds petmod:ice_lure }}

## Useful early items

{{ items minecraft:golden_apple minecraft:enchanted_golden_apple petmod:frostbloom_seeds bankaimc:sword_handle bankaimc:iron_katana petmod:pet_manager }}
