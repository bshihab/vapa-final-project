/*
 * content.js — stations, variables, and consultation scenarios.
 *
 * Inline markers of the form [[source-id]] become clickable citation badges.
 * Rules this file follows (see CLAUDE.md):
 *   - Greek names only; no Roman equivalents.
 *   - No "the Greeks believed": every claim is tied to a named author and date.
 *   - Nothing is presented as an ancient text unless it is quoted in sources.js.
 *     Where the sources are silent, the UI says so.
 */
window.DELPHI = window.DELPHI || {};

DELPHI.ERAS = {
  archaic: {
    label: 'Archaic–Classical',
    range: 'c. 550–480 BCE',
    short: 'Herodotus\'s Delphi',
    blurb: 'The consultations Herodotus narrates, from Croesus (before c. 546 BCE) to the Athenian envoys of 480 BCE. The temple burnt in 548/7 BCE and was rebuilt over the following decades.',
    sources: ['paus-10.5.9', 'hdt-5.62']
  },
  roman: {
    label: 'Roman Imperial',
    range: '1st–2nd c. CE',
    short: 'Plutarch\'s and Pausanias\'s Delphi',
    blurb: 'Delphi as Plutarch (a priest there c. 100 CE) and the traveller Pausanias (2nd c. CE) describe it: one Pythia, plain prose answers, and a sanctuary being restored. Nero\'s consultation (66–67 CE, reported by Suetonius) also falls here.',
    sources: ['anseni-792f', 'def-414b', 'pyth-409a']
  }
};

DELPHI.PETITIONERS = {
  polis: {
    label: 'Polis envoy',
    detail: 'Official envoys (theopropoi) sent by a city-state',
    sprite: 'polis'
  },
  royal: {
    label: 'Royal envoy',
    detail: 'Envoys of a king or emperor',
    sprite: 'royal'
  },
  private: {
    label: 'Private individual',
    detail: 'A citizen asking on their own account',
    sprite: 'private'
  }
};

DELPHI.MODES = {
  verse: { label: 'Ambiguous verse', detail: 'Hexameter, riddling, and open to interpretation' },
  prose: { label: 'Plain prose', detail: 'Direct, everyday language, as Plutarch\'s speakers describe' }
};

