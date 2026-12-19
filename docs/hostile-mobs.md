---
hide:
  - toc
---

# Hostile Mobs

The threats you'll meet in Sinister Zombies, rendered in game. Health values are the base vanilla or mod values; [smarter mobs](#smarter-mobs) get tougher than that as the world ages. What they drop is on [Mob Drops](mob-drops.md).

## The undead

<div class="mob-row">
  <div class="mob-card" id="zombie"><div class="mob-img"><img src="../assets/mobs/vanilla/zombie.png" alt="Zombie"></div><div class="mob-text"><strong>Zombie</strong><span>20 health · infects on hit (10%) · doesn't burn in daylight · horde days 3–18 · <a href="../resource-packs/#browse-the-skins">pack skins</a></span></div></div>
  <div class="mob-card" id="husk"><div class="mob-img"><img src="../assets/mobs/vanilla/husk.png" alt="Husk"></div><div class="mob-text"><strong>Husk</strong><span>20 health · infects on hit (10%) · the main horde mob from day 21</span></div></div>
  <div class="mob-card" id="drowned"><div class="mob-img"><img src="../assets/mobs/vanilla/drowned.png" alt="Drowned"></div><div class="mob-text"><strong>Drowned</strong><span>20 health · infects on hit (10%) · trident drowned join hordes from day 30</span></div></div>
  <div class="mob-card" id="zombie-villager"><div class="mob-img"><img src="../assets/mobs/vanilla/zombie_villager.png" alt="Zombie Villager"></div><div class="mob-text"><strong>Zombie Villager</strong><span>20 health · infects on hit (10%) · can be cured the vanilla way</span></div></div>
  <div class="mob-card" id="zombified-piglin"><div class="mob-img"><img src="../assets/mobs/vanilla/zombified_piglin.png" alt="Zombified Piglin"></div><div class="mob-text"><strong>Zombified Piglin</strong><span>20 health · <b>hostile on sight</b> · infects on hit (10%) · horde days 42+</span></div></div>
  <div class="mob-card" id="wither-skeleton"><div class="mob-img"><img src="../assets/mobs/vanilla/wither_skeleton.png" alt="Wither Skeleton"></div><div class="mob-text"><strong>Wither Skeleton</strong><span>20 health · Nether fortresses · inflicts Wither</span></div></div>
</div>

**Pack changes:** zombies, drowned and skeletons **don't burn in sunlight**; zombie horses and zombified piglins are hostile; zombie-type mobs target villagers, horses, piglins and other infectable mobs to spread [infection](hordes-infection/infection.md). Gunfire draws hostile mobs within **32 blocks**.

## Smarter mobs

**Improved Mobs** makes hostile mobs stronger the longer the world has existed. The server has one **difficulty** value that rises by **1 every Minecraft day** (also counting time skipped by sleeping) up to **250**.

| As difficulty rises | Effect | Cap |
|---|---|---|
| **Health** | ×(1 + 1.6% per difficulty point): ×2.6 at day 100 | ×5 (day 250) |
| **Damage** | ×(1 + 0.8% per difficulty point): ×1.8 at day 100 | ×3 (day 250) |
| **Speed** | +0.0008 per point | +0.1 (day 125) |
| **Projectile / explosion damage** | Rises with difficulty | ×2 / ×1.75 |
| **Knockback and magic resistance** | Rise with difficulty | +0.5 knockback, 40% magic resistance |
| **Armor and weapons** | 10% base chance of armor and 5% of a weapon, plus 0.3% per difficulty point; pieces can be enchanted | |

Some mobs also get special behavior from the start:

- **Block breakers** (30% of mobs): spawn with a diamond pickaxe or iron axe and break **glass, glass panes, fence gates and wooden doors** to reach you. Iron doors and solid walls stop them.
- **Thieves** (30%): open your chests and other storage and take items.
- **Mounts:** mobs can summon an aquatic mount to chase you through water, and half can summon a flying mount.
- **Angry neutrals:** 10% of neutral mobs spawn hostile.

Pets, tame Alex's Mobs animals, turrets and other friendly mobs are excluded, so your pets don't get these changes.

## Runners and Grounders

**We Got Runners** splits zombies into types. **35%** of zombies spawn as fast **Runners**, and runners turn nearby zombies into runners too, so they come in packs. Some zombies spawn as **Grounders** that crawl along the floor and are easy to miss. Iron Golems and Snow Golems get buffs to keep up.

## Mutants

**Mutant Monsters** adds huge versions of zombies, skeletons, creepers and endermen. They spawn wherever the normal mob does, at **5% of its spawn weight**, so they're rare but turn up anywhere.

<div class="mob-row">
  <div class="mob-card" id="mutant-zombie"><div class="mob-img"><img src="../assets/mobs/resourcepacks/mutant_zombie_default.png" alt="Mutant Zombie"></div><div class="mob-text"><strong>Mutant Zombie</strong><span>Slams the ground, throws you, and revives itself. See the <a href="../resource-packs/">resource pack skins</a></span></div></div>
</div>

## Player zombies

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/hordes/zombie_player.png" alt="Player Zombie"></div><div class="mob-text"><strong>Player Zombie</strong><span>Rises when an infected player dies · holds their items</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/hordes/husk_player.png" alt="Player Husk"></div><div class="mob-text"><strong>Player Husk</strong><span>Deaths in a desert</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/hordes/drowned_player.png" alt="Drowned Player"></div><div class="mob-text"><strong>Drowned Player</strong><span>Deaths underwater</span></div></div>
</div>

See [Zombie Players](hordes-infection/zombie-players.md).

## Hollows

Huge BankaiMC bosses that hunt players who have unlocked a Bankai, at night. Full details on [Hollows](bankaimc/hollows.md).

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/hollows/horned.png" alt="Horned Hollow"></div><div class="mob-text"><strong>Horned Hollow</strong><span>300 health · slam and rush</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/hollows/cero.png" alt="Cero Hollow"></div><div class="mob-text"><strong>Cero Hollow</strong><span>400 health · Cero beams, Bala, Sonido</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/hollows/serpent.png" alt="Serpent Hollow"></div><div class="mob-text"><strong>Serpent Hollow</strong><span>350 health · poison spit and lunge</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/hollows/stalker.png" alt="Stalker Hollow"></div><div class="mob-text"><strong>Stalker Hollow</strong><span>350 health · lash, pounce, thorns</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/hollows/glutton.png" alt="Glutton Hollow"></div><div class="mob-text"><strong>Glutton Hollow</strong><span>450 health · slam and Devour</span></div></div>
</div>

## Other hostile mobs

<div class="mob-row">
  <div class="mob-card" id="silverfish"><div class="mob-img"><img src="../assets/mobs/vanilla/silverfish.png" alt="Silverfish"></div><div class="mob-text"><strong>Silverfish</strong><span>8 health · hides in infested stone and calls others when hit</span></div></div>
  <div class="mob-card" id="blaze"><div class="mob-img"><img src="../assets/mobs/vanilla/blaze.png" alt="Blaze"></div><div class="mob-text"><strong>Blaze</strong><span>20 health · fireballs · capture one in an Empty Blaze Burner for Create</span></div></div>
  <div class="mob-card" id="ghast"><div class="mob-img"><img src="../assets/mobs/vanilla/ghast.png" alt="Ghast"></div><div class="mob-text"><strong>Ghast</strong><span>10 health · explosive fireballs · drops the Ghast Tear for Soulcap Seeds</span></div></div>
</div>
