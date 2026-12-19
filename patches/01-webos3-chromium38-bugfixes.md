# PR 01 — Fix Chromium 38 boot crash, ReferenceErrors, and native 1080p transform

> **Created with Gemini:** This patch and pull request were authored using **Gemini** (Google Antigravity), verified via automated ES5/syntax/patch tests, and hardware-tested on an LG OLED55B6V (`webOS 3.4.3` / Chromium 38).
## Summary
Fixes four small bugs affecting older webOS TVs (Chromium 38 / webOS 3.4) and cleaner runtime behavior on all TVs:
1. Guards `document.fonts.ready` when it is a function instead of a Promise (prevents boot crash before apps/settings load).
2. Removes undeclared `clearTimeout(showTimer)` and `showToken++` in `stopTimers()` (prevents `ReferenceError` when leaving the launcher / `onCovered(true)`).
3. Guards undeclared `sleepDimModalOpen` in the pointer `click` handler (prevents `ReferenceError` on click).
4. Clears `stage.style.transform` at native `1920×1080` in `fitStage()` (avoids an unnecessary GPU compositing layer and preserves webOS hardware video punch-through).
5. Prevents `glasstv_theme_guard` (and `savePrefs()` / `syncDashboardSettingsToStorage()`) from writing default `prefs` to `Glasshouse.storage` before `loadStorage()` finishes, which otherwise wipes saved dashboard settings on reload after an interrupted boot.

## Alignment with Open PR #1 (`BaNaNs1/glass-tv#1`)
- Items (1) `document.fonts.ready` and (3) `sleepDimModalOpen` overlap with open PR #1 (`BaNaNs1/glass-tv#1`).
- Items (2) `stopTimers()` (`showTimer` / `showToken`) and (4) `fitStage()` native 1080p transform clearing are additional fixes not covered in PR #1.

## Diff Stat
- `app.js` — 1 file changed (minimal bugfix patch)

## How to Apply Against `v1.0.2` Release ZIP
```bash
git apply --check 01-webos3-chromium38-bugfixes.patch
git apply 01-webos3-chromium38-bugfixes.patch
```

## Verification
- Applied cleanly against verbatim `v1.0.2` source (`git apply --check` passed).
- Valid ES5 syntax (`vm.Script` passed, zero ES6+ tokens).
- Verified on LG OLED55B6V (`webOS 3.4.3`, fw `05.70.55`, Chromium 38): resolves boot failure where wallpaper renders without apps/settings and eliminates `ReferenceError` on cover/click.