/* ───────────────────────────── Stations ───────────────────────────── */
DELPHI.STATIONS = [
  {
    id: 'spring',
    num: 1,
    name: 'Castalian Spring',
    pixel: 'I. CASTALIA',
    phase: 'Purification',
    badges: ['paus-10.8.9', 'eur-ion-91'],
    lead: 'Petitioners reached Delphi up a steep road under the cliffs of Parnassus [[paus-10.5.5]]. Before entering the sanctuary they passed the spring Castalia, which Pausanias (2nd c. CE) places “on the right of the way” from the gymnasium, “sweet to drink and pleasant to bathe in” [[paus-10.8.9]].',
    sections: [
      {
        h: 'What the sources actually say',
        p: 'Euripides\' <i>Ion</i> (late 5th c. BCE) has the young temple servant order the Delphian staff to bathe in Castalia before they “enter the shrine” [[eur-ion-91]]. In the passages used here, neither Herodotus nor Pausanias describes visiting petitioners washing at the spring. Modern reconstructions often show visitors purifying themselves at Castalia, but that extends evidence about temple personnel to petitioners. The simulation includes the step and labels it an inference.'
      },
      {
        h: 'Why purification matters to the argument',
        p: 'Even this first step is about who is fit to approach the god, and the sanctuary itself sets the terms. The same concern returns at the altar, where a sacrifice must pass a test before the Pythia is allowed to prophesy [[def-435c]].'
      }
    ],
    era: {
      archaic: 'Evidence for this period comes from drama: Euripides\' Ion stages the temple at dawn, with the priestess already “on the holy tripod” [[eur-ion-91]].',
      roman: 'Pausanias saw the spring as a working water source on the approach road [[paus-10.8.9]]. His Delphi section opens by admitting that “many and different are the stories told” about the oracle [[paus-10.5.5]].'
    },
    pet: {
      polis: 'A city sent official envoys to ask on its behalf: Herodotus\'s Athenians “had sent messages to Delphi asking that an oracle be given them” [[hdt-7.140]].',
      royal: {
        archaic: 'Croesus\'s Lydian envoys had to time their arrival exactly: the test question was to be asked on the hundredth day after leaving Sardis [[hdt-1.47]].',
        roman: 'Suetonius records that Nero consulted the oracle, but says nothing of how he or his party arrived [[suet-ner-40]].'
      },
      private: 'A private petitioner asked on their own account; Station III shows how the order of consultation was decided [[aesch-eum-29]].'
    },
    action: { label: 'Wash at the spring', done: 'Washed at Castalia. This step is inferred from evidence about the temple staff (Eur. Ion 91–97).' }
  },
  {
    id: 'way',
    num: 2,
    name: 'Sacred Way & Treasuries',
    pixel: 'II. SACRED WAY',
    phase: 'Civic display',
    badges: ['paus-10.9.1', 'paus-10.11.5', 'pyth-395a'],
    lead: 'Inside the enclosure the path climbs a slope crowded with dedications: “Passages run through it, close to one another” [[paus-10.9.1]]. Petitioners walked past monuments that cities and rulers had paid for, many of them celebrating victories over other Greeks.',
    sections: [
      {
        h: 'Monuments as political speech',
        p: 'The Athenian treasury was built, Pausanias reports, from the spoils of Marathon [[paus-10.11.5]]. Near it Sparta set up its admirals, including Lysander “crowned by Poseidon,” paid for with spoils taken from Athens [[paus-10.9.7]]. Athens, for its part, built a portico to display ship figure-heads and bronze shields taken from Peloponnesian enemies [[paus-10.11.6]]. Its date is debated. By Pausanias\'s day an Athenian envoy walked through his city\'s rivalries before he reached the temple.'
      },
      {
        h: 'One treasury across six centuries',
        p: 'The Corinthian treasury shows how the sanctuary changed. Herodotus saw Croesus\'s gold lion there, damaged in the temple fire [[hdt-1.50]]. Pausanias says the Lydian gold “used to be” stored there [[paus-10.13.5]]. By Plutarch\'s time a bronze palm-tree was its only remaining offering [[pyth-399f]], and the building had been renamed from the tyrant Cypselus to the city of Corinth [[pyth-400d]]. Scott (2014) traces changes like these across the sanctuary\'s whole history.'
      },
      {
        h: 'The walk as a guided tour',
        p: 'Plutarch\'s dialogue on the oracles is staged on this walk. Professional guides recite the inscriptions and ignore requests to cut it short [[pyth-395a]], and the visitors argue about the bronze “sea-captains” as they go [[pyth-394e]]. By c. 100 CE the Sacred Way was partly a museum.'
      }
    ],
    era: {
      archaic: 'In 480 BCE the Spartan admirals\' monument (after 405 BCE) does not yet exist. The 480 BCE scene also leaves out the Athenian portico, whose date is debated. The Corinthian treasury holds Croesus\'s fire-damaged gold lion [[hdt-1.50]]. His bowls, which once flanked the temple door, were moved around the time of the fire: the gold one to the Clazomenians\' treasury, the silver one to a corner of the forecourt [[hdt-1.51]].',
      roman: 'Statues of “generals and kings” stand beside a golden statue of Phryne, which Crates called “a trophy to the licentiousness of the Greeks” [[pyth-400f]].'
    },
    pet: {
      polis: 'Your city\'s monuments, and its rivals\', line the route [[paus-10.9.7]].',
      royal: {
        archaic: 'Croesus\'s generosity bought the Lydians the right of first consultation and other privileges [[hdt-1.54]].',
        roman: 'Rulers\' gifts still fill the sanctuary: Theon speaks of “votive offerings and gifts from barbarians and Greeks” [[pyth-409a]].'
      },
      private: 'Individuals dedicated here too: the guide shows where the courtesan Rhodopis\'s iron spits once stood [[pyth-400f]].'
    },
    action: { label: 'Inspect the monuments', done: 'Walked the Sacred Way past the treasuries (Paus. 10.9–10.13).' },
    monuments: [
      { id: 'athenian', label: 'Athenian Treasury', from: -490, source: 'paus-10.11.5' },
      { id: 'corinthian', label: 'Corinthian Treasury', from: -650, source: 'paus-10.13.5' },
      { id: 'navarchs', label: 'Spartan Admirals', from: -405, source: 'paus-10.9.7' },
      { id: 'stoa', label: 'Athenian Portico', from: -470, source: 'paus-10.11.6', note: 'date debated; left out of the 480 BCE scene' },
      { id: 'sibyl', label: 'Sibyl\'s Rock', from: -1000, source: 'paus-10.12.1' }
    ]
  },
  {
    id: 'pronaos',
    num: 3,
    name: 'Temple Forecourt & Pronaos',
    pixel: 'III. PRONAOS',
    phase: 'Sacrifice & admission',
    badges: ['paus-10.24.1', 'def-435c', 'eur-ion-226'],
    lead: 'In the fore-temple (pronaos), according to Pausanias, are written “maxims useful for the life of men,” including “Know thyself” and “Nothing in excess” [[paus-10.24.1]]. Before anyone could ask a question, three things had to happen here: a fee, a sacrifice that passed a test, and a decision about who went first.',
    sections: [
      {
        h: 'One maxim, three translations',
        p: 'The Greek <span class="greek">ΜΗΔΕΝ ΑΓΑΝ</span> (mēden agan) appears as “Nothing in excess” in Jones\'s Pausanias [[paus-10.24.1]], “Nothing overmuch” in Lamb\'s Plato [[plato-prt-343]], and “Avoid extremes” in Babbitt\'s Plutarch [[pyth-408e]]. All three say the Seven Sages dedicated the maxims. Plutarch\'s speaker uses them to defend the short, plain oracles of his own day.'
      },
      {
        h: 'Step 1: the offering',
        p: 'In Euripides\' Ion, visitors who have offered “a sacrificial cake before the shrine” may approach the altar, but no one may enter the inner sanctuary without sacrificing sheep [[eur-ion-226]]. The cake is the <i>pelanos</i>.'
      },
      {
        h: 'Step 2: the test sacrifice',
        p: 'Plutarch\'s speakers say the oracle gave no responses unless the victim trembled “from the hoofjoints up” when the libation was poured over it; otherwise “they do not even bring in the prophetic priestess” [[def-435c]]. The animal was a goat, tested with cold water [[def-437b]]. Diodorus links the preference for goats to an origin legend [[diod-16.26]].'
      },
      {
        h: 'Step 3: who goes first',
        p: 'Aeschylus\'s Pythia tells Greek visitors to “enter, in turn, by lot, as is the custom” [[aesch-eum-29]]. Priority could also be granted: the Delphians gave Croesus and all Lydians “the right of first consulting the oracle” (promanteia) [[hdt-1.54]]. Access depended on status and on gifts already given.'
      }
    ],
    era: {
      archaic: 'The temple in front of you was rebuilt after the fire of 548/7 BCE [[paus-10.5.9]]. The Athenian Alcmeonidae, contracted to build it, gave it a front of Parian marble instead of the agreed tufa [[hdt-5.62]]. Croesus\'s gold and silver bowls flanked the entrance of the earlier temple until around the time of that fire [[hdt-1.51]].',
      roman: 'This is a later temple: archaeologists date its rebuilding to the 4th century BCE, after the earlier one was destroyed in 373 BCE, probably by a rockfall set off by an earthquake. Inside are an altar of Poseidon, the Fates, the hearth where Neoptolemus was killed, and Pindar\'s iron chair [[paus-10.24.4]]. In busier times two priestesses served in turn with a third in reserve, but “to-day there is one priestess” [[def-414b]].'
    },
    pet: {
      polis: {
        archaic: 'A city\'s envoys take their turn by lot unless their city holds a grant of priority [[aesch-eum-29]] [[hdt-1.54]].',
        roman: 'Aeschylus\'s Pythia describes entry by lot [[aesch-eum-29]]. The sources used here do not say whether that custom still held c. 100 CE.'
      },
      royal: {
        archaic: 'As a Lydian envoy you hold promanteia and go to the head of the line [[hdt-1.54]].',
        roman: 'Herodotus shows that priority could be granted to generous foreign rulers [[hdt-1.54]]. These sources do not say how an emperor\'s consultation was arranged.'
      },
      private: {
        archaic: 'You take your turn by lot [[aesch-eum-29]].',
        roman: 'Aeschylus\'s Pythia describes entry by lot [[aesch-eum-29]]. The sources used here do not say whether that custom still held c. 100 CE.'
      }
    },
    action: { label: 'Offer the cake and sprinkle the goat', done: 'Offered the pelanos; the goat trembled at the cold water, so the consultation may proceed (Plut. De def. or. 435b–c).' }
  },
  {
    id: 'adyton',
    num: 4,
    name: 'Inner Adyton',
    pixel: 'IV. ADYTON',
    phase: 'Consultation',
    badges: ['paus-10.24.5', 'strabo-9.3.5', 'pyth-397c'],
    lead: '“Into the innermost part of the temple there pass but few,” writes Pausanias, and that is all he says of it beyond a golden statue of Apollo [[paus-10.24.5]]. Our picture of the adyton is assembled from authors who disagree, and the simulation shows where.',
    sections: [
      {
        h: 'Where the petitioner sits',
        p: 'In Herodotus, the Athenian envoys “sat down in the inner hall” [[hdt-7.140]] and Croesus\'s Lydians “entered the hall” [[hdt-1.47]]. Plutarch\'s speaker mentions “the room in which they seat those who would consult the god” [[def-437c]]. The cross-section therefore puts the petitioner in a separate room. Whether petitioners could see the Pythia is not stated in these sources.'
      },
      {
        h: 'The Pythia',
        p: 'Strabo (c. 1 CE) has her mount “a high tripod” over a narrow cave mouth [[strabo-9.3.5]]. Plutarch\'s speaker describes the Pythia of c. 100 CE as raised “in the home of poor peasants,” with no special learning [[pyth-405c]], burning “only laurel and barley meal” [[pyth-397a]]. Her age is disputed: Diodorus says a woman of fifty dressed as a maiden [[diod-16.26.6]]. Euripides places noble Delphians, chosen by lot, beside the tripod [[eur-ion-414]].'
      },
      {
        h: 'Whose voice is it?',
        p: 'Plutarch\'s speaker Theon answers directly: “the voice is not that of a god, nor the utterance of it, nor the diction, nor the metre, but all these are the woman\'s” [[pyth-397c]]. The god uses her soul as an instrument, and the message comes through “combined with much that is alien” [[pyth-404b]]. This is the dialogue\'s theory of divine and human mediation in a single sentence.'
      },
      {
        h: 'Vapour, breath, or water?',
        p: 'The ancient accounts disagree. Strabo reports “breath that inspires a divine frenzy” from a cave [[strabo-9.3.5]]; Pausanias reports vapour only as a shepherds\' tale [[paus-10.5.7]] and credits the spring Cassotis [[paus-10.24.7]]; Plutarch\'s Lamprias offers “the prophetic current and breath” as a hypothesis [[def-432d]]. Modern geologists have argued for and against intoxicating gases (de Boer et al. 2001; Etiope et al. 2006; Piccardi et al. 2008), and toxicologists have questioned the ethylene hypothesis (Foster and Lehoux 2007). The rising particles on screen show the ancient claim. They are not a verdict on it.'
      },
      {
        h: 'When it went wrong',
        p: 'Plutarch\'s Lamprias tells of a consultation forced after a failed sacrifice. The Pythia went down “unwillingly,” her voice was harsh, and she rushed shrieking for the exit. The delegation, the oracle-interpreter Nicander and the “holy men” fled; she “lived on for a few days” [[def-438a]]. The story shows priests, a prophet, and visitors all present.'
      }
    ],
    era: {
      archaic: 'Herodotus names the Pythia who answered Athens in 480 BCE: Aristonice [[hdt-7.140]]. He also reports a Pythia, Periallus, deposed after a Spartan king used a Delphian intermediary to persuade her to give the answer he wanted [[hdt-6.66]].',
      roman: 'Plutarch himself served as a priest at Delphi “for many Pythiads” [[anseni-792f]]. The dialogues present the oracle from the inside, through speakers he invented.'
    },
    pet: {
      polis: {
        archaic: 'The delegation waits together: Herodotus\'s Athenian envoys “sat down in the inner hall” [[hdt-7.140]].',
        roman: 'A delegation waits together; in Lamprias\'s story “the members of the deputation” fled together too [[def-438a]].'
      },
      royal: {
        archaic: 'The king is not here: his envoys carry the question in and the answer out [[hdt-1.47]].',
        roman: 'Suetonius gives only the answer Nero received, not the setting of the consultation [[suet-ner-40]].'
      },
      private: {
        archaic: 'You put the question yourself, as Glaucus did [[hdt-6.86c]].',
        roman: 'You put the question yourself, as the young priest of Heracles did [[pyth-403f]].'
      }
    },
    omphalosNote: 'Strabo describes a “navel” in the temple, draped with fillets and carrying two birds [[strabo-9.3.6]]. Pausanias lists a white-marble omphalos among the monuments outside [[paus-10.16.3]]. The simulation follows Strabo.',
    action: { label: 'Put your question', done: 'Put the question in the adyton.' }
  },
  {
    id: 'agora',
    num: 5,
    name: 'Interpretation & Departure',
    pixel: 'V. INTERPRETATION',
    phase: 'Meaning-making',
    badges: ['hdt-7.142', 'strabo-9.3.5', 'pyth-407d'],
    lead: 'The response left the temple as a text. Envoys wrote it down [[hdt-1.48]] [[hdt-7.142]] and carried it home, where its meaning was argued over. Interpretation was a separate stage of the process, and in the best-documented cases it decided the outcome.',
    sections: [
      {
        h: 'Who shaped the words?',
        p: 'Strabo says prose answers were “put into verse by poets who are in the service of the temple” [[strabo-9.3.5]]. Plutarch\'s Theon treats the poets at the shrine as an “oft-repeated tale” [[pyth-407b]] and explains past ambiguity as protection when “powerful States and kings and despots” were asking [[pyth-407d]]. Heraclitus\'s line sums up the design: the god “neither tells nor conceals, but indicates” [[pyth-404d]].'
      },
      {
        h: 'Human hands on the oracle',
        p: 'Herodotus reports two attempts to buy a response. Athenians said the Alcmeonidae bribed the Pythia [[hdt-5.63]], and the Spartan king Cleomenes had a Delphian persuade her, after which she was deposed [[hdt-6.66]]. Herodotus records both, and elsewhere he still tells Delphic responses that come true. In his account, human influence on the oracle and trust in it exist side by side.'
      },
      {
        h: 'Scholarly debate',
        p: 'Parke and Wormell (1956) collected the recorded responses in a second volume. Fontenrose (1978) catalogued them again and argued that the historically attested ones are mostly plain statements. In his account the famous riddling verse belongs mainly to legendary or quasi-historical stories. Maurizio (1995) reconsidered the Pythia\'s role through the anthropology of spirit possession and gave her a central part in producing the responses. Maurizio (1997) questions the line between “authentic” and “inauthentic” responses, treating oracles as oral performances reshaped as they were retold. Bowden (2005) studies how Athens built Delphic consultation into democratic decision-making, and Kindt (2016) reads oracle stories as narratives.'
      }
    ],
    era: {
      archaic: 'Verse and riddles dominate Herodotus\'s stories, and their meaning is fought over afterwards [[hdt-7.143]] [[hdt-1.91]].',
      roman: 'Theon says the god now speaks “as the laws talk to States” [[pyth-406e]]. Some verse still occurs [[pyth-403f]].'
    },
    pet: {
      polis: 'The text goes before the citizen body, where elders, professional oracle-readers and politicians compete over its meaning [[hdt-7.142]].',
      royal: {
        archaic: 'One reader decides: the king. If he misreads it, the oracle says the fault is his [[hdt-1.91]].',
        roman: 'One reader decides: Nero took “the seventy-third year” to mean his own age [[suet-ner-40]].'
      },
      private: {
        archaic: 'You interpret alone, and in Glaucus\'s story you are judged on your intention as well as your action [[hdt-6.86c]].',
        roman: 'You interpret alone. Theon presents the one-line verse answer as reassurance to a frightened young priest [[pyth-403f]].'
      }
    },
    action: { label: 'Interpret the response', done: 'Interpreted the response.' }
  }
];

