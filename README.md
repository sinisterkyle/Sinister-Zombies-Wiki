# Sinister Zombies Wiki

Player wiki for **Sinister Zombies**, the Minecraft **1.20.1 Forge** modpack by AllenPlays and xky9kx.
Built with [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) and published with GitHub Pages.

Every item icon and mob image is rendered by Minecraft itself, and every recipe is read from the mods' recipe files. See `docs/about/sources.md` for exactly how.

## Preview locally

```bash
python -m pip install -r requirements.txt
mkdocs serve
```

Open the address MkDocs prints (normally http://127.0.0.1:8000).

## Build

```bash
mkdocs build --strict
```

The site is written to `site/`.

## Publish with GitHub Pages

1. Push this folder to a GitHub repository (e.g. `Sinister-Zombies-Wiki`).
2. `site_url` and `repo_url` in `mkdocs.yml` point at `sinisterkyle/Sinister-Zombies-Wiki`; change them if the repository moves.
3. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.
4. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and deploys the site.

## Repository layout

| Path | What it is |
|---|---|
| `docs/` | The Markdown pages, images, CSS and JavaScript |
| `docs/assets/icons/` | 64 px item icons rendered in game (`<modid>/<item>.png`) |
| `docs/assets/icons-hd/` | 128 px renders used on the homepage and a few feature images |
| `docs/assets/mobs/` | In-game mob renders (pets, hollows, vanilla, hordes, alexsmobs, resourcepacks) |
| `docs/assets/seasons/` | In-game screenshots of one scene in each season |
| `docs/assets/gui/` | Crafting table, furnace and smithing GUI crops from the vanilla textures |
| `data/` | `items.json`, `recipes.json`, `pets.json`, `tags.json` generated from the JARs |
| `hooks/sz_hooks.py` | MkDocs hook that turns placeholders into recipe panels, item links and catalogues |
| `tools/` | Maintainer scripts used to extract the data and render the images (not needed to build the site) |

## Writing pages

Plain Markdown works everywhere. These placeholders are expanded at build time from `data/`:

| Placeholder | Renders |
|---|---|
| `{{ item create:cogwheel }}` | Icon + name, linked to the item catalogue |
| `{{ icon create:cogwheel size=32 }}` | Icon only |
| `{{ recipe petmod:pet_manager }}` | A recipe panel by recipe id (several ids allowed) |
| `{{ recipes_for create:shaft }}` | Every recipe that makes an item |
| `{{ recipes mod=bankaimc kind=smithing }}` | Recipes filtered by mod / `kind=crafting,smelting,smithing,stonecutting` / `type=create:crushing` / `output=<regex>` |
| `{{ itemgrid mod=petmod match=_seeds$ }}` | A catalogue grid of a mod's items |
| `{{ items minecraft:golden_apple … }}` | A small grid of chosen items |
| `{{ pets theme=ice }}` | Pet cards from `data/pets.json` |
| `{{ lure_odds ice }}` | Lure odds table for a theme |
| `{{ guns type=pistol }}` | TaCZ gun cards (stats + Gun Smith Table recipe) from `data/tacz.json` |
| `{{ ammo }}` | TaCZ ammo table |
| `{{ attachments type=scope }}` | TaCZ attachment cards with their materials |

Unknown ids are reported as warnings by `mkdocs build`, and `--strict` turns them into errors.

## Updating after a mod update

1. Extract the new JARs (`unzip <jar> -d jars/<modid>`), plus vanilla and Forge data.
2. In a 1.20.1 Forge client with the pack's mods and [Icon Exporter](https://modrinth.com/mod/icon-exporter) installed, run `/iconexporter export 128`. Items hidden from the creative menu (some Create and TaCZ items) are exported with [Item Icon Exporter](https://modrinth.com/mod/item-icon-exporter): give them to yourself, run `/itemexport inventory`, and copy the 128 px files into the Icon Exporter folder under the same `<mod>__<item>__{NBT}.png` naming.
3. Run `python tools/build_data.py` with `JARS_DIR` and `ICONS_DIR` pointing at those folders.
4. Re-render mobs with `tools/shoot_mobs.py` (needs the client running under X) and `tools/process_mob_shots.py`, if mobs changed.
5. `mkdocs build --strict` and check the pages.
