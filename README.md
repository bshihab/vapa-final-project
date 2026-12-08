# The Oracle at Delphi: a close reading

**Live site:** https://bshihab.github.io/vapa-final-project/

A CC 303 (Introduction to Classical Mythology) final project. The project brief is
[`CLAUDE.md`](CLAUDE.md).

**Question.** Was the oracle at Delphi a fortune-teller, or something more? And who really shaped
its answers?

**Argument.** Read closely, Herodotus's stories show the oracle as a process, not a
fortune-teller. A visitor was purified, walked past the monuments of rival powers, and passed a
sacrifice before asking anything. The answer came through a human woman, in images rather than
instructions, and its meaning was decided afterwards by the people who received it.

## How the site works

1. **Start.** The question and the argument, then a choice of one of Herodotus's three
   consultation stories: Athens and the "wooden wall" (Hdt. 7.140–143), King Croesus
   (Hdt. 1.47–91), or Glaucus of Sparta (Hdt. 6.86).
2. **Five stations,** walked on a pixel-art map of the sanctuary: the Castalian Spring, the Sacred
   Way, the Temple Entrance, the Adyton, and Interpretation. Each station centres on **one ancient
   passage, read closely**: key phrases are highlighted and numbered, with a short note on each,
   followed by "What this shows". At the Adyton you put your story's question to the Pythia; at
   Interpretation you choose a reading and see what Herodotus says happened.
3. **My answer.** The position, how each station supports it, what scholars say, and the limits
   of the evidence. Your reflection appears here once written (see below).

Every § citation opens the full passage. **Sources & Works Cited** lists every translation and
modern work.

## Your reflection (rubric criterion 4)

Write it in your own words using [`docs/REFLECTION-NOTES.md`](docs/REFLECTION-NOTES.md), which has
the prompts and the facts of how the project was built. Then paste it into `js/content.js`
under `DELPHI.REFLECTION.text` (one string per paragraph) and push.

## Run, check, publish

- **Locally:** open `index.html`, or run `npm run serve` and visit http://localhost:8080.
  There are no dependencies and no build step.
- **Updating the live site:** commit and push to `main`; GitHub Pages republishes within a
  minute or two.

| Command | What it does |
|---|---|
| `npm run build` | The build gate. It checks that every citation resolves and every highlighted phrase is in its passage. It also checks that the site's own text uses no Roman divine names and no "the Greeks believed", that every modern work is cited, and that all asset paths are local and relative. |
| `npm run verify-quotes` | Re-downloads the Perseus texts and confirms every quotation word for word (41 passages, 0 failures). |
| `npm run docs` | Regenerates the passage table in [`docs/SOURCES.md`](docs/SOURCES.md), the verification log. |

## Files

```
index.html               page shell
css/style.css            layout and parchment theme
js/content.js            the question, argument, three stories, five stations, answer, reflection
js/sources.js            every quoted passage + the bibliography
js/scene.js              the pixel-art map and the adyton, drawn in code
js/pixelfont.js          5×7 pixel font for headings and map labels
js/app.js                page flow, close-reading highlights, source drawer, Works Cited
tools/                   build check, quote verifier, docs generator
docs/SOURCES.md          verification log
docs/REFLECTION-NOTES.md prompts and build facts for your reflection
```
