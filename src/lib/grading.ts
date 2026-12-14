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

// --- Partial credit for small spelling slips ---------------------------------

/** 1 = correct, 0.5 = right answer with a small spelling slip, 0 = wrong. */
export type Credit = 0 | 0.5 | 1;

/** Edit distance where swapping two neighbouring letters counts as one change. */
export function editDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const d: number[][] = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[m][n];
}

const sameLetters = (a: string, b: string) => a.length === b.length && [...a].sort().join('') === [...b].sort().join('');

/** A misspelling of the expected word: one or two letters off, or the right letters in the wrong order. */
function isSlip(given: string, expected: string, maxEdits: number): boolean {
  if (given === expected) return true;
  if (expected.length < 3) return false; // "in"/"on", "a"/"an" are grammar, not spelling
  if (sameLetters(given, expected)) return true; // "uoy" for "you"
  const allowed = expected.length >= 6 ? maxEdits : 1;
  return editDistance(given, expected) <= allowed;
}

const plainWords = (s: string) => normalize(s).split(' ').filter(Boolean);
const expandedWords = (s: string) => expandContractions(normalize(s)).split(' ').filter(Boolean);

export interface GradeOptions {
  /**
   * 'dictation': whole sentences (listening). Up to two words may be misspelled.
   * 'gap': a word or phrase that tests grammar. One word may be misspelled, and it must not be
   *        another real English word (so "who" for "whom" or "want" for "went" stay wrong).
   */
  mode: 'dictation' | 'gap';
  isKnownWord?: (w: string) => boolean;
}

function wordCredit(g: string[], e: string[], opts: GradeOptions): Credit {
  if (!g.length || g.length !== e.length) return 0;
  const maxWords = opts.mode === 'dictation' ? 2 : 1;
  let wrongWords = 0;
  for (let k = 0; k < e.length; k++) {
    if (g[k] === e[k]) continue;
    wrongWords++;
    if (wrongWords > maxWords) return 0;
    // A missing apostrophe ("were" for "we're") is a slip too
    const gw = g[k].replace(/'/g, '');
    const ew = e[k].replace(/'/g, '');
    if (gw !== ew && !isSlip(gw, ew, 2)) return 0;
    if (opts.mode === 'gap' && gw !== ew && opts.isKnownWord?.(g[k])) return 0;
  }
  // In a dictation most of the sentence must be right.
  if (opts.mode === 'dictation' && e.length > 1 && wrongWords * 2 > e.length) return 0;
  return wrongWords ? 0.5 : 1;
}

const noApostrophes = (s: string) => normalize(s).replace(/'/g, '');

function creditFor(given: string, expected: string, opts: GradeOptions): Credit {
  if (sameAnswer(given, expected)) return 1;
  // In a dictation, capitals, punctuation and apostrophes don't count: "its quarter past two"
  // is a full point for "It's quarter past two." (In a gap they can be the point, as its / it's.)
  if (opts.mode === 'dictation' && noApostrophes(given) && noApostrophes(given) === noApostrophes(expected)) return 1;
  const a = wordCredit(plainWords(given), plainWords(expected), opts);
  const b = wordCredit(expandedWords(given), expandedWords(expected), opts);
  return Math.max(a, b) ? 0.5 : 0;
}

/** Best credit for a typed answer against all accepted answers. */
export function gradeTyped(given: string, expected: string[], opts: GradeOptions): Credit {
  let best: Credit = 0;
  for (const e of expected) {
    const c = creditFor(given, e, opts);
    if (c === 1) return 1;
    if (c > best) best = c;
  }
  return best;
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
