#!/usr/bin/env node
/* sources-doc.mjs — regenerate the passage table in docs/SOURCES.md from js/sources.js
   (`npm run docs`). Everything above the marker line in SOURCES.md is kept as written. */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(readFileSync(join(root, 'js/sources.js'), 'utf8'), ctx);
const { SOURCES, BIBLIOGRAPHY } = ctx.DELPHI;

const MARK = '<!-- generated: passage table (npm run docs) -->';
const path = join(root, 'docs/SOURCES.md');
const head = readFileSync(path, 'utf8').split(MARK)[0];
const rows = Object.entries(SOURCES).map(([id, s]) => {
  const first = s.quote.replace(/\s+/g, ' ').slice(0, 90).replace(/\|/g, '\\|');
  return `| ${s.cite} | ${s.author}${s.speaker ? ` (speaker: ${s.speaker})` : ''} | ${BIBLIOGRAPHY[s.bib].tr} | ${first}… | ${s.url ? `[read](${s.url})` : ''} |`;
});
const out = `${head}${MARK}\n\n| Passage | Author | Translator | Opens with | Online |\n|---|---|---|---|---|\n${rows.join('\n')}\n`;
writeFileSync(path, out);
console.log(`docs/SOURCES.md: ${rows.length} passages written.`);
