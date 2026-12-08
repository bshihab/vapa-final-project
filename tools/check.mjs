#!/usr/bin/env node
/*
 * check.mjs — offline project check (`npm run build` / `npm run check`).
 *
 * There is no bundler: the site is plain HTML/CSS/JS served as-is. This script
 * is the build gate. It fails (exit 1) on any error and prints warnings, so
 * "zero warnings" is a real, checkable state.
 *
 *  1. Every [[citation]] and every source id used anywhere resolves.
 *  2. Every source has a bibliography entry, a cite, a quote, and a context note.
 *  3. Every station has primary-source badges; every scenario response cites sources.
 *  4. The rubric's nomenclature rules hold in the app's own text (not in quotations):
 *     no Roman divine names, no "the Greeks believed".
 *  5. Every local asset referenced by index.html exists, and every path is relative
 *     (so the site works from a GitHub Pages project subpath).
 */
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [], warnings = [];

const ctx = { window: {} };
ctx.window = ctx; // browser-style global: window.DELPHI === DELPHI
vm.createContext(ctx);
for (const f of ['js/pixelfont.js', 'js/sources.js', 'js/content.js']) {
  vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx, { filename: f });
}
const D = ctx.DELPHI;
const S = D.SOURCES, B = D.BIBLIOGRAPHY;

/* 1–2: sources and bibliography */
for (const [id, s] of Object.entries(S)) {
  for (const k of ['cite', 'author', 'work', 'date', 'bib', 'quote', 'context']) if (!s[k]) errors.push(`source ${id}: missing ${k}`);
  if (s.bib && !B[s.bib]) errors.push(`source ${id}: unknown bibliography key ${s.bib}`);
  if (s.url && !/^https:\/\//.test(s.url)) warnings.push(`source ${id}: url is not https`);
}
for (const [k, b] of Object.entries(B)) {
  if (!['ancient', 'modern', 'digital'].includes(b.group)) errors.push(`bibliography ${k}: bad group`);
  if (b.group === 'ancient' && (!b.abbr || !b.tr)) errors.push(`bibliography ${k}: ancient entry needs abbr and tr`);
}

const used = new Set();
function scanText(where, text) {
  for (const m of String(text).matchAll(/\[\[([^\]]+)\]\]/g)) {
    used.add(m[1]);
    if (!S[m[1]]) errors.push(`${where}: unknown citation [[${m[1]}]]`);
  }
}
function needIds(where, ids) {
  if (!Array.isArray(ids) || !ids.length) { errors.push(`${where}: no sources`); return; }
  ids.forEach((id) => { used.add(id); if (!S[id]) errors.push(`${where}: unknown source ${id}`); });
}
function walk(where, obj) {
  if (typeof obj === 'string') return scanText(where, obj);
  if (Array.isArray(obj)) return obj.forEach((v, i) => walk(`${where}[${i}]`, v));
  if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) walk(`${where}.${k}`, v);
}

/* 3: stations and scenarios */
D.STATIONS.forEach((st) => {
  needIds(`station ${st.id} badges`, st.badges);
  walk(`station ${st.id}`, st);
  (st.monuments || []).forEach((m) => needIds(`station ${st.id} monument ${m.id}`, [m.source]));
  for (const era of Object.keys(D.ERAS)) if (!st.era[era]) errors.push(`station ${st.id}: no note for era ${era}`);
  for (const pet of Object.keys(D.PETITIONERS)) {
    const n = st.pet[pet];
    if (!n) errors.push(`station ${st.id}: no note for petitioner ${pet}`);
    else if (typeof n === 'object') for (const era of Object.keys(D.ERAS)) if (!n[era]) errors.push(`station ${st.id}: petitioner ${pet} has no ${era} note`);
  }
});
if (D.STATIONS.length !== 5) errors.push('expected 5 stations');
for (const [era, byPet] of Object.entries(D.SCENARIOS)) {
  for (const [pet, sc] of Object.entries(byPet)) {
    const w = `scenario ${era}.${pet}`;
    walk(w, sc);
    needIds(`${w} question`, sc.questionSources);
    for (const mode of Object.keys(D.MODES)) {
      const r = sc[mode];
      if (!r) { errors.push(`${w}: missing ${mode}`); continue; }
      if (!['attested', 'paraphrase', 'silent'].includes(r.status)) errors.push(`${w}.${mode}: bad status`);
      needIds(`${w}.${mode}`, r.sources);
      if (r.status === 'paraphrase' && !/not an ancient text/i.test(r.paraphrase || '')) errors.push(`${w}.${mode}: paraphrase must say it is not an ancient text`);
      if (r.second) needIds(`${w}.${mode}.second`, r.second.sources);
    }
    sc.interpret.options.forEach((o, i) => needIds(`${w} interpretation ${i}`, o.sources));
  }
}
walk('ERAS', D.ERAS);
Object.values(D.ERAS).forEach((e) => e.sources.forEach((id) => used.add(id)));

