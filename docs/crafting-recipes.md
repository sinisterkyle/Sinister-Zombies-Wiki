# Crafting Recipes

Every recipe on this wiki is read straight from the recipe files inside the mod JARs, and drawn with real Minecraft GUI textures and in-game item renders. Slots that accept several items (for example *any planks*) cycle through them; hover a slot to see what it accepts. The small grey line under each recipe is its recipe id.

<ul class="fact-strip">
  <li><b>37</b> Insane Pets recipes</li>
  <li><b>59</b> BankaiMC recipes</li>
  <li><b>1,100+</b> Create recipes</li>
</ul>

## Insane Pets

### Pet homes and care

{{ recipe petmod:pet_manager petmod:food_bowl petmod:wash_bin petmod:pet_dictionary }}

### Seeds

{{ recipes mod=petmod output=(frostbloom|cloudpuff|sunleaf|tidebulb|blazepepper|soulcap|hearthberry|gearbloom)_seeds$ search=no }}

### Enhanced seeds

{{ recipes mod=petmod output=_(melon|gourd|pumpkin|ear|shelf|vine|wire)_seeds$ search=no }}

### Lures

{{ recipes mod=petmod output=_lure$ search=no }}

### Toys

{{ recipes mod=petmod output=(^petmod:ball$|_ball$) search=no }}

## BankaiMC

### Materials

{{ recipe bankaimc:sword_handle bankaimc:steel_ingot_blasting }}

### Blades

{{ recipes mod=bankaimc kind=crafting output=_(katana|hengdao|machete|longsword|shamshir|guduo|sword)$ search=yes }}

### Netherite upgrades

{{ recipes mod=bankaimc kind=smithing search=no }}

### Outfits and the Heilig Bogen

{{ recipe bankaimc:shinigami_robe bankaimc:shinigami_hakama bankaimc:waraji_sandals bankaimc:captain_haori bankaimc:kenpachi_haori bankaimc:urahara_hat bankaimc:heilig_bogen }}

## Create

Create has too many recipes for one page:

- **[Create Crafting](create/crafting.md)**: crafting table, furnace and smithing
- **[Processing](create/processing.md)**: crushing, milling, pressing, mixing, sawing, fans, deploying, spouts, mechanical crafting, sequenced assembly
- **[Stonecutting](create/stonecutting.md)**: decorative variants
- **[Kinetics & Components](create/components.md)**: the most important early recipes, explained

## Recipes that are not on this wiki

- **Vanilla Minecraft recipes** are not repeated here.
- **Other mods in the pack** that aren't documented on this wiki may add their own recipes, or change these ones through data packs. If a recipe in game looks different, the game is right. Please report it so the wiki can be updated.
