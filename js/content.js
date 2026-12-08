/*
 * content.js — the project's argument, the three consultation stories, the five
 * stations, and the closing answer.
 *
 * Inline markers of the form [[source-id]] become clickable citation badges.
 * Each station centres on ONE ancient passage, read closely: every `notes`
 * phrase must appear word for word in that passage (tools/check.mjs enforces it).
 *
 * Rules (see CLAUDE.md): Greek names only; no "the Greeks believed"; nothing is
 * presented as an ancient text unless it is quoted in sources.js.
 */
window.DELPHI = window.DELPHI || {};

/* ───────────────────────────── The project ───────────────────────────── */
DELPHI.PROJECT = {
  question: 'Was the oracle at Delphi a fortune-teller, or something more? And who really shaped its answers?',
  claim: 'Read closely, Herodotus\'s stories show the oracle as a process, not a fortune-teller. A visitor had to be purified, walk past the monuments of rival powers, and pass a sacrifice before asking anything. The god\'s answer came through a human woman, in images rather than instructions. Its meaning was decided afterwards by the people who received it.',
  intro: 'This project follows one visitor to Delphi, the most famous oracle in ancient Greece, through the five stages of a consultation. At each stage you read one passage from an ancient writer and look closely at what it says. Choose a story to follow:',
  how: 'Use the map or the Next button to move between stations. Click any § citation to read the full passage.'
};

