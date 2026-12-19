# BankaiMC

**BankaiMC** (version 1.0.11) is a custom Sinister Zombies mod inspired by *Bleach*. Every sword-type weapon holds a sleeping spirit. Fight with the same blade long enough and its spirit tells you its name, unlocking **Shikai**. Keep fighting and you may reach **Bankai**. That's when the **Hollows** start tracking you: they can pick up your trail from a distance and stalk you before they attack.

<div class="mob-row">
  <div class="mob-card"><div class="mob-img"><img src="../assets/icons-hd/bankaimc_netherite_katana.png" alt="Netherite Katana" style="max-height:128px;image-rendering:pixelated"></div><div class="mob-text"><strong>Netherite Katana</strong><span>One of 50 awakening blades</span></div></div>
  <div class="mob-card"><div class="mob-img"><img src="../assets/mobs/hollows/horned.png" alt="Horned Hollow"></div><div class="mob-text"><strong>Horned Hollow</strong><span>A night-time boss that hunts Bankai users</span></div></div>
</div>

## How a blade awakens

Kills are stored **on the weapon itself**, so the count follows the blade, not the player. By default only kills of **hostile mobs** count (player kills count too).

| Stage | Minimum kills | Chance per kill after the minimum | Guaranteed at |
|---|---|---|---|
| **Shikai** | 500 | 0.4% | 1,500 kills |
| **Bankai** | 3,000 | 0.1% | 8,000 kills |

- When a blade reaches 500 kills without awakening you get a hint: *"…your blade is whispering. Keep fighting."*
- On awakening, the spirit is chosen **at random** from the ten [Zanpakuto Spirits](spirits.md). The whole server is told whose blade awakened.
- The HUD in the bottom-left corner shows the held blade's kills, its spirit, and ability cooldowns.

### Which weapons can awaken?

- **Every sword**: anything that is a sword in code, vanilla or modded.
- Any item whose id contains `katana`, `sword`, `blade`, `tachi`, `odachi` or `wakizashi`.
- All BankaiMC [blades](blades.md), including the Netherite Striker.

## Releasing your zanpakuto

| Key | Sealed | In Shikai | In Bankai |
|---|---|---|---|
| ++r++ | Release **Shikai** | Release **Bankai** (if unlocked), otherwise seal | Seal |
| ++shift+r++ | — | Seal | Seal |
| ++v++ | — | First Shikai ability | First Bankai ability |
| ++shift+v++ | — | Second Shikai ability | Second Bankai ability |

- **Shikai** stays active until you seal it. While released, the spirit gives passive effects and two abilities with their own cooldowns.
- **Bankai** lasts **60 seconds**, then fades and must rest for **180 seconds** before it can be released again.
- Bankai abilities hit much harder: their base damage is multiplied by **4** by default.

## Outfits and the Heilig Bogen

BankaiMC also adds a **Shinigami outfit** with set bonuses (speed, jump boost, resistance, strength, safe falls, shorter cooldowns) and the **Heilig Bogen**, a Quincy bow that fires spirit arrows and can be dropped by Hollows. See [Outfits](outfits.md) and [Blades](blades.md#heilig-bogen).

## Hollows

Once you have a Bankai, five kinds of Hollow can spawn near you at night. They are huge, have 300–450 health and only hunt players who have achieved Bankai. A single Hollow can stalk you from up to 64 blocks away, then attack when it gets within 24 blocks. See [Hollows](hollows.md) for their tracking behavior, stats and drops.

## Advancements

| Advancement | How to get it |
|---|---|
| BankaiMC | Pick up a blade that could hold a zanpakuto spirit |
| Shikai | Awaken your zanpakuto's spirit and learn its name |
| Bankai! | Reach the final release of your zanpakuto |
| Unleashed | Release your Bankai for the first time |
| Captain-Class | Wear a Captain's haori |
| Quincy | Get your hands on a Heilig Bogen |
| Konso | Defeat a Hollow |
| Menos Hunter | Defeat every kind of Hollow |

## Commands

`/bankai` (info, spirits, test tools) is available to **operators**, and to players in **Creative** mode while the `creativeCheats` option is on. It is a testing tool and is not needed for normal play.
