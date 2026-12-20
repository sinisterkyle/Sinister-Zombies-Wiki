# Installation & Joining

## Requirements

<ul class="fact-strip">
  <li><b>Minecraft</b> 1.20.1</li>
  <li><b>Loader</b> Forge</li>
  <li><b>Java</b> 17 (bundled with the official launchers)</li>
  <li><b>Pack</b> <a data-sz-pack="true" href="https://www.curseforge.com/minecraft/modpacks/sinister-zombies/files/all" target="_blank" rel="noopener">Latest release on CurseForge</a></li>
</ul>

Sinister Zombies is distributed as a modpack on CurseForge. Installing it through a modpack launcher downloads the right Forge version and every mod at the versions the server expects.

## Install the pack

1. Install the **CurseForge app** (or another launcher that can import CurseForge modpacks, such as Prism Launcher).
2. Search for **Sinister Zombies** and install the latest release, or open the [Sinister Zombies CurseForge page](https://www.curseforge.com/minecraft/modpacks/sinister-zombies) and click *Install*.
3. Give the pack enough memory. For a large Forge 1.20.1 pack, **6–8 GB** in the launcher's Java/memory settings is a common starting point; too little memory causes long loading times and stutter.
4. Launch once and let the game reach the main menu before joining anything.

!!! warning "Keep your pack version in step with the server"
    Mods, recipes and configs on this wiki come from specific mod versions (listed on [How This Wiki Is Made](../about/sources.md)). If the server updates, update your pack too. Joining with mismatched mods usually fails with a "mod mismatch" or registry error.

## Join the server

The main menu has a **Join Sinister Zombies** button that connects directly. You can also add the server by hand:

| Field | Value |
|---|---|
| Server address | `SinisterZombies.com` |
| Community | [Discord](https://discord.gg/jsFAdMU7wf) |

Server rules, announcements and support live on the Discord.

## If something goes wrong

| Problem | What to try |
|---|---|
| Game closes while loading | Raise the memory allocation, then relaunch. Check `logs/latest.log` in the instance folder. |
| "Mod rejections" or "mismatched mod channel list" when joining | Your pack version is different from the server's. Update or reinstall the pack. |
| Very low FPS in cities | Lower render distance and simulation distance. The ruined cities contain many blocks and entities. |
| Keys conflict (e.g. ++r++ or ++v++) | Rebind under *Options → Controls → Key Binds*; the BankaiMC and Pet Mod bindings have their own categories. |
