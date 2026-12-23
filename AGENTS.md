# ThreeJSASCIINewYearFireworks Repository Instructions

## Scope

ThreeJSASCIINewYearFireworks is a single static page, `index.html`, with no build step; the page loads no local asset files. Node checks live in `checks/`, and the shared `threejs-sites` Worker answers `/api/visits` and holds the `DB` binding; `functions/api/visits.js` is the older Cloudflare Pages version of the visit counter, kept but not deployed. Its runtime is three.js r170 (ES modules from jsDelivr through an import map, pinned to an exact version) and Google Fonts. Do not add a framework, bundler, backend or analytics unless the project owner explicitly asks.

## Behavior contracts

- The show and the drawing live between `// SIM-START` and `// SIM-END`: plain JavaScript with no THREE or DOM use, so `checks/sim-check.mjs` can cut it out and run it. The comment there says it is shared with `PythonASCIINewYearFireworksTerminal` (same seed, layout and physics); keep the two in step.
- `x` positions are fractions of the width and `y` positions fractions of the height; sizes are in screen heights, and horizontal speeds are divided by the aspect. The skyline meets the river at `HORIZON` = 0.72; sparks and shells are mirrored into the water.
- A shell rises from the skyline and bursts near its target height as `peony` (80 sparks), `willow` (60), `ring` (48) or `crackle` (60). Each burst lights the sky.
- Shells launch every 0.5-1.6 s, or every 0.08-0.23 s during the finale (`FINALE_S` = 8 s).
- A click launches a shell at the clicked x that bursts at the clicked height, kept between 0.06 and `HORIZON - 0.12`.
- The ASCII pass draws 2 scene pixels per cell across and 3.5 down, with the glyph ramp ` .,:-~=+*vxo%#&W@`.
- Keys: `F` finale, `Space` pause, `S` screenshot. Keys pressed with Cmd, Ctrl or Alt, and key repeats, are ignored.
- URL options: `finale`, `t=N` (run the show N seconds ahead, at most 60).
- When WebGL 2 is unavailable or three.js cannot be loaded, the page shows the `#nogl` message.
- The visit counter (site name `newyearfireworks`) POSTs to `/api/visits` until a count comes back, then only GETs for the rest of that UTC day (localStorage key `newyearfireworks-visit-day`; with storage blocked it POSTs on every load). It stays hidden when it cannot be reached.
- Change the look only when the project owner asks, one part at a time.

## Verification

Syntax-check the module script before committing:

```sh
awk '/<script type="module"/{f=1;next}/<\/script>/{f=0}f' index.html > /tmp/asciinewyearfireworks-check.mjs && node --check /tmp/asciinewyearfireworks-check.mjs
```

The Node checks live in `checks/`. Run everything below from `checks/`. First fetch the vendor file into `checks/vendor/` (ignored by Git):

```sh
curl --create-dirs -fsSLo vendor/three.module.js https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js
```

Then run each check and its control:

```sh
node sim-check.mjs      # exit 0: determinism, skyline, burst heights, four burst shapes, crackle flicker, finale pace, drawing in both orientations
node control-sim.mjs    # exit 1: same check with the finale launching at the normal pace
node api-check.mjs      # exit 0: import map pins three@0.170.0, vendor is r170, every THREE.* name the page uses exists in r170
node control-api.mjs    # exit 1: same check with a removed API (THREE.sRGBEncoding) added to the page
```

A shader or WebGL error does not show up in these checks, and neither do the key, click and URL handlers outside the SIM block. Serve the folder (`python3 -m http.server -b 127.0.0.1`) and ask the owner to confirm the render. The bind address is not optional: without it `http.server` listens on every interface and serves the whole folder. Do not use browser automation, screenshots, recordings or traces unless the project owner explicitly authorizes that exact action in the current request.

## Repository safety

- Use `SUDARSHANCHAUDHARI <sunny.sudarshan@gmail.com>` for Git operations.
- Stage files explicitly; do not use `git add .`.
- Never commit `.env*`, credentials, private keys, host-local state, or generated caches.
- Do not add GitHub Actions workflows.
