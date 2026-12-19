# PR 05 — Add Glasshouse IPTV favourites, guide tile, and search support

> **Created with Gemini:** This patch and pull request were authored using **Gemini** (Google Antigravity), verified via automated ES5/syntax/patch tests, and hardware-tested on an LG OLED55B6V (`webOS 3.4.3` / Chromium 38).
## Summary
Adds optional integration with Glasshouse's IPTV API (`Glasshouse.iptv.favourites`, `Glasshouse.iptv.channels`, `Glasshouse.iptv.guide`, `Glasshouse.setIptv`):
1. Shows starred IPTV channels plus an **IPTV Guide** tile under an **IPTV Favourites** section in the Inputs tab (gracefully skipped when the API is unavailable).
2. Includes IPTV channels in Search results and supports launching channels and the IPTV Guide.
3. Adds minimal `.art.brand-iptv` and `.port.port-iptv` badge styling in `styles.css`.
4. Refreshes IPTV state on `Glasshouse.onChanged` and cleans up `iptvBootTimer` in `stopTimers()`.

## Diff Stat
- `app.js`, `styles.css` — 2 files changed, 115 insertions(+)

## How to Apply Against `v1.0.2` Release ZIP
```bash
git apply --check 05-iptv-favourites-and-search.patch
git apply 05-iptv-favourites-and-search.patch
```

## Verification
- Applied cleanly against verbatim `v1.0.2` source.
- Valid ES5 syntax; `@font-face` rules untouched.
- Tested on LG OLED55B6V (`webOS 3.4.3`) with Glasshouse IPTV API.
