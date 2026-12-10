# Reflection notes (for the student to write from)

The rubric's fourth criterion asks you to **describe how you conceived of the project and worked
to its completion** (and, for a group, how the group worked and what you contributed). That has
to be in your own words about your own process, so it is not written here. This file gives you
the prompts and the facts of how the project was built, so you can write it accurately.

When it's written, paste it into `js/content.js` under `DELPHI.REFLECTION.text`, one string per
paragraph. It then appears at the bottom of the **My answer** page.

## Prompts (one short paragraph each is plenty)

1. **The idea.** Why Delphi? What in the course (a reading, a lecture, a myth) made you want to
   look at how the oracle worked rather than what it predicted?
2. **The question.** How did you get to "Was the oracle a fortune-teller, and who shaped its
   answers?" What did you expect the answer to be before you started reading closely?
3. **Close reading.** Which passage changed your mind or surprised you most? (Candidates:
   Themistocles winning the argument with the word "divine"; the Pythia telling Croesus the failure
   was his; Glaucus punished for only asking; Plutarch's speaker saying the voice is "the woman's".)
4. **Choices and changes.** What did you cut or change between drafts, and why? (See the timeline
   below: the first version had more controls and Roman-era material, which you removed.)
5. **The medium.** Why an interactive map instead of a paper? What does walking the five stops
   show that an essay would not? (For example: stop V moves the scene to Athens, Sardis or Sparta,
   which makes the point that meaning was decided at home, not at Delphi.)
6. **Tools and help.** Describe honestly what tools you used and how. This project was built with
   an AI coding assistant (Claude Code); check your course's policy on disclosing AI use and say
   what you directed, what you checked, and what you decided.
7. **Next time.** What would you add or do differently with more time?

## What actually happened (facts to draw on)

- **Brief.** The project started from a written brief (`CLAUDE.md`): an interactive, source-cited
  simulation of a Delphic consultation in five stations, with pixel-art visuals, hosted on GitHub
  Pages, using Herodotus, Plutarch and Pausanias.
- **Source checking.** Every quotation was compared word for word with the published translations
  (Perseus Digital Library texts). That check found details worth knowing:
  - Most of the famous Plutarch lines are spoken by a character, Theon, not by Plutarch himself.
  - In Plutarch's story of the frenzied Pythia, she "lived on for a few days". She does not die on
    the spot, as the story is usually retold.
  - The "wooden wall" oracle was interpreted in Athens, not at Delphi.
  - Strabo and Pausanias disagree about where the omphalos stood.
  - The evidence for washing at the Castalian spring is about temple staff, not visitors.
- **First version (7 December 2026).** The first version had era, petitioner and verse/prose
  toggles, Roman-era scenarios (including Nero), a journey log and a screenshot mode.
- **Feedback and revision.** That version was too cluttered, and the Roman material was outside
  what the course covered. The site was rebuilt around:
  - one research question and one argument, stated up front;
  - three Herodotus stories (Athens, Croesus, Glaucus);
  - one closely read passage per station, with numbered annotations;
  - a closing "My answer" page that states the position and how the evidence supports it.
- **Second revision (9 December 2026): making the game readable.** The simplified version still
  felt unclear: the map did not say what it showed, there were three numbering systems and four
  ways to navigate, and the "action" button did nothing visible on the reading side. It was
  redesigned so that:
  - a card on the left always says who you are and what you are asking;
  - the map labels each stop with the same Roman numeral and name used everywhere else, draws your
    route, and has a plain-English caption underneath;
  - every stop has the same rhythm: do one thing, watch it on the map, then read the passage;
  - stop V leaves Delphi: the answer is interpreted at home (the Athenian assembly, Sardis, Sparta),
    which is where Herodotus places it, and your choice is drawn in the scene;
  - Greek terms are defined on hover, and the map admits it shows Delphi around 480 BCE (so for
    Croesus some buildings, such as the Athenian treasury, are later than his visit).
- **Second revision, part 2: an outside review.** A fresh read-through (designer and classicist
  lenses) caught claims the sources did not support, which were corrected:
  - "images rather than instructions" overstated the argument: the quoted answers also give plain
    orders ("I bid you depart", "withdraw from the foe"). The argument now says the answers mixed
    plain advice with one phrase open to reading.
  - Plutarch's victim test mentions a libation and trembling, not a goat sprinkled with cold water;
    and it is a source from c. 100 CE applied to much earlier stories, which the site now says.
  - The Theban treasury (after 371 BCE) is later than all three stories; it is now labelled as later.
  - Herodotus says Croesus's lion is "now" in the Corinthian treasury, not that he saw it; and the
    reading of the "wooden wall" as ships was not first Themistocles's (Hdt. 7.142–143).
  - Glaucus's stop V became a prediction ("what happens to his family?"), because he had already
    begged pardon at Delphi and both old choices led to the same ending.
- **Publishing.** The site is public at https://bshihab.github.io/vapa-final-project/ and the code
  is at https://github.com/bshihab/vapa-final-project.
