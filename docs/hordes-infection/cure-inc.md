# Cure Inc. Vaccines

**Cure Inc.** (version 1.0.0, by chees) adds a crafted answer to the [zombie infection](infection.md): **syringe shots** that cure you on the spot and, at the better grades, make you **immune** for a long time.

{{ items cure_inc:zombification_cureofswag cure_inc:standard_cure cure_inc:strong_vaccine }}

## The three vaccines

| | Low Quality Vaccine | Standard Vaccine | **Quality Vaccine** |
|---|---|---|---|
| Cures infection | Yes | Yes | Yes |
| Immunity afterwards | None | **Viral Immunity for 25 minutes** | **Viral Immunity until you die or drink milk** |
| Damage when injected | 3 (1½ hearts) | 3 (1½ hearts) | 1 (½ heart) |
| Side effects | Wither II (3 s), Slowness IV (1½ min), Poison II (1 min), Nausea (50 s), Mining Fatigue IV (50 s) | None | None |
| Made from | Milk + Rotten Flesh | Milk + Rotten Flesh + a **Golden Apple** | A Standard brew, upgraded with a **Fermented Spider Eye** |
| Stacks to | 5 | 5 | 5 |

!!! danger "The Low Quality Vaccine can kill you"
    It cures you, then hits you with 1½ hearts of damage, **Wither II** and **Poison II** at once: about 5½ hearts lost in the first 3 seconds. Poison stops at half a heart, but Wither doesn't, so it can finish you off. Only use it with at least **7 hearts**, ideally at full health.

### Compared with golden apples

| | Golden Apple | Enchanted Golden Apple | Standard Vaccine | Quality Vaccine |
|---|---|---|---|---|
| Cures infection | Yes | Yes | Yes | Yes |
| Immunity | – | 150 seconds | 25 minutes | Until death or milk |
| Next infection runs faster? | **Yes**, 5% per cure | **Yes** | **No** | **No** |
| Works on animals and villagers | Yes (right-click them) | Yes | No, only on yourself | No, only on yourself |

Curing yourself with an apple counts toward The Hordes' "each cure makes the next infection faster" rule. A vaccine removes the infection directly, so it **doesn't count**.

## How a shot works

**Right-click** with a vaccine in your hand. It works instantly (there is no wind-up), and in order:

