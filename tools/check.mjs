#!/usr/bin/env node
/*
 * check.mjs — offline project check (`npm run build` / `npm run check`).
 *
 * No bundler: the site is plain HTML/CSS/JS served as-is, so this script is the
 * build gate. It exits 1 on any error and 2 on any warning.
 *
 *  1. Every [[citation]] and every source id used anywhere resolves.
 *  2. Every source has a bibliography entry, cite, quote, and context note.
 *  3. Every close-reading phrase occurs word for word in the passage it annotates.
 *  4. Nomenclature in the site's own text (not in quotations): no Roman divine
 *     names, no "the Greeks believed".
 *  5. Every modern work in Works Cited is cited in the text.
 *  6. index.html loads only local files, by relative path.
 *  7. No source is defined but never shown.
 */
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [], warnings = [];
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['js/pixelfont.js', 'js/sources.js', 'js/content.js']) vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx, { filename: f });
const D = ctx.DELPHI, S = D.SOURCES, B = D.BIBLIOGRAPHY;

/* 1–2 */
for (const [id, s] of Object.entries(S)) {
  for (const k of ['cite', 'author', 'work', 'date', 'bib', 'quote', 'context']) if (!s[k]) errors.push(`source ${id}: missing ${k}`);
  if (s.bib && !B[s.bib]) errors.push(`source ${id}: unknown bibliography key ${s.bib}`);
}
for (const [k, b] of Object.entries(B)) {
  if (!['ancient', 'modern', 'digital'].includes(b.group)) errors.push(`bibliography ${k}: bad group`);
  if (b.group === 'ancient' && !b.tr) errors.push(`bibliography ${k}: ancient entry needs tr`);
}
const used = new Set();
const need = (where, id) => { used.add(id); if (!S[id]) errors.push(`${where}: unknown source ${id}`); };
function walk(where, obj) {
  if (typeof obj === 'string') { for (const m of obj.matchAll(/\[\[([^\]]+)\]\]/g)) need(where, m[1]); return; }
  if (Array.isArray(obj)) return obj.forEach((v, i) => walk(`${where}[${i}]`, v));
  if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) walk(`${where}.${k}`, v);
}
walk('PROJECT', D.PROJECT); walk('ANSWER', D.ANSWER); walk('STORIES', D.STORIES); walk('STATIONS', D.STATIONS);

/* 3: close reading */
function checkNotes(where, id, notes) {
  need(where, id);
  if (!S[id]) return;
  (notes || []).forEach((n, i) => { if (!S[id].quote.includes(n.phrase)) errors.push(`${where} note ${i + 1}: phrase not found in ${id}: "${n.phrase.slice(0, 60)}"`); });
}
if (D.STATIONS.length !== 5) errors.push('expected 5 stations');
D.STATIONS.forEach((st) => {
  (st.more || []).forEach((id) => need(`station ${st.id} more`, id));
  if (!['story', 'interpret'].includes(st.passage)) {
    if (!st.notes || !st.notes.length) errors.push(`station ${st.id}: a featured passage needs close-reading notes`);
    checkNotes(`station ${st.id}`, st.passage, st.notes);
  }
  if (!st.takeaway) errors.push(`station ${st.id}: no takeaway`);
});
for (const [k, s] of Object.entries(D.STORIES)) {
  checkNotes(`story ${k} response`, s.response.passage, s.response.notes);
  if (s.response.first) need(`story ${k}`, s.response.first);
  checkNotes(`story ${k} interpretation`, s.interpret.passage, s.interpret.notes);
  s.interpret.options.forEach((o, i) => need(`story ${k} option ${i}`, o.passage));
  if (!['polis', 'royal', 'private'].includes(s.sprite)) errors.push(`story ${k}: unknown sprite`);
}
D.ANSWER.stages.forEach(([, , ids]) => [].concat(ids).forEach((id) => need('ANSWER stages', id)));

