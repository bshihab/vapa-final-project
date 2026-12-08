# The Oracle at Delphi: a consultation in five stations

An interactive, source-cited simulation of a consultation at the Sanctuary of Apollo at Delphi,
built for **CC 303: Introduction to Classical Mythology** (UT Austin). The project brief is
[`CLAUDE.md`](CLAUDE.md).

**Thesis.** In the sources used here, the Delphic oracle was not a fortune-telling booth. It was
a process in stages: purification, civic display, sacrifice and admission, the consultation
itself, and interpretation afterwards. Ritual, politics, and human mediation shaped each stage.
Every station names the author and period it depends on.

## Run it

It is a static site with no dependencies and no build step. Either:

- open `index.html` in Chrome, Firefox, Safari or Edge (double-clicking works), or
- serve the folder: `npm run serve` (or `python3 -m http.server 8080`) and open
  http://localhost:8080

Nothing is loaded from the network at runtime. All texts, the pixel art (drawn in code), and the
pixel font (also drawn in code) are bundled. The only outbound links are optional "read the
passage online" links in the source drawer.

## Deploy to GitHub Pages

1. Create a repository and push this folder to its `main` branch.
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`. Save.
3. The site appears at `https://<user>.github.io/<repo>/`. All paths are relative and
   `.nojekyll` is present, so it works from the project subpath as is.

## Check it

| Command | What it does |
|---|---|
| `npm run build` | The build gate (alias of `npm run check`). Fails on any unresolved citation, missing source field, Roman divine name or "the Greeks believed" in the app's own text, uncited Works Cited entry, external or absolute asset path, or missing file. Currently **0 errors, 0 warnings**. |
| `npm run verify-quotes` | Downloads the Perseus and LacusCurtius texts and confirms every quotation word for word. Currently **70 passages, 102 fragments, 0 failures**. |
| `npm run docs` | Regenerates the passage table in [`docs/SOURCES.md`](docs/SOURCES.md). |

[`docs/SOURCES.md`](docs/SOURCES.md) is the verification log: method, the three OCR corrections,
what the research changed, and what was left out because it could not be verified.

## Using it

- **Stations:** click the numbered markers on the map, the station buttons, or press `1`–`5`
  (`←`/`→` for previous/next).
- **Variables:** Era (`E`): Archaic–Classical (480 BCE scene, dawn, Herodotus) or Roman Imperial
  (c. 100 CE scene, evening, Plutarch and Pausanias). Petitioner (`P`): polis envoy, royal envoy,
  or private individual. Delivery (`M`): ambiguous verse or plain prose.
- **Consult and interpret:** at Station IV put the question (`Space`); at Station V choose an
  interpretation and see what the source says happened. Six scenarios: Athens 480 BCE, Croesus,
  Glaucus, a Roman-era city, Nero, and a Roman-era private petitioner.
- **Sources:** every `§` badge opens the full passage, its translator, its context, and the
  stations that use it. **Sources & Works Cited** (`W`) has the full bibliography, the
  abbreviations, and an index of every passage.
- **Journey Log** (`L`) records each step with its citations and exports as `.txt`.

### Screenshots and the video walkthrough

- The URL keeps the state (`#s=4&era=roman&pet=private&mode=verse`), so any screen can be
  reopened exactly.
- **Screenshot mode** (`S`, or the button) hides hints, keyboard badges and hover tooltips.
- "Canvas labels" toggles the pixel labels on the map.
- Put captures in `screenshots/` (PNG/MP4 there are gitignored).

## How the brief is met

| Requirement (CLAUDE.md) | Where |
|---|---|
| Static, GitHub Pages, no runtime dependencies | Plain HTML/CSS/JS, relative paths, `.nojekyll`; enforced by `npm run build` |
| Greek names only; no "the Greeks believed" | Enforced on the app's own text by `tools/check.mjs` (quotations are verbatim and exempt) |
| Herodotus, Plutarch, Pausanias anchored to period | Every claim carries a badge; era notes switch between Herodotus's and Plutarch's/Pausanias's Delphi |
| Source badge on every station, step and response | Station badges, inline badges, quoted responses with translator lines |
| Works Cited view in the main navigation | "Sources & Works Cited" button (`W`): ancient, modern, digital, abbreviations, passage index |
| Ritual flow Purification → Sacred Way → Forecourt → Adyton → Interpretation | Five stations, path-walking sprite, rail, keyboard |
| Interactive variables: era, petitioner, verse/prose | Three controls; they change notes, scenarios, monuments, lighting and the sprite |
| Two-pane layout, 55% canvas / 45% parchment | `css/style.css`; stacks below 1100px |
| Procedural pixel canvas, `image-rendering: pixelated`, no sprite files | `js/scene.js` (320×200 logical), `js/pixelfont.js` |
| Palette | Limestone, slate, cypress, terracotta, laurel gold, adyton shadow (constants at the top of `scene.js`) |
| 16×24 petitioner sprite walking between 5 clickable stations | `petitionerSprite()`; costume and prop change with petitioner type |
| Adyton: Pythia on bronze tripod, omphalos, laurel, vapour/incense | Interior cross-section in `buildInterior()` / `renderInterior()` |
| Daylight → torchlight; ripples, smoke, braziers | Bayer-dither transition, low-resolution light map with flicker, animated water, smoke and vapour |
| Pixel fonts only for headers and canvas labels | Quotations and analysis use 16–18px system serif and sans |
| Screenshot-friendly states and progress log | URL state, screenshot mode, Journey Log export |

## Files

```
index.html            page shell
css/style.css         layout and parchment theme (WCAG AA text colours)
js/pixelfont.js       5×7 bitmap font, including the Greek capitals for the maxims
js/sources.js         every quoted passage + full bibliography
js/content.js         stations, eras, petitioners, delivery modes, six scenarios, thesis
js/scene.js           procedural canvas: sanctuary, adyton, sprite, lighting, transitions
js/app.js             UI state, reading pane, drawer, modals, log, keyboard, URL state
tools/check.mjs       build gate
tools/verify-quotes.mjs  word-for-word quotation check against the source texts
tools/sources-doc.mjs    regenerates docs/SOURCES.md
docs/SOURCES.md       verification log and passage table
favicon.svg           pixel tripod
```
