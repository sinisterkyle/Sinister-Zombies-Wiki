# Infection

Hits from zombie-type mobs can give you the **Infection** status effect. Left alone, it gets worse in four stages and then kills you, and a [zombie copy of you](zombie-players.md) rises where you died.

## Who can infect you

Every hit that deals damage from one of these mobs has a **10% chance** to infect you on the Sinister Zombies server:

Zombies, zombie villagers, husks, drowned, zombie horses, zombified piglins, zoglins, and the [player zombies](zombie-players.md) left by infected players. The chance is the same for every mob and **armor doesn't change it**; it only stops the damage. You can't be infected again while you're already infected.

A 10% chance per hit adds up fast in a horde: after 7 hits you're more likely infected than not, and 20 hits make it about 88%.

## The four stages

| Stage | Lasts | Effects |
|---|---|---|
| Infection I | 5 min | Hunger drains faster than normal |
| Infection II | 5 min | Faster hunger drain · 10% slower movement |
| Infection III | 5 min | Faster hunger drain · 20% slower movement |
| Infection IV | 5 min | Fastest hunger drain · 30% slower movement |
| *End of stage IV* | — | You die: *"… succumbed to infection."* |

So you have **20 minutes** from the first bite. Dying for **any** reason while infected also turns you into a [zombie player](zombie-players.md).

## Curing it

{{ items minecraft:golden_apple minecraft:enchanted_golden_apple }}

- **Eat a Golden Apple or an Enchanted Golden Apple** to cure the infection immediately.
- An **Enchanted Golden Apple** also gives **Infection Immunity for 150 seconds**: no new infections while it lasts.
- Each time you're cured, your *next* infections run a little faster: every stage is 5% shorter per previous cure (×0.95 each time).

Need a lot of gold? See [automating gold with Create](index.md).

!!! tip "Vaccines: cure and immunity"
    **Cure Inc.** syringe shots cure you too, and the Standard and Quality vaccines make you **immune to infection** afterwards (25 minutes, or until you die or drink milk). Unlike apples, they don't make your next infection faster. See [Cure Inc. Vaccines](cure-inc.md).

!!! tip "Cure your animals and villagers too"
    Right-click an infected mob (not a player) with a cure to heal it.

## Infected animals and villagers

Zombie-type mobs can infect other mobs too. If an infected mob dies, it comes back as a zombie version. Zombies actively hunt these mobs to spread the infection.

| Mob | Becomes | Chance per hit |
|---|---|---|
| Villager | Zombie Villager | 25% |
| Wandering Trader | Zombie Wandering Trader | 75% |
| Pillager | Zombie Pillager | 75% |
| Piglin | Zombified Piglin | 75% |
| Horse | Zombie Horse | 65% |
| Evoker | Zombie Evoker | 50% |
| Vindicator | Zombie Vindicator | 35% |
| Piglin Brute | Zombified Piglin Brute | 35% |
| Witch | Zombie Witch | 25% |
| Hoglin | Zoglin | 15% |
| Illusioner | Zombie Illusioner | 15% |

**Zombie villagers can be cured** the vanilla way on this server: throw a Splash Potion of Weakness at one, then feed it a Golden Apple.
