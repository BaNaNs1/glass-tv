# Glass TV

Inspired by the idea of a simpler, all-in-one package based on tvOS, **Glass TV** is a Liquid Glass custom launcher built for [Glasshouse](https://github.com/rorygallagher2024/glasshouse) on rooted LG webOS TVs.

Built for Chromium 38+ compatibility, it is designed to support virtually all webOS versions (webOS 3.x and up).

![Glass TV Home Screen](preview.png)

## What's Inside

- **Liquid Glass & Tile Styles**: Switch between Glass Styles (`Liquid Glass`, `Crystal Clear`, `OLED Dark`, and more) and Tile Types (`Curated`, `Clear Glass`, `Theme Tint`, `Native`), fine-tune **Tile Transparency & Gloss** inside Appearance, and choose from 4 **Dock Chromatic Glass** tiers (`Ultra`, `High`, `Lite`, `Off`).
- **App Groups**: Group similar apps together into one Home slot if you use several similar clients (e.g. Moonfin, Jellyfin, and Litefin) and switch between them with a hold.
- **Flexible Hiding**: Remove tiles from just the Home page or from the entire launcher — the same per-surface hiding works for Home Assistant entities too.
- **Scenic Mode**: Dedicated Control Center pop-out with customizable auto-enter delay, top bar & dock/tile opacity, element hiding (lights, tabs, date, clock, weather), animation speed, and scenic-only wallpaper cycling.
- **Control Center & Live Metrics**: Quick access to Appearance, **16 bundled 1080p wallpapers** (fully self-contained, zero external wallpaper links), Night Mode Options (including Frame Mode), categorized System Settings, Recents, and an optional live CPU/RAM/Temp/Network widget.
- **Header Status Media Bar** for Home Assistant `media_player` entities.
- **Jellyfin Top Shelf**: Optional Home-tab Top Shelf with Next Up / Resume / Random suggestions, backdrop switching, and auto-advance timer.
- **Home Assistant Lights**: Control lights and scenes from a top drawer, an under-dock bar, or Home tiles, including brightness dimming (`CH±`) and a color picker (`Hold OK`).
- **Search & Customization**: Liquid Glass on-screen keyboard, relevance-ranked search across apps/inputs/channels, free tile reordering, and custom input/channel colors.

## Additional Options

### Status Media Bar — Album Cover Picture
To display album cover art in the header **Status Media Bar**, create a Home Assistant template sensor with the following value template and add it to your Glasshouse Home Assistant bar:

```jinja2
{{ state_attr('media_player.YOUR-ENTITY', 'entity_picture') or '' }}
```

Then select that sensor under **Control Center → Widgets → Status Media Bar → Cover Sensor**.

### Jellyfin Top Shelf
- Enabling **Jellyfin Top Shelf** has a noticeable performance impact on lower-end TVs.
- To use it, enter your **Jellyfin IP / URL** and **API Key** in the **Glasshouse Dashboard** settings.

### Custom Wallpapers
- Custom wallpapers can be uploaded via **URL** or **local file** directly through the **Glasshouse Dashboard** (`Home → Home customisation → Launcher settings`).
- Once uploaded, select **Custom** in **Control Center → Appearance → Wallpapers** to apply it.

## Performance & Lower-End TVs

- Built to run across virtually all webOS versions (3.x and up, Chromium 38+ compatible).
- Runs smoothly at **50–60 FPS** on an **LG 55NANO816QA** (**webOS 7.6.0**, **1.2 GB RAM / 900 MB swap**).
- Animations are adjustable (`Normal` / `Fast` / `Instant`), and **Dock Chromatic Glass** offers 4 performance tiers (`Ultra`, `High` default, `Lite`, `Off`) so you can tune visual richness vs. performance on lower-end TVs.

## Screenshots

### Tile Styles

| Curated (Home) | Clear Glass |
| --- | --- |
| ![Curated Home](docs/images/home.jpg) | ![Clear Glass Tiles](docs/images/tile-clear.jpg) |

| Native Icons | Theme Tint & Under-Dock Lights |
| --- | --- |
| ![Native Tile Style](docs/images/tile-native.jpg) | ![Under-Dock Lights](docs/images/ha-subdock.jpg) |

### Control Center & Search

| Control Center | Search & Glass Keyboard |
| --- | --- |
| ![Control Center](docs/images/control-center.jpg) | ![Search Keyboard](docs/images/search.jpg) |

### Smart Home & Customization

| Home Assistant Color Picker | App Groups & Client Switcher |
| --- | --- |
| ![Home Assistant Color Picker](docs/images/ha-color-picker.jpg) | ![App Groups Switcher](docs/images/app-groups.jpg) |

| Rearranging Tiles | Input & Channel Options |
| --- | --- |
| ![Rearranging Tiles](docs/images/arrange-apps.jpg) | ![Channel Color & Favorites](docs/images/channel-options.jpg) |

### Scenic Mode & Inputs

| Scenic Mode | Inputs & Live TV |
| --- | --- |
| ![Scenic Mode](docs/images/scenic-mode.jpg) | ![Inputs & Live TV](docs/images/inputs.jpg) |

## Install

### Option 1: Glasshouse Community Launchers (Recommended)
1. Open the **Glasshouse Dashboard** on your TV or browser.
2. Go to **Home → Home customisation → Community launchers**.
3. Find **Glass TV** in the list and install/enable it directly.

### Option 2: Manual Download & Upload
1. Download `glass-tv-launcher.zip` from the latest [GitHub Release](../../releases/latest).
2. Open the **Glasshouse Dashboard** → **Home → Home customisation**.
3. Upload `glass-tv-launcher.zip` as a custom launcher and select **Glass TV**.

## Home Assistant Setup

Glass TV automatically displays the Home Assistant entities configured in **Glasshouse's Home Assistant Control Bar** — no separate Home Assistant URL or token setup is needed in the launcher:

1. Open your TV's Glasshouse dashboard at `http://<TV_IP>:8080`.
2. Configure your Home Assistant connection and add the lights, switches, scenes, or sensors you want to **Glasshouse's Home Assistant Control Bar**.
3. They will automatically appear in Glass TV via `window.Glasshouse.ha.entities()`.
4. In Glass TV's **Control Center → Lights Placement**, choose where you want them shown (**Top Left** drawer, **Top Right**, **Under-Dock** bar, **Home Tiles**, or **Off**). You can also hide or reorder individual entities right from the launcher.

## Remote Controls

| Action | Button |
| --- | --- |
| Navigate | **D-Pad** or **Magic Remote Wheel** |
| Open / Toggle | **OK** |
| Move / Options / Light Color | **Hold OK** |
| Dim Light / Adjust Temp | **CH±** |
| Recents / Close | **Back (↵)** |
| Control Center | **Blue** |
| Home / Search / Inputs | **Red** / **Green** / **Yellow** |
| LG Home | **Hold Home** |

## Notes & Credits

- **Tested environment**: Only tested on my own TV (**LG 55NANO816QA**, **webOS 7.6.0**). Behavior may vary on other TV models or webOS versions.
- **Development**: AI agents were used during the development of this project.
- **Credits**: Built for [Glasshouse](https://github.com/rorygallagher2024/glasshouse). Bundled wallpapers and third-party app logos/trademarks belong to their respective owners.
- **License**: [MIT License](LICENSE)

## Older-webOS compatibility patch

A [release-source patch and reproduction notes](patches/README.md) address startup stopping before apps load on webOS 3.7 and an orphaned pointer-click handler. Device validation and its limits are recorded alongside the patch.
