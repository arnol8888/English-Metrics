// Lists the French words and phrases that show a written pronunciation (the vocabulary),
// for scripts/build_french_pron.py. Usage: npx tsx scripts/export-french-words.ts .speech/fr-words.json
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { FR_UNITS } from '../src/content';

const out = process.argv[2] ?? '.speech/fr-words.json';
const words = new Set<string>();
for (const u of FR_UNITS) for (const v of u.vocab ?? []) words.add(v.en);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify([...words].sort(), null, 1) + '\n');
console.log(`${words.size} French words → ${out}`);
