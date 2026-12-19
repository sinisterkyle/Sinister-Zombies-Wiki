# Cars

**Ultimate Car Mod** (version 1.0.8, by Max Henkel) adds cars you build part by part, the **Bio Diesel** that runs them, and roads to drive them on. A car is the fastest way to cross a [Lost City](world-generation.md), carries a chest's worth of loot, and runs over zombies in its way.

<div class="mob-row car-row">
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/cars/wood.png" alt="Wood car"></div><div class="mob-text"><strong>Wood</strong><span>The first car you'll build</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/cars/big_wood.png" alt="Big wood car"></div><div class="mob-text"><strong>Big Wood</strong><span>Two seats</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/cars/sport.png" alt="Sportscar"></div><div class="mob-text"><strong>Sportscar</strong><span>The fastest body</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/cars/suv.png" alt="SUV"></div><div class="mob-text"><strong>SUV</strong><span>Big wheels, climbs full blocks</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/cars/transporter.png" alt="Transporter with a container"></div><div class="mob-text"><strong>Transporter</strong><span>Two seats, up to 54 slots of cargo</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/cars/tanker.png" alt="Transporter with a tank container"></div><div class="mob-text"><strong>Tanker</strong><span>Carries 64 buckets of fluid</span></div></div>
</div>

<small>Every picture on this page is an in-game render with the pack's version of the mod.</small>

## Getting started

