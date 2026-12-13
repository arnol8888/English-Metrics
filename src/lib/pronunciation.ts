// Written pronunciation of English words, from the CMU Pronouncing Dictionary (see src/data/pron.txt).
// Two ways to write it:
//  - 'es': respelled for Spanish speakers ("I'm fine" → "aim fáin" style), with an accent on the stressed vowel;
//  - 'ipa': the International Phonetic Alphabet (American English).
// The dictionary (about 125,000 words) is loaded only when a pronunciation is first needed.
import { useEffect, useState } from 'react';

export type PronStyle = 'es' | 'ipa';

const PHONES = 'AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW B CH D DH F G HH JH K L M N NG P R S SH T TH V W Y Z ZH'.split(' ');
const VOWELS = 15;
const ALPHABET = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&()*+,-./:;<=>?@[]^_{|}~';

/** A sound with its stress: 0 none, 1 main, 2 second (vowels only). */
export interface Phone {
  p: string;
  stress?: 0 | 1 | 2;
}

export function decode(codes: string): Phone[] {
  return [...codes].map((c) => {
    const n = ALPHABET.indexOf(c);
    if (n < VOWELS * 3) return { p: PHONES[Math.floor(n / 3)], stress: (n % 3) as 0 | 1 | 2 };
    return { p: PHONES[VOWELS + n - VOWELS * 3] };
  });
}

/** Parses the dictionary text into word → codes. */
export function parseDictionary(text: string): Map<string, string> {
  const m = new Map<string, string>();
  for (const line of text.split(/\r?\n/)) {
    const tab = line.indexOf('\t');
    if (tab > 0) m.set(line.slice(0, tab), line.slice(tab + 1));
  }
  return m;
}

let dict: Map<string, string> | null = null;
let loading: Promise<Map<string, string>> | null = null;

export function loadPronunciations(): Promise<Map<string, string>> {
  if (dict) return Promise.resolve(dict);
  loading ??= import('../data/pron.txt?raw').then((m) => (dict = parseDictionary(m.default)));
  return loading;
}

/** For tests and tools that already have the text. */
export function setDictionary(d: Map<string, string>) {
  dict = d;
}

// ---------------------------------------------------------------- Spanish-friendly respelling

const ES_VOWEL: Record<string, string> = {
  AA: 'a', AE: 'a', AH: 'a', AO: 'o', AW: 'au', AY: 'ai', EH: 'e', ER: 'er', EY: 'ei', IH: 'i', IY: 'i', OW: 'ou', OY: 'oi', UH: 'u', UW: 'u',
};
const ES_CONS: Record<string, string> = {
  B: 'b', CH: 'ch', D: 'd', DH: 'd', F: 'f', G: 'g', HH: 'j', JH: 'y', K: 'k', L: 'l', M: 'm', N: 'n', NG: 'ng', P: 'p', R: 'r', S: 's', SH: 'sh',
  T: 't', TH: 'z', V: 'v', W: 'w', Y: 'y', Z: 's', ZH: 'sh',
};
const ACCENT: Record<string, string> = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
const isVowel = (p: string) => p in ES_VOWEL;

/** Little words whose usual spelling for learners is better known. */
const ES_WORDS: Record<string, string> = { the: 'de', a: 'a', of: 'av', to: 'tu' };

/** "K IH1 CH AH0 N" → "kíchen". */
export function respell(phones: Phone[]): string {
  const vowels = phones.filter((x) => isVowel(x.p)).length;
  let out = '';
  phones.forEach((x, i) => {
    const next = phones[i + 1];
    if (isVowel(x.p)) {
      let v = ES_VOWEL[x.p];
      // An unstressed "uh" sound before a final n, l or m sounds closer to "e": kitchen → kíchen, little → lítel.
      const rest = phones.slice(i + 2).map((y) => y.p).join(' ');
      if (x.p === 'AH' && !x.stress && i > 0 && next && ['N', 'L', 'M'].includes(next.p) && ['', 'Z', 'D', 'S'].includes(rest)) v = 'e';
      if (vowels > 1 && x.stress === 1) v = ACCENT[v[0]] + v.slice(1);
      out += v;
      return;
    }
    let c = ES_CONS[x.p];
    const nextV = next && isVowel(next.p) ? ES_VOWEL[next.p][0] : '';
    if (x.p === 'G' && (nextV === 'e' || nextV === 'i')) c = 'gu'; // get → guet
    if (x.p === 'JH' && (!next || !isVowel(next.p))) c = 'ch'; // orange → órench, vegetables → véchtabels
    if (x.p === 'Y' && nextV === 'i') c = 'y';
    out += c;
  });
  return out;
}

// ---------------------------------------------------------------- IPA

const IPA_VOWEL: Record<string, string> = {
  AA: 'ɑ', AE: 'æ', AO: 'ɔ', AW: 'aʊ', AY: 'aɪ', EH: 'ɛ', EY: 'eɪ', IH: 'ɪ', IY: 'i', OW: 'oʊ', OY: 'ɔɪ', UH: 'ʊ', UW: 'u',
};
const IPA_CONS: Record<string, string> = {
  B: 'b', CH: 'tʃ', D: 'd', DH: 'ð', F: 'f', G: 'ɡ', HH: 'h', JH: 'dʒ', K: 'k', L: 'l', M: 'm', N: 'n', NG: 'ŋ', P: 'p', R: 'r', S: 's', SH: 'ʃ',
  T: 't', TH: 'θ', V: 'v', W: 'w', Y: 'j', Z: 'z', ZH: 'ʒ',
};

