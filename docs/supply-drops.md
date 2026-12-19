# Supply Drops & Radio Towers

**Supply Drops & Radio Tower** (version 1.0.0-beta, by yagizomerk) drops supply crates out of the sky. There are two kinds:

- **Medical Drops:** healing, food and ammo. Pick the lock and they're yours.
- **Locked Airdrops:** the good stuff, guarded. You have to beat **waves of zombies** before the crate opens.

You can wait for one to fall, call one down with a **flare gun**, or power up a **Radio Tower** and order exactly what you want.

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/supplycrates/medical_drop.png" alt="Medical Drop"></div><div class="mob-text"><strong>Medical Drop</strong><span>Pick the lock to open it</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/supplycrates/locked_airdrop.png" alt="Locked Airdrop"></div><div class="mob-text"><strong>Locked Airdrop</strong><span>Survive the zombie waves to open it</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/supplycrates/radio_tower.png" alt="Radio Tower"></div><div class="mob-text"><strong>Radio Tower</strong><span>Order your own airdrop from the roof</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/supplycrates/locked_airdrop_flare_gun.png" alt="Locked Airdrop Flare Gun" style="max-height:110px"> <img src="../assets/mobs/supplycrates/medical_drop_flare_gun.png" alt="Medical Drop Flare Gun" style="max-height:110px"></div><div class="mob-text"><strong>Flare guns</strong><span>Call a crate down where you stand</span></div></div>
</div>

<small>The pictures are in-game renders with the pack's version of the mod. Every number on this page comes from the pack's own config, so it shows how drops work on the Sinister Zombies server.</small>

## At a glance

