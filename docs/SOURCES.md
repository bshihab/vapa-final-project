# Sources and verification log

How the site's citations were checked, what was corrected, and what was left out. The passage
table at the bottom is generated from `js/sources.js` (`npm run docs`), so it always matches the
site.

## How every quotation was verified

1. **Texts.** Every quotation is copied from a public-domain translation: Godley's Herodotus,
   Babbitt's and Fowler's Plutarch, W. H. S. Jones's Pausanias, H. L. Jones's Strabo, Coleridge's
   Euripides, Smyth's Aeschylus, and Lamb's Plato.
2. **Source files.** The Perseus Digital Library's TEI files
   (`github.com/PerseusDL/canonical-greekLit`).
3. **Word-for-word check.** `npm run verify-quotes` downloads those files and confirms that every
   fragment of every quotation occurs in the source. Last run: **41 passages, 54 fragments,
   0 failures.** Editorial brackets mark every change: `[…]` for omissions, and `[T]he` for a
   changed capital letter.
4. **Close-reading highlights.** `npm run build` checks that every highlighted phrase occurs word
   for word in the passage it annotates.
5. **Stephanus pages for Plutarch.** The English files have chapter numbers only. Each page
   reference (e.g. 397c) was found by locating the passage in the Perseus Greek text, which
   carries the page markers.
6. **Modern works.** Each was confirmed against a publisher page, Crossref (DOI), a library
   catalogue, or a review in *Classical Review* or *JHS*.

## Corrections to the Perseus transcriptions (applied on the site)

| Passage | Perseus text | Printed on the site |
|---|---|---|
| Plut. De Pyth. or. 404d | "Heraeleitus" | "Heracleitus" |

Two oddities are kept exactly as printed and flagged in the passage notes: Hdt. 1.91 "he did not
understood" and Hdt. 7.142 "the gods answer".

## What the research changed

- **Plutarch's dialogues have speakers.** The line "the voice is not that of a god…" (397c) is
  spoken by **Theon**, a character in *De Pythiae oraculis*, and the site says so. Plutarch speaks
  in his own voice in *An seni* 792f, where he says he served Apollo "for many Pythiads."
- **The Heraclitus fragment** ("neither tells nor conceals, but indicates") begins on Stephanus
  page 404d and runs onto 404e; it is cited as 404d–e.
- **The "wooden wall" debate** (Hdt. 7.142–143) happened **in Athens**, not at Delphi.
- **Castalia.** The evidence (Eur. Ion 94–97) is about the temple staff washing there. A visitor
  washing is an inference, and the site labels it so.
- **The omphalos.** Strabo 9.3.6 puts one inside the temple, while Pausanias lists one outside. The
  adyton picture follows Strabo.

## Scope

The site centres on Herodotus's consultation stories (Books 1, 6, 7). Plutarch and Pausanias,
Greek writers of the 1st–2nd centuries CE, are used only for what they say about the sanctuary
itself. An earlier version also had Roman-era scenarios (including Nero, from Suetonius); these
were removed because they fall outside the course.

## Modern works cited

Bowden 2005; de Boer, Hale and Chanton 2001; Etiope et al. 2006; Fontenrose 1978; Foster and
Lehoux 2007; Kindt 2016; Maurizio 1995, 1997; Parke and Wormell 1956; Piccardi et al. 2008;
Scott 2014. Full entries are in the site's **Sources & Works Cited** view.

<!-- generated: passage table (npm run docs) -->

