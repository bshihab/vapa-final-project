# The Oracle at Delphi: a close reading

**Live site:** https://bshihab.github.io/vapa-final-project/

This is my final project for CC 303 (Introduction to Classical Mythology). The project brief I
started from is [`CLAUDE.md`](CLAUDE.md).

**My question.** Was the oracle at Delphi a fortune-teller, or something more? And who really
shaped its answers?

**My argument.** Read closely, Herodotus's stories show the oracle as a process, not a
fortune-teller. The way to the god ran through purification, past the monuments of rival powers,
and through a sacrifice that had to pass a test. The answer came through a human woman. Alongside
plain advice, it usually held one image or phrase that could be read more than one way, and what
that meant was decided afterwards by the people who received it.

## How my site works

I split the screen into two halves. **On the left** is the game: who you are and what you are
asking (top), a pixel-art picture of where you are (middle, with a caption under it), and your
route (Start, stops I–V, My answer) along the bottom. **On the right** is the reading, with Back
and Next always pinned at its foot.

1. **Start.** My question and argument, how the site works in three steps, then a choice of who you
   are in one of the three consultation stories I chose from Herodotus: an Athenian envoy and the
   "wooden wall" (Hdt. 7.140–143), an envoy of King Croesus (Hdt. 1.47–91), or Glaucus of Sparta
   (Hdt. 6.86).
2. **Five stops,** walked on a map of the sanctuary: I the Castalian Spring, II the Sacred Way,
   III the Temple Porch, IV the Adyton, and V Interpretation, back home in Athens, Sardis or Sparta.
   I gave every stop the same rhythm: **do one thing** (wash, look at the treasuries, read the carved
   maxims, put your question, decide what the answer means), watch it happen in the picture, then
   **read one ancient passage closely**. I highlighted and numbered its key phrases, each with a
   short note (hovering a note lights up its words), followed by "What this shows".
3. **My answer.** My position, how each stop supports it, what scholars say, and the limits of
   the evidence. My reflection appears here once it is written (see below).

Sparkling objects in the pictures can be clicked to read their source. Greek terms with a dotted
underline (adyton, pronaos, omphalos …) show a definition on hover.

Every § citation opens the full passage. **Sources & Works Cited** lists every translation and
modern work I used.

## My reflection (rubric criterion 4)

I write it in my own words using [`docs/REFLECTION-NOTES.md`](docs/REFLECTION-NOTES.md), which has
the prompts and the facts of how the project was built. Then I paste it into `js/content.js`
under `DELPHI.REFLECTION.text` (one string per paragraph) and push.

## Run, check, publish

- **Locally:** open `index.html`, or run `npm run serve` and visit http://localhost:8080.
  There are no dependencies and no build step.
- **Updating the live site:** commit and push to `main`; GitHub Pages republishes within a
  minute or two.

| Command | What it does |
|---|---|
| `npm run build` | My build gate. It checks that every citation resolves and every highlighted phrase is in its passage. It also checks that the site's own text uses no Roman divine names and no "the Greeks believed", that every modern work is cited, and that all asset paths are local and relative. |
| `npm run verify-quotes` | Re-downloads the Perseus texts and confirms every quotation word for word (41 passages, 0 failures). |
| `npm run docs` | Regenerates the passage table in [`docs/SOURCES.md`](docs/SOURCES.md), my verification log. |

## Files

```
index.html               page shell
css/style.css            layout and parchment theme
js/content.js            my question, argument, three stories, five stops, glossary, answer, reflection
js/sources.js            every quoted passage + the bibliography
js/scene.js              the pixel-art map, the adyton and the three home scenes, drawn in code
js/pixelfont.js          5×7 pixel font for headings and map labels
js/app.js                page flow, close-reading highlights, source drawer, Works Cited
tools/                   build check, quote verifier, docs generator
docs/SOURCES.md          my verification log
docs/REFLECTION-NOTES.md prompts and build facts for my reflection
```
