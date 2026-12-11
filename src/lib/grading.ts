import type { Exercise } from '../content/types';

/** Lowercase, unify apostrophes/quotes, drop end punctuation, collapse spaces. */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[‘’ʼ`´]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[.!?¡¿,;:"]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Expand the common, unambiguous contractions so "don't" = "do not". ('s and 'd are ambiguous and kept.) */
export function expandContractions(s: string): string {
  return s
    .replace(/\bcan't\b/g, 'cannot')
    .replace(/\bcan not\b/g, 'cannot')
    .replace(/\bwon't\b/g, 'will not')
    .replace(/\bshan't\b/g, 'shall not')
    .replace(/\bain't\b/g, 'am not')
    .replace(/n't\b/g, ' not')
    .replace(/'m\b/g, ' am')
    .replace(/'re\b/g, ' are')
    .replace(/'ve\b/g, ' have')
    .replace(/'ll\b/g, ' will')
    .replace(/\s+/g, ' ')
    .trim();
}

export function sameAnswer(given: string, expected: string): boolean {
  const g = normalize(given);
  const e = normalize(expected);
  if (!g) return false;
  if (g === e) return true;
  return expandContractions(g) === expandContractions(e);
}

export function matchesAny(given: string, expected: string[]): boolean {
  return expected.some((e) => sameAnswer(given, e));
}

/** Words for an order exercise (keeps the original tokens, so capitals and commas stay). */
export function orderTokens(sentence: string): string[] {
  return sentence
    .replace(/\s+([.!?])$/, '$1')
    .replace(/[.!?]$/, '')
    .split(/\s+/)
    .filter(Boolean);
}

/** The text shown as the correct answer for any exercise. */
export function correctAnswerText(ex: Exercise): string {
  switch (ex.type) {
    case 'mc':
      return ex.options[0];
    case 'fill':
      return ex.answers[0];
    case 'order':
      return ex.sentence;
    case 'listen':
      return ex.text;
    case 'match':
      return ex.pairs.map(([a, b]) => `${a} → ${b}`).join(' · ');
  }
}

/** Fill-in question with the answer placed in the gap, for review screens. */
export function filledSentence(q: string, answer: string): string {
  return q.includes('___') ? q.replace('___', answer) : `${q} → ${answer}`;
}