/* the game's framing: every story and stop says who, where and what to do */
for (const [k, s] of Object.entries(D.STORIES)) {
  for (const f of ['role', 'ask', 'blurb', 'date']) if (!s[f]) errors.push(`story ${k}: missing ${f}`);
  if (!s.home || !s.home.name || !s.home.marker || !s.home.scene || !s.home.where) errors.push(`story ${k}: home needs name, marker, scene, where`);
  if (!s.interpret.frame) errors.push(`story ${k}: interpret needs a frame`);
  walk(`story ${k} home`, s.home);
}
D.STATIONS.forEach((st) => {
  if (!st.short) errors.push(`station ${st.id}: missing short label`);
  if (st.passage !== 'interpret' && !st.where) errors.push(`station ${st.id}: missing map caption (where)`);
  if (!['interpret'].includes(st.passage) && !st.action) errors.push(`station ${st.id}: missing action`);
  if (!['story', 'interpret'].includes(st.passage) && !st.did) errors.push(`station ${st.id}: missing did`);
});
/* {{term}} markers must have a glossary entry */
const glossText = JSON.stringify([D.PROJECT, D.STORIES, D.STATIONS, D.ANSWER]);
for (const m of glossText.matchAll(/\{\{([^}]+)\}\}/g)) if (!D.GLOSSARY || !D.GLOSSARY[m[1]]) errors.push(`glossary: no entry for {{${m[1]}}}`);

/* ids referenced from the canvas (monument hotspots) */
const sceneText = readFileSync(join(root, 'js/scene.js'), 'utf8');
for (const m of sceneText.matchAll(/source: (?:S\.era === 'archaic' \? )?'([a-z0-9.\-]+)'(?: : '([a-z0-9.\-]+)')?/g)) [m[1], m[2]].filter(Boolean).forEach((id) => need('scene.js', id));

/* 4: nomenclature in our own text */
const ROMAN = ['Jupiter', 'Jove', 'Minerva', 'Juno', 'Mercury', 'Hercules', 'Ulysses', 'Venus', 'Mars', 'Neptune', 'Bacchus', 'Diana', 'Vulcan', 'Ceres', 'Proserpina', 'Pluto', 'Latona', 'Phoebus', 'Aesculapius', 'Cupid', 'Saturn', 'Vesta'];
const parts = [];
const strip = (o) => {
  if (typeof o === 'string') parts.push(o);
  else if (Array.isArray(o)) o.forEach(strip);
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (k !== 'quote' && k !== 'phrase') strip(v);
};
strip([D.PROJECT, D.STORIES, D.STATIONS, D.ANSWER, D.REFLECTION]);
for (const s of Object.values(S)) parts.push(s.context, s.speaker || '');
parts.push(readFileSync(join(root, 'index.html'), 'utf8'));
const own = parts.join('\n').replace(/“[^”]*”/g, ' ');
for (const name of ROMAN) if (new RegExp(`\\b${name}\\b`).test(own)) errors.push(`Roman/Latin name "${name}" in the site's own text`);
if (/\bGreeks\s+believed\b/i.test(own)) errors.push('essentialist phrase "the Greeks believed" in the site\'s own text');

/* 5: modern works cited */
const allOwn = JSON.stringify([D.PROJECT, D.STORIES, D.STATIONS, D.ANSWER]) + Object.values(S).map((s) => s.context).join(' ');
for (const [k, b] of Object.entries(B)) {
  if (b.group !== 'modern') continue;
  const surname = b.html.split(',')[0].replace(/<[^>]+>/g, '').trim();
  if (!allOwn.includes(surname)) errors.push(`modern work ${k} (${surname}) is in Works Cited but never cited in the text`);
}

/* 6: assets */
const html = ['index.html', 'progress.html'].map((f) => readFileSync(join(root, f), 'utf8')).join('\n');
for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  const p = m[1];
  if (/^(https?:)?\/\//.test(p)) errors.push(`index.html loads an external resource: ${p}`);
  else if (p.startsWith('/')) errors.push(`index.html uses an absolute path: ${p}`);
  else if (!existsSync(join(root, p))) errors.push(`index.html references a missing file: ${p}`);
}
if (!existsSync(join(root, '.nojekyll'))) warnings.push('.nojekyll is missing');

/* 7 */
for (const id of Object.keys(S)) if (!used.has(id)) warnings.push(`source ${id} is defined but never shown`);

console.log(`Checked ${Object.keys(S).length} passages, ${Object.keys(B).length} bibliography entries, ${D.STATIONS.length} stations, ${Object.keys(D.STORIES).length} stories.`);
warnings.forEach((w) => console.log('warning: ' + w));
errors.forEach((e) => console.log('ERROR: ' + e));
if (errors.length) { console.log(`\n${errors.length} error(s), ${warnings.length} warning(s).`); process.exit(1); }
console.log(`OK: 0 errors, ${warnings.length} warning(s).`);
if (warnings.length) process.exit(2);
