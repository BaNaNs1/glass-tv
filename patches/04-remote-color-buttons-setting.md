# PR 04 — Add configurable `colorButtonsMode` setting for Magic Remote color keys

> **Created with Gemini:** This patch and pull request were authored using **Gemini** (Google Antigravity), verified via automated ES5/syntax/patch tests, and hardware-tested on an LG OLED55B6V (`webOS 3.4.3` / Chromium 38).
## Summary
Adds a `Remote Color Buttons` (`colorButtonsMode`) select setting in `launcher.json` so users can control which Magic Remote color keys (Red `403`, Green `404`, Yellow `405`, Blue `406`) Glass TV binds:
- `all` — All Shortcuts (R/G/Y/B) *(default, preserves existing behavior)*
- `blue_only` — Blue Only (Control Center)
- `off` — Off (Unbound)

Also updates `#footerHint` dynamically (`Blue · Control Center` when Blue is enabled, empty otherwise) while keeping Red's in-modal wallpaper quality toggle intact inside `wallModalOpen`.

## Problem / Motivation
Users who map Magic Remote color buttons to external automations (e.g., Home Assistant / webOS input remappers) have conflicts with Glass TV's hardcoded bindings for keys `403`–`406`.

## Diff Stat
- `app.js`, `launcher.json` — 2 files changed, 35 insertions(+), 7 deletions(-)

## How to Apply Against `v1.0.2` Release ZIP
```bash
git apply --check 04-remote-color-buttons-setting.patch
git apply 04-remote-color-buttons-setting.patch
```

## Verification
- Applied cleanly against verbatim `v1.0.2` source.
- Valid ES5 syntax and valid `launcher.json` (29 settings, under Glasshouse's 30-setting cap).
- Tested `all`, `blue_only`, and `off` live via `Glasshouse.storage.onChange` on LG OLED55B6V (`webOS 3.4.3`).
