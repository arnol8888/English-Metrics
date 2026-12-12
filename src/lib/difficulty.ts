import type { Exercise } from '../content/types';

/**
 * Exercises go from the gentlest kind to the most demanding: choosing and matching first,
 * then ordering words, then writing, and dictation last. Within one kind the authored order stays.
 */
const RANK: Record<Exercise['type'], number> = { mc: 0, match: 1, order: 2, fill: 3, listen: 4 };

const cache = new WeakMap<Exercise[], Exercise[]>();

export function easyFirst(list: Exercise[]): Exercise[] {
  let sorted = cache.get(list);
  if (!sorted) {
    sorted = list
      .map((ex, i) => ({ ex, i }))
      .sort((a, b) => RANK[a.ex.type] - RANK[b.ex.type] || a.i - b.i)
      .map((x) => x.ex);
    cache.set(list, sorted);
  }
  return sorted;
}