| Passage | Author | Translator | Opens with | Online |
|---|---|---|---|---|
| Hdt. 1.47 | Herodotus | A. D. Godley | [T]hey were to keep track of the time from the day they left Sardis, and on the hundredth … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.47/) |
| Hdt. 1.50.3 | Herodotus | A. D. Godley | He also had a figure of a lion made of refined gold, weighing ten talents. When the temple… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.50/) |
| Hdt. 1.51.1–2 | Herodotus | A. D. Godley | When these offerings were ready, Croesus sent them to Delphi, with other gifts besides: na… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.51/) |
| Hdt. 1.53.2–3 | Herodotus | A. D. Godley | “Croesus, king of Lydia and other nations, believing that here are the only true places of… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.53/) |
| Hdt. 1.54.2 | Herodotus | A. D. Godley | The Delphians, in return, gave Croesus and all Lydians the right of first consulting the o… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.54/) |
| Hdt. 1.91 | Herodotus | A. D. Godley | “No one may escape his lot, not even a god. […] But as to the oracle that was given to him… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.91/) |
| Hdt. 5.63.1 | Herodotus | A. D. Godley | These men, as the Athenians say, established themselves at Delphi and bribed the Pythian p… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:5.63/) |
| Hdt. 6.66.2–3 | Herodotus | A. D. Godley | At Cleomenes' instigation this was revealed to the Pythia. He had won over a man of great … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:6.66/) |
| Hdt. 6.86γ | Herodotus (speaker: The Spartan king Leutychides, telling a story at Athens) | A. D. Godley | Glaucus journeyed to Delphi to question the oracle. When he asked the oracle whether he sh… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:6.86C/) |
| Hdt. 6.86δ | Herodotus (speaker: Leutychides) | A. D. Godley | So Glaucus summoned the Milesian strangers and gave them back their money. But hear now, A… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:6.86D/) |
| Hdt. 7.140 | Herodotus | A. D. Godley | The Athenians had sent messages to Delphi asking that an oracle be given them, and when th… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:7.140/) |
| Hdt. 7.141.1–2 | Herodotus | A. D. Godley | Then Timon son of Androbulus, as notable a man as any Delphian, advised them to take bough… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:7.141/) |
| Hdt. 7.141.3–4 | Herodotus | A. D. Godley | Vainly does Pallas strive to appease great Zeus of Olympus; Words of entreaty are vain, an… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:7.141/) |
| Hdt. 7.142 | Herodotus | A. D. Godley | This answer seemed to be and really was more merciful than the first, and the envoys, writ… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:7.142/) |
| Hdt. 7.143 | Herodotus | A. D. Godley | Now there was a certain Athenian, by name and title Themistocles son of Neocles, who had l… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:7.143/) |
| Plut. De Pyth. or. 397a | Plutarch (speaker: Sarapion, a speaker in the dialogue) | F. C. Babbitt | Before long we shall be finding fault with the prophetic priestess because she does not sp… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:6/) |
| Plut. De Pyth. or. 397c | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | As a matter of fact, the voice is not that of a god, nor the utterance of it, nor the dict… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:7/) |
| Plut. De Pyth. or. 404d–e | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | I imagine that you are familiar with the saying found in Heracleitus to the effect that th… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:21/) |
| Plut. De Pyth. or. 405c–d | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | Even so the maiden who now serves the god here was born of as lawful and honourable wedloc… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:22/) |
| Plut. De def. or. 432d–e | Plutarch (speaker: Lamprias, a speaker in the dialogue) | F. C. Babbitt | But the prophetic current and breath is most divine and holy, whether it issue by itself t… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg092.perseus-eng3:40/) |
| Plut. De def. or. 435b–c | Plutarch (speaker: A speaker in the dialogue) | F. C. Babbitt | […] the significance of the libations poured over the victims and the refusal to give resp… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg092.perseus-eng3:46/) |
| Plut. De def. or. 437c | Plutarch (speaker: Lamprias, a speaker in the dialogue) | F. C. Babbitt | It is a fact that the room in which they seat those who would consult the god is filled, n… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg092.perseus-eng3:50/) |
| Plut. De def. or. 438a–c | Plutarch (speaker: Lamprias, a speaker in the dialogue) | F. C. Babbitt | She went down into the oracle unwillingly, they say, and halfheartedly; and at her first r… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg092.perseus-eng3:51/) |
| Plut. An seni 792f | Plutarch | H. N. Fowler | Now surely you know that I have been serving the Pythian Apollo for many Pythiads, but you… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg117.perseus-eng3:17/) |
| Paus. 10.5.9–13 | Pausanias | W. H. S. Jones | They say that the most ancient temple of Apollo was made of laurel, the branches of which … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.5.9/) |
| Paus. 10.8.9 | Pausanias | W. H. S. Jones | Ascending from the gymnasium along the way to the sanctuary you reach, on the right of the… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.8.9/) |
| Paus. 10.9.1 | Pausanias | W. H. S. Jones | The city of Delphi, both the sacred enclosure of Apollo and the city generally, lies altog… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.9.1/) |
| Paus. 10.9.7 | Pausanias | W. H. S. Jones | Opposite these are offerings of the Lacedaemonians from spoils of the Athenians: the Diosc… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.9.7/) |
| Paus. 10.11.5 | Pausanias | W. H. S. Jones | The Thebans have a treasury built from the spoils of war, and so have the Athenians. […] t… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.11.5/) |
| Paus. 10.11.6 | Pausanias | W. H. S. Jones | The Athenians also built a portico out of the spoils they took in their war against the Pe… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.11.6/) |
| Paus. 10.12.1 | Pausanias | W. H. S. Jones | There is a rock rising up above the ground. On it, say the Delphians, there stood and chan… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.12.1/) |
| Paus. 10.13.5 | Pausanias | W. H. S. Jones | The Dorians of Corinth too built a treasury, where used to be stored the gold from Lydia.… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.13.5/) |
| Paus. 10.24.1 | Pausanias | W. H. S. Jones | In the fore-temple at Delphi are written maxims useful for the life of men, inscribed by t… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.24.1/) |
| Paus. 10.24.5 | Pausanias | W. H. S. Jones | Into the innermost part of the temple there pass but few, but there is dedicated in it ano… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.24.5/) |
| Strabo 9.3.5 | Strabo | H. L. Jones | They say that the seat of the oracle is a cave that is hollowed out deep down in the earth… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0099.tlg001.perseus-eng3:9.3.5/) |
| Strabo 9.3.6 | Strabo | H. L. Jones | [I]t was also believed to be in the center of the inhabited world, and people called it th… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0099.tlg001.perseus-eng3:9.3.6/) |
| Eur. Ion 91–97 | Euripides (speaker: Ion, the young temple servant) | E. P. Coleridge | […] there on the holy tripod sits the Delphian priestess, chanting to the ears of Hellas i… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0006.tlg010.perseus-eng2:82/) |
| Eur. Ion 226–229 | Euripides (speaker: Ion, to the chorus of visiting Athenian women) | E. P. Coleridge | If ye have offered a sacrificial cake before the shrine and have aught ye wish to ask Phoe… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0006.tlg010.perseus-eng2:226/) |
| Eur. Ion 414–416 | Euripides (speaker: Ion, answering the Athenian king Xuthus) | E. P. Coleridge | I serve outside the shrine, others within, who stand near the tripod, even the noblest of … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0006.tlg010.perseus-eng2:414/) |
| Aesch. Eum. 29–33 | Aeschylus (speaker: The Pythia, in the play's prologue) | H. W. Smyth | […] and then I take my seat as prophetess upon my throne. And may they allow me now to hav… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0085.tlg007.perseus-eng2:1/) |
| Pl. Prt. 343a–b | Plato (speaker: Socrates) | W. R. M. Lamb | Such men were Thales of Miletus, Pittacus of Mytilene, Bias of Priene, Solon of our city, … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0059.tlg022.perseus-eng2:343/) |

