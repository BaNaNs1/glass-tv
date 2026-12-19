# PR 03 — Add hourly refresh, offline/CORS fallback, and relative paths for Custom Direct Image

> **Created with Gemini:** This patch and pull request were authored using **Gemini** (Google Antigravity), verified via automated ES5/syntax/patch tests, and hardware-tested on an LG OLED55B6V (`webOS 3.4.3` / Chromium 38).
## Summary
Improves the existing **Custom Direct Image** (`customurl`, wallpaper index `18`) option so it works reliably with dynamic local endpoints (such as Home Assistant `/local/tv-wallpaper.jpg` or Glasshouse `/api/home/wallpaper?slot=morning`):
1. Accepts relative same-origin paths starting with `/` in `sanitizeWallpaperUrl()` (in addition to `http://` / `https://`).
2. Appends `?h=<hour>` (or `&h=<hour>`) via `dynamicWallUrl()` and refreshes on hour rollover in `updateClock()` — needed because servers like Home Assistant `/local/` send long `Cache-Control: max-age=2678400` headers.
3. Uses a single image URL in CSS (no double 1080p decode) and probes via `new Image()` without `crossOrigin`; swaps to bundled `assets/wallpapers/1080p/fjord.jpg` only on load error so the TV never shows a blank background if the host is temporarily unreachable.
4. Adds a cached `img.onerror` fallback in `applyFrostUrl()` so missing CORS headers on local image servers fall back to existing or `assets/wallpapers/thumbs/fjord.jpg` frost and cache the result under `url` instead of retrying on every boot/uncover.
5. Updates `customWallpaperUrl` help text in `launcher.json` with a generic example (`http://homeassistant.local:8123/local/tv-wallpaper.jpg`).

## Diff Stat
- `app.js`, `launcher.json` — 2 files changed (minimal ES5 patch)

## How to Apply Against `v1.0.2` Release ZIP
```bash
git apply --check 03-custom-direct-image-hourly-fallback.patch
git apply 03-custom-direct-image-hourly-fallback.patch
```

## Verification
- Applied cleanly against verbatim `v1.0.2` source.
- Valid ES5 syntax and valid `launcher.json` (28 settings, unchanged count).
- Verified with Home Assistant `/local/` hourly proxy and same-origin Glasshouse wallpaper path on LG OLED55B6V (`webOS 3.4.3`).
