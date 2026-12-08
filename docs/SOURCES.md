# Sources and verification log

This file records how the simulation's citations were checked, what was corrected along the
way, and what was deliberately left out. The passage table at the bottom is generated from
`js/sources.js` (`npm run docs`), so it always matches the app.

## How every quotation was verified

1. **Texts.** Every primary-source quotation is copied from a public-domain translation:
   Godley's Herodotus, Babbitt's Plutarch (Moralia vol. 5), Fowler's Plutarch (Moralia vol. 10),
   W. H. S. Jones's Pausanias, H. L. Jones's Strabo, Coleridge's Euripides, Smyth's Aeschylus,
   Lamb's Plato, Sherman's Diodorus, and Rolfe's Suetonius.
2. **Source files.** The Perseus Digital Library's TEI files
   (`github.com/PerseusDL/canonical-greekLit`) for the first eight, and Bill Thayer's
   LacusCurtius transcriptions of the Loeb editions for Diodorus and Suetonius.
3. **Word-for-word check.** `npm run verify-quotes` downloads those files and confirms that every
   fragment of every quotation occurs in the source. Last run: **70 passages, 102 fragments,
   0 failures.** Editorial brackets mark every change: `[…]` for omissions,
   `[T]he` for a changed capital letter, and `[The Alcmeonidae]` for a supplied subject.
4. **Stephanus pages for Plutarch.** The English TEI files have chapter numbers only. Each
   Stephanus page (e.g. 397c) was found by locating the passage's Greek wording in the Perseus
   Greek text, which carries the page markers.
5. **Modern bibliography.** Every entry was confirmed against a publisher page, Crossref (DOI),
   a library catalogue, or a review heading in *Classical Review* / *JHS*.

## Corrections to the Perseus transcriptions (applied in the app, disclosed here)

| Passage | Perseus text | Printed in the app |
|---|---|---|
| Plut. De Pyth. or. 404d | "Heraeleitus" | "Heracleitus" |
| Plut. De Pyth. or. 400d | "wras overthrown" | "was overthrown" |
| Plut. De Pyth. or. 407d | "there j were" | "there were" |

Two oddities are kept exactly as printed and flagged in the app's context notes: Hdt. 1.91
"he did not understood" and Hdt. 7.142 "the gods answer" (no apostrophe).

## Things the research changed

- **Plutarch's dialogues have speakers.** Most of the famous Plutarch lines (397c, 404b, 404d–e,
  405c, 406e–409c) are spoken by **Theon**, a character in *De Pythiae oraculis*. The *De defectu*
  passages are mostly spoken by **Lamprias**. The app credits the speaker. Plutarch speaks in his
  own voice only in *An seni* 792f, where he says he has served Apollo "for many Pythiads."
- **The Pythia who went down "unwillingly"** (De def. or. 438a–c) did **not** die on the spot, as
  the story is often retold. Babbitt: "she lived on for a few days."
- **The Heraclitus fragment** ("neither tells nor conceals, but indicates") begins on Stephanus
  page 404d and continues onto 404e; cited as 404d–e.
- **The "wooden wall" debate** (Hdt. 7.142–143) took place **in Athens**, before the people, not at
  Delphi. Station V says so.
- **The omphalos.** Strabo 9.3.6 puts one *in the temple*, with fillets and two birds; Pausanias
  10.16.3 lists a white-marble omphalos among the monuments *outside*. The adyton scene follows
  Strabo and the reading pane shows the disagreement.
- **Castalia.** The ancient evidence used here (Eur. Ion 94–97) has the Delphian *temple staff*
  bathe there. Petitioners washing at Castalia is a modern inference, and the app labels that
  step "Inferred."
- **Croesus's bowls** stood at the temple door only until around the fire of 548/7 BCE
  (Hdt. 1.51.2). In the 480 BCE scene the silver bowl is at the forecourt corner, where
  Herodotus saw it.
- **Monument dates.** The 480 BCE scene leaves out the Spartan admirals (after 405 BCE), the
  theatre (later), and the Athenian portico, whose date is debated. Pausanias links the portico
  to Athenian victories over Peloponnesians.
- **Nero's "seventy-third year"** is confirmed by Suet. Galb. 23.1: Galba died "in the
  seventy-third year of his age."

## Deliberately left out (could not be verified from a primary text here)

- Plutarch, *Quaestiones Graecae* 9 (the claim that consultation was once a year, on the 7th of
  Bysios): not in the Perseus or LacusCurtius collections, so it is not cited.
- The Delphic response to Hadrian about Homer's birthplace (*Certamen*; *Anth. Pal.* 14.102):
  no reliable public-domain text located, so the Roman "royal envoy" verse case says the sources
  used here record none.
- Vase-painting evidence (e.g. the Pythia/Themis on a tripod): not quoted, because no catalogue
  entry was verified.
