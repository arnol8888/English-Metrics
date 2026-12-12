// Every English word that appears in the course. Used to tell a spelling slip ("becuase")
// from a different real word ("who" for "whom"), which should not get partial credit.
import { ALL_UNITS } from '../content';
import { expandContractions, normalize } from './grading';

let known: Set<string> | null = null;

function add(set: Set<string>, text: string | undefined) {
  if (!text) return;
  for (const w of expandContractions(normalize(text.replace(/___/g, ' ').replace(/\([^)]*\)/g, ' '))).split(' ')) {
    const clean = w.replace(/[^a-z'-]/g, '');
    if (clean) set.add(clean);
  }
}

export function isKnownWord(w: string): boolean {
  if (!known) {
    known = new Set();
    for (const u of ALL_UNITS) {
      for (const v of u.vocab ?? []) {
        add(known, v.en);
        add(known, v.ex);
      }
      for (const s of u.lesson) for (const x of s.examples ?? []) add(known, x.en);
      for (const e of [...u.practice, ...u.exam]) {
        if (e.type === 'fill') e.answers.forEach((a) => add(known!, a));
        if (e.type === 'mc') e.options.forEach((o) => add(known!, o));
        if (e.type === 'order') add(known, e.sentence);
        if (e.type === 'listen') add(known, e.text);
        if (e.type === 'match') e.pairs.forEach(([a]) => add(known!, a));
      }
    }
  }
  return known.has(w);
}
