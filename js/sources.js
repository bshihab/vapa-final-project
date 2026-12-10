/*
 * sources.js — every primary-source passage the simulation quotes.
 *
 * Each quotation was checked word for word against the public-domain
 * translations in the Perseus Digital Library's canonical-greekLit TEI files
 * (github.com/PerseusDL/canonical-greekLit).
 * Stephanus pages for Plutarch were located in the Perseus Greek text, which
 * carries the page markers. See docs/SOURCES.md for the verification log.
 *
 * Fields:
 *   cite     short badge text, standard Classics abbreviation
 *   author   ancient author;  work: title;  date: date of the author
 *   speaker  who says it, when the work is a dialogue or a speech-within-a-story
 *   bib      key into DELPHI.BIBLIOGRAPHY (the translation quoted)
 *   quote    verbatim translation ("/" is never used; verse keeps its line breaks)
 *   context  one or two sentences on where the passage sits and how to read it
 *   url      where to read the passage online (optional; the app never needs it)
 */
window.DELPHI = window.DELPHI || {};

(function () {
  const scaife = (urn) => 'https://scaife.perseus.org/reader/' + urn + '/';
  const HDT = (ref) => scaife('urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:' + ref);
  const PAUS = (ref) => scaife('urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:' + ref);
  const PYTH = (ch) => scaife('urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:' + ch);
  const DEF = (ch) => scaife('urn:cts:greekLit:tlg0007.tlg092.perseus-eng3:' + ch);
  const STRABO = (ref) => scaife('urn:cts:greekLit:tlg0099.tlg001.perseus-eng3:' + ref);

  DELPHI.SOURCES = {
    /* ───────────────────────── Herodotus ───────────────────────── */
    'hdt-1.47': {
      cite: 'Hdt. 1.47', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley', verse: true,
      quote: '[T]hey were to keep track of the time from the day they left Sardis, and on the hundredth day inquire of the oracles what Croesus, king of Lydia, son of Alyattes, was doing then; then they were to write down whatever the oracles answered and bring the reports back to him. […] But at Delphi, no sooner had the Lydians entered the hall to inquire of the god and asked the question with which they were entrusted, than the Pythian priestess uttered the following hexameter verses:\n\n“I know the number of the grains of sand and the extent of the sea,\nAnd understand the mute and hear the voiceless.\nThe smell has come to my senses of a strong-shelled tortoise\nBoiling in a cauldron together with a lamb\'s flesh,\nUnder which is bronze and over which is bronze.”',
      context: 'The test question. The Lydian envoys enter “the hall” and the answer comes before they finish asking; Herodotus gives it as hexameter verse.',
      url: HDT('1.47')
    },
    'hdt-1.50': {
      cite: 'Hdt. 1.50.3', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley',
      quote: 'He also had a figure of a lion made of refined gold, weighing ten talents. When the temple of Delphi was burnt, this lion fell from the ingots which were the base on which it stood; and now it is in the treasury of the Corinthians, but weighs only six talents and a half, for the fire melted away three and a half talents.',
      context: 'One of Croesus\'s offerings. It first stood in the temple; after the fire, Herodotus says it was “now” in the Corinthian treasury on the Sacred Way.',
      url: HDT('1.50')
    },
    'hdt-1.51': {
      cite: 'Hdt. 1.51.1–2', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley',
      quote: 'When these offerings were ready, Croesus sent them to Delphi, with other gifts besides: namely, two very large bowls, one of gold and one of silver. The golden bowl stood to the right, the silver to the left of the temple entrance. These too were removed about the time of the temple\'s burning, and now the golden bowl […] is in the treasury of the Clazomenians, and the silver bowl at the corner of the forecourt of the temple.',
      context: 'A foreign king\'s gifts framed the very door a petitioner walked through.',
      url: HDT('1.51')
    },
    'hdt-1.53': {
      cite: 'Hdt. 1.53.2–3', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley',
      quote: '“Croesus, king of Lydia and other nations, believing that here are the only true places of divination among men, endows you with such gifts as your wisdom deserves. And now he asks you whether he is to send an army against the Persians, and whether he is to add an army of allies.” Such was their inquiry; and the judgment given to Croesus by each of the two oracles was the same: namely, that if he should send an army against the Persians he would destroy a great empire. And they advised him to discover the mightiest of the Greeks and make them his friends.',
      context: 'Herodotus reports this famous answer in indirect prose, not in verse. “Each of the two oracles” means Delphi and Amphiaraus.',
      url: HDT('1.53')
    },
    'hdt-1.54': {
      cite: 'Hdt. 1.54.2', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley',
      quote: 'The Delphians, in return, gave Croesus and all Lydians the right of first consulting the oracle, exemption from all charges, the chief seats at festivals, and perpetual right of Delphian citizenship to whoever should wish it.',
      context: '“The right of first consulting” translates promanteia: generous donors could be moved to the head of the queue.',
      url: HDT('1.54')
    },
    'hdt-1.91': {
      cite: 'Hdt. 1.91', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley',
      quote: '“No one may escape his lot, not even a god. […] But as to the oracle that was given to him, Croesus is wrong to complain concerning it. For Loxias declared to him that if he led an army against the Persians, he would destroy a great empire. Therefore he ought, if he had wanted to plan well, to have sent and asked whether the god spoke of Croesus\' or of Cyrus\' empire. But he did not understood what was spoken, or make further inquiry: for which now let him blame himself. […] For that mule was in fact Cyrus, who was the son of two parents not of the same people […]” This was the answer of the priestess to the Lydians. They carried it to Sardis and told Croesus, and when he heard it, he confessed that the sin was not the god\'s, but his.',
      context: 'After Croesus falls to Cyrus, the Pythia answers his complaint in prose and puts the failure on the interpreter. (“understood” is the Perseus text\'s spelling, kept as printed.)',
      url: HDT('1.91')
    },
    'hdt-5.63': {
      cite: 'Hdt. 5.63.1', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley',
      quote: 'These men, as the Athenians say, established themselves at Delphi and bribed the Pythian priestess to bid any Spartans who should come to inquire of her on a private or a public account to set Athens free.',
      context: 'Herodotus reports the bribery as what “the Athenians say”: a claim about human influence on the responses, attributed, not endorsed.',
      url: HDT('5.63')
    },
    'hdt-6.66': {
      cite: 'Hdt. 6.66.2–3', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley',
      quote: 'At Cleomenes\' instigation this was revealed to the Pythia. He had won over a man of great influence among the Delphians, Cobon son of Aristophantus, and Cobon persuaded the priestess, Periallus, to say what Cleomenes wanted her to. When the ambassadors asked if Demaratus was the son of Ariston, the Pythia gave judgment that he was not. All this came to light later; Cobon was exiled from Delphi, and Periallus was deposed from her position.',
      context: 'A manipulated response, and the sanctuary\'s own correction of it: the Pythia is removed from office.',
      url: HDT('6.66')
    },
    'hdt-6.86c': {
      cite: 'Hdt. 6.86γ', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley', verse: true,
      speaker: 'The Spartan king Leutychides, telling a story at Athens',
      quote: 'Glaucus journeyed to Delphi to question the oracle. When he asked the oracle whether he should seize the money under oath, the Pythian priestess threatened him in these verses:\n\nGlaucus son of Epicydes, it is more profitable now\nTo prevail by your oath and seize the money.\nSwear, for death awaits even the man who swears true.\nBut Oath has a son, nameless; he is without hands\nOr feet, but he pursues swiftly, until he catches\nAnd destroys all the family and the entire house.\nThe line of a man who swears true is better later on.\n\nWhen Glaucus heard this, he entreated the god to pardon him for what he had said. The priestess answered that to tempt the god and to do the deed had the same effect.',
      context: 'A private consultation, set “three generations” before Leutychides told it. Perseus numbers this section 6.86C; printed editions often use 6.86γ.',
      url: HDT('6.86C')
    },
    'hdt-6.86d': {
      cite: 'Hdt. 6.86δ', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley',
      speaker: 'Leutychides',
      quote: 'So Glaucus summoned the Milesian strangers and gave them back their money. But hear now, Athenians, why I began to tell you this story: there is today no descendant of Glaucus, nor any household that bears Glaucus\' name; he has been utterly rooted out of Sparta.',
      context: 'The story is told as a moral argument in a diplomatic dispute, which is itself a use of an oracle.',
      url: HDT('6.86D')
    },
    'hdt-7.140': {
      cite: 'Hdt. 7.140', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley', verse: true,
      quote: 'The Athenians had sent messages to Delphi asking that an oracle be given them, and when they had performed all due rites at the temple and sat down in the inner hall, the priestess, whose name was Aristonice, gave them this answer:\n\nWretches, why do you linger here? Rather flee from your houses and city,\nFlee to the ends of the earth from the circle embattled of Athens!\nThe head will not remain in its place, nor in the body,\nNor the feet beneath, nor the hands, nor the parts between;\nBut all is ruined, for fire and the headlong god of war speeding in a Syrian chariot will bring you low.\n[…]\nTherefore I bid you depart from the sanctuary.\nHave courage to lighten your evil.',
      context: 'Athens, 480 BCE, with Xerxes\' army approaching. The envoys perform rites, then sit in the inner hall. The Pythia is named: Aristonice.',
      url: HDT('7.140')
    },
    'hdt-7.141a': {
      cite: 'Hdt. 7.141.1–2', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley',
      quote: 'Then Timon son of Androbulus, as notable a man as any Delphian, advised them to take boughs of supplication and in the guise of suppliants, approach the oracle a second time. The Athenians did exactly this; “Lord,” they said, “regard mercifully these suppliant boughs which we bring to you, and give us some better answer concerning our country. Otherwise we will not depart from your temple, but remain here until we die.”',
      context: 'A Delphian insider coaches the envoys, and the petitioners refuse the first answer. The consultation is negotiated, not just received.',
      url: HDT('7.141')
    },
    'hdt-7.141b': {
      cite: 'Hdt. 7.141.3–4', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley', verse: true,
      quote: 'Vainly does Pallas strive to appease great Zeus of Olympus;\nWords of entreaty are vain, and so too cunning counsels of wisdom.\nNevertheless I will speak to you again of strength adamantine.\nAll will be taken and lost that the sacred border of Cecrops\nHolds in keeping today, and the dales divine of Cithaeron;\nYet a wood-built wall will by Zeus all-seeing be granted\nTo the Trito-born, a stronghold for you and your children.\nAwait not the host of horse and foot coming from Asia,\nNor be still, but turn your back and withdraw from the foe.\nTruly a day will come when you will meet him face to face.\nDivine Salamis, you will bring death to women\'s sons\nWhen the corn is scattered, or the harvest gathered in.',
      context: 'The second response: the “wooden wall” oracle. Pallas and the “Trito-born” are Athena.',
      url: HDT('7.141')
    },
    'hdt-7.142': {
      cite: 'Hdt. 7.142', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley',
      quote: 'This answer seemed to be and really was more merciful than the first, and the envoys, writing it down, departed for Athens. When the messengers had left Delphi and laid the oracle before the people, there was much inquiry concerning its meaning […]. Some of the elder men said that the gods answer signified that the acropolis should be saved, for in old time the acropolis of Athens had been fenced by a thorn hedge, which, by their interpretation, was the wooden wall. But others supposed that the god was referring to their ships […]. These verses confounded the opinion of those who said that their ships were the wooden wall, for the readers of oracles took the verses to mean that they should offer battle by sea near Salamis and be there overthrown.',
      context: 'The interpretation happens in Athens, before the assembly, not at Delphi. (“gods answer” is printed without an apostrophe in the Perseus text.)',
      url: HDT('7.142')
    },
    'hdt-7.143': {
      cite: 'Hdt. 7.143', author: 'Herodotus', work: 'Histories', date: '5th c. BCE', bib: 'godley',
      quote: 'Now there was a certain Athenian, by name and title Themistocles son of Neocles, who had lately risen to be among their chief men. He claimed that the readers of oracles had incorrectly interpreted the whole of the oracle and reasoned that if the verse really pertained to the Athenians, it would have been formulated in less mild language, calling Salamis “cruel” rather than “divine” seeing that its inhabitants were to perish. Correctly understood, the gods\' oracle was spoken not of the Athenians but of their enemies, and his advice was that they should believe their ships to be the wooden wall and so make ready to fight by sea. […] the Athenians judged him to be a better counsellor than the readers of oracles […]',
      context: 'A politician out-reads the professional “readers of oracles” (chresmologoi) by arguing from a single adjective.',
      url: HDT('7.143')
    },

    /* ─────────────── Plutarch, De Pythiae oraculis (Babbitt) ─────────────── */
    'pyth-397a': {
      cite: 'Plut. De Pyth. or. 397a', author: 'Plutarch', work: 'De Pythiae oraculis', date: 'c. 100 CE', bib: 'babbitt-v',
      speaker: 'Sarapion, a speaker in the dialogue',
      quote: 'Before long we shall be finding fault with the prophetic priestess because she does not speak in purer tones than Glaucê, who sings to the lyre, and because she is not perfumed and clad in purple when she goes down into the inner shrine, and does not burn upon the altar cassia or ladanum or frankincense, but only laurel and barley meal.',
      context: 'An incidental detail: the Pythia goes down into the inner shrine, and only laurel and barley meal are burnt there.',
      url: PYTH('6')
    },
    'pyth-397c': {
      cite: 'Plut. De Pyth. or. 397c', author: 'Plutarch', work: 'De Pythiae oraculis', date: 'c. 100 CE', bib: 'babbitt-v',
      speaker: 'Theon, a speaker in the dialogue',
      quote: 'As a matter of fact, the voice is not that of a god, nor the utterance of it, nor the diction, nor the metre, but all these are the woman\'s; he puts into her mind only the visions, and creates a light in her soul in regard to the future; for inspiration is precisely this.',
      context: 'The core of this dialogue\'s theory of inspiration: Apollo supplies the vision, and the Pythia supplies every word.',
      url: PYTH('7')
    },
    'pyth-404d': {
      cite: 'Plut. De Pyth. or. 404d–e', author: 'Plutarch', work: 'De Pythiae oraculis', date: 'c. 100 CE', bib: 'babbitt-v',
      speaker: 'Theon, a speaker in the dialogue',
      quote: 'I imagine that you are familiar with the saying found in Heracleitus to the effect that the Lord whose prophetic shrine is at Delphi neither tells nor conceals, but indicates. Add to these words, which are so well said, the thought that the god of this place employs the prophetic priestess for men\'s ears just as the sun employs the moon for men\'s eyes.',
      context: 'Heraclitus\'s fragment (c. 500 BCE), preserved here: the oracle “indicates” and leaves the meaning to the hearer. (Babbitt prints “Heraeleitus”, an obvious misprint for Heracleitus, corrected here.)',
      url: PYTH('21')
    },
    'pyth-405c': {
      cite: 'Plut. De Pyth. or. 405c–d', author: 'Plutarch', work: 'De Pythiae oraculis', date: 'c. 100 CE', bib: 'babbitt-v',
      speaker: 'Theon, a speaker in the dialogue',
      quote: 'Even so the maiden who now serves the god here was born of as lawful and honourable wedlock as anyone, and her life has been in all respects proper; but, having been brought up in the home of poor peasants, she brings nothing with her as the result of technical skill or of any other expertness or faculty, as she goes down into the shrine.',
      context: 'The Pythia of c. 100 CE: a Delphian woman from a poor farming family, chosen for her blameless life rather than any learning.',
      url: PYTH('22')
    },

    /* ─────────────── Plutarch, De defectu oraculorum (Babbitt) ─────────────── */
    'def-432d': {
      cite: 'Plut. De def. or. 432d–e', author: 'Plutarch', work: 'De defectu oraculorum', date: 'c. 100 CE', bib: 'babbitt-v',
      speaker: 'Lamprias, a speaker in the dialogue',
      quote: 'But the prophetic current and breath is most divine and holy, whether it issue by itself through the air or come in the company of running waters; for when it is instilled into the body, it creates in souls an unaccustomed and unusual temperament, the peculiarity of which it is hard to describe with exactness […]',
      context: 'The “breath” (pneuma) theory, offered as one speaker\'s hypothesis in a philosophical dialogue.',
      url: DEF('40')
    },
    'def-435c': {
      cite: 'Plut. De def. or. 435b–c', author: 'Plutarch', work: 'De defectu oraculorum', date: 'c. 100 CE', bib: 'babbitt-v',
      speaker: 'A speaker in the dialogue',
      quote: '[…] the significance of the libations poured over the victims and the refusal to give responses unless the whole victim from the hoofjoints up is seized with a trembling and quivering, as the libation is poured over it? Shaking the head is not enough, as in other sacrifices, but the tossing and quivering must extend to all parts of the animal alike accompanied by a tremulous sound; and unless this takes place they say that the oracle is not functioning, and do not even bring in the prophetic priestess.',
      context: 'The preliminary sacrifice decided whether a consultation could happen at all.',
      url: DEF('46')
    },
    'def-437c': {
      cite: 'Plut. De def. or. 437c', author: 'Plutarch', work: 'De defectu oraculorum', date: 'c. 100 CE', bib: 'babbitt-v',
      speaker: 'Lamprias, a speaker in the dialogue',
      quote: 'It is a fact that the room in which they seat those who would consult the god is filled, not frequently or with any regularity, but as it may chance from time to time, with a delightful fragrance coming on a current of air which bears it towards the worshippers, as if its source were in the holy of holies […]',
      context: 'Petitioners are seated in a separate room. The speaker cites as witnesses “many foreigners and all the officials and servants at the shrine.”',
      url: DEF('50')
    },
    'def-438a': {
      cite: 'Plut. De def. or. 438a–c', author: 'Plutarch', work: 'De defectu oraculorum', date: 'c. 100 CE', bib: 'babbitt-v',
      speaker: 'Lamprias, a speaker in the dialogue',
      quote: 'She went down into the oracle unwillingly, they say, and halfheartedly; and at her first responses it was at once plain from the harshness of her voice that she was not responding properly; she was like a labouring ship and was filled with a mighty and baleful spirit. Finally she became hysterical and with a frightful shriek rushed towards the exit and threw herself down, with the result that not only the members of the deputation fled, but also the oracle-interpreter Nicander and those holy men that were present. However, after a little, they went in and took her up, still conscious; and she lived on for a few days.',
      context: 'The priests had pressed on although the victim had not trembled properly. The popular retelling has her die on the spot, but here she “lived on for a few days.” An “oracle-interpreter” (prophetes) and “holy men” were present.',
      url: DEF('51')
    },

    /* ─────────────── Plutarch, An seni respublica gerenda sit (Fowler) ─────────────── */
    'anseni-792f': {
      cite: 'Plut. An seni 792f', author: 'Plutarch', work: 'An seni respublica gerenda sit (Whether an Old Man Should Engage in Public Affairs)', date: 'c. 100 CE', bib: 'fowler-x',
      quote: 'Now surely you know that I have been serving the Pythian Apollo for many Pythiads, but you would not say: Plutarch, you have done enough sacrificing, marching in processions, and dancing in choruses, and now that you are older it is time to put off the garland and to desert the oracle on account of your age.',
      context: 'Plutarch in his own voice: he held a priesthood at Delphi for many four-year Pythian cycles.',
      url: scaife('urn:cts:greekLit:tlg0007.tlg117.perseus-eng3:17')
    },

    /* ───────────────────────── Pausanias ───────────────────────── */
    'paus-10.5.9': {
      cite: 'Paus. 10.5.9–13', author: 'Pausanias', work: 'Description of Greece', date: '2nd c. CE', bib: 'jones-paus',
      quote: 'They say that the most ancient temple of Apollo was made of laurel, the branches of which were brought from the laurel in Tempe. […] The fourth temple was made by Trophonius and Agamedes; the tradition is that it was made of stone. It was burnt down in the archonship of Erxicleides at Athens, in the first year of the fifty-eighth Olympiad, when Diognetus of Crotona was victorious. The modern temple was built for the god by the Amphictyons from the sacred treasures, and the architect was one Spintharus of Corinth.',
      context: 'The archon year Pausanias gives corresponds to 548/7 BCE. In between come temples of beeswax and feathers, then of bronze.',
      url: PAUS('10.5.9')
    },
    'paus-10.8.9': {
      cite: 'Paus. 10.8.9', author: 'Pausanias', work: 'Description of Greece', date: '2nd c. CE', bib: 'jones-paus',
      quote: 'Ascending from the gymnasium along the way to the sanctuary you reach, on the right of the way, the water of Castalia, which is sweet to drink and pleasant to bathe in. Some say that the spring was named after a native woman, others after a man called Castalius.',
      context: 'Pausanias places the spring on the approach road, below and outside the sacred enclosure.',
      url: PAUS('10.8.9')
    },
    'paus-10.9.1': {
      cite: 'Paus. 10.9.1', author: 'Pausanias', work: 'Description of Greece', date: '2nd c. CE', bib: 'jones-paus',
      quote: 'The city of Delphi, both the sacred enclosure of Apollo and the city generally, lies altogether on sloping ground. The enclosure is very large, and is on the highest part of the city. Passages run through it, close to one another. I will mention which of the votive offerings seemed to me most worthy of notice.',
      context: 'Pausanias selects the offerings he describes: his tour, like the simulation\'s, is a curated one.',
      url: PAUS('10.9.1')
    },
    'paus-10.9.7': {
      cite: 'Paus. 10.9.7', author: 'Pausanias', work: 'Description of Greece', date: '2nd c. CE', bib: 'jones-paus',
      quote: 'Opposite these are offerings of the Lacedaemonians from spoils of the Athenians: the Dioscuri, Zeus, Apollo, Artemis, and beside these Poseidon, Lysander, son of Aristocritus, represented as being crowned by Poseidon, Agias, soothsayer to Lysander on the occasion of his victory, and Hermon, who steered his flag-ship.',
      context: 'The Spartan monument for the defeat of Athens at Aegospotami (405 BCE), set up on the route every Athenian envoy walked.',
      url: PAUS('10.9.7')
    },
    'paus-10.11.5': {
      cite: 'Paus. 10.11.5', author: 'Pausanias', work: 'Description of Greece', date: '2nd c. CE', bib: 'jones-paus',
      quote: 'The Thebans have a treasury built from the spoils of war, and so have the Athenians. […] the Theban treasury was made from the spoils taken at the battle of Leuctra, and the Athenian treasury from those taken from the army that landed with Datis at Marathon.',
      context: 'Pausanias\'s account of the Athenian treasury\'s origin. Its exact construction date is debated by archaeologists; this is what he reports.',
      url: PAUS('10.11.5')
    },
    'paus-10.11.6': {
      cite: 'Paus. 10.11.6', author: 'Pausanias', work: 'Description of Greece', date: '2nd c. CE', bib: 'jones-paus',
      quote: 'The Athenians also built a portico out of the spoils they took in their war against the Peloponnesians and their Greek allies. There are also dedicated the figure-heads of ships and bronze shields.',
      context: 'Greek cities used Apollo\'s sanctuary to display victories over other Greek cities.',
      url: PAUS('10.11.6')
    },
    'paus-10.12.1': {
      cite: 'Paus. 10.12.1', author: 'Pausanias', work: 'Description of Greece', date: '2nd c. CE', bib: 'jones-paus',
      quote: 'There is a rock rising up above the ground. On it, say the Delphians, there stood and chanted the oracles a woman, by name Herophile and surnamed Sibyl.',
      context: 'Delphi also had a second prophetic tradition, the Sibyl, who was distinct from the Pythia.',
      url: PAUS('10.12.1')
    },
    'paus-10.13.5': {
      cite: 'Paus. 10.13.5', author: 'Pausanias', work: 'Description of Greece', date: '2nd c. CE', bib: 'jones-paus',
      quote: 'The Dorians of Corinth too built a treasury, where used to be stored the gold from Lydia.',
      context: '“Used to be”: by Pausanias\'s day the Lydian gold that Herodotus places there was gone.',
      url: PAUS('10.13.5')
    },
    'paus-10.24.1': {
      cite: 'Paus. 10.24.1', author: 'Pausanias', work: 'Description of Greece', date: '2nd c. CE', bib: 'jones-paus',
      quote: 'In the fore-temple at Delphi are written maxims useful for the life of men, inscribed by those whom the Greeks say were sages. […] These sages, then, came to Delphi and dedicated to Apollo the celebrated maxims, “Know thyself,” and “Nothing in excess.”',
      context: 'The fore-temple is the pronaos. Pausanias names seven sages and swaps Myson of Chenae for Periander, following Plato.',
      url: PAUS('10.24.1')
    },
    'paus-10.24.5': {
      cite: 'Paus. 10.24.5', author: 'Pausanias', work: 'Description of Greece', date: '2nd c. CE', bib: 'jones-paus',
      quote: 'Into the innermost part of the temple there pass but few, but there is dedicated in it another image of Apollo, made of gold.',
      context: 'Pausanias did not describe the adyton from the inside, or chose not to.',
      url: PAUS('10.24.5')
    },

    /* ───────────────────────── Strabo ───────────────────────── */
    'strabo-9.3.5': {
      cite: 'Strabo 9.3.5', author: 'Strabo', work: 'Geography', date: 'late 1st c. BCE – early 1st c. CE', bib: 'jones-strabo', speaker: null,
      quote: 'They say that the seat of the oracle is a cave that is hollowed out deep down in the earth, with a rather narrow mouth, from which arises breath that inspires a divine frenzy; and that over the mouth is placed a high tripod, mounting which the Pythian priestess receives the breath and then utters oracles in both verse and prose, though the latter too are put into verse by poets who are in the service of the temple.',
      context: 'The classic “chasm, vapour, tripod” account, reported as what “they say.” Strabo also has temple poets versifying prose answers.',
      url: STRABO('9.3.5')
    },
    'strabo-9.3.6': {
      cite: 'Strabo 9.3.6', author: 'Strabo', work: 'Geography', date: 'late 1st c. BCE – early 1st c. CE', bib: 'jones-strabo',
      quote: '[I]t was also believed to be in the center of the inhabited world, and people called it the navel of the earth, in addition fabricating a myth, which is told by Pindar, that the two eagles (some say crows) which had been set free by Zeus met there, one coming from the west and the other from the east. There is also a kind of navel to be seen in the temple; it is draped with fillets, and on it are the two likenesses of the birds of the myth.',
      context: 'Strabo puts an omphalos inside the temple, with woollen fillets and two birds. The simulation follows him here.',
      url: STRABO('9.3.6')
    },

    /* ───────────────────────── Drama and philosophy ───────────────────────── */
    'eur-ion-91': {
      cite: 'Eur. Ion 91–97', author: 'Euripides', work: 'Ion', date: 'late 5th c. BCE', bib: 'coleridge-eur',
      speaker: 'Ion, the young temple servant',
      quote: '[…] there on the holy tripod sits the Delphian priestess, chanting to the ears of Hellas in numbers loud, whate\'er Apollo doth proclaim. Ye Delphians, votaries of Phoebus, away! to Castalia\'s gushing fount as silver clear, and, when ye have bathed you in its waters pure, enter the shrine […]',
      context: 'A tragedy, not a temple manual. Ion orders the Delphian temple staff, not visiting petitioners, to bathe at Castalia.',
      url: scaife('urn:cts:greekLit:tlg0006.tlg010.perseus-eng2:82')
    },
    'eur-ion-226': {
      cite: 'Eur. Ion 226–229', author: 'Euripides', work: 'Ion', date: 'late 5th c. BCE', bib: 'coleridge-eur',
      speaker: 'Ion, to the chorus of visiting Athenian women',
      quote: 'If ye have offered a sacrificial cake before the shrine and have aught ye wish to ask Phoebus, approach the altar; but enter not the inmost sanctuary, save ye have sacrificed sheep.',
      context: 'The cake is the pelanos. Entry to the inner temple is conditional on sacrifice.',
      url: scaife('urn:cts:greekLit:tlg0006.tlg010.perseus-eng2:226')
    },
    'eur-ion-414': {
      cite: 'Eur. Ion 414–416', author: 'Euripides', work: 'Ion', date: 'late 5th c. BCE', bib: 'coleridge-eur',
      speaker: 'Ion, answering the Athenian king Xuthus',
      quote: 'I serve outside the shrine, others within, who stand near the tripod, even the noblest of the Delphians chosen by lot, sir stranger.',
      context: 'Euripides puts Delphian nobles, chosen by lot, beside the tripod during a consultation.',
      url: scaife('urn:cts:greekLit:tlg0006.tlg010.perseus-eng2:414')
    },
    'aesch-eum-29': {
      cite: 'Aesch. Eum. 29–33', author: 'Aeschylus', work: 'Eumenides', date: '458 BCE', bib: 'smyth-aesch',
      speaker: 'The Pythia, in the play\'s prologue',
      quote: '[…] and then I take my seat as prophetess upon my throne. And may they allow me now to have the best fortune, far better than on my previous entrances. And if there are any from among the Hellenes here, let them enter, in turn, by lot, as is the custom. For I prophesy as the god leads.',
      context: 'A dramatic Pythia describing the order of consultation: by lot, “as is the custom.”',
      url: scaife('urn:cts:greekLit:tlg0085.tlg007.perseus-eng2:1')
    },
    'plato-prt-343': {
      cite: 'Pl. Prt. 343a–b', author: 'Plato', work: 'Protagoras', date: '4th c. BCE', bib: 'lamb-plato',
      speaker: 'Socrates',
      quote: 'Such men were Thales of Miletus, Pittacus of Mytilene, Bias of Priene, Solon of our city, Cleobulus of Lindus, Myson of Chen, and, last of the traditional seven, Chilon of Sparta. […] they assembled together and dedicated these as the first-fruits of their lore to Apollo in his Delphic temple, inscribing there those maxims which are on every tongue—Know thyself and Nothing overmuch.',
      context: 'Plato\'s account of the maxims, about five centuries before Pausanias\'s. Lamb translates the second maxim “Nothing overmuch”; Jones\'s Pausanias has “Nothing in excess.”',
      url: scaife('urn:cts:greekLit:tlg0059.tlg022.perseus-eng2:343')
    },
  };

  /* Full bibliographic entries. Classics abbreviations follow the
     Oxford Classical Dictionary (4th ed.) list where it has one. */
  DELPHI.BIBLIOGRAPHY = {
    'godley': {
      group: 'ancient', tr: 'A. D. Godley', abbr: 'Hdt.',
      html: 'Herodotus. <i>The Persian Wars</i>. Translated by A. D. Godley. 4 vols. Loeb Classical Library 117–120. Cambridge, MA: Harvard University Press; London: William Heinemann, 1920–1925. (Book 7 is in vol. 3, LCL 119, 1922.) Quoted from the Perseus Digital Library text.'
    },
    'babbitt-v': {
      group: 'ancient', tr: 'F. C. Babbitt', abbr: 'Plut. De Pyth. or.; Plut. De def. or.',
      html: 'Plutarch. <i>Moralia</i>, vol. 5: <i>Isis and Osiris. The E at Delphi. The Oracles at Delphi No Longer Given in Verse. The Obsolescence of Oracles</i>. Translated by Frank Cole Babbitt. Loeb Classical Library 306. Cambridge, MA: Harvard University Press; London: William Heinemann, 1936. Quoted from the Perseus Digital Library text; Stephanus pages located in the Perseus Greek text.'
    },
    'fowler-x': {
      group: 'ancient', tr: 'H. N. Fowler', abbr: 'Plut. An seni',
      html: 'Plutarch. <i>Moralia</i>, vol. 10. Translated by Harold North Fowler. Loeb Classical Library. Cambridge, MA: Harvard University Press; London: William Heinemann, 1936. (<i>An seni respublica gerenda sit</i>.) Quoted from the Perseus Digital Library text.'
    },
    'jones-paus': {
      group: 'ancient', tr: 'W. H. S. Jones', abbr: 'Paus.',
      html: 'Pausanias. <i>Description of Greece</i>. Translated by W. H. S. Jones and H. A. Ormerod. 4 vols. Loeb Classical Library. Cambridge, MA: Harvard University Press; London: William Heinemann, 1918–1935. (Book 10 is in vol. 4, LCL 297, 1935, translated by W. H. S. Jones.) Quoted from the Perseus Digital Library text.'
    },
    'jones-strabo': {
      group: 'ancient', tr: 'H. L. Jones', abbr: 'Strabo',
      html: 'Strabo. <i>The Geography of Strabo</i>. Translated by Horace Leonard Jones. 8 vols. Loeb Classical Library. Cambridge, MA: Harvard University Press; London: William Heinemann, 1917–1932. (Books 8–9 are in vol. 4, LCL 196, 1927.) Quoted from the Perseus Digital Library text.'
    },
    'coleridge-eur': {
      group: 'ancient', tr: 'E. P. Coleridge', abbr: 'Eur. Ion',
      html: 'Euripides. <i>Ion</i>. In <i>The Plays of Euripides</i>, translated by Edward P. Coleridge, vol. 1. London: George Bell and Sons, 1906. Quoted from the Perseus Digital Library text; line numbers follow the Greek.'
    },
    'smyth-aesch': {
      group: 'ancient', tr: 'H. W. Smyth', abbr: 'Aesch. Eum.',
      html: 'Aeschylus. <i>Eumenides</i>. In <i>Aeschylus</i>, translated by Herbert Weir Smyth, vol. 2. Loeb Classical Library. London: William Heinemann; New York: G. P. Putnam\'s Sons, 1926. Quoted from the Perseus Digital Library text.'
    },
    'lamb-plato': {
      group: 'ancient', tr: 'W. R. M. Lamb', abbr: 'Pl. Prt.',
      html: 'Plato. <i>Protagoras</i>. In <i>Plato in Twelve Volumes</i>, vol. 2, translated by W. R. M. Lamb. Loeb Classical Library. Cambridge, MA: Harvard University Press; London: William Heinemann, 1924. Quoted from the Perseus Digital Library text.'
    },

    /* Modern scholarship (details confirmed against publisher, Crossref, or library records) */
    'bowden-2005': {
      group: 'modern',
      html: 'Bowden, Hugh. <i>Classical Athens and the Delphic Oracle: Divination and Democracy</i>. Cambridge: Cambridge University Press, 2005.'
    },
    'deboer-2001': {
      group: 'modern',
      html: 'de Boer, J. Z., J. R. Hale, and J. Chanton. “New Evidence for the Geological Origins of the Ancient Delphic Oracle (Greece).” <i>Geology</i> 29, no. 8 (2001): 707–10. https://doi.org/10.1130/0091-7613(2001)029&lt;0707:NEFTGO&gt;2.0.CO;2'
    },
    'etiope-2006': {
      group: 'modern',
      html: 'Etiope, G., G. Papatheodorou, D. Christodoulou, M. Geraga, and P. Favali. “The Geological Links of the Ancient Delphic Oracle (Greece): A Reappraisal of Natural Gas Occurrence and Origin.” <i>Geology</i> 34, no. 10 (2006): 821–24. https://doi.org/10.1130/G22824.1'
    },
    'fontenrose-1978': {
      group: 'modern',
      html: 'Fontenrose, Joseph. <i>The Delphic Oracle: Its Responses and Operations with a Catalogue of Responses</i>. Berkeley: University of California Press, 1978.'
    },
    'foster-2007': {
      group: 'modern',
      html: 'Foster, J., and D. Lehoux. “The Delphic Oracle and the Ethylene-Intoxication Hypothesis.” <i>Clinical Toxicology</i> 45, no. 1 (2007): 85–89. https://doi.org/10.1080/15563650601120800'
    },
    'kindt-2016': {
      group: 'modern',
      html: 'Kindt, Julia. <i>Revisiting Delphi: Religion and Storytelling in Ancient Greece</i>. Cambridge: Cambridge University Press, 2016. https://doi.org/10.1017/CBO9781316585047'
    },
    'maurizio-1995': {
      group: 'modern',
      html: 'Maurizio, Lisa. “Anthropology and Spirit Possession: A Reconsideration of the Pythia\'s Role at Delphi.” <i>Journal of Hellenic Studies</i> 115 (1995): 69–86. https://doi.org/10.2307/631644'
    },
    'maurizio-1997': {
      group: 'modern',
      html: 'Maurizio, Lisa. “Delphic Oracles as Oral Performances: Authenticity and Historical Evidence.” <i>Classical Antiquity</i> 16, no. 2 (1997): 308–34. https://doi.org/10.2307/25011067'
    },
    'parke-wormell-1956': {
      group: 'modern',
      html: 'Parke, H. W., and D. E. W. Wormell. <i>The Delphic Oracle</i>. 2 vols. Vol. 1, <i>The History</i>; vol. 2, <i>The Oracular Responses</i>. Oxford: Blackwell, 1956.'
    },
    'piccardi-2008': {
      group: 'modern',
      html: 'Piccardi, Luigi, Cassandra Monti, Orlando Vaselli, Franco Tassi, Kalliopi Gaki-Papanastassiou, and Dimitris Papanastassiou. “Scent of a Myth: Tectonics, Geochemistry and Geomythology at Delphi (Greece).” <i>Journal of the Geological Society</i> 165, no. 1 (2008): 5–18. https://doi.org/10.1144/0016-76492007-055'
    },
    'scott-2014': {
      group: 'modern',
      html: 'Scott, Michael. <i>Delphi: A History of the Center of the Ancient World</i>. Princeton: Princeton University Press, 2014.'
    },
    'ocd-delphic-oracle': {
      group: 'modern',
      html: 'Sourvinou-Inwood, Christiane, and Michael C. Scott (rev.). “Delphic Oracle.” In <i>The Oxford Classical Dictionary</i>, online ed. Oxford: Oxford University Press. Published online 30 July 2015; revised 26 October 2017. https://doi.org/10.1093/acrefore/9780199381135.013.2080'
    },

    /* Digital resources */
    'perseus': {
      group: 'digital',
      html: 'Perseus Digital Library, ed. Gregory R. Crane. Tufts University. Texts consulted in the canonical-greekLit TEI repository, https://github.com/PerseusDL/canonical-greekLit, and readable at https://scaife.perseus.org.'
    },
    'ocd-abbr': {
      group: 'digital',
      html: 'Hornblower, Simon, Antony Spawforth, and Esther Eidinow, eds. <i>The Oxford Classical Dictionary</i>. 4th ed. Oxford: Oxford University Press, 2012. (Abbreviations list, used for citation forms.)'
    }
  };
})();