/* ───────────────────────────── Scenarios ─────────────────────────────
 * status: 'attested'     = quoted from an ancient source
 *         'paraphrase'   = a modern paraphrase of an attested response (labelled)
 *         'silent'       = the sources used here record no response in this form
 */
DELPHI.SCENARIOS = {
  archaic: {
    polis: {
      title: 'Athens consults before Xerxes\' invasion',
      date: '480 BCE',
      who: 'Athenian envoys',
      question: 'Herodotus records no wording for the question: the Athenians “had sent messages to Delphi asking that an oracle be given them.”',
      questionSources: ['hdt-7.140'],
      verse: {
        status: 'attested',
        intro: 'The first response, delivered by the Pythia Aristonice:',
        sources: ['hdt-7.140'],
        second: {
          label: 'Return as suppliants and ask again',
          intro: 'Coached by the Delphian Timon, the envoys come back with suppliant boughs and refuse to leave. The second response:',
          sources: ['hdt-7.141a', 'hdt-7.141b']
        }
      },
      prose: {
        status: 'paraphrase',
        note: 'Herodotus gives both Athenian responses only in verse. No prose version survives. Plutarch\'s Theon says that answers to “powerful States and kings” were wrapped in ambiguity for a reason [[pyth-407d]].',
        paraphrase: 'Modern plain-language paraphrase (not an ancient text): Leave Attica, because the city will fall. Zeus will grant Athena a wall of wood as your stronghold. Do not wait for the Persian army. Salamis will see men die.',
        sources: ['hdt-7.141b']
      },
      interpret: {
        prompt: 'Back in Athens, the assembly debates: what is the “wooden wall”?',
        options: [
          { label: 'The old thorn hedge on the acropolis', result: 'This was the reading of “some of the elder men”. The readers of oracles also took “Divine Salamis” to predict defeat at sea, so they argued against fighting by sea at all.', sources: ['hdt-7.142'] },
          { label: 'The fleet of ships', result: 'This was Themistocles\'s reading. He argued that if Salamis meant Athenian deaths the god would have called it “cruel,” not “divine.” The Athenians judged him the better counsellor and prepared to fight by sea.', sources: ['hdt-7.143'] }
        ]
      }
    },
    royal: {
      title: 'Croesus of Lydia tests and then trusts Delphi',
      date: 'mid-6th c. BCE (before the fall of Sardis)',
      who: 'Lydian envoys of King Croesus',
      question: '“Croesus, king of Lydia and other nations … asks you whether he is to send an army against the Persians, and whether he is to add an army of allies.” First, though, the envoys ask a test question: what is Croesus doing at this moment?',
      questionSources: ['hdt-1.53', 'hdt-1.46', 'hdt-1.47', 'hdt-1.48'],
      verse: {
        status: 'attested',
        intro: 'Herodotus gives two of Delphi\'s answers to Croesus in hexameters: the test answer about the tortoise and lamb [[hdt-1.47]], and the later answer about how long his rule will last:',
        sources: ['hdt-1.55']
      },
      prose: {
        status: 'attested',
        intro: 'The answer to the war question, which Herodotus reports in indirect prose:',
        sources: ['hdt-1.53']
      },
      interpret: {
        prompt: 'You are Croesus. What do you do with “you will destroy a great empire”?',
        options: [
          { label: 'Invade Persia', result: 'Croesus attacks and loses his own kingdom. When he complains, the Pythia answers that he should have asked “whether the god spoke of Croesus\' or of Cyrus\' empire,” and Croesus admits “the sin was not the god\'s, but his.” The “mule” turns out to be Cyrus, born of a Median mother and a Persian father.', sources: ['hdt-1.91'] },
          { label: 'Send again: whose empire?', result: 'This is exactly the step the Pythia says Croesus failed to take: “he ought, if he had wanted to plan well, to have sent and asked.” Herodotus\'s story places the responsibility for interpretation on the petitioner.', sources: ['hdt-1.91'] }
        ]
      }
    },
    private: {
      title: 'Glaucus of Sparta asks whether he may break his oath',
      date: 'set “three generations” before Leutychides told it, early 5th c. BCE',
      who: 'Glaucus son of Epicydes',
      question: 'Glaucus asks “whether he should seize the money under oath”: a deposit left with him by a Milesian, now reclaimed by the man\'s sons.',
      questionSources: ['hdt-6.86c'],
      verse: {
        status: 'attested',
        intro: 'The Pythia “threatened him in these verses”:',
        sources: ['hdt-6.86c']
      },
      prose: {
        status: 'attested',
        note: 'When Glaucus begs pardon, the Pythia replies in plain words, reported indirectly: “to tempt the god and to do the deed had the same effect.” The full passage is below.',
        sources: ['hdt-6.86c']
      },
      interpret: {
        prompt: 'You are Glaucus. The oracle has warned you. What now?',
        options: [
          { label: 'Keep the money', result: 'The oracle\'s verdict comes first: asking the question was already the offence. Herodotus\'s narrator goes on to show where it led.', sources: ['hdt-6.86c', 'hdt-6.86d'] },
          { label: 'Return the money', result: 'Glaucus returns it, but too late: “there is today no descendant of Glaucus.” His intention to break the oath was enough. Leutychides tells the story at Athens as an argument for returning a trust.', sources: ['hdt-6.86d'] }
        ]
      }
    }
  },
  roman: {
    polis: {
      title: 'A city asks about its harvest',
      date: 'c. 100 CE',
      who: 'Civic envoys',
      question: 'Plutarch\'s Theon says that “the most important consultations on the part of States concern the yield from crops, the increase of herds, and public health.”',
      questionSources: ['pyth-408b'],
      verse: {
        status: 'silent',
        note: 'The sources used here quote no verse response to a city in this period. Theon calls putting such questions into verse the work of “an ambitious pedant embellishing an oracle” [[pyth-408b]]. Strabo, a century earlier, still says the temple\'s poets versified prose answers [[strabo-9.3.5]].',
        sources: ['pyth-408b']
      },
      prose: {
        status: 'silent',
        note: 'No individual civic response from this period is quoted in these sources. What Theon describes is the form: “a simple short answer” in everyday language, speaking “as the laws talk to States.” The simulation does not invent the wording.',
        sources: ['pyth-406e', 'pyth-408b']
      },
      interpret: {
        prompt: 'What does a plain answer leave to interpret?',
        options: [
          { label: 'Very little: act on it', result: 'This is Theon\'s view. Plain prose “makes no bend nor curve nor doubling nor equivocation, but is straight in relation to the truth.”', sources: ['pyth-408e'] },
          { label: 'The petitioner still decides', result: 'Even in Theon\'s account the oracle “indicates” rather than dictates: Heraclitus\'s formula still applies.', sources: ['pyth-404d'] }
        ]
      }
    },
    royal: {
      title: 'The emperor Nero consults Delphi',
      date: '66–67 CE (Nero\'s tour of Greece)',
      who: 'Nero',
      question: 'Suetonius does not record Nero\'s question, only the answer he received and how he read it.',
      questionSources: ['suet-ner-40'],
      verse: {
        status: 'silent',
        note: 'Suetonius reports Nero\'s response only in prose. The sources used here contain no verse response to a Roman emperor.',
        sources: ['suet-ner-40']
      },
      prose: {
        status: 'attested',
        intro: 'Nero is “told that he must look out for the seventy-third year”:',
        sources: ['suet-ner-40']
      },
      interpret: {
        prompt: 'You are Nero. What is “the seventy-third year”?',
        options: [
          { label: 'My own seventy-third year', result: 'This is Nero\'s reading. He assumed “he would die only at that period” and became confident of a long life. Suetonius adds that he was “taking no account of Galba\'s years.” His successor Galba died “in the seventy-third year of his age.”', sources: ['suet-ner-40', 'suet-galba-23'] },
          { label: 'Someone else\'s age', result: 'This is the reading Suetonius implies Nero missed: Galba\'s years. The pattern matches Croesus five centuries earlier: an answer with two possible referents, and a ruler who picks the one he wants.', sources: ['suet-ner-40', 'hdt-1.91'] }
        ]
      }
    },
    private: {
      title: 'A private question in Plutarch\'s Delphi',
      date: 'c. 100 CE',
      who: 'A private citizen',
      question: 'Theon lists the typical private questions: “if one ought to marry, or to start on a voyage, or to make a loan.”',
      questionSources: ['pyth-408b'],
      verse: {
        status: 'attested',
        intro: 'Verse was rare but not gone. Theon cites a recent case: a young priest of Heracles who broke his vow of chastity asked whether he could be forgiven, and received this one-line verse answer:',
        sources: ['pyth-403f']
      },
      prose: {
        status: 'silent',
        note: 'No private prose response from this period is quoted in these sources. Theon describes the expected form: commonplace questions that “call for a simple short answer.”',
        sources: ['pyth-408b']
      },
      interpret: {
        prompt: '“All things that must be doth the god condone.” Is the priest forgiven?',
        options: [
          { label: 'Yes: what was compelled is pardoned', result: 'Theon tells the story as proof that some oracles “even to-day come out in metre”. The line reassures the priest without saying his act was right.', sources: ['pyth-403f'] },
          { label: 'It depends on what “must be” means', result: 'The line still leaves that judgement to the petitioner, which is Heraclitus\'s point: the god “neither tells nor conceals, but indicates.”', sources: ['pyth-404d'] }
        ]
      }
    }
  }
};