- Invented oracle wording. Where no response of a given kind is attested, the app shows
  "Not attested in these sources." The single modern paraphrase (Athens, prose mode) is labelled
  "Modern paraphrase · not an ancient text."

## Modern works consulted

Listed in full in the app's **Sources & Works Cited** view (Bowden 2005; de Boer, Hale and
Chanton 2001; Etiope et al. 2006; Fontenrose 1978; Foster and Lehoux 2007; Kindt 2016;
Maurizio 1995, 1997; Parke and Wormell 1956; Piccardi et al. 2008; Scott 2014). Citation forms
follow the *Oxford Classical Dictionary* (4th ed.) abbreviation list where it has an entry.

<!-- generated: passage table (npm run docs) -->

| Passage | Author | Translator | Opens with | Online |
|---|---|---|---|---|
| Hdt. 1.46.3 | Herodotus | A. D. Godley | His intent in sending was to test the knowledge of the oracles, so that, if they were foun… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.46/) |
| Hdt. 1.47 | Herodotus | A. D. Godley | [T]hey were to keep track of the time from the day they left Sardis, and on the hundredth … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.47/) |
| Hdt. 1.48 | Herodotus | A. D. Godley | Having written down this inspired utterance of the Pythian priestess, the Lydians went bac… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.48/) |
| Hdt. 1.50.3 | Herodotus | A. D. Godley | He also had a figure of a lion made of refined gold, weighing ten talents. When the temple… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.50/) |
| Hdt. 1.51.1–2 | Herodotus | A. D. Godley | When these offerings were ready, Croesus sent them to Delphi, with other gifts besides: na… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.51/) |
| Hdt. 1.53.2–3 | Herodotus | A. D. Godley | “Croesus, king of Lydia and other nations, believing that here are the only true places of… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.53/) |
| Hdt. 1.54.2 | Herodotus | A. D. Godley | The Delphians, in return, gave Croesus and all Lydians the right of first consulting the o… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.54/) |
| Hdt. 1.55 | Herodotus | A. D. Godley | After his gifts to the Delphians, Croesus made a third inquiry of the oracle […] and the q… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.55/) |
| Hdt. 1.91 | Herodotus | A. D. Godley | “No one may escape his lot, not even a god. […] But as to the oracle that was given to him… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:1.91/) |
| Hdt. 5.62.2–3 | Herodotus | A. D. Godley | [The Alcmeonidae] hired themselves to the Amphictyons for the building of the temple at De… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:5.62/) |
| Hdt. 5.63.1 | Herodotus | A. D. Godley | These men, as the Athenians say, established themselves at Delphi and bribed the Pythian p… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:5.63/) |
| Hdt. 6.66.2–3 | Herodotus | A. D. Godley | At Cleomenes' instigation this was revealed to the Pythia. He had won over a man of great … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:6.66/) |
| Hdt. 6.86γ | Herodotus (speaker: The Spartan king Leutychides, telling a story at Athens) | A. D. Godley | Glaucus journeyed to Delphi to question the oracle. When he asked the oracle whether he sh… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:6.86C/) |
| Hdt. 6.86δ | Herodotus (speaker: Leutychides) | A. D. Godley | So Glaucus summoned the Milesian strangers and gave them back their money. But hear now, A… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:6.86D/) |
| Hdt. 7.140 | Herodotus | A. D. Godley | The Athenians had sent messages to Delphi asking that an oracle be given them, and when th… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:7.140/) |
| Hdt. 7.141.1–2 | Herodotus | A. D. Godley | Then Timon son of Androbulus, as notable a man as any Delphian, advised them to take bough… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:7.141/) |
| Hdt. 7.141.3–4 | Herodotus | A. D. Godley | Vainly does Pallas strive to appease great Zeus of Olympus; Words of entreaty are vain, an… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:7.141/) |
| Hdt. 7.142 | Herodotus | A. D. Godley | This answer seemed to be and really was more merciful than the first, and the envoys, writ… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:7.142/) |
| Hdt. 7.143 | Herodotus | A. D. Godley | Now there was a certain Athenian, by name and title Themistocles son of Neocles, who had l… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0016.tlg001.perseus-eng2:7.143/) |
| Plut. De Pyth. or. 394e | Plutarch (speaker: Basilocles, opening the dialogue) | F. C. Babbitt | You people have kept it up till well into the evening, Philinus, escorting the foreign vis… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:1/) |
| Plut. De Pyth. or. 395a–b | Plutarch (speaker: Philinus, the narrator) | F. C. Babbitt | The guides were going through their prearranged programme, paying no heed to us who begged… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:2/) |
| Plut. De Pyth. or. 397a | Plutarch (speaker: Sarapion, a speaker in the dialogue) | F. C. Babbitt | Before long we shall be finding fault with the prophetic priestess because she does not sp… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:6/) |
| Plut. De Pyth. or. 397c | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | As a matter of fact, the voice is not that of a god, nor the utterance of it, nor the dict… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:7/) |
| Plut. De Pyth. or. 399f | Plutarch (speaker: Philinus, the narrator) | F. C. Babbitt | While we were looking at the bronze palm-tree in the treasure-house of the Corinthians, th… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:12/) |
| Plut. De Pyth. or. 400d–e | Plutarch (speaker: Philinus, the narrator) | F. C. Babbitt | Sarapion asked the guides why it is that they call the treasure-house, not the house of Cy… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:13/) |
| Plut. De Pyth. or. 400f–401a | Plutarch (speaker: Philinus, the narrator) | F. C. Babbitt | When we had passed the house of the Acanthians and Brasidas, the guide pointed out to us t… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:14/) |
| Plut. De Pyth. or. 403f–404a | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | Some of the oracles even to-day come out in metre, one of which an affair has made famous.… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:20/) |
| Plut. De Pyth. or. 404b | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | [T]he body makes use of many instruments and […] the soul makes use of this very body and … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:21/) |
| Plut. De Pyth. or. 404d–e | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | I imagine that you are familiar with the saying found in Heracleitus to the effect that th… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:21/) |
| Plut. De Pyth. or. 405c–d | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | Even so the maiden who now serves the god here was born of as lawful and honourable wedloc… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:22/) |
| Plut. De Pyth. or. 406e–f | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | The god put an end to having his prophetic priestess call her own citizens fire-blazers, t… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:24/) |
| Plut. De Pyth. or. 407b | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | Moreover, there was the oft-repeated tale that certain men with a gift for poetry were won… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:25/) |
| Plut. De Pyth. or. 407d–f | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | I should not, therefore, be surprised if there were times when there was need of double en… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:26/) |
| Plut. De Pyth. or. 408b–c | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | There is, in fact, profound peace and tranquillity; war has ceased, there are no wandering… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:28/) |
| Plut. De Pyth. or. 408e–f | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | […] he can accept and admire the maxims of the Wise Men inscribed here, Know thyself and A… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:29/) |
| Plut. De Pyth. or. 409a–c | Plutarch (speaker: Theon, a speaker in the dialogue) | F. C. Babbitt | On the contrary, it has filled the oracular shrine with votive offerings and gifts from ba… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg091.perseus-eng3:29/) |
| Plut. De def. or. 414b–c | Plutarch (speaker: A speaker in the dialogue) | F. C. Babbitt | But when Greece, since God so willed, had grown strong in cities and the place was thronge… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg092.perseus-eng3:8/) |
| Plut. De def. or. 432d–e | Plutarch (speaker: Lamprias, a speaker in the dialogue) | F. C. Babbitt | But the prophetic current and breath is most divine and holy, whether it issue by itself t… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg092.perseus-eng3:40/) |
| Plut. De def. or. 435b–c | Plutarch (speaker: A speaker in the dialogue) | F. C. Babbitt | […] the significance of the libations poured over the victims and the refusal to give resp… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg092.perseus-eng3:46/) |
| Plut. De def. or. 437a–b | Plutarch (speaker: Lamprias, a speaker in the dialogue) | F. C. Babbitt | In the case of the goat, they say, cold water gives positive proof; for indifference and i… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg092.perseus-eng3:49/) |
| Plut. De def. or. 437c | Plutarch (speaker: Lamprias, a speaker in the dialogue) | F. C. Babbitt | It is a fact that the room in which they seat those who would consult the god is filled, n… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg092.perseus-eng3:50/) |
| Plut. De def. or. 438a–c | Plutarch (speaker: Lamprias, a speaker in the dialogue) | F. C. Babbitt | She went down into the oracle unwillingly, they say, and halfheartedly; and at her first r… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg092.perseus-eng3:51/) |
| Plut. An seni 792f | Plutarch | H. N. Fowler | Now surely you know that I have been serving the Pythian Apollo for many Pythiads, but you… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0007.tlg117.perseus-eng3:17/) |
| Paus. 10.5.5 | Pausanias | W. H. S. Jones | From here the high road to Delphi becomes both steeper and more difficult for the walker. … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.5.5/) |
| Paus. 10.5.7 | Pausanias | W. H. S. Jones | I have heard too that shepherds feeding their flocks came upon the oracle, were inspired b… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.5.7/) |
| Paus. 10.5.9–13 | Pausanias | W. H. S. Jones | They say that the most ancient temple of Apollo was made of laurel, the branches of which … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.5.9/) |
| Paus. 10.8.9 | Pausanias | W. H. S. Jones | Ascending from the gymnasium along the way to the sanctuary you reach, on the right of the… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.8.9/) |
| Paus. 10.9.1 | Pausanias | W. H. S. Jones | The city of Delphi, both the sacred enclosure of Apollo and the city generally, lies altog… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.9.1/) |
| Paus. 10.9.7 | Pausanias | W. H. S. Jones | Opposite these are offerings of the Lacedaemonians from spoils of the Athenians: the Diosc… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.9.7/) |
| Paus. 10.11.5 | Pausanias | W. H. S. Jones | The Thebans have a treasury built from the spoils of war, and so have the Athenians. […] t… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.11.5/) |
| Paus. 10.11.6 | Pausanias | W. H. S. Jones | The Athenians also built a portico out of the spoils they took in their war against the Pe… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.11.6/) |
| Paus. 10.12.1 | Pausanias | W. H. S. Jones | There is a rock rising up above the ground. On it, say the Delphians, there stood and chan… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.12.1/) |
| Paus. 10.13.5 | Pausanias | W. H. S. Jones | The Dorians of Corinth too built a treasury, where used to be stored the gold from Lydia.… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.13.5/) |
| Paus. 10.16.3 | Pausanias | W. H. S. Jones | What is called the Omphalus (Navel) by the Delphians is made of white marble, and is said … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.16.3/) |
| Paus. 10.24.1 | Pausanias | W. H. S. Jones | In the fore-temple at Delphi are written maxims useful for the life of men, inscribed by t… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.24.1/) |
| Paus. 10.24.4–5 | Pausanias | W. H. S. Jones | In the temple has been built an altar of Poseidon, because Poseidon too possessed in part … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.24.4/) |
| Paus. 10.24.5 | Pausanias | W. H. S. Jones | Into the innermost part of the temple there pass but few, but there is dedicated in it ano… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.24.5/) |
| Paus. 10.24.7 | Pausanias | W. H. S. Jones | Coming back to the temple after seeing the stone, you come to the spring called Cassotis. … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0525.tlg001.perseus-eng2:10.24.7/) |
| Strabo 9.3.5 | Strabo | H. L. Jones | They say that the seat of the oracle is a cave that is hollowed out deep down in the earth… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0099.tlg001.perseus-eng3:9.3.5/) |
| Strabo 9.3.6 | Strabo | H. L. Jones | [I]t was also believed to be in the center of the inhabited world, and people called it th… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0099.tlg001.perseus-eng3:9.3.6/) |
| Diod. Sic. 16.26.1–5 | Diodorus Siculus | C. L. Sherman | It is said that in ancient times goats discovered the oracular shrine, on which account ev… | [read](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/16B*.html) |
| Diod. Sic. 16.26.6 | Diodorus Siculus | C. L. Sherman | It is said that in ancient times virgins delivered the oracles […]. In more recent times, … | [read](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/16B*.html) |
| Eur. Ion 91–97 | Euripides (speaker: Ion, the young temple servant) | E. P. Coleridge | […] there on the holy tripod sits the Delphian priestess, chanting to the ears of Hellas i… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0006.tlg010.perseus-eng2:82/) |
| Eur. Ion 82–89 | Euripides (speaker: Ion, at sunrise) | E. P. Coleridge | Lo! the sun-god is e'en now turning towards the earth his chariot-car resplendent; before … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0006.tlg010.perseus-eng2:82/) |
| Eur. Ion 226–229 | Euripides (speaker: Ion, to the chorus of visiting Athenian women) | E. P. Coleridge | If ye have offered a sacrificial cake before the shrine and have aught ye wish to ask Phoe… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0006.tlg010.perseus-eng2:226/) |
| Eur. Ion 414–416 | Euripides (speaker: Ion, answering the Athenian king Xuthus) | E. P. Coleridge | I serve outside the shrine, others within, who stand near the tripod, even the noblest of … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0006.tlg010.perseus-eng2:414/) |
| Aesch. Eum. 29–33 | Aeschylus (speaker: The Pythia, in the play's prologue) | H. W. Smyth | […] and then I take my seat as prophetess upon my throne. And may they allow me now to hav… | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0085.tlg007.perseus-eng2:1/) |
| Pl. Prt. 343a–b | Plato (speaker: Socrates) | W. R. M. Lamb | Such men were Thales of Miletus, Pittacus of Mytilene, Bias of Priene, Solon of our city, … | [read](https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0059.tlg022.perseus-eng2:343/) |
| Suet. Ner. 40.3 | Suetonius | J. C. Rolfe | And after consulting the oracle at Delphi and being told that he must look out for the sev… | [read](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Nero*.html) |
| Suet. Galb. 23.1 | Suetonius | J. C. Rolfe | He met his end in the seventy-third year of his age and the seventh month of his reign.… | [read](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Galba*.html) |
