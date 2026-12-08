# CLAUDE.md — CC 303 Final Project: Interactive Oracle of Delphi & Pythia Simulation

## Project Overview
An interactive, browser-based educational simulation modeling the Sanctuary of Apollo at Delphi and the consultation process of the Pythia for UT Austin's **CC 303: Introduction to Classical Mythology**.

- **Target Deployment:** Static web application hosted on **GitHub Pages** (zero backend dependencies, no API keys required at runtime, works reliably in any modern desktop browser without local installation).
- **Core Thesis / Purpose:** Demonstrate how the Delphic Oracle functioned as a multi-stage ritual, spatial, and interpretive institution—where ritual purification, socio-political context, and human/divine mediation shaped oracular responses—rather than a simplistic "fortune-telling" booth.

---

## Tech Stack & Deployment Constraints
- **Frontend:** Vanilla HTML/CSS/JS or Vite + React/TypeScript configured for static export (`base: './'` or repo subpath for GitHub Pages).
- **No External Runtime Dependencies:** All primary source passages, consultation trees/models, and UI assets must be bundled locally so the app never breaks if an external API goes down during grading.
- **Responsive Desktop-First UI:** Optimize for laptop/desktop grading screens (1280x800+) with clear visual hierarchy, keyboard/click navigation, and an obvious "Sources & Works Cited" modal or tab.

---

## Classical Mythology Domain & Rubric Rules (STRICT)

### 1. Nomenclature & Historical Precision
- **Use Greek names exclusively**—never Roman equivalents (e.g., use *Apollo*, *Zeus*, *Athena*, *Pythia*, *Castalian Spring*, *omphalos*, *adyton*; never *Jupiter*, *Minerva*, or Latinized myth names).
- **Avoid essentialist generalizations** like `"The Greeks believed..."` in any UI labels, tooltips, or structural text. Anchor mechanics to specific authors, periods, and contexts:
  - **Herodotus (*Histories*, 5th c. BCE):** Archaic/Classical civic and royal consultations (e.g., Croesus testing the oracles in *Hdt.* 1.46–55; the Athenian "wooden wall" oracle in *Hdt.* 7.140–143).
  - **Plutarch (*De Pythiae oraculis* / *Moralia*, 1st–2nd c. CE):** Insider priestly perspective on how Apollo uses the Pythia as an instrument, why verse gave way to prose, and the physical monuments along the Sacred Way (*Plut. De Pyth. or.* 397c, 402b–405d).
  - **Pausanias (*Description of Greece*, 2nd c. CE):** Spatial topography of the sanctuary—Castalian Spring, Sacred Way, treasuries, Temple of Apollo, maxims ("Know Thyself", "Nothing in Excess"), and the *omphalos* (*Paus.* 10.5.5–10.24.7).

### 2. Citation & Bibliography Architecture
- Every simulated station, ritual step, or oracle response in the UI must display a small, non-intrusive primary source badge (e.g., `Hdt. 1.47`, `Plut. De Pyth. or. 404b`, `Paus. 10.24.1`).
- Include a dedicated **Works Cited** view/drawer accessible from the main navigation bar formatted consistently with standard Classics abbreviations and full bibliographic entries.


- Focus engineering effort on:
  - Interactive spatial map / ritual progression flow (Purification → Sacred Way & Treasuries → Temple Forecourt → *Adyton* Consultation → Interpretation).
  - Interactive variables affecting the consultation (e.g., historical era: Archaic/Classical vs. Roman Imperial; petitioner type: polis envoy vs. private individual; ambiguity vs. plain prose mode per Plutarch).
  - Clean visual state transitions, source-inspection drawers, and screenshot-friendly UI states for the student's progress log and video walkthrough.


## UI & Visual Design (Hybrid 2D Pixel Sanctuary + Scholarly Reading Pane)
- **Layout Split:** Two-pane desktop layout (1280x800+):
  - **Left/Top Stage (~55% width):** Interactive 2D pixel-art cross-section/map of Mount Parnassus & the Sanctuary of Delphi rendered via procedural HTML5 `<canvas>` (with `image-rendering: pixelated;`, zero external sprite dependencies so nothing breaks on GitHub Pages).
  - **Right/Bottom Reading Pane (~45% width):** High-contrast warm parchment reading panel (`#F4EFE6` background, `#1E1B18` ink, `#B85D3B` terracotta accents, `#C99A45` bronze highlights) with clean modern typography (`16px+` body text) so primary-source citations and analytical explanations remain effortless to read.
- **2D Pixel Art Direction (16-bit RPG Aesthetic):**
  - **Palette:** Sunlit limestone (`#E6DEC8`), Parnassus slate cliff (`#5A626A`), Mediterranean cypress green (`#2E4F3E`), terracotta roof tiles (`#B85D3B`), laurel gold (`#D4A84B`), and deep torch-lit *adyton* shadow (`#19161D`).
  - **Interactive Checkpoints & Avatar Progression:** Render a 16x24 pixel petitioner sprite that walks/transitions along 5 clickable sanctuary stations:
    1. *Castalian Spring* (ritual purification)
    2. *Sacred Way & Treasuries* (civic dedications & monument context per Pausanias/Plutarch)
    3. *Temple Pronaos* (inscribed maxims: "Know Thyself", "Nothing in Excess")
    4. *Inner Adyton* (Pythia seated on the bronze tripod beside the *omphalos*, laurel branch, and subtle vapor/incense particles)
    5. *Priestly Interpretation / Agora* (verse vs. prose delivery & petitioner response)
  - **Dynamic Lighting & Animation:** Shift canvas ambient lighting from bright Aegean daylight outdoors to warm flickering torchlight inside the *adyton*, with subtle idle animations (water ripples at the spring, rising laurel smoke/vapor, flickering tripod braziers).
  - **Typography Rule:** Reserve pixel/display fonts strictly for station headers and canvas labels; never use tiny pixel fonts for multi-sentence primary-source quotes or rubric explanations.

---

## Commands & Workflow
- Keep a clean `docs/` or `screenshots/` folder (gitignored if needed) or clean UI states so progress screenshots can be captured easily.
- Before finishing any feature, verify `npm run build` (if using a bundler) succeeds with zero warnings and relative asset paths resolve properly for GitHub Pages.