/* Thesis / About text */
DELPHI.ABOUT = {
  thesis: 'In the sources this simulation uses, the Delphic oracle was not a booth that dispensed predictions. It was a process in stages. Purification and sacrifice decided whether a consultation could happen. The monuments on the Sacred Way placed every petitioner inside a network of rival cities and rulers. Status and gifts decided who went first. Speakers in Plutarch\'s dialogues explain the Pythia\'s words as human speech shaped by divine vision. And the meaning of a response was settled afterwards, by kings, assemblies and individuals who could misread it. Herodotus\'s Croesus does exactly that. Each station isolates one of these stages and tells you which author describes it, and when.',
  method: [
    'Every quotation is taken word for word from a public-domain translation (Godley, Babbitt, Jones, Strabo\'s Jones, Sherman, Coleridge, Smyth, Lamb, Rolfe). Each was checked against the Perseus Digital Library\'s TEI files or the LacusCurtius transcriptions.',
    'Plutarch\'s Stephanus page references were located in the Perseus Greek text, which carries the page markers.',
    'Plutarch\'s two Delphic works are dialogues. Quotations are credited to the speaker (Theon, Lamprias, Sarapion, Philinus), not to Plutarch in person. Plutarch speaks in his own voice only in the An seni passage.',
    'Where the sources record no response of a given kind, the simulation says so and does not invent one. The one modern paraphrase is labelled as such.',
    'Steps that are reconstructions are marked as inferences, such as petitioners washing at Castalia.'
  ],
  keys: [
    ['1–5', 'Jump to a station'],
    ['← →', 'Previous / next station'],
    ['E', 'Switch era'],
    ['P', 'Cycle petitioner type'],
    ['M', 'Switch verse / prose'],
    ['Space', 'Perform the station\'s action'],
    ['W', 'Works Cited'],
    ['L', 'Journey log'],
    ['Esc', 'Close a drawer or dialog']
  ]
};
