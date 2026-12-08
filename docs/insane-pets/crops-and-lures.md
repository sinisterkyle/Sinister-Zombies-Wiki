# Crops, Lures & Toys

Every pet theme has its own crop. The crop is the theme's pet food, and it crafts the theme's **lure** (to attract pets) and **toy ball** (to keep pets entertained).

## 1. Seeds

The four **easy** seeds are made from Wheat Seeds. Each **hard** seed is crafted around an easy seed.

| Theme | Seeds | Built from |
|---|---|---|
| Ice | {{ item petmod:frostbloom_seeds }} | Wheat Seeds + 4 Snowballs |
| Air | {{ item petmod:cloudpuff_seeds }} | Wheat Seeds + 3 Feathers |
| Leaf | {{ item petmod:sunleaf_seeds }} | Wheat Seeds + 2 Leaves + a Sapling |
| Water | {{ item petmod:tidebulb_seeds }} | Wheat Seeds + 3 Kelp |
| Fire | {{ item petmod:blazepepper_seeds }} | Sunleaf Seeds + Blaze Powder, Magma Cream, Fire Charge |
| Death | {{ item petmod:soulcap_seeds }} | Frostbloom Seeds + Ghast Tear, Bone Blocks, Soul Sand |
| House | {{ item petmod:hearthberry_seeds }} | Tidebulb Seeds + Cake, Flower Pots, Bricks |
| Tech | {{ item petmod:gearbloom_seeds }} | Cloudpuff Seeds + Comparator, Copper Ingots, Block of Redstone |

{{ recipe petmod:frostbloom_seeds petmod:cloudpuff_seeds petmod:sunleaf_seeds petmod:tidebulb_seeds petmod:blazepepper_seeds petmod:soulcap_seeds petmod:hearthberry_seeds petmod:gearbloom_seeds }}

## 2. Growing

Pet crops are planted on farmland like wheat and have four growth stages. A fully grown crop drops **1 crop and its seeds back**.

- **Bone meal never works** on pet crops.
- Each crop grows **twice as fast in its favourite spot** (the seed tooltip says where).
- The four hard crops grow more slowly than wheat by default.

| Crop | Favourite spot (2× speed) | Default growth speed |
|---|---|---|
| {{ item petmod:frostbloom }} | Snowy biomes | Same as wheat |
| {{ item petmod:cloudpuff }} | High up: y 100 and above | Same as wheat |
| {{ item petmod:sunleaf }} | Daylight under open sky | Same as wheat |
| {{ item petmod:tidebulb }} | While it rains on it | Same as wheat |
| {{ item petmod:blazepepper }} | Hot biomes such as deserts and savannas | 40% |
| {{ item petmod:soulcap }} | At night | 17.5% |
| {{ item petmod:hearthberry }} | Indoors under a roof (it still needs light) | 45% |
| {{ item petmod:gearbloom }} | Powered by redstone | 30% |

## 3. Enhanced seeds

Once you have a harvest, craft **enhanced seeds**: the theme's seeds, four of its crop and Bone Meal. Enhanced plants are bigger, grow differently, and a mature one drops **3 crops** at a time.

| Enhanced seeds | Grows into | How to plant |
|---|---|---|
| {{ item petmod:frostbloom_melon_seeds }} | Frostbloom Melon | Like melon seeds (stem + fruit) |
| {{ item petmod:blazepepper_gourd_seeds }} | Blazepepper Gourd | Like pumpkin seeds |
| {{ item petmod:hearthberry_pumpkin_seeds }} | Hearthberry Pumpkin | Like pumpkin seeds |
| {{ item petmod:sunleaf_ear_seeds }} | Sunleaf Ear | On top of grass, dirt or sand |
| {{ item petmod:soulcap_shelf_seeds }} | Soulcap Shelf | On the side of Soul Sand |
| {{ item petmod:cloudpuff_vine_seeds }} | Cloudpuff Vine | Under a block or leaves |
| {{ item petmod:tidebulb_vine_seeds }} | Tidebulb Vine | Under a block or leaves |
| {{ item petmod:gearbloom_wire_seeds }} | Gearbloom Wire | Under a block or leaves |

Melon, gourd and pumpkin fruit drop 3 crops when broken (Silk Touch picks up the fruit block instead).

{{ recipes mod=petmod output=_(melon|gourd|pumpkin|ear|shelf|vine|wire)_seeds$ search=no }}

## 4. Lures

A lure is a block you place near your base. While any player is within **24 blocks**, it draws out a wild pet of its theme every **30–90 seconds**, as long as no lured pet is already waiting near it. The pet appears a few blocks away and waits **5 minutes** to be tamed before it leaves.

Each lure works **3 times** and then breaks. It only drops back as an item if you break it before it has been used.

{{ recipes mod=petmod output=_lure$ search=no }}

### Lure odds

Every draw picks one of the theme's pets weighted by rarity (common 40, uncommon 25, rare 15, epic 8, legendary 4). The pet drawn last time from the same lure is half as likely to be drawn again.

=== "Ice"
    {{ lure_odds ice }}
=== "Air"
    {{ lure_odds air }}
=== "Leaf"
    {{ lure_odds leaf }}
=== "Water"
    {{ lure_odds water }}
=== "Fire"
    {{ lure_odds fire }}
=== "Death"
    {{ lure_odds death }}
=== "House"
    {{ lure_odds house }}
=== "Tech"
    {{ lure_odds tech }}

### Taming the lured pet

Right-click the wild pet with **its food** (the theme crop). Each feeding uses one crop and has a chance to tame it:

| Rarity | Chance per feeding |
|---|---|
| Common | 1 in 3 |
| Uncommon | 1 in 5 |
| Rare | 1 in 8 |
| Epic | 1 in 12 |
| Legendary | 1 in 20 |

You need free room in your roster (10 carried pets by default). Pets living at a [Pet Manager](care.md#pet-manager) don't count.

## 5. Toys

Craft a plain **Ball** from a Slime Ball and two Leather, then surround it with four of a theme's crop (Ice uses Snowballs) to make that theme's toy. Use a toy on a block to place it. **Pets only play with the toy ball of their own theme.** Each kick restores some of their boredom.

{{ recipes mod=petmod output=(^petmod:ball$|_ball$) search=no }}

## 6. Pet Dictionary

{{ recipe petmod:pet_dictionary }}

The Pet Dictionary lists every pet with its type, health, speed, food, lure and what it digs up. The [Pet List](pet-list.md) on this wiki shows the same data.