/* ───────────────────────────── The three stories ───────────────────────────── */
DELPHI.STORIES = {
  athens: {
    label: 'Athens and the “wooden wall”',
    who: 'Athenian envoys',
    date: '480 BCE',
    sprite: 'polis',
    blurb: 'With the Persian army approaching, Athens sends envoys to ask what to do.',
    question: 'Herodotus does not record the Athenians\' exact question: they “had sent messages to Delphi asking that an oracle be given them” [[hdt-7.140]].',
    way: 'As an Athenian envoy you pass your own city\'s treasury, paid for by its victory over Persia at Marathon.',
    response: {
      first: 'hdt-7.140',
      firstNote: 'The first answer is terrifying. Coached by a Delphian, the envoys refuse to leave and come back as suppliants [[hdt-7.141a]]. They are given a second answer:',
      passage: 'hdt-7.141b',
      notes: [
        { phrase: 'a wood-built wall will by Zeus all-seeing be granted', note: 'The key image never says what the wall is. It could be a fence, a fortress or a fleet. The god gives an image, not an instruction.' },
        { phrase: 'Divine Salamis, you will bring death to women\'s sons', note: 'Whose sons? The line names a place and a slaughter but not a side. Everything depends on one adjective, “divine.”' },
        { phrase: 'Vainly does Pallas strive to appease great Zeus of Olympus', note: 'Even Athena, Athens\' own goddess, cannot change Zeus\'s will. The disaster is fixed; what is left open is how Athens responds.' }
      ]
    },
    interpret: {
      prompt: 'Back in Athens, the assembly argues: what is the “wooden wall”?',
      options: [
        { label: 'The old thorn hedge around the acropolis', result: 'This was the reading of “some of the elder men.” The professional readers of oracles also took “Divine Salamis” to predict an Athenian defeat at sea.', passage: 'hdt-7.142' },
        { label: 'The fleet of ships', result: 'This was Themistocles\'s reading, and the Athenians chose it. They fought at sea, at Salamis.', passage: 'hdt-7.143' }
      ],
      passage: 'hdt-7.143',
      notes: [
        { phrase: 'calling Salamis “cruel” rather than “divine”', note: 'Themistocles wins by close reading: if the deaths were Athenian, the god would have called Salamis “cruel.” One adjective decides the war plan.' },
        { phrase: 'the Athenians judged him to be a better counsellor than the readers of oracles', note: 'The citizens decide what the god meant, and they overrule the professional interpreters.' }
      ]
    }
  },
  croesus: {
    label: 'King Croesus of Lydia',
    who: 'Envoys of King Croesus',
    date: 'mid-6th century BCE',
    sprite: 'royal',
    blurb: 'A rich foreign king tests the oracles, then asks whether to go to war with Persia.',
    question: 'Croesus first tests Delphi by asking what he is doing at that moment, and Delphi gets it right [[hdt-1.47]]. Then his envoys ask “whether he is to send an army against the Persians” [[hdt-1.53]].',
    way: 'Croesus\'s gold is here: Herodotus saw his golden lion in the Corinthians\' treasury [[hdt-1.50]]. In return for his gifts, Delphi let Lydians consult first [[hdt-1.54]].',
    response: {
      passage: 'hdt-1.53',
      notes: [
        { phrase: 'he would destroy a great empire', note: 'The sentence never says whose empire. Croesus hears “Persia.” Nothing in the words rules out his own kingdom.' },
        { phrase: 'they advised him to discover the mightiest of the Greeks and make them his friends', note: 'The oracle also gives plain political advice. It is acting like a counsellor as well as a prophet.' },
        { phrase: 'Such was their inquiry', note: 'The question is quoted word for word, but Herodotus reports the answer in his own words, not in verse. The famous ambiguity is in the content, not in riddling poetry.' }
      ]
    },
    interpret: {
      prompt: 'You are Croesus. What do you do with “you will destroy a great empire”?',
      options: [
        { label: 'Invade Persia', result: 'Croesus attacks and loses his own kingdom to Cyrus. The great empire he destroys is his own.', passage: 'hdt-1.91' },
        { label: 'Send again and ask: whose empire?', result: 'This is exactly the step the Pythia later says Croesus failed to take.', passage: 'hdt-1.91' }
      ],
      passage: 'hdt-1.91',
      notes: [
        { phrase: 'he ought, if he had wanted to plan well, to have sent and asked whether the god spoke of Croesus\' or of Cyrus\' empire', note: 'The oracle puts the job of interpretation on the person who asked. The answer was true; the reading was wrong.' },
        { phrase: 'he confessed that the sin was not the god\'s, but his', note: 'Croesus himself accepts this. In Herodotus\'s story the oracle\'s authority survives the disaster.' }
      ]
    }
  },
  glaucus: {
    label: 'Glaucus of Sparta',
    who: 'Glaucus, a private citizen',
    date: 'a story told in the 490s BCE',
    sprite: 'private',
    blurb: 'A man famous for honesty asks whether he can lie under oath to keep money left in his care.',
    question: 'Glaucus asks “whether he should seize the money under oath.” A Milesian had left the money with him, and the man\'s sons have come to reclaim it [[hdt-6.86c]].',
    way: 'As a private person you have no monument here. The path belongs to cities and kings.',
    response: {
      passage: 'hdt-6.86c',
      notes: [
        { phrase: 'it is more profitable now\nTo prevail by your oath and seize the money', note: 'The answer opens by seeming to agree with him. For two lines it sounds like permission.' },
        { phrase: 'Oath has a son, nameless; he is without hands\nOr feet, but he pursues swiftly', note: 'Then the turn. The broken oath becomes a person, a hunter with no hands or feet who still catches the whole family.' },
        { phrase: 'to tempt the god and to do the deed had the same effect', note: 'The question itself was the crime. Asking the god whether you may do wrong already counts as doing it.' }
      ]
    },
    interpret: {
      prompt: 'You are Glaucus. The oracle has warned you. What now?',
      options: [
        { label: 'Keep the money', result: 'The oracle has already judged him: asking was enough.', passage: 'hdt-6.86d' },
        { label: 'Give the money back', result: 'Glaucus returns it, but too late.', passage: 'hdt-6.86d' }
      ],
      passage: 'hdt-6.86d',
      notes: [
        { phrase: 'there is today no descendant of Glaucus', note: 'His family dies out anyway. Intention is punished as if it were the act.' },
        { phrase: 'why I began to tell you this story', note: 'This is a Spartan king telling the story at Athens to win an argument. Oracles kept working as evidence long after they were given.' }
      ]
    }
  }
};

