# webOS 3.7 startup and click compatibility

The source is distributed in the release ZIP rather than tracked on main, so this contribution supplies an application-source patch. It targets `app.js` from `glass-tv-launcher.zip` in v1.0.2. The same two changes were verified on a v1.0.1 installation using a legacy webOS browser.

## Symptoms and causes

The launcher opened with a wallpaper and navigation, but the Apps page was empty and Home showed only Control Center. The projector console reported `Uncaught TypeError: undefined is not a function` at `document.fonts.ready.then`. On this device `document.fonts.ready` is a function and its `then` is undefined. The exception occurs before `loadCatalogue` and `loadStorage`. The patch requires a callable `then` before registering the optional font-completion callback; modern Promise-style readiness still updates the layout and frost positions.

Pointer clicks also reported `ReferenceError: sleepDimModalOpen is not defined`. The click-handler block references state and functions absent from the distributed source. Removing that orphaned block preserves the separate implemented sleep-dimming logic (`sleepDimActive`).

## Applying and checking

Extract the official v1.0.2 release ZIP to a working directory. From the repository checkout:

```sh
patch -d /path/to/extracted-launcher -p1 --dry-run < patches/webos3-compat.patch
patch -d /path/to/extracted-launcher -p1 < patches/webos3-compat.patch
node --check /path/to/extracted-launcher/app.js
node tests/font-ready.cjs /path/to/extracted-launcher/app.js
```

The font regression is expected to fail on the unpatched v1.0.2 code in the legacy-callable case and pass after applying the patch. It also covers no font API and Promise-style completion.

## Device validation

On a legacy-webOS device with v1.0.1 plus these fixes, startup reached `loaded=true`; Home and Apps rendered the installed application tiles. Control Center pointer clicks opened and closed it without the missing-variable exception. Browser state and a local inspector screenshot were checked on physical hardware. No media playback was started during verification.

The patch is checked against v1.0.2 but the whole v1.0.2 release has not been installed or tested on physical hardware. Broader device coverage has not been tested. An unrelated weather endpoint error remained in the device console. Personal wallpaper, account details, settings, addresses and credentials are excluded from this contribution.