/** Consonant groups that can start an English syllable, so the stress mark goes before them. */
const ONSET = new Set(
  'P R,P L,B R,B L,T R,D R,K R,K L,G R,G L,F R,F L,TH R,SH R,S P,S T,S K,S M,S N,S L,S W,T W,K W,D W,G W,P Y,B Y,F Y,V Y,K Y,M Y,H Y,HH Y,S P R,S T R,S K R,S P L,S K W,S P Y,S K Y'
    .split(',')
    .map((x) => x.trim()),
);

export function toIpa(phones: Phone[]): string {
  const many = phones.filter((x) => isVowel(x.p)).length > 1;
  const parts = phones.map((x) => {
    if (!isVowel(x.p)) return IPA_CONS[x.p];
    return x.p === 'AH' ? (x.stress ? 'ʌ' : 'ə') : x.p === 'ER' ? (x.stress ? 'ɝ' : 'ɚ') : IPA_VOWEL[x.p];
  });
  if (many) {
    const v = phones.findIndex((x) => x.stress === 1);
    if (v >= 0) {
      // Walk back over the consonants that can begin the stressed syllable.
      let start = v;
      while (start > 0 && !isVowel(phones[start - 1].p)) {
        const group = phones.slice(start - 1, v).map((x) => x.p);
        if (group.length > 1 && !ONSET.has(group.join(' '))) break;
        if (group.length === 1 && phones[start - 1].p === 'NG') break;
        start--;
      }
      parts[start] = 'ˈ' + parts[start];
    }
  }
  return parts.join('');
}

// ---------------------------------------------------------------- words and phrases

/** The words of a headword or sentence: "(to) look after / take care of" → [["look","after"],["take","care","of"]]. */
export function phraseForms(text: string): string[][] {
  return text
    .replace(/\([^)]*\)/g, ' ')
    .replace(/…|\.\.\./g, ' ')
    .split('/')
    .map((f) =>
      f
        .toLowerCase()
        .replace(/[‘’`´]/g, "'")
        .split(/[\s,.;:!?"“”()[\]–—-]+/)
        .map((w) => w.replace(/^'+|'+$/g, ''))
        .filter((w) => /[a-z]/.test(w)),
    )
    .filter((ws) => ws.length);
}

/** "K IH1 CH AH0 N" → sounds. */
export function fromArpabet(s: string): Phone[] {
  return s.split(' ').map((x) => {
    const m = x.match(/^([A-Z]+)([012])?$/)!;
    return m[2] ? { p: m[1], stress: Number(m[2]) as 0 | 1 | 2 } : { p: m[1] };
  });
}

/** Course words the dictionary lacks (mostly British). */
const EXTRA: Record<string, string> = {
  postcode: 'P OW1 S T K OW2 D',
  funnily: 'F AH1 N AH0 L IY0',
  elision: 'IH0 L IH1 ZH AH0 N',
  knackered: 'N AE1 K ER0 D',
  skint: 'S K IH1 N T',
  simile: 'S IH1 M AH0 L IY0',
  signposting: 'S AY1 N P OW2 S T IH0 NG',
  manoeuvre: 'M AH0 N UW1 V ER0',
  maths: 'M AE1 TH S',
  pe: 'P IY2 IY1',
};

/** One word's sounds, or null when the dictionary doesn't have it. British spellings fall back to American ones. */
export function wordPhones(word: string, d: Map<string, string> | null = dict): Phone[] | null {
  if (!d) return null;
  const w = word.toLowerCase();
  if (EXTRA[w]) return fromArpabet(EXTRA[w]);
  const tries = [w, w.replace(/our(s?)$/, 'or$1'), w.replace(/is(e|ed|es|ing|ation)$/, 'iz$1'), w.replace(/tre(s?)$/, 'ter$1'), w.replace(/ogue$/, 'og')];
  for (const t of tries) {
    const c = d.get(t);
    if (c) return decode(c);
  }
  if (w.endsWith("'s")) {
    const base = wordPhones(w.slice(0, -2), d);
    if (base) return [...base, { p: 'Z' }];
  }
  return null;
}

/**
 * The written pronunciation of a word, phrase or sentence. Words the dictionary doesn't know are
 * left as written, between ‹ ›. Returns null when nothing at all is known (or the dictionary isn't loaded).
 */
export function pronounce(text: string, style: PronStyle = 'es', d: Map<string, string> | null = dict): string | null {
  if (!d) return null;
  let known = 0;
  const forms = phraseForms(text).map((words) =>
    words
      .map((w) => {
        const ph = wordPhones(w, d);
        if (!ph) return `‹${w}›`;
        known++;
        return style === 'ipa' ? toIpa(ph) : (ES_WORDS[w] ?? respell(ph));
      })
      .join(' '),
  );
  return known ? forms.join(' / ') : null;
}

/** React hook: the pronunciation of `text`, once the dictionary has loaded. */
export function usePronunciation(text: string, style: PronStyle = 'es', enabled = true): string | null {
  const [ready, setReady] = useState(!!dict);
  useEffect(() => {
    if (!enabled || dict) return;
    let live = true;
    loadPronunciations().then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, [enabled]);
  return enabled && ready ? pronounce(text, style) : null;
}
