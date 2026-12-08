# Hordes & Infection

Sinister Zombies uses **The Hordes** by Smileycorp (with its library **Atlas Lib**) for its two core threats: **horde nights** that hunt each player on a schedule, and a **zombie infection** that can turn you, your horse or the villagers you rely on.

!!! danger "Golden apples cure infection"
    Eating a **Golden Apple** or an **Enchanted Golden Apple** cures zombie infection straight away. The enchanted apple also makes you immune for 150 seconds. Keep a few on you at all times. See [Infection](infection.md#curing-it).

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
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/vanilla/zombie.png" alt="Zombie"></div><div class="mob-text"><strong>Zombie</strong><span>The backbone of every horde · 75% infectivity</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/vanilla/husk.png" alt="Husk"></div><div class="mob-text"><strong>Husk</strong><span>Joins hordes from day 20 · 80% infectivity</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/hordes/zombie_player.png" alt="Player Zombie"></div><div class="mob-text"><strong>Player Zombie</strong><span>What's left of an infected player</span></div></div>
</div>

<div class="grid cards" markdown>

- **[Horde Nights](hordes.md)**: when hordes come, how big they get and which mobs join them as the days go on.
- **[Infection](infection.md)**: how you get infected, the four stages, armour, cures and immunity.
- **[Zombie Players](zombie-players.md)**: what happens when an infected player dies, and how to get your items back.

</div>

## Quick facts (default config)

| | |
|---|---|
| First horde | After **10 days** of your own playtime, at **midnight** |
| Horde length | Midnight until dawn, a new wave every ~50 seconds |
| Wave size | **25 mobs**, growing 5% with every horde |
| Infection | Zombie-type mobs can infect you on hit. Untreated, it kills you after **4 stages of 5 minutes** |
| Cure | **Golden Apple** or **Enchanted Golden Apple** |
| Sunlight | Zombies, drowned and skeletons **don't burn** in daylight |
| Beds | You **can't sleep** while your horde is active |

## Other world changes

The Hordes also changes how undead behave around you:

- **Zombie horses are hostile** and unmounted horses are scared of zombies.
- **Zombie villagers can't be cured.**
- **Zombified piglins are hostile** by default.
- **Piglins and illagers hunt zombies**; piglins will use cures they pick up to heal themselves.
- **Zoglins attack other monsters** (but not other undead).

## Commands (operators)

| Command | What it does |
|---|---|
| `/hordes start <ticks>` | Start a horde event for the given length |
| `/hordes stop` | Stop the active horde event |
| `/hordes spawnWave <count>` | Spawn a single wave |
| `/hordes reset [player]` | Reset horde data for a player |
| `/hordes debug` | Write a horde log file |

!!! info "Version"
    This section documents **The Hordes 1.20.1-1.6.3** with its default configuration. If the Sinister Zombies server uses different settings, the in-game behaviour is what counts.