/* ───────────────────────────── The five stations ───────────────────────────── */
DELPHI.STATIONS = [
  {
    id: 'spring',
    num: 1,
    name: 'The Castalian Spring',
    pixel: 'I. THE SPRING',
    phase: 'Purification',
    frame: 'A visit began outside the sanctuary, at the spring Castalia. Pausanias, a Greek travel writer, places it “on the right of the way” to the sanctuary [[paus-10.8.9]]. Euripides\' play <i>Ion</i> opens at the temple at dawn:',
    passage: 'eur-ion-91',
    notes: [
      { phrase: 'there on the holy tripod sits the Delphian priestess', note: 'The whole day is organised around one woman, the Pythia, already in her seat.' },
      { phrase: 'Ye Delphians, votaries of Phoebus', note: 'Ion is talking to the temple\'s own servants, not to visitors. (“Phoebus” here is Apollo.)' },
      { phrase: 'when ye have bathed you in its waters pure, enter the shrine', note: 'Washing comes before entering: purity is the condition for crossing into the god\'s space.' }
    ],
    takeaway: 'Reaching the god starts with being made fit to approach. The play shows this for the temple staff; the map has the visitor wash too, which is my inference.',
    action: 'Wash at the spring',
    more: ['paus-10.8.9']
  },
  {
    id: 'way',
    num: 2,
    name: 'The Sacred Way',
    pixel: 'II. SACRED WAY',
    phase: 'Power on display',
    frame: 'Inside the sanctuary, the path climbs past “treasuries”: small buildings where cities stored their gifts to Apollo. Pausanias explains where two of them came from:',
    passage: 'paus-10.11.5',
    notes: [
      { phrase: 'a treasury built from the spoils of war', note: 'The gifts are trophies: wealth taken in war and given to the god.' },
      { phrase: 'the Athenian treasury from those taken from the army that landed with Datis at Marathon', note: 'Athens turned its victory over Persia (490 BCE) into a building on the road every visitor walked.' },
      { phrase: 'the Theban treasury was made from the spoils taken at the battle of Leuctra', note: 'Leuctra was a battle between Greeks: Thebes defeated Sparta there. Greek cities used Apollo\'s sanctuary to display victories over each other.' }
    ],
    takeaway: 'Before anyone asked a question, the path had already shown them who was powerful. The oracle sat inside a world of rival cities and rich kings.',
    storyKey: 'way',
    action: 'Look at the monuments',
    more: ['paus-10.9.1', 'hdt-1.50', 'hdt-1.54']
  },
  {
    id: 'pronaos',
    num: 3,
    name: 'The Temple Entrance',
    pixel: 'III. THE TEMPLE',
    phase: 'Before you ask',
    frame: 'At the temple, carved into the entrance porch, were the oracle\'s most famous words. Pausanias:',
    passage: 'paus-10.24.1',
    notes: [
      { phrase: 'maxims useful for the life of men', note: 'Pausanias reads them as practical advice for humans, carved where every visitor stopped before meeting the god.' },
      { phrase: '“Know thyself,” and “Nothing in excess.”', note: 'Read against Herodotus, these are exactly what his visitors fail at: Croesus misjudges his own position, and Glaucus tests how much he can get away with.' },
      { phrase: 'came to Delphi and dedicated to Apollo', note: 'The maxims are themselves offerings: wise men\'s gifts, set up like the cities\' treasuries.' }
    ],
    steps: [
      'A sacrificial cake had to be offered before the altar, and a sheep before entering the inner temple [[eur-ion-226]].',
      'A goat was sprinkled with cold water. Unless it trembled all over, “they do not even bring in the prophetic priestess” [[def-435c]].',
      'Visitors went in “in turn, by lot, as is the custom” [[aesch-eum-29]], unless they had bought the right to go first, as Croesus did [[hdt-1.54]].'
    ],
    takeaway: 'The temple greets you with advice about human limits, and a ritual test, before it gives you any answer.',
    action: 'Offer the sacrifice',
    more: ['plato-prt-343', 'paus-10.5.9']
  },
  {
    id: 'adyton',
    num: 4,
    name: 'The Adyton',
    pixel: 'IV. THE ADYTON',
    phase: 'The answer',
    frame: 'The adyton was the innermost room of the temple: “into the innermost part of the temple there pass but few” [[paus-10.24.5]]. Herodotus\'s Athenian envoys “sat down in the inner hall” to wait [[hdt-7.140]]. The Pythia sat on a tall bronze tripod [[strabo-9.3.5]].',
    passage: 'story',
    takeaway: 'Whose words are these? Plutarch, a Greek writer who served as a priest at Delphi [[anseni-792f]], has a speaker in one of his dialogues put it plainly: “the voice is not that of a god, nor the utterance of it, nor the diction, nor the metre, but all these are the woman\'s” [[pyth-397c]]. The god gives a sign; a human voice gives it words.',
    action: 'Put the question',
    more: ['strabo-9.3.5', 'strabo-9.3.6', 'pyth-405c', 'pyth-397c']
  },
  {
    id: 'agora',
    num: 5,
    name: 'Interpretation',
    pixel: 'V. INTERPRETATION',
    phase: 'What did it mean?',
    frame: 'The answer left the temple as a text. Envoys wrote it down [[hdt-7.142]] and carried it home, where people argued over what it meant.',
    passage: 'interpret',
    takeaway: 'The early philosopher Heraclitus said it best: the god at Delphi “neither tells nor conceals, but indicates” [[pyth-404d]]. The oracle gave a sign. The people who received it decided what it meant, and they carried the consequences.',
    action: null,
    more: ['pyth-404d', 'hdt-5.63', 'hdt-6.66']
  }
];

