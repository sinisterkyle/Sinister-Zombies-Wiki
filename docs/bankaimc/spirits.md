# Zanpakuto Spirits

When a blade awakens, it gets one of **ten spirits** at random. The spirit decides the blade's Shikai and Bankai names, its passive effects and its four abilities.

**How to read this page**

- ++v++ uses the first ability and ++shift+v++ the second. Each has its own cooldown, shown in seconds. Wearing [Urahara's Hat](outfits.md) shortens all cooldowns by 20%.
- **Bankai damage** is the listed base × 4 (the default `bankaiPowerMultiplier`). Shikai damage is not multiplied.
- Passive effects apply while the spirit is released and you hold the blade.
- "Freeze" (ice) and "illusion" (hypnosis) both hold a mob completely still for the listed time.

<div class="spirit-index" markdown>
[![](../assets/bankaimc/spirits/zangetsu.png){ width=32 } Zangetsu](#zangetsu) ·
[![](../assets/bankaimc/spirits/hyorinmaru.png){ width=32 } Hyorinmaru](#hyorinmaru) ·
[![](../assets/bankaimc/spirits/senbonzakura.png){ width=32 } Senbonzakura](#senbonzakura) ·
[![](../assets/bankaimc/spirits/kyoka_suigetsu.png){ width=32 } Kyoka Suigetsu](#kyoka-suigetsu) ·
[![](../assets/bankaimc/spirits/katen_kyokotsu.png){ width=32 } Katen Kyokotsu](#katen-kyokotsu) ·
[![](../assets/bankaimc/spirits/ryujin_jakka.png){ width=32 } Ryujin Jakka](#ryujin-jakka) ·
[![](../assets/bankaimc/spirits/minazuki.png){ width=32 } Minazuki](#minazuki) ·
[![](../assets/bankaimc/spirits/benihime.png){ width=32 } Benihime](#benihime) ·
[![](../assets/bankaimc/spirits/zabimaru.png){ width=32 } Zabimaru](#zabimaru) ·
[![](../assets/bankaimc/spirits/shinso.png){ width=32 } Shinso](#shinso)
</div>

---

## Zangetsu

![Zangetsu](../assets/bankaimc/spirits/zangetsu.png){ .spirit-icon }

**Shikai:** Zangetsu, *"Cut them down, Zangetsu!"* · **Bankai:** Tensa Zangetsu, *"Bankai! Tensa Zangetsu!"*

Zangetsu builds **reiatsu**: every sword hit adds 6 (10 in Bankai), up to 100. The HUD shows the meter.

| | Ability | Cooldown | Effect |
|---|---|---|---|
| Shikai ++v++ | **Getsuga Tensho** | 3 s | A crescent wave that flies forward (36 damage). |
| Shikai ++shift+v++ | **Full-Power Getsuga** | 4 s | Needs at least 30 reiatsu and uses all of it. A wider wave whose damage grows with the reiatsu spent (14 + 0.4 per point). |
| Bankai ++v++ | **Black Getsuga Tensho** | 2.5 s | A black crescent wave (30 base). |
| Bankai ++v++ at full reiatsu | **Mugetsu** | — | A massive forward blast (60 base), Darkness on enemies within 30 blocks. Afterwards your Bankai is sealed and needs twice the normal rest. |
| Bankai ++shift+v++ | **Shunpo** | 1.5 s | Flash-step up to 12 blocks, cutting every enemy you pass (9 base). Adds reiatsu for each enemy hit. |

**Passives:** Strength I and Speed I in Shikai; Strength II, Speed III and Jump Boost II in Bankai.

## Hyorinmaru

![Hyorinmaru](../assets/bankaimc/spirits/hyorinmaru.png){ .spirit-icon }

**Shikai:** Hyorinmaru, *"Reign over the frozen heavens, Hyorinmaru!"* · **Bankai:** Daiguren Hyorinmaru, *"Bankai! Daiguren Hyorinmaru!"*

| | Ability | Cooldown | Effect |
|---|---|---|---|
| Shikai ++v++ | **Ice Dragon** | 4 s | An ice dragon wave (12 damage) that freezes what it hits for 2.5 s. |
| Shikai ++shift+v++ | **Ryusenka** | 6 s | Look at an enemy within 10 blocks: 16 damage and frozen for 4 s. |
| Bankai ++v++ | **Hyoten Hyakkaso** | 20 s | A 5-second snowfall of ice flowers in a 14-block radius that freezes enemies and hits them every half second (5 base). |
| Bankai ++shift+v++ | **Sennen Hyoro** | 15 s | Ice pillars close in on a target or spot up to 28 blocks away, then crush it (40 base) and freeze it. |

- **Frost:** every third sword hit (every second in Bankai) freezes the target.
- Enemies within 4 blocks of you are slowed.
- **Ice wings:** releasing Bankai lets you fly for 10 seconds (double-tap jump). You take no fall damage in Bankai.

**Passives:** Resistance I in Shikai; Resistance II, Speed I and Strength I in Bankai.

## Senbonzakura

![Senbonzakura](../assets/bankaimc/spirits/senbonzakura.png){ .spirit-icon }

**Shikai:** Senbonzakura, *"Scatter, Senbonzakura."* · **Bankai:** Senbonzakura Kageyoshi, *"Bankai. Senbonzakura Kageyoshi."*

| | Ability | Cooldown | Effect |
|---|---|---|---|
| Shikai ++v++ | **Petal Arrow** | 6 s | A 3-second stream of blade petals that follows your aim up to 24 blocks, cutting everything in it (4.5 per hit). |
| Shikai ++shift+v++ | **Petal Shield** | 15 s | For 4 s, 80% of attacks against you are blocked and nearby projectiles are destroyed. |
| Bankai ++v++ | **Senkei / Gokei** | 35 s | A ring of blades (10-block radius) rises around your target for 7.5 s. Inside it you get Strength III, and enemies at the wall are pushed back and cut. Then **Gokei**: every blade collapses inward (40 base). |
| Bankai ++shift+v++ | **Kageyoshi** | 15 s | A 6-second petal storm around you that hits every enemy within 12 blocks five times a second (3 base). |

**Passives:** Speed I and Resistance I in Shikai; Speed I and Resistance III in Bankai, plus a 30% chance to block any attack.

## Kyoka Suigetsu

![Kyoka Suigetsu](../assets/bankaimc/spirits/kyoka_suigetsu.png){ .spirit-icon }

**Shikai:** Kyoka Suigetsu, *"Shatter, Kyoka Suigetsu."* · **Bankai:** Kyoka Suigetsu: Complete Hypnosis, *"Bankai. Kyoka Suigetsu… Complete Hypnosis."*

| | Ability | Cooldown | Effect |
|---|---|---|---|
| Shikai ++v++ | **Mirror Flower** | 20 s | You turn invisible for 10 s. Enemies within 24 blocks get Nausea. If there are several mobs, they turn on each other; a lone enemy is blinded instead. |
| Shikai ++shift+v++ | **Kurohitsugi** | 15 s | Hado #90: a black coffin closes around an enemy within 24 blocks, holding it and then dealing 75 damage plus Wither II. |
| Bankai ++v++ | **Complete Hypnosis** | 30 s | Every enemy around you takes 25 base damage and is trapped in an illusion for 10 s, storing a further 30 base damage. |
| Bankai ++shift+v++ | **Shatter** | 8 s | Breaks every illusion you've cast, dealing the stored damage. |

- **"…you were never there."** A 10% chance (30% in Bankai) to dodge an attack completely and appear behind the attacker.

**Passives:** Night Vision and Strength I in Shikai; Night Vision, Strength III and Resistance II in Bankai.

## Katen Kyokotsu

![Katen Kyokotsu](../assets/bankaimc/spirits/katen_kyokotsu.png){ .spirit-icon }

**Shikai:** Katen Kyokotsu, *"Let the flowers play, Katen Kyokotsu."* · **Bankai:** Katen Kyokotsu: Karamatsu Shinju, *"Bankai. Katen Kyokotsu: Karamatsu Shinju."*

| | Ability | Cooldown | Effect |
|---|---|---|---|
| Shikai ++v++ | **Takaoni** | 6 s | *"The one who stands higher wins."* Hits every enemy within 10 blocks for 8 damage + 3 per block you stand above it (max 40). |
| Shikai ++shift+v++ | **Kageoni** | 6 s | Step into an enemy's shadow: 18 damage and Darkness. Needs a shadow to step into. |
| Bankai ++v++ | **The Four Acts** | 25 s | A 10.5-second performance: *Shared Wounds* (10 base + Slowness), *Shame* (Weakness III, Darkness, 8 base), *Binding Threads* (Wither II) and the *Final Act: Itodome* (45 base). |
| Bankai ++shift+v++ | **Bushogoma** | 12 s | A 3-second whirlwind that throws enemies within 6 blocks around (3 base per hit). |

- Sword hits deal **+50%** damage when you stand at least a block above the target.
- In Bankai, **75% of the damage you take is shared** with enemies within 10 blocks.

**Passives:** Speed I and Strength I in Shikai; Speed II, Strength II and Jump Boost III in Bankai.

## Ryujin Jakka

![Ryujin Jakka](../assets/bankaimc/spirits/ryujin_jakka.png){ .spirit-icon }

**Shikai:** Ryujin Jakka, *"Reduce all creation to ash, Ryujin Jakka!"* · **Bankai:** Zanka no Tachi, *"Bankai. Zanka no Tachi."*

| | Ability | Cooldown | Effect |
|---|---|---|---|
| Shikai ++v++ | **Ennetsu Jigoku** | 8 s | Pillars of flame erupt around you (9 damage). |
| Shikai ++shift+v++ | **Jokaku Enjo** | 12 s | A 6-second ring of fire around you. Everything inside is set alight; enemies at the wall take 6 damage and are pushed back in, the rest take 2 damage every half second. |
| Bankai ++v++ | **East: Kyokujitsujin** | 10 s | A blade-edge of pure heat cuts forward (45 base), then the area it struck explodes (15 base). |
| Bankai ++shift+v++ | **West: Zanjitsu Gokui** | 25 s | Wrap yourself in heat for 8 s: Resistance IV, Fire Resistance, and anything that hits you is set on fire and takes 6 base damage. |

- Sword hits set the target on fire (5 s; 10 s in Bankai). In Bankai they also deal +3 base damage.

**Passives:** Fire Resistance and Strength I in Shikai; Fire Resistance, Strength III and Resistance II in Bankai.

## Minazuki

![Minazuki](../assets/bankaimc/spirits/minazuki.png){ .spirit-icon }

**Shikai:** Minazuki, *"Minazuki."* · **Bankai:** Minazuki: Blood Blade, *"Bankai. Minazuki."*

| | Ability | Cooldown | Effect |
|---|---|---|---|
| Shikai ++v++ | **Manta's Embrace** | 15 s | Heals you, friendly players and your tamed animals within 10 blocks by 4 hearts, removes harmful effects and gives Regeneration II for 8 s. |
| Shikai ++shift+v++ | **Swallow** | 10 s | Look at an enemy within 14 blocks: it is swallowed, held, lifted and blinded while taking damage. |
| Bankai ++v++ | **Blood Tide** | 15 s | A wave of blood (20 base) that leaves 4 **bleed** stacks on everything it hits. |
| Bankai ++shift+v++ | **Hemorrhage** | 10 s | Every bleeding enemy within 20 blocks takes 5× its stored bleed damage at once. You heal 30% of the total. |

- Sword hits heal you for 15% of the damage dealt (35% in Bankai).
- In Bankai, sword hits add a bleed stack (up to 10 per target), and finishing off a bleeding enemy heals you 2 hearts.

**Passives:** Regeneration I and Resistance I in Shikai; Regeneration I, Strength II and Speed I in Bankai.

## Benihime

![Benihime](../assets/bankaimc/spirits/benihime.png){ .spirit-icon }

**Shikai:** Benihime, *"Awaken, Benihime."* · **Bankai:** Kannonbiraki Benihime Aratame, *"Bankai. Kannonbiraki Benihime Aratame."*

| | Ability | Cooldown | Effect |
|---|---|---|---|
| Shikai ++v++ | **Cry, Benihime** | 3 s | A crimson blast (16 damage) that bursts on impact, hurting and binding enemies around the target (6 damage). |
| Shikai ++shift+v++ | **Blood Mist Shield** | 12 s | For 4 s, attacks coming from in front of you are blocked. |
| Bankai ++v++ | **Restructure** | 10 s | Look at an enemy within 22 blocks: it takes 45 base damage and is weakened, slowed, fatigued and made to glow for 20 s; nearby enemies are hurt and weakened too. |
| Bankai ++shift+v++ | **Self-Stitch** | 30 s | Benihime stitches your wounds: Absorption II for 30 s. |

- **Analysis:** every sword hit marks the target for 10 s. Your ability damage against marked targets is **+25%**.
- **Second chance:** once per Bankai release, a hit that would kill you leaves you at 40% health with Resistance V for 3 s.

**Passives:** Speed I and Strength I in Shikai; Speed I, Strength II and Resistance II in Bankai.

## Zabimaru

![Zabimaru](../assets/bankaimc/spirits/zabimaru.png){ .spirit-icon }

**Shikai:** Zabimaru, *"Howl, Zabimaru!"* · **Bankai:** Hihio Zabimaru, *"Bankai! Hihio Zabimaru!"*

| | Ability | Cooldown | Effect |
|---|---|---|---|
| Shikai ++v++ | **Whip Blade** | 2.5 s | The segmented blade lashes out (35 damage) and pulls enemies toward you. |
| Shikai ++shift+v++ | **Higa Zekko** | 8 s | The blade's fangs fly at up to 8 of the nearest enemies within 12 blocks (9 damage each). |
| Bankai ++v++ | **Hikotsu Taiho** | 8 s | The bone serpent fires a blast: 40 base on a direct hit, 20 base around it. |
| Bankai ++shift+v++ | **Serpent Coil** | 10 s | The serpent's head sweeps and strikes around you (15 base). |

- Shikai sword hits have a 25% chance to also hit the nearest other enemy for 60% damage. In Bankai, every hit is followed by a serpent bite (4 base).
- Releasing Bankai raises a giant serpent skull from the ground.

**Passives:** Strength I in Shikai; Strength II and Resistance I in Bankai.

## Shinso

![Shinso](../assets/bankaimc/spirits/shinso.png){ .spirit-icon }

**Shikai:** Shinso, *"Shoot to kill, Shinso."* · **Bankai:** Kamishini no Yari, *"Bankai. Kamishini no Yari."*

| | Ability | Cooldown | Effect |
|---|---|---|---|
| Shikai ++v++ | **Shoot to Kill** | 3 s | The blade extends 24 blocks in a flash (24 damage) and knocks back what it hits. |
| Shikai ++shift+v++ | **Butou Renjin** | 7 s | A rapid flurry of extending thrusts. |
| Bankai ++v++ | **Kamishini no Yari** | 2.5 s | The blade extends 64 blocks (20 base), leaving a poison **fragment** in everything it pierces. |
| Bankai ++shift+v++ | **Korose** | 12 s | Every fragment you've left dissolves: 15 base damage per fragment (up to 3 per enemy) and Wither II. |

- Releasing Shinso makes a sweeping draw-slash.
- In Shikai, sword hits have a 35% chance to extend through the target and hit the next enemy behind it (within 6 blocks) for 80% damage. In Bankai, sword hits leave fragments instead.

**Passives:** Speed I in Shikai; Speed II and Strength I in Bankai.
