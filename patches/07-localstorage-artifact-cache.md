# PR 07 — Add `localStorage` artifact caching for instant repeat boots

> **Created with Gemini:** This patch and pull request were authored using **Gemini** (Google Antigravity), verified via automated ES5/syntax/patch tests, and hardware-tested on an LG OLED55B6V (`webOS 3.4.3` / Chromium 38).
## Summary
Adds persistent `localStorage` caching (`app.js` only, zero HTML/CSS changes) so repeat launches render immediately while refreshing in the background:
1. LRU-caches pre-baked 64×36 optical frost and dock refraction JPEG data URLs (`LS_FROST`, `LS_DOCK`, capped at 4 entries each with single-entry fallback if quota is tight).
2. Synchronously hydrates `prefs` + `recentIds` (`LS_PREFS`), last catalogue (`LS_CAT`), weather (`LS_WX`), Home Assistant entities (`LS_HA`), and broadcast channels (`LS_CH`) on boot.
3. Guards `dockChanged` in `loadStorage()` with `sameVal()` so unchanged preferences do not tear down and rebuild the grid right after first paint.
4. Reuses `computeChannelsSig()` so unchanged channel lists skip redundant Inputs tab rebuilds.

> **Note:** Optional build-time optimizations (inlining CSS/JS into `index.html`, using system fonts instead of bundled `.ttf`s, and recompressing 1080p wallpapers) are intentionally excluded from this PR so runtime caching can be reviewed and merged independently.

## Diff Stat
- `app.js` — 1 file changed, 241 insertions(+), 53 deletions(-)

## How to Apply Against `v1.0.2` Release ZIP
```bash
git apply --check 07-localstorage-artifact-cache.patch
git apply 07-localstorage-artifact-cache.patch
```

## Verification
- Applied cleanly against verbatim `v1.0.2` source.
- Valid ES5 syntax; `@font-face` untouched.
- Tested on LG OLED55B6V (`webOS 3.4.3`, cold and warm boots).