/* sources referenced from the canvas scene and the app */
for (const f of ['js/scene.js', 'js/app.js']) {
  const t = readFileSync(join(root, f), 'utf8');
  for (const m of t.matchAll(/source:\s*(?:S\.era === 'archaic' \? )?'([a-z0-9.\-]+)'(?: : '([a-z0-9.\-]+)')?/g)) {
    [m[1], m[2]].filter(Boolean).forEach((id) => { used.add(id); if (!S[id]) errors.push(`${f}: unknown source ${id}`); });
  }
  for (const m of t.matchAll(/(?:badge|quoteBlock)\('([a-z0-9.\-]+)'\)/g)) { used.add(m[1]); if (!S[m[1]]) errors.push(`${f}: unknown source ${m[1]}`); }
  for (const m of t.matchAll(/(archaic|roman): '([a-z]+-[a-z0-9.\-]+)'/g)) { used.add(m[2]); if (!S[m[2]]) errors.push(`${f}: unknown source ${m[2]}`); }
}
for (const id of Object.keys(S)) if (!used.has(id)) warnings.push(`source ${id} is defined but never shown`);

/* 4: nomenclature in the app's own text (quotations are verbatim and exempt) */
const ROMAN = ['Jupiter', 'Jove', 'Minerva', 'Juno', 'Mercury', 'Hercules', 'Ulysses', 'Venus', 'Mars', 'Neptune', 'Bacchus', 'Diana', 'Vulcan', 'Ceres', 'Proserpina', 'Pluto', 'Latona', 'Phoebus', 'Aesculapius', 'Cupid', 'Saturn', 'Vesta'];
function ownText() {
  const parts = [];
  const strip = (o) => {
    if (typeof o === 'string') parts.push(o);
    else if (Array.isArray(o)) o.forEach(strip);
    else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (k !== 'quote') strip(v);
  };
  strip(D.STATIONS); strip(D.SCENARIOS); strip(D.ERAS); strip(D.PETITIONERS); strip(D.MODES); strip(D.ABOUT);
  for (const s of Object.values(S)) parts.push(s.context, s.speaker || '', s.work);
  parts.push(readFileSync(join(root, 'index.html'), 'utf8'));
  // quoted phrases inside our own prose are allowed: drop “…” spans before checking
  return parts.join('\n').replace(/“[^”]*”/g, ' ');
}
const own = ownText();
for (const name of ROMAN) if (new RegExp(`\\b${name}\\b`).test(own)) errors.push(`Roman/Latin name "${name}" in the app's own text`);
if (/\bthe\s+Greeks\s+believed\b|\bGreeks\s+believed\b/i.test(own)) errors.push('essentialist phrase "the Greeks believed" in the app\'s own text');

/* 4b: every modern work in the bibliography is actually cited in the text */
const allOwn = JSON.stringify([D.STATIONS, D.SCENARIOS, D.ABOUT]);
for (const [k, b] of Object.entries(B)) {
  if (b.group !== 'modern') continue;
  const surname = b.html.split(',')[0].replace(/<[^>]+>/g, '').trim();
  const year = (b.html.match(/(19|20)\d\d/) || [''])[0];
  if (!allOwn.includes(surname) || !allOwn.includes(year)) errors.push(`modern work ${k} (${surname} ${year}) is listed in Works Cited but never cited in the text`);
}

/* 5: assets and relative paths */
const html = readFileSync(join(root, 'index.html'), 'utf8');
for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  const p = m[1];
  if (/^(https?:)?\/\//.test(p)) { errors.push(`index.html loads an external resource: ${p}`); continue; }
  if (p.startsWith('/')) errors.push(`index.html uses an absolute path (breaks on a GitHub Pages subpath): ${p}`);
  else if (!existsSync(join(root, p))) errors.push(`index.html references a missing file: ${p}`);
}
if (!existsSync(join(root, '.nojekyll'))) warnings.push('.nojekyll is missing (GitHub Pages may run Jekyll)');

/* report */
const nS = Object.keys(S).length, nB = Object.keys(B).length;
console.log(`Checked ${nS} primary-source passages, ${nB} bibliography entries, ${D.STATIONS.length} stations, ${Object.values(D.SCENARIOS).reduce((a, o) => a + Object.keys(o).length, 0)} scenarios.`);
warnings.forEach((w) => console.log('warning: ' + w));
errors.forEach((e) => console.log('ERROR: ' + e));
if (errors.length) { console.log(`\n${errors.length} error(s), ${warnings.length} warning(s).`); process.exit(1); }
console.log(`OK: 0 errors, ${warnings.length} warning(s).`);
if (warnings.length) process.exit(2);
