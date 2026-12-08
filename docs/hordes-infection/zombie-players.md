# Zombie Players

If you die while [infected](infection.md), for any reason, you don't just drop your items: a **zombie version of you** rises where you died. It wears your skin, carries the name *"<you>'s Zombie"*, and **holds every item you dropped**.

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/hordes/zombie_player.png" alt="Player Zombie"></div><div class="mob-text"><strong>Player Zombie</strong><span>Most deaths while infected</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/hordes/husk_player.png" alt="Player Husk"></div><div class="mob-text"><strong>Player Husk</strong><span>Deaths in deserts, savannas and badlands</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/mobs/hordes/drowned_player.png" alt="Drowned Player"></div><div class="mob-text"><strong>Drowned Player</strong><span>Deaths underwater</span></div></div>
</div>

The renders above use the default player skin; in game the zombie copies the dead player's own skin.

## Getting your items back

Kill your zombie. It **stores the items you dropped** and keeps them until it dies. It never despawns, even in Peaceful.

!!! warning "It can infect you too"
    Player zombies are infectious: a Player Zombie hit has a 75% infectivity, a Player Husk 80% and a Drowned Player 70%. Bring a golden apple to your own corpse run.

## Behaviour (default config)

| Setting | Default |
|---|---|
| Spawns on death while infected | Yes |
| Spawns on every death ("zombie graves") | No |
| Drowned player when dying underwater | Yes |
| Husk player when dying in a desert, savanna or badlands biome | Yes |
| Burns in sunlight | No |
| Immune to fire | No |
| Only hurt by players | No |
| Stores the player's dropped items | Yes |
| Despawns in Peaceful | No |
