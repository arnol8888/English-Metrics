import { levelsFor } from '../content';
import type { LearnLanguage } from '../store/progress';
import type { Level, Unit } from '../content/types';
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

export function overallStats(units: Record<string, UnitProgress>, lang: LearnLanguage = 'en') {
  const all = levelsFor(lang).flatMap((l) => l.units);
  const total = all.length;
  const passed = all.filter((u) => units[u.id]?.passedAt).length;
  return { total, passed, ratio: total ? passed / total : 0 };
}

/** First unit not yet passed, starting from a level (default: the first). */
export function nextRecommended(units: Record<string, UnitProgress>, fromLevel?: string, lang: LearnLanguage = 'en') {
  const LEVELS = levelsFor(lang);
  const start = Math.max(0, LEVELS.findIndex((l) => l.id === fromLevel));
  for (const l of LEVELS.slice(start)) {
    const u = l.units.find((x) => !units[x.id]?.passedAt);
    if (u) return u;
  }
  return undefined;
}

export type StepId = 'lesson' | 'vocab' | 'practice' | 'exam';
export const STEP_LABEL: Record<StepId, string> = { lesson: 'Lección', vocab: 'Vocabulario', practice: 'Práctica', exam: 'Examen' };

/** The steps of a topic in order, each marked done. A later step done counts the earlier ones as done. */
export function unitSteps(unit: Unit, p?: UnitProgress): { id: StepId; label: string; done: boolean }[] {
  const ids: StepId[] = ['lesson', ...(unit.vocab?.length ? (['vocab'] as StepId[]) : []), 'practice', 'exam'];
  const own: Record<StepId, boolean> = {
    lesson: !!p?.lessonDone,
    vocab: !!p?.vocabDone,
    practice: (p?.practiceBest ?? 0) > 0,
    exam: !!p?.passedAt || (p?.examAttempts ?? 0) > 0,
  };
  return ids.map((id, i) => ({ id, label: STEP_LABEL[id], done: ids.slice(i).some((x) => own[x]) && (id !== 'exam' || !!p?.passedAt) }));
}

/** The step to do next in a topic, or 'done' once its exam is passed. */
export function nextStep(unit: Unit, p?: UnitProgress): StepId | 'done' {
  if (p?.passedAt) return 'done';
  return unitSteps(unit, p).find((s) => !s.done)?.id ?? 'exam';
}
