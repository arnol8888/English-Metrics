// Written pronunciation of French words. The IPA comes from espeak-ng at build time
// (scripts/build_french_pron.py → src/content/fr/pron.json) and is respelled here for Spanish speakers.
import { useEffect, useState } from 'react';
import type { PronStyle } from './pronunciation';

const NASAL: Record<string, string> = { 'ɑ': 'ã', 'ɔ': 'õ', 'ɛ': 'ẽ', 'œ': 'ẽ', a: 'ã', o: 'õ', e: 'ẽ' };
const ES: Record<string, string> = {
  a: 'a', 'ɑ': 'a', e: 'e', 'ɛ': 'e', i: 'i', 'ɪ': 'i', o: 'o', 'ɔ': 'o', u: 'u', y: 'ü', 'ø': 'ö', 'œ': 'ö', 'ə': 'ö',
  'ʃ': 'sh', 'ʒ': 'zh', 'ɲ': 'ñ', j: 'y', w: 'u', 'ɥ': 'ü', 'ʁ': 'r', r: 'r', 'ɡ': 'g', g: 'g', 'ŋ': 'ng',
  b: 'b', d: 'd', f: 'f', k: 'k', l: 'l', m: 'm', n: 'n', p: 'p', s: 's', t: 't', v: 'v', z: 'z', x: 'j',
};
const IPA_VOWELS = new Set(['a', 'ɑ', 'e', 'ɛ', 'i', 'ɪ', 'o', 'ɔ', 'u', 'y', 'ø', 'œ', 'ə']);
const TILDE = '̃';

/** Liaison: espeak writes "lez ɑ̃fɑ̃"; learners read it better as "le zãfã". */
function moveLiaison(words: string[]): string[] {
  const out = [...words];
  for (let i = 0; i < out.length - 1; i++) {
    const w = out[i];
    const next = out[i + 1];
    const last = w.slice(-1);
    if ((last === 'z' || last === 't') && w.length > 1 && IPA_VOWELS.has(next[0])) {
      out[i] = w.slice(0, -1);
      out[i + 1] = last + next;
    }
  }
  return out;
}

/** One French word in IPA → its respelling. */
function respellWord(ipa: string): string {
  let out = '';
  const chars = [...ipa];
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (chars[i + 1] === TILDE && NASAL[c]) {
      out += NASAL[c];
      i++;
      continue;
    }
    if (c === TILDE || c === 'ː') continue;
    const r = ES[c] ?? c;
    // Spanish spelling: "gi", "ge" sound like "ji", so write "gui", "gue"
    out += r === 'g' && /^[ieẽ]/.test(ES[chars[i + 1]] ?? chars[i + 1] ?? '') ? 'gu' : r;
  }
  return out;
}

/** "lez ɑ̃fɑ̃" → "le zãfã". */
export function ipaToSpanish(ipa: string): string {
  return ipa
    .split(/(\s*[,;]\s*)/)
    .map((part) => (/^\s*[,;]\s*$/.test(part) ? part : moveLiaison(part.split(' ').filter(Boolean)).map(respellWord).join(' ')))
    .join('');
}

let table: Record<string, string> | null = null;
let loading: Promise<Record<string, string>> | null = null;

export function loadFrenchPronunciations(): Promise<Record<string, string>> {
  if (table) return Promise.resolve(table);
  loading ??= import('../content/fr/pron.json').then((m) => (table = (m.default ?? m) as Record<string, string>));
  return loading;
}

export function frenchPronounce(text: string, style: PronStyle, t: Record<string, string> | null = table): string | null {
  const ipa = t?.[text];
  if (!ipa) return null;
  return style === 'ipa' ? moveLiaison(ipa.split(' ')).join(' ') : ipaToSpanish(ipa);
}

/** React hook: the pronunciation of a French vocabulary entry, once the table is loaded. */
export function useFrenchPronunciation(text: string, style: PronStyle, enabled = true): string | null {
  const [, setReady] = useState(!!table);
  useEffect(() => {
    if (!enabled || table) return;
    let live = true;
    loadFrenchPronunciations().then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, [enabled]);
  return enabled ? frenchPronounce(text, style) : null;
}
