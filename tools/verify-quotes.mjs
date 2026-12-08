#!/usr/bin/env node
/*
 * verify-quotes.mjs — check every quotation in js/sources.js word for word
 * against the published public-domain translations (`npm run verify-quotes`).
 *
 * Downloads (once, into tools/.cache/, which is gitignored):
 *   - Perseus Digital Library TEI files from github.com/PerseusDL/canonical-greekLit
 *   - Bill Thayer's LacusCurtius transcriptions of the Loeb Suetonius and Diodorus
 *
 * A quotation passes if every fragment of it (split at editorial brackets such
 * as […] or [The Alcmeonidae]) occurs in the source text after normalising
 * whitespace, quote marks and dashes. A short list of known OCR misprints in
 * the Perseus files, corrected in the app, is applied before matching and
 * printed so the corrections stay visible.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cacheDir = join(root, 'tools', '.cache');
mkdirSync(cacheDir, { recursive: true });

const GH = 'https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/master/data/';
const LACUS = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/';
const FILES = {
  'godley': [GH + 'tlg0016/tlg001/tlg0016.tlg001.perseus-eng2.xml'],
  'babbitt-v': [GH + 'tlg0007/tlg091/tlg0007.tlg091.perseus-eng3.xml', GH + 'tlg0007/tlg092/tlg0007.tlg092.perseus-eng3.xml'],
  'fowler-x': [GH + 'tlg0007/tlg117/tlg0007.tlg117.perseus-eng3.xml'],
  'jones-paus': [GH + 'tlg0525/tlg001/tlg0525.tlg001.perseus-eng2.xml'],
  'jones-strabo': [GH + 'tlg0099/tlg001/tlg0099.tlg001.perseus-eng3.xml'],
  'coleridge-eur': [GH + 'tlg0006/tlg010/tlg0006.tlg010.perseus-eng2.xml'],
  'smyth-aesch': [GH + 'tlg0085/tlg007/tlg0085.tlg007.perseus-eng2.xml'],
  'lamb-plato': [GH + 'tlg0059/tlg022/tlg0059.tlg022.perseus-eng2.xml'],
  'sherman-diod': [LACUS + 'Diodorus_Siculus/16B*.html'],
  'rolfe-suet': [LACUS + 'Suetonius/12Caesars/Nero*.html', LACUS + 'Suetonius/12Caesars/Galba*.html']
};

/* Known misprints in the source transcriptions that the app corrects. */
const CORRECTIONS = [
  ['Heraeleitus', 'Heracleitus'],   // Plut. De Pyth. or. 404d (Perseus OCR)
  ['wras overthrown', 'was overthrown'], // Plut. De Pyth. or. 400d
  ['there j were', 'there were']    // Plut. De Pyth. or. 407d
];

async function fetchCached(url) {
  const name = url.replace(/[^a-z0-9.]+/gi, '_');
  const path = join(cacheDir, name);
  if (existsSync(path)) return readFileSync(path, 'utf8');
  const res = await fetch(url, { headers: { 'User-Agent': 'delphi-quote-verifier (educational project)' } });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  const text = await res.text();
  writeFileSync(path, text);
  return text;
}

function toText(raw, url) {
  let t = raw;
  if (url.endsWith('.xml')) {
    t = t.replace(/<teiHeader[\s\S]*?<\/teiHeader>/, ' ')
      .replace(/<note[\s\S]*?<\/note>/g, ' ')
      .replace(/<reg>[\s\S]*?<\/reg>/g, ' ')
      .replace(/<bibl[\s\S]*?<\/bibl>/g, ' ');
  } else {
    t = t.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ')
      .replace(/<a class="ref[\s\S]*?<\/a>/g, ' ')      // LacusCurtius footnote anchors
      .replace(/<sup[\s\S]*?<\/sup>/g, ' ')
      .replace(/\sp\d{1,3}\s/g, ' ')                 // LacusCurtius Loeb page markers (p311)
      .replace(/\s\d{1,3}\s(?=\d{0,3}\s?[A-Z“"])/g, ' ');  // inline section numbers
  }
  t = t.replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ').replace(/&shy;|&#8288;|&#xAD;/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#8217;/g, '’').replace(/&#8216;/g, '‘')
    .replace(/&#8220;/g, '“').replace(/&#8221;/g, '”').replace(/&#8212;/g, '—').replace(/&#8211;/g, '–');
  if (!url.endsWith('.xml')) t = t.replace(/\s\d{1,3}\s+(?=[A-Z“"])/g, ' '); // inline section numbers
  for (const [bad, good] of CORRECTIONS) t = t.split(bad).join(good);
  return norm(t);
}

function norm(s) {
  return s.replace(/[’‘ʼ]/g, '\'').replace(/[“”]/g, '"').replace(/[—–]/g, '-')
    .replace(/­|⁠/g, '')
    .replace(/\(\d+[a-z]?\)/g, ' ')          // line numbers such as (85) in Perseus drama
    .replace(/\s+/g, ' ')
    .replace(/\s*-\s*/g, '-')                // "Trito -born", "tongue- Know"
    .replace(/ ([,.;:!?)'"])/g, '$1')
    .replace(/" /g, '"')
    .trim();
}

const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['js/sources.js']) vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx);
const SOURCES = ctx.DELPHI.SOURCES;

const texts = {};
let failed = 0, checked = 0, fragments = 0;
for (const [bib, urls] of Object.entries(FILES)) {
  texts[bib] = '';
  for (const u of urls) texts[bib] += ' ' + toText(await fetchCached(u), u);
}

for (const [id, s] of Object.entries(SOURCES)) {
  const hay = texts[s.bib];
  if (!hay) { console.log(`?  ${id}: no source file configured for ${s.bib}`); failed++; continue; }
  checked++;
  const parts = s.quote.split(/\[[^\]]*\]/).map((p) => norm(p).replace(/^["',.;: ]+|["' ]+$/g, '')).filter((p) => p.length >= 12);
  const missing = [];
  for (const p of parts) {
    fragments++;
    if (hay.includes(p)) continue;
    // allow the fragment to differ only in the quotation marks we add or trim
    const loose = p.replace(/"/g, '');
    if (hay.replace(/"/g, '').includes(loose)) continue;
    missing.push(p);
  }
  if (missing.length) {
    failed++;
    console.log(`✗  ${id} (${s.cite})`);
    missing.forEach((m) => console.log('     not found: ' + m.slice(0, 160)));
  } else {
    console.log(`✓  ${id} (${s.cite})`);
  }
}
console.log(`\n${checked} passages, ${fragments} fragments checked; ${failed} failed.`);
console.log('Corrections applied to the source transcriptions: ' + CORRECTIONS.map(([a, b]) => `"${a}"→"${b}"`).join(', '));
process.exit(failed ? 1 : 0);
