# Land Claims

Use **Cadmus** to protect broad areas in whole chunks, or **Flan** to draw a smaller, precise claim around a base or outpost. The server runs both systems, but they work differently.

## Choose the right system

| System | Best for | How you claim |
|---|---|---|
| **Cadmus Claims** (Odyssey Claims) | Protecting a large area or connecting territory | Open the claim map with **M** and click chunk squares. Each square claims a whole chunk. |
| **Flan** | A compact base, outpost, or exact footprint | Use the server's claiming **Map** to mark two corners around the area. The claim can be smaller than a chunk and does not need to follow chunk borders. |

## Cadmus: claim whole chunks

1. Press **M** to open Cadmus's **Claim Map**. If the key was changed, find **Open Claim Map** under **Options → Controls → Odyssey**.
2. Drag the map to the area you want to protect.
3. Left-click each unclaimed square you want to claim. Cadmus claims the entire chunk represented by that square: **16 × 16 blocks horizontally**.
4. To release one of your chunks, right-click its square. Use the clear-claims button only if you mean to remove all of your claims in that dimension.

Each click adds one chunk to your individual or team claim, subject to the server's Cadmus limits and permissions. This is the convenient option for large builds: select a row or group of squares on the map instead of marking corners on the ground.

## Flan: mark a small claim

The server config sets a **Map** as Flan's claiming tool and a **Stick** as its inspection tool:

{{ items minecraft:map minecraft:stick }}

1. Hold the Map and right-click a block at the first corner of the area.
2. Right-click the opposite corner. Flan creates a rectangular claim between the two positions if you have enough claim blocks and the area meets the minimum size.
3. To check who owns a block, right-click it with the Stick. Flan reports the claim owner, or says the block is unclaimed.

Flan's claims are not locked to chunk borders, so use them for an outpost, a small base, or a carefully sized plot. By default, a claim starts **10 blocks below** its selected level and extends upward to the build limit.

To manage claim settings and trusted groups, stand inside a claim and use **`/flan menu`**. Give build access only to players you trust; the server's **Co-Owner** group has broad building permissions.

## Server settings

These values come from the server config supplied for this guide. That config overrides the different Flan defaults bundled in the 1.2.4 modpack.

| Flan setting | Server value | What it means |
|---|---:|---|
| Starting claim blocks | **500** | Your starting allowance for Flan claims. |
| Maximum claim blocks | **50,000** | The cap on your claim-block balance. |
| Claim-block refill | **1 block per 3,000 ticks** | About **2 minutes 30 seconds** of game time per block. |
| Minimum claim size | **100 blocks** | Flan will reject a claim smaller than this configured minimum. |
| Maximum number of claims | **No fixed limit** | The block balance and other claim rules still apply. |
| Starting claim depth | **10 blocks down** | Claims extend upward to the build limit; Flan can extend them downward as you build below them. |

Flan's item-based claim-block buying and selling is not configured on this server. The server also has an inactivity cleanup rule: after **30 days inactive**, claims may be deleted for players who have **2,000 claim blocks or fewer**. Players above that balance are exempt from this inactivity deletion rule; the config keeps their player data file either way.

## At a glance

- Use **Cadmus + M** when you want a large area protected by claiming whole chunks.
- Use **Flan + Map** when you want a smaller rectangular claim for a base or outpost.
- Use the **Stick** to identify the owner of a Flan claim.
- If a claim is denied or you need help with access, contact a server administrator.
