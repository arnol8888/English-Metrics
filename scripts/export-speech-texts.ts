// Lists every sentence the app reads aloud (English and French), for scripts/generate_speech.py.
// Usage: npx tsx scripts/export-speech-texts.ts .speech/texts.json
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { ALL_UNITS, FR_UNITS } from '../src/content';
import { allFormulaSentences } from '../src/content/formulas';
import { audioKey, EXTRA_SPOKEN, EXTRA_SPOKEN_FR, speechKey, spokenText } from '../src/lib/speechKey';
import { BLU_ALL, BLU_ALL_FR, bluKey, bluKeyFr } from '../src/lib/bluLines';
import type { Unit } from '../src/content/types';

/**
 * Blu's own voice: a cartoon voice. It is recorded a little slower and then raised
 * by `pitch` semitones, which also speeds it up, so it ends up higher, brighter and
 * at a lively pace (about 1.1x).
 */
const BLU_VOICE = { voice: 'af_bella', speed: 0.85, pitch: 4.5 };

/** Kokoro's French voice, and Blu's French voice (the same cartoon treatment). */
const FR_VOICE = { lang: 'f', voice: 'ff_siwis' };
const BLU_VOICE_FR = { lang: 'f', voice: 'ff_siwis', speed: 0.85, pitch: 4.5 };

const out = process.argv[2] ?? '.speech/texts.json';

function courseTexts(units: Unit[], extra: string[]): Set<string> {
  const texts = new Set<string>(extra);
  for (const u of units) {
    for (const v of u.vocab ?? []) texts.add(v.en);
    for (const s of u.lesson) {
      for (const e of s.examples ?? []) texts.add(e.en);
      for (const a of s.alphabet ?? []) texts.add(a.say);
      for (const w of s.spell ?? []) texts.add(w.say);
    }
    for (const e of [...u.practice, ...u.exam]) if (e.type === 'listen') texts.add(e.text);
  }
  return texts;
}

const texts = courseTexts(ALL_UNITS, EXTRA_SPOKEN);
for (const f of allFormulaSentences('en')) texts.add(f);
const textsFr = courseTexts(FR_UNITS, EXTRA_SPOKEN_FR);
for (const f of allFormulaSentences('fr')) textsFr.add(f);

type Item = { key: string; text: string; lang?: string; voice?: string; speed?: number; pitch?: number };
const items = new Map<string, Item>();
for (const t of texts) {
  const text = spokenText(t);
  if (text) items.set(speechKey(t), { key: speechKey(t), text });
}
for (const t of textsFr) {
  const text = spokenText(t);
  if (text) items.set(audioKey(t, 'fr'), { key: audioKey(t, 'fr'), text, ...FR_VOICE });
}
for (const l of BLU_ALL) items.set(bluKey(l.en), { key: bluKey(l.en), text: spokenText(l.en), ...BLU_VOICE });
for (const l of BLU_ALL_FR) items.set(bluKeyFr(l.en), { key: bluKeyFr(l.en), text: spokenText(l.en), ...BLU_VOICE_FR });
const list = [...items.values()].sort((a, b) => a.key.localeCompare(b.key));
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(list, null, 1) + '\n');
console.log(`${list.length} sentences → ${out}`);