/* ───────────────────────────── The answer ───────────────────────────── */
DELPHI.ANSWER = {
  title: 'My answer',
  paragraphs: [
    'So, was the Delphic oracle a fortune-teller? Not in the sources. Reading Herodotus\'s consultation stories closely, together with Pausanias\'s and Plutarch\'s descriptions of the sanctuary, the oracle looks like a process with five stages. People shaped every one of them.'
  ],
  stages: [
    ['Purification', 'Purity decided who could approach the god at all.', 'eur-ion-91'],
    ['Power on display', 'The path placed every visitor among the trophies of rival cities and kings.', 'paus-10.11.5'],
    ['Before you ask', 'The temple warned about human limits, and a sacrifice had to pass a test before any answer was given.', 'paus-10.24.1'],
    ['The answer', 'The answer came through a woman\'s voice, in images rather than instructions.', 'pyth-397c'],
    ['What did it mean?', 'Its meaning was settled afterwards, by the people who received it.', 'hdt-7.143']
  ],
  conclusion: 'In these stories the god gives the sign, and people shape nearly everything around it: who gets access, the setting, the words, and above all the meaning. Herodotus\'s best stories are about reading. Themistocles\' close reading of one adjective sends Athens to fight at sea, and Croesus loses his kingdom by not asking a second question. The oracle was less a fortune-teller than a test of interpretation.',
  scholars: 'Modern scholars have argued over the same questions. Parke and Wormell (1956) and Fontenrose (1978) collected the recorded responses. Fontenrose argued that the historically reliable ones are mostly plain statements, and that the famous riddles belong mainly to legend. Maurizio (1995) gives the Pythia herself the central role in producing the answers, and Maurizio (1997) treats oracles as oral performances, reshaped each time they were retold. Bowden (2005) shows how Athens built consultations into its democratic decision-making, Kindt (2016) reads oracle stories as stories, and Scott (2014) tells the sanctuary\'s whole history. Whether gases from the rock affected the Pythia is still disputed (de Boer et al. 2001; Etiope et al. 2006; Piccardi et al. 2008; Foster and Lehoux 2007).',
  how: 'I read the consultation stories in Herodotus (Books 1, 6 and 7) closely, then checked each stage of a visit against what Pausanias and Plutarch say about the sanctuary, and against Euripides\' <i>Ion</i>. Every quotation is copied word for word from a published translation and checked against the original source text.',
  limits: 'Herodotus wrote stories, not records, and Plutarch and Pausanias wrote centuries after these events. Where the sources are silent the site says so. One step, the visitor washing at the spring, is my own inference and is labelled that way.'
};

/* Reflection: written by the student. It appears on the site only once `text` is filled in.
   Prompts and build notes: docs/REFLECTION-NOTES.md */
DELPHI.REFLECTION = {
  title: 'How I made this',
  text: []   // add paragraphs as strings, in your own words
};
