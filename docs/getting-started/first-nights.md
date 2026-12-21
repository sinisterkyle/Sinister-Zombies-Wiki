# Your First Nights

<div class="sz-evac"><img src="../../assets/mobs/hordes/zombie_player.png" alt=""><small>SPAWN / NIGHT WATCH</small><h2>Dark outside? Stay at spawn.</h2><p>If you just joined, wait for daylight in the safe zone. Already outside and getting chased? Type <code>/spawn</code> to return to safety at any time.</p><button type="button" data-evac>Copy /spawn</button> <a href="#i-just-died">I just died →</a></div>

**Your first goal is a second chance.** Before you take your best gear into the city, make sure you could lose everything on you and still wake up with food, tools and a way to fight.

## Before you leave spawn

Daylight helps you see danger. **Zombies, drowned and skeletons survive sunrise.** Check the exit before moving. If the street is crowded, wait or leave with another player.

- **No food yet?** Make food the whole first trip. Look for animals or exposed crops within sight of your return route. Bring back enough to eat and save some. Cook raw meat at a furnace or campfire. Three wheat make bread.
- **No tools?** Get wood, make a crafting table and a wooden pickaxe, then mine cobblestone for a stone pickaxe, a sword and a furnace. Skip the city interiors for now.
- **No bed?** Find sheep. Three matching wool over three planks make a bed. If night catches you without a secure shelter, use **/spawn**. You can try again in daylight.

[Quick crafting grids](../crafting-recipes.md) · [Food and farming](../farmers-delight/index.md) · [Natural chest loot](../world-loot.md)

## Day 1 · Build a place to wake up

Pick a quiet spot away from a busy street. Mark the coordinates before setting up. Build a small, lit room with a roof and solid walls. Block off openings before dark. Some mobs break doors and glass, so keep solid blocks on your hotbar and leave yourself a second way out.

**Sleep in a bed to set your home.** Keep the bed intact and the space beside it clear. Your bed is your respawn point. **/spawn** takes you to the server safe zone. Save your base coordinates so you can walk back from there.

Claim the base with [Cadmus or Flan](land-claims.md). Put a chest inside a second, protected room, away from the entrance. Reserve supplies there **before** packing for a trip.

<section class="sz-kit" data-kit="home"><div><strong>Could I start over here?</strong><output></output></div><progress value="0" max="4"></progress><label><input type="checkbox" value="0"><span>I have eaten and saved food for another trip.</span></label><label><input type="checkbox" value="1"><span>My base is marked, lit, enclosed and claimed.</span></label><label><input type="checkbox" value="2"><span>I slept in my bed and left room to respawn.</span></label><label><input type="checkbox" value="3"><span>My backup chest holds food, a weapon, a pickaxe, torches and blocks.</span></label><button type="button">Reset checklist</button></section>

## Days 2–3 · Prepare for the first horde

Your first [horde](../hordes-infection/hordes.md) starts at nightfall on **day 3 of your own playtime**. Six waves hunt you. You cannot sleep through it. If you are unsure you can hold the base, return to spawn before dark.

1. Grow food close to home. Replant some carrots, potatoes or wheat instead of eating the entire harvest.
2. Build a second barrier between the entrance and your bed. Practice reaching the fallback room without crossing an open yard.
3. Fight from cover with a clear retreat. A gunshot attracts hostile mobs within **32 blocks**. A quiet exit beats a fight that brings the whole street.
4. Wear armor, but avoid trades. Each zombie-type hit has a **10% infection chance** even through armor. A [golden apple](../hordes-infection/infection.md) cures infection. If infected without a cure, put your gear away before searching for help.

## Days 4–7 · Bring more home

**Day 4 · Expand storage.** Sort common drops into [Storage Drawers](../storage-logistics/index.md). Upgrade to a [backpack](../marbleds-arsenal/sinister-backpacks.md) for longer runs. Unload it every time you get back. Your recovery supplies stay in the base.

**Day 5 · Automate one material.** Start with a [water wheel, shaft and millstone](../create/components.md). Drive the millstone from the side with a cogwheel and test one rice panicle. Feed more from a hopper above and collect rice and straw in a chest through a hopper below. [See the milling recipes](../farmers-delight/create.md). Keep some rice for replanting.

**Day 6 · Expect another horde.** Repair the walls, replace the spare kit and return early. If the last defense failed, shorten the path to your fallback room before adding more machines.

**Day 7 · Scout one block at a time.** Choose a nearby target, mark a retreat route and bring only replaceable equipment. Return when you find something worth keeping. Stash it before taking another risk.

<section class="sz-kit" data-kit="run"><div><strong>Ready for a loot run?</strong><output></output></div><progress value="0" max="4"></progress><label><input type="checkbox" value="0"><span>I checked daylight and my next horde night.</span></label><label><input type="checkbox" value="1"><span>I packed food, blocks, armor and a weapon with the right ammo if needed.</span></label><label><input type="checkbox" value="2"><span>I left spare gear and valuables at home.</span></label><label><input type="checkbox" value="3"><span>I know my way back and when to use /spawn.</span></label><button type="button">Reset checklist</button></section>

Checklists save in this browser when local storage is available.

## I just died

**Stop before you run back.** If you respawn in danger, use **/spawn**. Mark the death location if you know it. Get safe, eat, then decide whether the gear is worth a recovery trip.

- **Died while infected?** Your [zombie copy](../hordes-infection/zombie-players.md) holds your dropped gear and persists. Return with help and a safe firing position. Defeat it to get your items back.
- **Died without infection?** Do not count on a zombie holding your items. Loose drops can disappear. Only attempt recovery if you have a safe route.
- **No backup kit?** Wait at spawn for daylight and repeat the food and shelter steps. Do not risk a second full inventory on the same route.

## Server survival rules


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
