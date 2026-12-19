# Your First Nights

Sinister Zombies changes several vanilla rules. The numbers below are the server's own settings.

## What is different from vanilla

| Change | Why it matters | Source |
|---|---|---|
| **Zombies, drowned and skeletons do not burn in daylight** | Morning does not clear the streets. Undead stay a threat all day. | The Hordes (`zombiesBurn = false`, `skeletonsBurn = false`) |
| **Zombie bites can infect you** | An untreated infection kills you after four stages and leaves a zombie copy of you behind. | [Infection](../hordes-infection/infection.md) |
| **Horde nights** | Every 3 days of your playtime a horde hunts you from nightfall, in six growing waves. | [Horde Nights](../hordes-infection/hordes.md) |
| **No sleeping through a horde** | Beds don't work on a horde night, or during a Blood Moon. | [Horde Nights](../hordes-infection/hordes.md), [Night events](../world-generation.md#night-events) |
| **Mobs get stronger every day** | Health and damage rise every day the world has existed, and some mobs break glass and doors or raid chests. | [Smarter mobs](../hostile-mobs.md#smarter-mobs) |
| **Gunfire attracts mobs** | Every shot angers hostile mobs within 32 blocks. | [TaCZ](../tacz/index.md) |
| **Zombie horses are hostile** | Treat them like any other zombie. | The Hordes (`aggressiveZombieHorses = true`) |
| **Hollows hunt Bankai users** | Once you unlock a Bankai, huge Hollow bosses can spawn near you at night. | [Hollows](../bankaimc/hollows.md) |

## A safe first week

1. **Get off the street before the first night.** Wood, a crafting table and a door are still the fastest shelter. Zombies won't burn at sunrise, so wall in your base rather than waiting them out.
2. **Wear armor early, and avoid getting hit.** Armor stops damage but not infection: every zombie-type hit has a 10% chance to infect you, whatever you wear. See [Infection](../hordes-infection/infection.md).
3. **Find gold.** One golden apple cures an infection. Keep at least one on you at all times.
4. **Pick up a sword or katana and keep it.** Kills are counted on the weapon itself. After 500 kills with the same blade it may start to awaken. See [BankaiMC](../bankaimc/index.md).
5. **Grow your first pet crop.** Four snowballs and wheat seeds make Frostbloom Seeds, the first step to an Ice Lure and a penguin. See [Crops, Lures & Toys](../insane-pets/crops-and-lures.md).
6. **Be ready by day 3.** Your first horde comes at nightfall on day 3 of your playtime, then every 3 days after. Have walls, light and a fallback room ready.

{{ recipe petmod:frostbloom_seeds petmod:ice_lure }}

## Useful early items

{{ items minecraft:golden_apple minecraft:enchanted_golden_apple petmod:frostbloom_seeds bankaimc:sword_handle bankaimc:iron_katana petmod:pet_manager }}
