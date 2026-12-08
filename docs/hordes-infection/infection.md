# Infection

Hits from zombie-type mobs can give you the **Infection** status effect. Left alone, it gets worse in four stages and then kills you, and a [zombie copy of you](zombie-players.md) rises where you died.

## Who can infect you

Every hit (that actually deals damage) from one of these mobs rolls for infection:

| Mob | Infectivity |
|---|---|
| Husk, Player Husk | 80% |
| Zombie, Zombie Villager, Player Zombie | 75% |
| Drowned, Drowned Player, Zombie Horse, Zombified Piglin | 70% |
| Zoglin | 50% |

**Chance to be infected = infectivity × (1 − your infection resistance).** Players start with **25% resistance**, so an unarmoured player hit by a zombie has a 56% chance to be infected. You can't be infected again while you're already infected.

## Armour and infection

Each piece of vanilla armour you wear multiplies your infection resistance (leather and chainmail ×1.05 per piece, iron and gold ×1.10, diamond ×1.15, netherite ×1.20).

| Full set | Resistance | Zombie hit | Husk hit | Drowned hit |
|---|---|---|---|---|
| None | 25.0% | 56% | 60% | 53% |
| Leather or chainmail | 30.4% | 52% | 56% | 49% |
| Iron or gold | 36.6% | 48% | 51% | 44% |
| Diamond | 43.7% | 42% | 45% | 39% |
| Netherite | 51.8% | 36% | 39% | 34% |

A Turtle Shell counts like a netherite piece (×1.20). Horse armour protects horses the same way.

## The four stages

| Stage | Lasts | Effects |
|---|---|---|
| Infection I | 5 min | Hunger drains faster than normal |
| Infection II | 5 min | Faster hunger drain · 10% slower movement |
| Infection III | 5 min | Faster hunger drain · 20% slower movement |
| Infection IV | 5 min | Fastest hunger drain · 30% slower movement |
| *End of stage IV* | — | You die: *"… succumbed to infection."* |

So you have **20 minutes** from the first bite. Dying for **any** reason while infected also turns you into a zombie player.

## Curing it

{{ items minecraft:golden_apple minecraft:enchanted_golden_apple }}

- **Eat a Golden Apple or an Enchanted Golden Apple** to cure the infection immediately.
- An **Enchanted Golden Apple** also gives **Infection Immunity for 150 seconds**: no new infections while it lasts.
- Each time you're cured, your *next* infections run a little faster: every stage is 5% shorter per previous cure (×0.95 each time). This resets when you die.

!!! tip "Cure your animals and villagers too"
    Right-click an infected mob (not a player) with a cure to heal it.

## Infected animals and villagers

Some mobs can be infected too. If they die while infected they come back as a zombie version:

| Mob | Becomes | Natural resistance |
|---|---|---|
| Villager | Zombie Villager | 15% |
| Wandering Trader | Zombie Wandering Trader | 15% |
| Pillager | Zombie Pillager | 15% |
| Vindicator | Zombie Vindicator | 65% |
| Evoker | Zombie Evoker | 50% |
| Illusioner | Zombie Illusioner | 60% |
| Witch | Zombie Witch | 70% |
| Horse | Zombie Horse | 35% |
| Piglin | Zombified Piglin | 15% |
| Piglin Brute | Zombified Piglin Brute | 65% |
| Hoglin | Zoglin | 85% |

Zombies actively target these mobs to spread the infection. Remember that **zombie villagers can't be cured** with the vanilla weakness-and-golden-apple method in this pack.
