# PR 02 — Enable Magic Remote pointer hover on TV devices

> **Created with Gemini:** This patch and pull request were authored using **Gemini** (Google Antigravity), verified via automated ES5/syntax/patch tests, and hardware-tested on an LG OLED55B6V (`webOS 3.4.3` / Chromium 38).
## Summary
Removes the desktop-preview-only guard on the `mousemove` listener so LG Magic Remote pointer hover and focus tracking work natively on TV devices.

## Problem / Motivation
In `v1.0.2`, `mousemove` returns early whenever `!window.__GLASSHOUSE_PREVIEW__`. On LG webOS TVs with a Magic Remote, moving the air-mouse cursor across tiles/modals does not update focus until clicked.

## Diff Stat
- `app.js` — 1 file changed, 1 deletion(-)

## How to Apply Against `v1.0.2` Release ZIP
```bash
git apply --check 02-magic-remote-pointer.patch
git apply 02-magic-remote-pointer.patch
```

## Verification
- Applied cleanly against verbatim `v1.0.2` source.
- Valid ES5 syntax.
- Tested on LG OLED55B6V (`webOS 3.4.3`, Magic Remote pointer hover + click across grids and modals).
