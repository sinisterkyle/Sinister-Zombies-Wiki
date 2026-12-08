# Horde Nights

> *"You hear the howls of a nearby horde"*: the chat message that starts every horde.

A horde is a **personal event**: it is scheduled for each player from their own playtime, and its mobs spawn around and track that player.

## When hordes come

| Setting | Default | Meaning |
|---|---|---|
| Days between hordes | **10** | Horde days are day 10, 20, 30… of *your* playtime |
| Start time | **18000** (midnight) | The horde begins at midnight on a horde day |
| Random delay | 0 days | Hordes are not randomly delayed |
| First day | No horde on day 0 | |
| Paused when offline | Yes | Horde timers and the daylight cycle pause while nobody is online |

On a horde night you can't sleep: *"A feeling of impending dread prevents you from sleeping."* A horde scheduled for any online player also stops everyone else from skipping that night (*"…is restless, it seems this night will be eventful"*).

## How a horde plays out

- The horde lasts **6000 ticks**: midnight until sunrise.
- A **wave** spawns every **1000 ticks** (about 50 seconds), so a full night is six waves.
- Each wave is **25 mobs**. Every horde you survive makes the next one **5% bigger** (×1.05).
- No more than **160** horde mobs can be alive at once.
- Mobs spawn about **75 blocks** away, avoiding lit areas where possible, and path straight to you.
- If several players are close together, each player's horde is scaled down to 80%.
- When it ends: *"The air is quiet, the horde has stopped."*

## Which mobs come

The mobs in a horde depend on **which horde day it is**. In ocean biomes (except frozen oceans) hordes use a separate table of drowned instead.

| Mob | Weight | Days | Notes |
|---|---|---|---|
| Zombie | 35 | 0–20 | |
| Zombie Villager | 1 | 0–20 | |
| Zombie Horse | 3 | 20–40 | |
| Husk | 40 | 20–40 | |
| Drowned | 3 | 30–40 | Holding a trident |
| Zoglin | 3 | 40 only | |
| Zombified Piglin | 10 | 40 onwards | |
| Husk | 25 | 50 onwards | |
| Zoglin | 3 | 50 onwards | Ridden by a trident drowned |
| Zombie Horse | 3 | 50 onwards | Ridden by a trident drowned |

Weights are relative within the mobs allowed on that day. In practice:

| Horde day | What you face |
|---|---|
| **10** | Zombies, with the odd zombie villager |
| **20** | Mostly husks and zombies, a few zombie horses |
| **30** | Husks, zombie horses, trident drowned |
| **40** | Husks, zombified piglins, zombie horses, zoglins, trident drowned |
| **50+** | Husks and zombified piglins, plus zoglins and zombie horses carrying trident-wielding drowned |

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/vanilla/zombie.png" alt="Zombie"></div><div class="mob-text"><strong>Zombie</strong><span>Days 10–20</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/vanilla/husk.png" alt="Husk"></div><div class="mob-text"><strong>Husk</strong><span>Day 20 onwards</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/vanilla/drowned.png" alt="Drowned"></div><div class="mob-text"><strong>Drowned</strong><span>With a trident from day 30</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/vanilla/zombified_piglin.png" alt="Zombified Piglin"></div><div class="mob-text"><strong>Zombified Piglin</strong><span>Day 40 onwards</span></div></div>
</div>

## Preparing for a horde

- **Light the area around your base.** Horde mobs try to avoid spawning in light, which pushes them further out.
- **Build walls, not just doors.** Hordes path to you specifically and arrive from every direction.
- **Carry golden apples.** Every zombie-type hit is an infection roll ([Infection](infection.md)).
- **Fight together but not on top of each other.** Nearby players get smaller hordes each, but the mobs add up.
- **Pets help.** Happy [pets](../insane-pets/care.md#combat-and-levels) attack whatever attacks you and level up from the kills. A pet that is "killed" just goes home to rest.
