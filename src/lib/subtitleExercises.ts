// Exercises built from the real lines of an episode the learner imported.
import type { Exercise, LevelId } from '../content/types';
import { vocabPool } from './practice';
import { seeded, shuffle } from './random';
import { levelIndex, tokenize, type SubLine, type WordInfo } from './subtitles';

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

/** Lines that read as a clean sentence: letters, normal punctuation, a sensible length. */
export function usableLines(lines: SubLine[], min: number, max: number): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const l of lines) {
    const t = l.text.trim();
    const n = words(t);
    if (n < min || n > max) continue;
    if (!/^[A-Za-z0-9 ,.'!?-]+$/.test(t) || /\.\.\.|--/.test(t)) continue;
    if (seen.has(t.toLowerCase())) continue;
    seen.add(t.toLowerCase());
    out.push(t);
  }
  return out;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The line with the word replaced by ___, or null when the word isn't there as a whole word. */
export function blankOut(line: string, form: string): string | null {
  const re = new RegExp(`(^|[^A-Za-z'])${escapeRe(form)}(?![A-Za-z'])`);
  if (!re.test(line)) return null;
  return line.replace(re, (_m, pre: string) => `${pre}___`);
}

/** Wrong meanings for a multiple-choice question, taken from course words near the same level. */
function wrongMeanings(right: string, level: LevelId | undefined, n: number, rnd: () => number): string[] {
  const pool = vocabPool(level ?? 'all');
  const near = pool.length >= 8 ? pool : vocabPool('all');
  const used = new Set([right.toLowerCase()]);
  const out: string[] = [];
  for (const v of shuffle(near, rnd)) {
    const k = v.es.toLowerCase();
    if (used.has(k)) continue;
    used.add(k);
    out.push(v.es);
    if (out.length === n) break;
  }
  return out;
}

export interface SubtitleRoundOptions {
  lines: SubLine[];
  /** Course words found in the episode (they have a meaning). */
  words: WordInfo[];
  learner: LevelId;
  count: number;
  seed: number;
  /** Exam questions avoid matching pairs and lean on meaning and gaps. */
  exam?: boolean;
}

/** A round of practice (or Blu's quiz) made only from the episode's own lines and words. */
export function buildSubtitleRound(o: SubtitleRoundOptions): Exercise[] {
  const rnd = seeded(o.seed);
  const me = levelIndex(o.learner);
  // Words of the learner's level first, then harder ones, then easier ones.
  const rank = (w: WordInfo) => {
    const d = levelIndex(w.level!) - me;
    return d >= 0 && d <= 1 ? 0 : d > 1 ? 1 : 2;
  };
  const known = shuffle(
    o.words.filter((w) => w.es && w.level),
    rnd,
  ).sort((a, b) => rank(a) - rank(b));

  const gapItems: Exercise[] = [];
  const meaningItems: Exercise[] = [];
  // Each word gives one question: a gap or its meaning, taking turns.
  known.forEach((w, k) => {
    const blanked = blankOut(w.example, w.form);
    const n = words(w.example);
    const gap: Exercise | null =
      blanked && n >= 3 && n <= 16 && w.form.split(' ').length <= 2
        ? { type: 'fill', q: `${blanked} (**${w.es}**)`, answers: [w.form.toLowerCase()], explain: `En el capítulo: *${w.example}*` }
        : null;
    const wrong = wrongMeanings(w.es!, w.level, 3, rnd);
    const meaning: Exercise | null =
      wrong.length === 3
        ? {
            type: 'mc',
            q: `¿Qué significa **${w.form}** en esta frase del capítulo? "${w.example}"`,
            options: [w.es!, ...wrong],
            explain: `**${w.word}** = ${w.es}`,
          }
        : null;
    if (gap && (k % 2 === 0 || !meaning)) gapItems.push(gap);
    else if (meaning) meaningItems.push(meaning);
  });

  const orderItems: Exercise[] = shuffle(usableLines(o.lines, 4, o.exam ? 9 : 8), rnd)
    .filter((t) => tokenize(t).length >= 4)
    .map((sentence) => ({ type: 'order' as const, sentence, explain: 'Esta frase sale tal cual en el capítulo.' }));

  const matchItems: Exercise[] = [];
  if (!o.exam) {
    const pairs: [string, string][] = [];
    const usedEs = new Set<string>();
    for (const w of known) {
      if (usedEs.has(w.es!) || w.word.length > 22) continue;
      usedEs.add(w.es!);
      pairs.push([w.word.split('/')[0].trim(), w.es!]);
      if (pairs.length === 4) {
        matchItems.push({ type: 'match', q: 'Une cada palabra del capítulo con su significado.', pairs: pairs.splice(0) });
        if (matchItems.length === 2) break;
      }
    }
  }

  // A fixed rhythm so every round mixes kinds of exercise; empty slots are filled with whatever is left.
  const pattern = o.exam ? ['mc', 'fill', 'order', 'mc', 'fill', 'order', 'mc', 'fill'] : ['fill', 'mc', 'order', 'fill', 'mc', 'match', 'order', 'fill', 'mc', 'order'];
  const take: Record<string, Exercise[]> = { fill: gapItems, mc: meaningItems, order: orderItems, match: matchItems };
  const out: Exercise[] = [];
  const usedQ = new Set<string>();
  const key = (e: Exercise) => (e.type === 'order' ? e.sentence : e.type === 'match' ? e.pairs.join() : e.type === 'listen' ? e.text : e.q);
  const pull = (kind: string) => {
    const list = take[kind];
    while (list.length) {
      const e = list.shift()!;
      if (usedQ.has(key(e))) continue;
      usedQ.add(key(e));
      return e;
    }
    return undefined;
  };
  for (let k = 0; out.length < o.count && k < o.count * 3; k++) {
    const kind = pattern[k % pattern.length];
    const e = pull(kind) ?? pull('order') ?? pull('mc') ?? pull('fill');
    if (!e) break;
    out.push(e);
  }
  return out;
}
