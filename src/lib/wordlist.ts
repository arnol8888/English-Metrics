// Every word that appears in a course. Used to tell a spelling slip ("becuase")
// from a different real word ("who" for "whom"), which should not get partial credit.
import { unitsFor } from '../content';
import type { LearnLanguage } from '../store/progress';
import { expandContractions, normalize } from './grading';

const known: Partial<Record<LearnLanguage, Set<string>>> = {};

function add(set: Set<string>, text: string | undefined) {
  if (!text) return;
  for (const w of expandContractions(normalize(text.replace(/___/g, ' ').replace(/\([^)]*\)/g, ' '))).split(' ')) {
    const clean = w.replace(/[^a-zà-ÿœæ'-]/g, '');
    if (clean) set.add(clean);
  }
}

function build(lang: LearnLanguage): Set<string> {
  const set = new Set<string>();
  for (const u of unitsFor(lang)) {
    for (const v of u.vocab ?? []) {
      add(set, v.en);
      add(set, v.ex);
    }
    for (const s of u.lesson) for (const x of s.examples ?? []) add(set, x.en);
    for (const e of [...u.practice, ...u.exam]) {
      if (e.type === 'fill') e.answers.forEach((a) => add(set, a));
      if (e.type === 'mc') e.options.forEach((o) => add(set, o));
      if (e.type === 'order') add(set, e.sentence);
      if (e.type === 'listen') add(set, e.text);
      if (e.type === 'match') e.pairs.forEach(([a]) => add(set, a));
    }
  }
  return set;
}

/** A word of the English course. */
export function isKnownWord(w: string): boolean {
  return (known.en ??= build('en')).has(w);
}

/** The checker for a course's own words. */
export function knownWordIn(lang: LearnLanguage): (w: string) => boolean {
  return (w) => (known[lang] ??= build(lang)).has(w);
}
