import type { Unit } from './types';

/**
 * Places extra units inside a level's list, each right after the unit whose id is given,
 * so new topics appear where a coursebook would teach them. Entries are applied in order,
 * so one new unit can follow another. An unknown id adds the unit at the end.
 */
export function insertAfter(base: Unit[], extras: [string, Unit][]): Unit[] {
  const out = [...base];
  for (const [afterId, unit] of extras) {
    const i = out.findIndex((u) => u.id === afterId);
    out.splice(i < 0 ? out.length : i + 1, 0, unit);
  }
  return out;
}
