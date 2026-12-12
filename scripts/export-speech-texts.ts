// Lists every English sentence the app reads aloud, for scripts/generate_speech.py.
// Usage: npx tsx scripts/export-speech-texts.ts .speech/texts.json
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { ALL_UNITS } from '../src/content';
import { EXTRA_SPOKEN, speechKey, spokenText } from '../src/lib/speechKey';
import { BLU_ALL, bluKey } from '../src/lib/bluLines';

/** Blu's own voice: warm and a little brighter than the course voice. */
const BLU_VOICE = { voice: 'af_bella', speed: 1.05 };

const out = process.argv[2] ?? '.speech/texts.json';
const texts = new Set<string>(EXTRA_SPOKEN);
for (const u of ALL_UNITS) {
  for (const v of u.vocab ?? []) texts.add(v.en);
  for (const s of u.lesson) for (const e of s.examples ?? []) texts.add(e.en);
  for (const e of [...u.practice, ...u.exam]) if (e.type === 'listen') texts.add(e.text);
}

type Item = { key: string; text: string; voice?: string; speed?: number };
const items = new Map<string, Item>();
for (const t of texts) {
  const text = spokenText(t);
  if (text) items.set(speechKey(t), { key: speechKey(t), text });
}
for (const l of BLU_ALL) items.set(bluKey(l.en), { key: bluKey(l.en), text: spokenText(l.en), ...BLU_VOICE });
const list = [...items.values()].sort((a, b) => a.key.localeCompare(b.key));
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(list, null, 1) + '\n');
console.log(`${list.length} sentences → ${out}`);
