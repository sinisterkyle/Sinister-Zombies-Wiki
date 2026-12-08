# Care, Homes & Trading

All numbers on this page are the defaults from Insane Pets' server config (`petmod-server.toml`).

## Needs and happiness

Each pet has three needs that go from **100** (happy) down to **0**. Its **happiness** (the heart in the pet HUD) is the average of the three.

| Need | Drops while out | Restored by |
|---|---|---|
| **Hunger** | 1 per minute | Feeding its food: +25 per item (Pet Care *Feed*, right-clicking it with food, or a Food Bowl) |
| **Cleanliness** | 0.75 per minute | Pet Care *Clean*: +35 (20 s cooldown) · bathing in a Wash Bin: +6 per second |
| **Boredom** | 1.5 per minute | Pet Care *Play*: +15 (5 s cooldown) · kicking its theme's toy ball: +3 per kick · fighting: +0.5 per hit · digging: +10 · sleeping at home: +1 per second |

While a pet is **resting** (carried in your roster but not out), its needs drop **4× slower**.

!!! warning "Unhappy pets stop helping"
    Below **30% happiness** a pet won't fight or dig for you, and it moves at 60% of its normal speed.

## Pet Care screen

**Sneak + right-click** your own pet to open Pet Care.

- **Feed**: uses one of the pet's foods from your inventory.
- **Clean**: a quick scrub.
- **Play**: play together.
- **Name Tag**: rename the pet and pick a name colour. The first name when you tame a pet is free; renaming later costs one Name Tag.
- **Hide / show name tag**.
- **Unbind** (chain icon, adopted vanilla or modded mobs only): returns the mob to its normal behaviour.

Right-clicking your pet with anything other than its food makes it **sit** or **stand**.

## The pets menu (++p++)

The **Your Pets** screen lists every pet you carry.

- **Call Out** brings a pet into the world. Up to **2** can be out at once. Calling a third sends back the one that has been out longest.
- **Carry** sends a pet back to rest.
- The **whistle** brings a pet to you and makes it your selected pet.
- The **HUD** button switches the pet HUD between next to the hotbar and the far left of the screen (under a minimap).

You can carry up to **10** pets. Pets living at a Pet Manager don't count towards that limit. Pets you had out when you logged off are called out again when you log back in, and needs don't drop while you're offline.

If your pet is killed it isn't lost. It **goes home to rest**: it returns to your roster with full health.

## Combat and levels

Pets attack hostile mobs that you attack or that target you, and never players. They hit fast (every 5 ticks) at short range with no knockback, give up a chase 28 blocks from you, and teleport back to you if they fall more than 70 blocks behind.

Pets earn **XP equal to a mob's max health** when they help kill it. Going from level *L* to *L+1* needs `20 + 5 × (L − 1)` XP, so level 100 takes 26,235 XP in total.

| Pet level | Damage per hit |
|---|---|
| 1–19 | 1.0 |
| 20–29 | 1.5 |
| 30–39 | 2.0 |
| 40–49 | 2.5 |
| 50–59 | 3.0 |
| 60–69 | 3.5 |
| 70–79 | 4.0 |
| 80–100 | 4.5 |

When a pet reaches **level 100**, its owner receives a **Gold Pet Trophy** of that species. Placed, it shows the pet as a golden statue.

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../../assets/icons-hd/petmod_pet_trophy_penguin.png" alt="Gold Penguin Trophy"></div><div class="mob-text"><strong>Gold Penguin Trophy</strong><span>One trophy exists for each of the 67 species</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../../assets/icons-hd/petmod_pet_trophy_flame_dragon.png" alt="Gold Flame Dragon Trophy"></div><div class="mob-text"><strong>Gold Flame Dragon Trophy</strong><span>"Given when a pet reaches the top level"</span></div></div>
</div>

## Digging

A fully happy pet digs about once every **4 minutes** on average (less often when less happy). Each dig gives an item from the pet's own dig list. These lists are on the [Pet List](pet-list.md). Digging restores 10 boredom and costs 5 cleanliness.

## Hats

When a pet first appears it has a **10%** chance to wear a hat. Hats are cosmetic and stay with the pet.

| Hat | Rarity | Chance among hats | Overall chance |
|---|---|---|---|
| Beanie | Common | 35% | 3.5% |
| Top Hat | Common | 25% | 2.5% |
| Party Hat | Uncommon | 18% | 1.8% |
| Propeller Cap | Uncommon | 12% | 1.2% |
| Viking Helmet | Rare | 7% | 0.7% |
| Crown | Epic | 3% | 0.3% |

## Pet Manager

A Pet Manager is a home for pets you aren't carrying.

{{ recipe petmod:pet_manager }}

- Open it to **Leave Here** (move a carried pet in) or **Bring Back** (take it with you). Pets are shown in pages of 8, and up to **100** can live at one manager.
- **Release** removes a pet for good. This can't be undone.
- You can **hide** a home pet so it isn't shown in the world.
- Home pets stay within **10 blocks** of the manager. They don't fight, dig or level up there, but they look after themselves:
    - they eat from a **Food Bowl** when hunger drops below 90,
    - bathe in a **Wash Bin** when cleanliness drops below 80,
    - play with their toy ball when boredom drops below 90,
    - and, with no toy nearby, sleep when boredom drops below 70.

Pets that are out with you also use bowls, bins and toys within **6 blocks** of themselves, as long as you stay close.

### Food Bowl and Wash Bin

{{ recipe petmod:food_bowl petmod:wash_bin }}

Food Bowls take pet crops, or normal food (meat, fish, seeds) for adopted tamed mobs. A bowl holds one kind of food at a time. Take it out with an empty hand first if you want to switch.

## Trading pets

Pet trading is on by default.

1. Pick a pet in a **Pet Manager** and press **Trade**, or type `/pet trade <slot> <player>` (see slot numbers with `/pet list`).
2. The pet leaves you and waits for the other player to **Accept** or **Decline** (clickable buttons in chat, or `/pettrade list`).
3. If they decline, or don't answer within **60 minutes**, the pet comes back to you.

Only pets you carry can be offered (bring them back from a Pet Manager first). Each player can have up to **5** offers waiting.

## Looking after friends' pets

Other players can **right-click** your pet with an empty hand to play with it, or **sneak + right-click** to feed, wash or play with it from a care screen. You get a message when they do, and they earn the *Pet Sitter* advancement.
