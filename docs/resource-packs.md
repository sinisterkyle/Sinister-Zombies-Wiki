# Resource Packs

Resource packs change how things look and sound without changing gameplay. They're client-side: each player turns them on for themselves, and they don't affect anyone else.

## Tissou's Zombie Pack

**Tissou's Zombie Pack** (version 2.7, for 1.20.1) reskins the undead you fight every night. It replaces the textures of **zombies**, **husks**, **drowned** and **zombie villagers** (every biome and profession), and swaps the zombie's groans, hurt and death sounds for its own.

<div class="grid cards rp-compare" markdown>

- ![Zombie with the default texture](assets/mobs/vanilla/zombie.png){ loading=lazy }
  **Without the pack**
- ![Zombie with the Tissou's Zombie Pack main skin](assets/mobs/tzp/zombie/main.webp){ loading=lazy }
  **With the pack**

</div>

### What it changes

| Mob | Change |
|---|---|
| **Zombie** | New main skin, plus 1,631 alternate skins |
| **Husk** | New main skin, plus 99 alternate skins |
| **Drowned** | New main skin and outer layer, plus 49 alternate skins |
| **Zombie villager** | New base skin, all 7 biome types, all 14 professions and the 5 level badges |
| **Sounds** | Replaces the zombie's ambient (201 variations), hurt (98) and death (10) sounds |

### Browse the skins

Pick a mob, then step through its skins, drag the slider, press **Random**, or **Play** to cycle. Each mob gets its main skin (the one everyone sees) plus 29 of the wildest, most varied alternate skins in the pack. The same skins cycle wherever a zombie, husk or drowned is pictured on this wiki.

{{ zombieskins }}

<small>Each image is the pack's own skin texture painted onto the zombie model exactly as the game draws it: the model was photographed in game with special test textures that record which skin pixel lands on each screen pixel and how brightly it's lit, and every skin was then mapped through that. Spot checks against real in-game screenshots of the same skins matched to within a pixel or two.</small>

!!! warning "The alternate skins need Entity Texture Features"
    Without **OptiFine** or **Entity Texture Features (ETF)**, every zombie, husk and drowned uses the main skin, and the alternate skins never appear. The modpack doesn't include either mod right now, so in game you'll only see the main skins. ETF has a Forge 1.20.1 build. With it, each mob picks an alternate skin at random, and the glow-in-the-dark layers that come with many of the skins switch on too (those glow layers aren't in these renders). The **Fresh Animations** pack in the pack's resource pack folder also needs ETF plus Entity Model Features to do anything.

### How to turn it on

1. Open *Options → Resource Packs*.
2. Find **Tissou's Zombie Pack** in the *Available* list. If it isn't there, put `TZP_1.20.1_2.7.zip` in your instance's `resourcepacks` folder (the *Open Pack Folder* button opens it).
3. Click the arrow to move it to *Selected*, then click *Done*.

## Tissou's Mutants Addon Pack

**Tissou's Mutants Addon Pack** (version 1.3, for 1.20.1) makes the **Mutant Monsters** much more frightening. It gives the Mutant Zombie a gory new skin and replaces the mutants' sounds.

<div class="grid cards rp-compare" markdown>

- ![Mutant Zombie with its default texture](assets/mobs/resourcepacks/mutant_zombie_default.png){ loading=lazy }
  **Without the pack**
- ![Mutant Zombie with the Tissou's Mutants Addon texture](assets/mobs/resourcepacks/mutant_zombie_tzp.png){ loading=lazy }
  **With the pack**

</div>

<small>Both renders are from the game with Mutant Monsters installed, first with the pack off and then with it on.</small>

### What it changes

| Mob | Change |
|---|---|
| **Mutant Zombie** | New blood-soaked texture. New ambient, attack, roar, grunt, hurt and death sounds (over 80 sound variations) |
| **Mutant Skeleton** | New ambient, hurt, death and footstep sounds |
| **Mutant Enderman** | New sounds, including its scream, stare and teleport |
| **Mutant Creeper** | New ambient, charge, priming, hurt and death sounds |

The pack replaces those sounds rather than adding to them, so with it on you only hear the new versions.

### How to turn it on

1. Open *Options → Resource Packs*.
2. Find **Tissou's Mutants Addon Pack** in the *Available* list. If it isn't there, put the `.zip` file in your instance's `resourcepacks` folder (the *Open Pack Folder* button opens it).
3. Click the arrow to move it to *Selected*, above the default packs, then click *Done*.

### The 29 alternate skins

The pack also ships **29 alternate Mutant Zombie skins**. With a mod that supports random entity textures (**OptiFine** or **Entity Texture Features**), every Mutant Zombie picks one of them at random, so no two look alike. The gallery cycles through all of them; click a thumbnail to stop on one.

{{ skins }}

<small>Each skin was rendered in game: it was loaded into Mutant Monsters' texture slot through a small test resource pack, the game's resources were reloaded, and the mob was photographed in the same studio as every other mob image. Most skins have a 3.7% chance; skins 6 (2.8%), 16 and 17 (1.9% each) and 10 (0.9%) are rarer, from the pack's own weights.</small>

!!! note "Getting the random skins in game"
    Without OptiFine or Entity Texture Features you only see the main skin. The pack also stores the alternate skins under a Minecraft texture path rather than Mutant Monsters' own, so even with one of those mods they might not show up. Every alternate skin also has a glow layer, which only shows with those mods and isn't in these renders.