1. One vaccine is used up and you get the **Empty Syringeshot** back, ready for the next one.
2. You take the injection damage (magic damage, so armor doesn't reduce it).
3. **Every effect on you is removed**, good and bad: the infection, but also Regeneration, Fire Resistance, Night Vision, an Enchanted Golden Apple's immunity, and so on.
4. The vaccine's own effects are applied: side effects for Low Quality, **Viral Immunity** for Standard and Quality.

!!! warning "Don't undo your immunity"
    Because every shot first removes *all* your effects, taking a Low Quality Vaccine while you have Viral Immunity **throws the immunity away**. Drinking **milk** removes it too, and so does **dying**.

## Viral Immunity

The effect from the Standard and Quality vaccines. While it lasts:

- **Infection can't stay on you.** Bites can still infect you, but the infection is removed the moment it lands, before any stage passes.
- **Poison can't stay on you** either, which also covers cave spiders and poisoned arrows.
- You hear an experience-orb chime when it starts and a beacon powering down when it ends.
- It's **hidden**: no icon in your inventory and no particles, so keep track of when you took it.

| Vaccine | Viral Immunity | How long |
|---|---|---|
| Standard Vaccine | Level II | 30,000 ticks: **25 minutes** |
| Quality Vaccine | Level IV | 9,999,999 ticks: **about 139 hours** of play, so in practice until you die or drink milk |

## Making them

Everything is made in a **crafting table** except one step in a **Brewing Stand**. You'll want two tools first:

| Tool | Recipe | Notes |
|---|---|---|
| **Empty Syringeshot** ×3 | Iron Ingot, Glass and an Iron Nugget, stacked in a column | You get it back after every shot, so you rarely need more than a few |
| **Sieve** | 2 Iron Ingots and Iron Bars | Never used up: it stays in the grid after filtering |

Each vaccine then follows the same path: **mix** an unfiltered Anti-Z, **filter** it with the Sieve, **extract** it into a syringe. Filling a syringe gives you the **Glass Bottle** back, and the **Milk Bucket** comes back as an empty bucket.

### Low Quality Vaccine

1. **Mix:** Milk Bucket + Glass Bottle + Rotten Flesh → *Unfiltered Low Quality Anti-Z*
2. **Filter:** + Sieve → *Filtered Low Quality Anti-Z*
3. **Extract:** + Empty Syringeshot → **Low Quality Vaccine**

### Standard Vaccine

1. **Mix:** Milk Bucket + Glass Bottle + Rotten Flesh + **Golden Apple** → *Unfiltered Standard Anti-Z*
2. **Filter:** + Sieve → *Filtered Standard Anti-Z*
3. **Extract:** + Empty Syringeshot → **Standard Vaccine**

### Quality Vaccine

1. Make a *Filtered Standard Anti-Z* as above.
2. **Brew:** put it in a **Brewing Stand** with a **Fermented Spider Eye** (and Blaze Powder for fuel) → *Filtered Quality Anti-Z*. A stand holds three bottles, so one Fermented Spider Eye upgrades three at once.
3. **Extract:** + Empty Syringeshot → **Quality Vaccine**

A Quality Vaccine costs, all told: a Golden Apple, a Rotten Flesh, a Fermented Spider Eye and a bucket of milk. The bottle, bucket, Sieve and syringe all come back.

!!! tip "Gold for vaccines"
    Every Standard and Quality Vaccine needs a Golden Apple (8 Gold Ingots). See [automating gold with Create](index.md).

### Every recipe

{{ recipes mod=cure_inc search=no }}

## Every item

The tooltip each item shows in game:

| Item | Tooltip |
|---|---|
| {{ item cure_inc:empty_syringeshot }} | *Used to extract the cure from its bottle.* |
| {{ item cure_inc:sieve }} | *Used to filter pulp from cures.* |
| {{ item cure_inc:unfiltered_adapted_milk_antidote }} | *Craft with a sieve to get a usable bottle of the cure.* |
| {{ item cure_inc:filtered_cure_bottle }} | *Cannot be used as is. Craft with a syringe to extract.* |
| {{ item cure_inc:zombification_cureofswag }} | *A shot that utilizes the antiviral effects of milk. Will have adverse side effects, but you'll be cured.* |
| {{ item cure_inc:unfiltered_standard_anti }} | (no tooltip) |
| {{ item cure_inc:filtered_standard_anti }} | *Extract for basic vaccine or brew with fermented spider eye for better quality.* |
| {{ item cure_inc:standard_cure }} | *Using a golden apple to purge the rotten flesh and enhance the healing capabilities of the milk, this vaccine has no negative side effects with an added benefit of making the user immune to infection and poison for some time.* |
| {{ item cure_inc:filtered_quality_anti }} | *The best quality of medication.* |
| {{ item cure_inc:strong_vaccine }} | *Utilizing traditional medical substences and a sample of infected tissue, this vaccine will make you immune to the infection as well as poison unless you drink milk.* |

All of them are in the **The Cure** creative tab.

{{ itemgrid mod=cure_inc search=no }}

## Tips

- **Before a horde night**, take a **Standard Vaccine**: 25 minutes of immunity covers the whole night (a horde night lasts about 4 minutes).
- **Once you can afford it**, take a **Quality Vaccine** and stop worrying about infection until you die. Keep a spare for after you respawn.
- **Never drink milk** while you're relying on Viral Immunity.
- Keep a **Low Quality Vaccine** only as an emergency cure when you have no golden apple, and use it at full health.
- Vaccines only work on **you**. To cure an infected horse, dog or villager, use a [golden apple](infection.md#curing-it).
