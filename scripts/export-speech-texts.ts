// Lists every English sentence the app reads aloud, for scripts/generate_speech.py.
// Usage: npx tsx scripts/export-speech-texts.ts .speech/texts.json
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { ALL_UNITS } from '../src/content';
import { EXTRA_SPOKEN, speechKey, spokenText } from '../src/lib/speechKey';

const out = process.argv[2] ?? '.speech/texts.json';
const texts = new Set<string>(EXTRA_SPOKEN);
for (const u of ALL_UNITS) {
  for (const v of u.vocab ?? []) texts.add(v.en);
  for (const s of u.lesson) for (const e of s.examples ?? []) texts.add(e.en);
  for (const e of [...u.practice, ...u.exam]) if (e.type === 'listen') texts.add(e.text);
}

const items = new Map<string, string>();
for (const t of texts) {
  const text = spokenText(t);
  if (text) items.set(speechKey(t), text);
}
const list = [...items].map(([key, text]) => ({ key, text })).sort((a, b) => a.key.localeCompare(b.key));
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(list, null, 1) + '\n');
console.log(`${list.length} sentences → ${out}`);