## Modern scholarship check (9 Dec 2026)

- Bibliographic details of every DOI entry (Kindt; Maurizio 1995, 1997; de Boer et al.; Etiope et al.; Foster and Lehoux; Piccardi et al.) matched Crossref. Parke and Wormell (Oxford: Blackwell, 1956, vol. 1 *The History*, vol. 2 *The Oracular Responses*) matched the JHS and CR review headers; Bowden, Fontenrose and Scott matched publisher and review records.
- The summaries in "What scholars say" were checked against public reviews and abstracts, not against the books themselves: Bowden against BMCR 2006.07.13 (T. Howe); Kindt against BMCR 2017.01.46 (H. Bowden); Fontenrose against the UC Press description; Scott against S. Forsdyke's review; the four geology papers against their abstracts. Two summaries were made more precise (Bowden; Maurizio 1997), and the gas sentence now says which paper argues what.
- Added: Sourvinou-Inwood, rev. M. C. Scott, "Delphic oracle", *Oxford Classical Dictionary* online (doi 10.1093/acrefore/9780199381135.013.2080; published 30 July 2015, revised 26 Oct 2017). Only its public extract was read (origins at the end of the 9th c. BCE; consulted by poleis and individuals); the site cites it only for those two points. The full article needs UT Libraries access.
- Citation numbers checked (9 Dec 2026): each quotation was located in the Perseus TEI and the enclosing book/chapter/section compared with its badge. Herodotus, Pausanias, Strabo and Plato match their sections exactly (Hdt. 6.86γ/δ = Perseus 6.86C/D). Euripides and Aeschylus fall inside the cited line ranges (Perseus marks every fifth line). Plutarch's Stephanus pages were placed using the Perseus Greek texts (perseus-grc2) and agree with the badges, within the usual one-letter spread of a prose translation.
- Second pass on modern sources (9 Dec 2026), each claim against the most direct public evidence: Maurizio 1995 against its own opening ("Not one ancient source suggests that anyone other than the Pythia issued oracular responses", Cambridge Core extract); de Boer et al. 2001 against the GSA press release for the paper (ethane, methane and ethylene; ethylene linked to the trance); Foster and Lehoux against their abstract ("implausible"); Piccardi et al. against their abstract (no hydrocarbon venting today; episodic emissions after seismic ruptures); Maurizio 1997 only through secondary descriptions (JSTOR blocked). Foster and Lehoux and Piccardi sentences reworded to match their abstracts.
- Third pass (9 Dec 2026, evening). Two summaries in "What scholars say" were still wider than their evidence and are now reworded. The rule from now on: any claim about a modern work that cannot be confirmed is left out.
  - Maurizio 1997 now says what the article's abstract says (OpenAlex): most oracles "circulated orally for at least a generation before being recorded in writing" and should be read for "the beliefs ... of the communities who circulated them". This replaces "made authoritative by the people who retold them".
  - Bowden 2005 now follows BMCR 2006.07.13: Delphic consultations as a case study of the importance of the divine in Athenian democratic decision-making. Dropped: "questions human debate could not settle", which no source I could read supports.
  - The "Before you ask" stage on the My answer page now cites Plut. De def. or. 435b–c for the sacrifice test, alongside Paus. 10.24.1 for the maxims.
