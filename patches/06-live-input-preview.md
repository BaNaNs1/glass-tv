# PR 06 — Add Live Input Preview for HDMI inputs and Live TV channels

> **Created with Gemini:** This patch and pull request were authored using **Gemini** (Google Antigravity), verified via automated ES5/syntax/patch tests, and hardware-tested on an LG OLED55B6V (`webOS 3.4.3` / Chromium 38).
## Summary
Adds an optional hardware-backed **Live Input Preview** window when focusing HDMI, Component/AV, Live TV tuner, or broadcast channel tiles (with an info-card fallback for wireless/misc inputs and desktop preview mode):
1. Adds `#inputPreview` markup in `index.html` and compact Chromium 38-safe styling in `styles.css`.
2. Adds `livePreview` toggle (`default: true`) in both `launcher.json` (Glasshouse Home settings) and **Control Center → System**.
3. Uses `service/webos-broadcast` on webOS <= 4 / Chromium <= 68 (and `service/webos-broadcast-preview` with fallback on newer webOS) and `service/webos-external` for HDMI/AV/Component.
4. Automatically stops and releases the `<video>` element when covered, switching away from grid, or opening any modal/panel/search.

> **Note:** On native `1920×1080` TVs, pair with PR 01's `fitStage()` fix so webOS hardware video punch-through displays cleanly instead of a black box.

## Diff Stat
- `index.html`, `styles.css`, `app.js`, `launcher.json` — 4 files changed, 260 insertions(+), 3 deletions(-)

## How to Apply Against `v1.0.2` Release ZIP
```bash
git apply --check 06-live-input-preview.patch
git apply 06-live-input-preview.patch
```

## Verification
- Applied cleanly against verbatim `v1.0.2` source.
- Valid ES5 syntax, valid `launcher.json` (29 settings, under Glasshouse's 30-setting cap), `@font-face` untouched.
- Tested on LG OLED55B6V (`webOS 3.4.3`, fw `05.70.55`).
