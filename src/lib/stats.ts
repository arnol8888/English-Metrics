import { LEVELS } from '../content';
import type { Level } from '../content/types';
import type { UnitProgress } from '../store/progress';

export function levelStats(level: Level, units: Record<string, UnitProgress>) {
  const total = level.units.length;
  const passed = level.units.filter((u) => units[u.id]?.passedAt).length;
  const started = level.units.filter((u) => {
    const p = units[u.id];
    return p && !p.passedAt && (p.lessonDone || p.practiceBest > 0 || p.examAttempts > 0);
  }).length;
  return { total, passed, started, ratio: total ? passed / total : 0 };
}

export function overallStats(units: Record<string, UnitProgress>) {
  const total = LEVELS.reduce((n, l) => n + l.units.length, 0);
  const passed = Object.values(units).filter((u) => u.passedAt).length;
  return { total, passed, ratio: total ? passed / total : 0 };
}

/** First unit not yet passed, starting from a level (default: the first). */
export function nextRecommended(units: Record<string, UnitProgress>, fromLevel?: string) {
  const start = Math.max(0, LEVELS.findIndex((l) => l.id === fromLevel));
  for (const l of LEVELS.slice(start)) {
    const u = l.units.find((x) => !units[x.id]?.passedAt);
    if (u) return u;
  }
  return undefined;
}
