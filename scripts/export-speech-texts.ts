// Lists every English sentence the app reads aloud, for scripts/generate_speech.py.
// Usage: npx tsx scripts/export-speech-texts.ts .speech/texts.json
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { ALL_UNITS } from '../src/content';
import { allFormulaSentences } from '../src/content/formulas';
import { EXTRA_SPOKEN, speechKey, spokenText } from '../src/lib/speechKey';
import { BLU_ALL, bluKey } from '../src/lib/bluLines';

/**
 * Blu's own voice: a cartoon voice. It is recorded a little slower and then raised
 * by `pitch` semitones, which also speeds it up, so it ends up higher, brighter and
 * at a lively pace (about 1.1x).
 */
const BLU_VOICE = { voice: 'af_bella', speed: 0.85, pitch: 4.5 };

const out = process.argv[2] ?? '.speech/texts.json';
const texts = new Set<string>(EXTRA_SPOKEN);
for (const u of ALL_UNITS) {
  for (const v of u.vocab ?? []) texts.add(v.en);
  for (const s of u.lesson) for (const e of s.examples ?? []) texts.add(e.en);
  for (const e of [...u.practice, ...u.exam]) if (e.type === 'listen') texts.add(e.text);
}
for (const f of allFormulaSentences()) texts.add(f);

type Item = { key: string; text: string; voice?: string; speed?: number; pitch?: number };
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
