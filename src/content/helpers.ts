import type {
  Example,
  FillExercise,
  ListenExercise,
  MatchExercise,
  MCExercise,
  OrderExercise,
  VocabItem,
} from './types';

// Small helpers that keep the content files short and readable.

/** Multiple choice: the FIRST option is the correct one (the app shuffles them). */
export const mc = (q: string, options: string[], explain?: string): MCExercise => ({
  type: 'mc',
  q,
  options,
  explain,
});

/** Gap fill: use ___ in the question. `answers` can be a string or a list of accepted answers. */
export const fill = (q: string, answers: string | string[], explain?: string): FillExercise => ({
  type: 'fill',
  q,
  answers: Array.isArray(answers) ? answers : [answers],
  explain,
});

/** Word order: give the correct sentence; the app shuffles the words. */
export const order = (sentence: string, es?: string, alt?: string[]): OrderExercise => ({
  type: 'order',
  sentence,
  es,
  alt,
});

/** Matching pairs. */
export const match = (pairs: [string, string][], q?: string): MatchExercise => ({
  type: 'match',
  pairs,
  q,
});

/** Listening dictation (text-to-speech). */
export const listen = (text: string, explain?: string): ListenExercise => ({
  type: 'listen',
  text,
  explain,
});

/** Example pair helper: ex('I am happy.', 'Estoy feliz.') */
export const ex = (en: string, es: string): Example => ({ en, es });

/**
 * Compact vocabulary list: each line "english | español | example (optional)".
 */
export const vocab = (lines: string): VocabItem[] =>
  lines
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [en, es, exm] = l.split('|').map((s) => s.trim());
      return exm ? { en, es, ex: exm } : { en, es };
    });