| | Medical Drop | Locked Airdrop | Radio Tower order |
|---|---|---|---|
| **How it arrives** | By itself every **10 days**, or with a **Medical Drop Flare Gun** | By itself every **15 days**, or with a **Locked Airdrop Flare Gun** | From the **Signal Uplink** on a [Radio Tower](#radio-towers), once every 10 days per tower |
| **To open it** | Win the [lock-picking](#medical-drops) mini-game | Beat the [zombie waves](#locked-airdrops) around the crate | Beat the zombie waves around the tower; the crate lands **unlocked** |
| **What's inside** | [Medical loot](#medical-drop-loot) | [Airdrop loot](#airdrop-loot) | [Whatever you ordered](#ordering-supplies) |

## When a crate falls

- **Chat tells everyone** "An airdrop is falling near X: …, Z: …". Those coordinates are **deliberately rough**: each one can be off by up to 15% of its own value, so near X 2,000 the crate could be anywhere from about X 1,700 to 2,300. Head there and look around.
- The crate falls from **60 blocks above the ground**, so watch the sky.
- A crate that has landed **disappears after 20 minutes**. If it was already open, whatever is left inside spills onto the ground; a crate that's still locked has nothing in it yet, so you lose the loot. In its last 2 minutes it plays a warning chime, which gets faster in the final 30 seconds.
- **Drops that come by themselves** only fall in the **Overworld**, and only while someone is online. When one is due, the game picks a random online player. A Medical Drop lands within **500 blocks** of them, and a Locked Airdrop within **2,000 blocks**. The countdown is in in-game days: a Medical Drop falls on every 10th day and a Locked Airdrop on every 15th.

## Medical Drops

Right-click a Medical Drop to start **Pick the Lock**. A needle swings back and forth along a bar. Click, or press ++space++, while it's inside the green zone. There are **3 pins**, and each one has a smaller zone and a faster needle than the last. You can afford **3 mistakes**. If you run out, the lock jams and the screen closes, but you can just try again.

Once it's picked the crate opens and stays open. There are no zombies.

### Medical drop loot

Each line is rolled on its own, so a crate usually holds most of these:

{{ supply_loot kind=medical_drop }}

## Locked Airdrops

Right-click a Locked Airdrop and you get "The crate is locked! Defend it!", and the **zombie waves begin**. The crate gives off white sparkles while it's locked.

- Zombies spawn **within about 16 blocks of the crate**. You have to **kill every zombie in a wave** before the next one starts.
- Each wave has a **timer**. Running out of time doesn't fail the drop, but **15 seconds before the timer ends every zombie in the wave starts glowing**, so you can find the last stragglers through walls.
- At most **40 zombies from a wave** are alive at once. The rest spawn as you kill them.
- The screen shows the wave number, the zombies left and the time left.
- Clear the **last wave** and the crate unlocks. The loot is rolled at that moment.
- Only **5 airdrop fights** can run on the server at once. If you see "5/5 active airdrops", wait a moment and try again.

A Locked Airdrop that fell by itself or came from a flare runs **all six waves**: 204 to 282 zombies, with 14 minutes of timers. Bring friends and ammo.

### The six waves

{{ supply_waves }}

The zombies wear the pack's [zombie skins](resource-packs.md#tissous-zombie-pack) like any others. Only Radio Tower orders pick waves by points (the "In an order" column). Everything else runs all six.

### Airdrop loot

Rolled when the crate unlocks:

{{ supply_loot kind=locked_airdrop }}

## Flare guns

Fire a flare gun (right-click) and a crate falls **where you're standing**. The **Locked Airdrop Flare Gun** calls a Locked Airdrop and the **Medical Drop Flare Gun** calls a Medical Drop. Each gun is **used up** when fired, with no cooldown, so you can fire flares back to back if you've got them.

You can craft both. Each crate also has a **5% chance** to hold a flare gun of its own kind, and you can [order them](#ordering-supplies) from a Radio Tower.

{{ recipe supplycrates:locked_airdrop_flare_gun supplycrates:medical_drop_flare_gun }}

## Radio Towers

<div class="sd-tower" markdown>
<img src="../assets/mobs/supplycrates/radio_tower.png" alt="Radio Tower, rendered in game">
<div markdown>

A Radio Tower is a **75-block red lattice tower** with a fenced compound and a small brick building at its foot. You can see it from a long way off.

- **Where:** Overworld land. They never spawn in oceans, rivers, beaches or swamps, and they stay out of [Lost Cities](world-generation.md) and their highways. They're rare: roughly one in every 80 × 80 chunk area.
- **There's always one:** the first time the server starts, it places a tower **1,500 to 5,000 blocks from world spawn**.
- **Protected:** you can't break any of the tower's blocks.
- **Guide:** near a tower, the screen shows a checklist of the next step.

</div>
</div>

### Calling in an airdrop

1. **Get 2 Fuses.** The tower has **3 chests**, and one of them always holds 2 Fuses; which one changes from tower to tower. You can also craft them: 2 Copper Ingots and 1 Redstone make 2 Fuses.
2. **Power the Fuse Box.** Find the Fuse Box in the tower and right-click it with a Fuse, twice. That starts **Match the Wires**: connect each of the 5 colored wires to its match.

    !!! warning "Stay close"
        While the mini-game is running, **don't move more than 4 blocks from the box**. If you do, the fuses blow: you get Nausea and Slowness III for 5 seconds, and you need 2 new Fuses.
3. **Climb to the roof** and use the **Signal Uplink**. The **Supply Request** menu opens. You have to stay within 10 blocks of the uplink to send your order.
4. **Order** what you want and press **Call Airdrop** (see [Ordering supplies](#ordering-supplies)).
5. **Hold the tower.** A radio broadcast starts and the zombie waves spawn around the tower. They work like a Locked Airdrop's, but your order decides how many waves there are and how big they get.
6. **Collect.** After the last wave the crate falls **within 25 blocks of the uplink**, already **unlocked**. Your screen points to it with its direction and distance. Remember it vanishes 20 minutes after landing.

Calling an airdrop **uses up the Fuse Box**, so next time you'll need 2 new Fuses and another round of the mini-game. Each uplink also has to **recharge for 10 in-game days**. Other towers have their own uplinks.

### Tower chest loot

Each of the tower's chests rolls this list. One of the three also holds the 2 Fuses.

{{ supply_loot kind=radio_tower_chest_loot }}

## Ordering supplies

The Signal Uplink opens the **Supply Request** menu: a list of items, each with a **point cost**.

- **Points aren't money.** Nothing is taken from you. Points only limit how big an order can be, and the bigger the order, the harder the fight.
- An order must be worth **10 to 1,500 points** and fit in **one crate (27 slots)**.
- **Left-click** an item to add one unit, **right-click** to remove one, and hold **Shift** to add or remove 5 at a time. **Middle-click** marks a favorite. There are category tabs, a search box, **Repeat last** and **Clear**.
- Some items have a **max units** limit per order (most gear is 1).
- With nothing selected the button says **Call Random Drop**. That gives you a normal [Locked Airdrop's loot](#airdrop-loot) and all six waves.
- The menu shows how many waves and roughly how many zombies your order will bring before you call it.

### How points scale the fight

Bigger orders add waves: **wave 1** always comes, then wave 2 at 18 points, wave 3 at 36, wave 4 at 54, wave 5 at 72 and wave 6 from 90 points. Every point also adds **0.5% more zombies** to each wave (5% per 10 points), up to ten times as many.

{{ supply_scaling }}

Zombies keep spawning 40 at a time, so even the biggest orders come at you in manageable chunks. There are just a lot of them.

### What you can order

Every item in the menu, as set up for Sinister Zombies. **Points per unit** is the cost of one click, and **items per unit** is how many you get for it (ammo comes in boxes of rounds).

{{ supply_catalog }}

## Items and recipes

All the mod's items are on the [Supply Drops items](items-and-blocks/supply-drops.md) page.

{{ recipes mod=supplycrates }}
