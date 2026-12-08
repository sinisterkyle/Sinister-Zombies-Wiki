# Processing

Every machine recipe in Create 0.5.1.f, grouped by machine. Each card shows the **inputs**, the **machine** (as JEI does) and the **outputs**. A percentage under an output is the chance of getting it. Use the filter boxes to search a section.

## Crushing — Crushing Wheels

Two Crushing Wheels turning towards each other crush items dropped between them. This is how Create doubles ores.

{{ recipes type=create:crushing }}

## Milling — Millstone

{{ recipes type=create:milling }}

## Pressing — Mechanical Press

A Press over a Depot, belt or item on the ground flattens items into sheets.

{{ recipes type=create:pressing }}

## Mixing — Mechanical Mixer + Basin

Some mixing recipes need heat from a **Blaze Burner** under the Basin: *Heated* (any fuel) or *Superheated* (fed a Blaze Cake).

{{ recipes type=create:mixing }}

## Compacting — Mechanical Press + Basin

A Press over a Basin compacts its contents.

{{ recipes type=create:compacting }}

## Sawing — Mechanical Saw

{{ recipes type=create:cutting }}

## Bulk Washing — Encased Fan through water

Items caught in the airflow of an Encased Fan blowing through **flowing water** are washed.

{{ recipes type=create:splashing }}

## Bulk Haunting — Encased Fan through soul fire

Blowing through **soul fire** (a Soul Campfire or soul fire block) haunts items.

{{ recipes type=create:haunting }}

!!! note "Bulk Blasting and Bulk Smoking"
    An Encased Fan blowing through **lava** (*Bulk Blasting*) cooks items with their normal furnace recipes, and blowing through **fire** (*Bulk Smoking*) uses smoker recipes. These reuse the ordinary furnace recipes, so they aren't repeated here.

## Deploying — Deployer

A Deployer uses the item in its hand on the item in front of it. Where the card says so, the held item is not used up.

{{ recipes type=create:deploying }}

## Item Application — by hand

Use the item on the block, by right-clicking or with a Deployer.

{{ recipes type=create:item_application }}

## Filling — Spout

{{ recipes type=create:filling }}

## Emptying — Item Drain

{{ recipes type=create:emptying }}

## Sandpaper Polishing

{{ recipes type=create:sandpaper_polishing }}

## Mechanical Crafting — Mechanical Crafters

Large recipes made on a grid of Mechanical Crafters. Mirrored layouts also work.

{{ recipes type=create:mechanical_crafting }}

## Sequenced Assembly

Sequenced assembly passes an item through a series of machine steps (usually Deployers, a Press, a Saw or a Spout along a belt), repeating the sequence several times. Some outputs are only a chance; the rest are scrap.

{{ recipes type=create:sequenced_assembly }}