1. Build a **[Car Workshop](#the-car-workshop)** and the parts for a car: a **body**, an **engine**, a **fuel tank** and **four wheels** (six for a Transporter).
2. Put the parts in the workshop and press **Spawn Car**. The car comes out with **two keys** in its inventory and **100 mB of fuel**.
3. Make **[Bio Diesel](#fuel-bio-diesel)** before that fuel runs out. It's the only fuel cars accept.
4. Lay **[asphalt](#roads)** if you want proper roads; cars drive on any block.

## Driving

| Key | Does |
|---|---|
| ++w++ / ++s++ | Accelerate / brake and reverse |
| ++a++ / ++d++ | Steer |
| ++r++ | Start or stop the engine (hold it while the starter turns) |
| ++h++ | Horn (animals run away from it) |
| ++i++ | Open the car's inventory, fuel, battery and damage screen |
| ++space++ | Straighten the car up |

Right-click a car to get in. The other seats (Big Wood, Transporter) take a second player. The full list of the pack's keys is on the [home page](index.md#keybinds).

- **Running people over:** above about **25 km/h** a car damages any mob it hits: 10 × its speed in blocks per tick, so about **7 damage at 50 km/h**. Riders are never hurt.
- **Crashing:** hitting a wall above 80% of top speed damages the car (up to 5% per crash), and above 90% it also **stalls the engine**.
- **Lava** damages a car 1% every tick: about 5 seconds kills it.
- **The battery:** starting the engine drains it; driving recharges it, faster the quicker you go. With a flat battery the car won't start; a **Battery** item recharges it from the car screen.
- **Locking:** right-click with one of the car's keys (within 25 blocks) to lock or unlock it. A locked car can't be driven or opened. Copy a key by crafting it with an **Iron Ingot**.
- **Picking a car up:** hit it twice quickly with a **Wrench**, **Hammer** or **Screw Driver**. It breaks back into its parts (the tool loses 50 durability).

## Car types

A car's **top speed** is its engine's speed times its body's speed, and so is its **acceleration**. Its **fuel use** is the body's efficiency times the engine's. Any engine fits any body.

| Body | Wheels | Seats | Speed | Cargo | Extras |
|---|:-:|:-:|:-:|---|---|
| **Wood** (8 woods) | 4 Wheels | 1 | ×0.9 | 27 slots | Can take a bumper |
| **Big Wood** (8 woods) | 4 Wheels | 2 | ×0.85 | 27 slots | Can take a bumper |
| **Sportscar** (16 colors) | 4 Wheels | 1 | ×1.0 | 27 slots | |
| **SUV** (16 colors) | 4 **Big Wheels** | 1 | ×0.7 | 27 slots | Big Wheels climb **full blocks** (normal wheels only half a block) |
| **Transporter** (16 colors) | 6 Wheels | 2 | ×0.765 | 27 slots, **54 with a Container** | Takes a **Container** or a **Tank Container** (64,000 mB of fluid) |

### Top speed and fuel

Each cell is the car's **top speed** and how long **100 mB of Bio Diesel** lasts with your foot down. A stopped car with the engine running burns 100 times slower.

| Body | 3 Cylinder Engine | 6 Cylinder Engine | Truck Engine |
|---|---|---|---|
| Wood | 42 km/h · 3.3 min | 49 km/h · 1.7 min | 39 km/h · 4.7 min |
| Big Wood | 40 km/h · 2.9 min | 46 km/h · 1.5 min | 37 km/h · 4.1 min |
| **Sportscar** | 47 km/h · 3.8 min | **54 km/h** · 1.9 min | 43 km/h · **5.2 min** |
| SUV | 33 km/h · 2.5 min | 38 km/h · 1.2 min | 30 km/h · 3.5 min |
| Transporter | 36 km/h · 2.5 min | 41 km/h · 1.2 min | 33 km/h · 3.5 min |

For comparison, sprinting is about 20 km/h. The **6 Cylinder** is the fastest engine but burns fuel twice as fast as the 3 Cylinder; the **Truck Engine** is the slowest but the most economical. Reverse tops out at 14 km/h (11 km/h with the Truck Engine).

| Fuel tank | Holds | Sportscar + 6 Cylinder, full throttle |
|---|:-:|:-:|
| Small Tank | 500 mB | about 9½ minutes |
| Medium Tank | 1,000 mB | about 19 minutes |
| Large Tank | 1,500 mB | about 29 minutes |

<small>Speeds and fuel use are the mod's default server settings, worked out from its code: speed in blocks per tick × 72 = km/h; while accelerating a car burns 1 mB every (body efficiency × engine efficiency × 100) ticks. The mod's road speed bonus is off by default, so asphalt is no faster than dirt unless the server changes it.</small>

## The Car Workshop

![A Car Workshop with a Sportscar on it](assets/mobs/cars/workshop_scene.png){ .car-workshop-img loading=lazy }

A **Car Workshop** surrounded on all four sides and corners by **8 Car Workshop Parts** (a flat 3×3). When it's complete the outer blocks join up into one platform.

- **Building a car:** right-click the workshop, put the parts in its 15 slots, and press **Spawn Car**. The space above the workshop has to be empty. If something's missing it tells you what (for example *"Too few wheels"*).
- **Repairing a car:** park it on the workshop, put a **Wrench**, **Screw Driver** and **Hammer** in the repair slots, and press **Repair Car**. Each press fixes 10% of the damage and wears the tools. From 50% damage the car smokes and takes longer to start, more so the worse it gets, and at 100% it won't start at all.
- **On the road:** a **Repair Kit** fixes 5%, but only on a car that's more than 90% damaged. It's for getting home, not for upkeep.

### What a car needs

| Part | How many | Notes |
|---|:-:|---|
| Body | exactly 1 | Wood, Big Wood, Sportscar, SUV or Transporter |
| Engine | exactly 1 | 3 Cylinder, 6 Cylinder or Truck |
| Fuel tank | exactly 1 | Small, Medium or Large |
| Wheels | 4 (Transporter: 6) | **SUVs need Big Wheels**; every other body needs normal Wheels |
| Bumper | 0 or 1 | Wood and Big Wood bodies only; looks only |
| License Plate Holder | 0 or 1 | Right-click a **License Plate** to write on it, then sneak-right-click the car with it |
| Container / Tank Container | 0 or 1 | Transporter only |

### Part recipes

{{ recipe car:car_workshop car:car_workshop_outter car:engine_piston car:engine_3_cylinder car:engine_6_cylinder car:engine_truck car:tank car:small_tank car:medium_tank car:large_tank car:wheel car:big_wheel car:oak_body car:big_oak_body car:red_sport_body car:red_suv_body car:red_transporter_body car:red_container car:red_tank_container car:oak_bumper car:iron_license_plate_holder car:license_plate car:iron_stick }}

Every wood body, big wood body and bumper comes in all eight woods (Oak, Spruce, Birch, Jungle, Acacia, Dark Oak, Crimson, Warped), made from that wood's planks. Every Sportscar, SUV and Transporter body, Container and Tank Container comes in all 16 colors, made from that color's **Concrete**. License plate holders come in eight woods plus Iron, Gold, Diamond and Emerald. Search for any of them in the [car items list](items-and-blocks/cars.md).

## Fuel: Bio Diesel

Cars only run on **Bio Diesel**, made from **Canola** and **wood** in four machines:

<div class="car-chain">
<div>{{ icon car:canola size=48 }}<b>Canola</b><small>grow it</small></div><span>→</span>
<div>{{ icon car:oilmill size=48 }}<b>Oil Mill</b><small>100 mB Canola Oil per Canola</small></div><span>+</span>
<div>{{ icon car:blastfurnace size=48 }}<b>Blast Furnace</b><small>100 mB Methanol per log</small></div><span>→</span>
<div>{{ icon car:backmix_reactor size=48 }}<b>Backmix Reactor</b><small>50 Oil + 50 Methanol = 100 mB Mix</small></div><span>→</span>
<div>{{ icon car:split_tank size=48 }}<b>Split Tank</b><small>100 Mix = 100 mB Bio Diesel + 10 Glycerin</small></div>
</div>

So **100 mB of Bio Diesel costs half a Canola, half a log and about 4,000 FE of power**, and the Canola Cake and Charcoal left over are yours to keep.

1. **Canola:** break **grass** for **Canola Seeds** (1 in 16 chance; Fortune helps) and farm them like wheat. Villager farmers plant them too.
2. **Oil Mill:** Canola in, **Canola Cake** out, plus 100 mB of **Canola Oil** in the mill's tank. Uses 10 FE per tick for 10 seconds.
3. **Blast Furnace** (the mod's own, not the vanilla one): any **log** in, **Charcoal** out, plus 100 mB of **Methanol**. Same power and time.
4. **Backmix Reactor:** takes 50 mB of Canola Oil and 50 mB of Methanol and makes 100 mB of **Canola Methanol Mix**. 10 FE per tick for 10 seconds.
5. **Split Tank:** no power needed. It separates 100 mB of Mix into 100 mB of **Bio Diesel** and 10 mB of **Glycerin** every 40 seconds.

Move fluids between machines with **Fluid Pipes** and a **Fluid Extractor**, or carry them in buckets. Swimming in Methanol blinds you for a minute.

### Power

The machines run on Forge Energy (FE), carried by **Cables**:

- **Dynamo + Crank:** put a Crank on a Dynamo and right-click it: **25 FE per click**. Enough to get started.
- **Generator:** burns Bio Diesel for **500 FE per mB**. One mB of Bio Diesel powers the making of 12½ more, so once you have a little, a Generator makes the whole chain pay for itself.

{{ recipe car:canola_oil car:methanol }}

{{ recipe car:oilmill car:blastfurnace car:backmix_reactor car:split_tank car:generator car:dynamo car:crank car:cable car:cable_insulator car:fluid_pipe car:fluid_extractor }}

### Refuelling

- **Gas Station:** park the car in the block in front of the pump. It pumps **100 mB a second** into the car. Fill the station itself with Bio Diesel through Fluid Pipes. You can set a **price** (any item for a set amount of fuel), which turns it into a shop.
- **Canister:** carries 100 mB. Right-click a Gas Station with it to fill it, then put it in the **fuel slot** of the car's screen (++i++) to pour it in. Sneak-right-clicking a car with a Canister **siphons** fuel out of it instead.

{{ recipe car:gas_station car:canister }}

## Roads

- **Asphalt:** 8 Cobblestone around a Coal, Charcoal or Black Wool makes 8. There are also asphalt **slabs**, **slopes** and **flat slopes** (half a block high, for gentle ramps).
- **Painters:** right-click the top of a block with a **Painter** to paint a road marking: lines, arrows, zebra crossings, parking and no-parking signs, in white or (with the **Yellow Painter**) yellow. **Sneak and right-click** to choose the marking.
- **Guard Rails**, **Signs** and **Sign Posts** (write on both faces), and the **Car Pressure Plate**, which only cars trigger: good for garage doors.

{{ recipe car:asphalt_coal car:asphalt_slab car:asphalt_slope car:painter car:painter_yellow car:guard_rail car:sign car:sign_post car:car_pressure_plate }}

## Tools and repairs

{{ recipe car:wrench car:screw_driver car:hammer car:repair_kit car:battery }}

The **key** has no recipe of its own: every new car comes with two, and you copy one by crafting it with an Iron Ingot.

## The Gas Station Attendant

A villager who takes a **Gas Station** as their job site becomes a **Gas Station Attendant**:

| Level | Trades |
|---|---|
| Novice | 20 Canola → 1 Emerald · 16 Emeralds → 4 Asphalt |
| Apprentice | 8 Emeralds → a Painter or a Yellow Painter · 16 Emeralds → a Wrench, Screw Driver or Hammer |
| Journeyman | 18 Emeralds → a Canister · 24 Emeralds → a Repair Kit |
| Expert | 32 Emeralds → a Battery or a License Plate |

## Tips for Sinister Zombies

- **Run zombies down, don't stop for them.** Anything above 25 km/h hurts them, and a crash at full speed stalls your engine in the middle of the horde.
- **Carry a Repair Kit and a Canister.** A stalled, empty or wrecked car on a [horde night](hordes-infection/hordes.md) is a death sentence.
- **Lock your car** when you leave it, and keep the spare key in a chest at home.
- **A Transporter with a Container** is the best loot runner for [Lost Cities](world-generation.md): two seats and 81 slots between the car and its container.

## Every other car recipe

??? note "All the remaining Ultimate Car Mod recipes: every color and wood of body, bumper, container and plate holder"
    {{ recipes mod=car exclude=^car:(asphalt_slab|asphalt_slope|backmix_reactor|battery|big_oak_body|big_wheel|blastfurnace|cable|cable_insulator|canister|canola_cake|car_pressure_plate|car_workshop|car_workshop_outter|charcoal|crank|dynamo|engine_3_cylinder|engine_6_cylinder|engine_piston|engine_truck|fluid_extractor|fluid_pipe|gas_station|generator|guard_rail|hammer|iron_license_plate_holder|iron_stick|large_tank|license_plate|medium_tank|oak_body|oak_bumper|oilmill|painter|painter_yellow|red_container|red_sport_body|red_suv_body|red_tank_container|red_transporter_body|repair_kit|screw_driver|sign|sign_post|small_tank|split_tank|tank|wheel|wrench)$ }}
