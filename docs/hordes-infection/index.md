# Hordes & Infection

Sinister Zombies uses **The Hordes** by Smileycorp (with its library **Atlas Lib**) for its two core threats: **horde nights** that hunt each player on a schedule, and a **zombie infection** that can turn you, your horse or the villagers you rely on.

<div class="horde-viewer">
{{ zombieskins }}
</div>

!!! danger "Golden apples cure infection"
    Eating a **Golden Apple** or an **Enchanted Golden Apple** cures zombie infection straight away. The enchanted apple also makes you immune for 150 seconds. Keep a few on you at all times. See [Infection](infection.md#curing-it).

    For **immunity** that lasts, craft a **Standard** or **Quality Vaccine**: see [Cure Inc. Vaccines](cure-inc.md).

    {{ items minecraft:golden_apple minecraft:enchanted_golden_apple minecraft:gold_ingot }}

    **\*** You can automate gold with [Create](../create/index.md), starting from nothing but a cobblestone generator:

    1. **Cobblestone → Gravel**: Millstone or Crushing Wheels.
    2. **Gravel → Sand**: Crushing Wheels. Each gravel also has a 5% chance of a Clay Ball.
    3. **Sand → Clay Balls**: wash it with an Encased Fan blowing through water (25% chance each).
    4. **Clay Balls → Clay blocks**: a Mechanical Press on a Basin compacts every 4 Clay Balls into a block.
    5. **Clay → Terracotta**: smelt it, or blow it through lava with an Encased Fan.
    6. **Terracotta → Red Sand**: Millstone or Crushing Wheels.
    7. **Red Sand → Gold Nuggets**: wash it (12.5% chance of 3 nuggets each, about 0.375 per Red Sand on average).
    8. **Nuggets → Gold Ingots**: a Mechanical Press on a Basin compacts every 9 nuggets into an ingot.

    Every 1,000 cobblestone works out to about 28 gold nuggets. A generator making 180,000 cobblestone an hour gives roughly 5,000 nuggets, or about 560 ingots, an hour. See [Processing](../create/processing.md).

    {{ recipe create:milling/cobblestone create:crushing/gravel create:splashing/sand create:milling/terracotta create:splashing/red_sand }}

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/vanilla/zombie.png" alt="Zombie"></div><div class="mob-text"><strong>Zombie</strong><span>Every horde until day 18</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/vanilla/husk.png" alt="Husk"></div><div class="mob-text"><strong>Husk</strong><span>The bulk of hordes from day 21</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/hordes/zombie_player.png" alt="Player Zombie"></div><div class="mob-text"><strong>Player Zombie</strong><span>What's left of an infected player</span></div></div>
</div>

<div class="grid cards" markdown>

- **[Horde Nights](hordes.md)**: when hordes come, how big they get and which mobs join them as the days go on.
- **[Infection](infection.md)**: how you get infected, the four stages, armor, cures and immunity.
- **[Zombie Players](zombie-players.md)**: what happens when an infected player dies, and how to get your items back.

</div>

## Quick facts

| | On the Sinister Zombies server |
|---|---|
| First horde | Day **3** of your own playtime, at **nightfall** |
| Horde cycle | Every **3 days**, lasting until about midnight (6 waves, 40 seconds apart) |
| Wave size | **45 mobs** on day 3, **+15** every horde after that |
| Infection | Each zombie-type hit has a **10%** chance to infect you. Untreated, it kills you after **4 stages of 5 minutes** |
| Cure | **Golden Apple** or **Enchanted Golden Apple** |
| Sunlight | Zombies, drowned and skeletons **don't burn** in daylight |
| Beds | You **can't sleep** on a horde night |

## Other world changes

The Hordes also changes how undead behave around you:

- **Zombie horses are hostile**, and unmounted horses are scared of zombies.
- **Zombified piglins are always hostile.**
- **Piglins hunt zombies**, and piglins that pick up a cure use it on themselves.
- **Zombie villagers can still be cured** the vanilla way (weakness potion, then a golden apple).
- **Piglins and hoglins don't zombify** in the Overworld.

## Commands (operators)

| Command | What it does |
|---|---|
| `/hordes start [player] <length> [table]` | Start a horde for that many ticks |
| `/hordes stop [player]` | Stop an active horde |
| `/hordes spawnWave [player] <count> [table]` | Spawn a single wave |
| `/hordes reset [player]` | Reset a player's horde data |
| `/hordes spawnZombie <username> <pos> [type]` | Spawn a player zombie with that player's skin |
| `/hordes listEntities` | List the mobs in the active horde |
| `/hordes debug` | Write a horde log file |

!!! info "Version and settings"
    This section documents **The Hordes 1.20.1-1.4.0** with the **Sinister Zombies server's own settings** (from the pack's `hordes-common.toml`). They're much harsher than the mod's defaults: hordes every 3 days instead of 10, 30 base mobs instead of 25, +50% per horde instead of +5%, and a 350-mob cap instead of 160.
