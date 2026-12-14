import { levelsFor } from '../content';
import type { LearnLanguage } from '../store/progress';
import type { Exercise, LevelId } from '../content/types';
import { hashString, seeded, shuffle } from './random';

export const PASS_MARK = 0.7;

/** Final exam of a level: two questions from every unit exam, shuffled. */
export function buildLevelExam(level: LevelId, seed = Date.now(), lang: LearnLanguage = 'en'): Exercise[] {
  const rnd = seeded(seed ^ hashString(level));
  const lv = levelsFor(lang).find((l) => l.id === level);
  if (!lv) return [];
  const picked: Exercise[] = [];
  for (const u of lv.units) {
    const pool = u.exam.filter((e) => e.type !== 'match');
    picked.push(...shuffle(pool, rnd).slice(0, 2));
  }
  return shuffle(picked, rnd).slice(0, 40);
}

export interface PlacementQuestion {
  level: LevelId;
  exercise: Exercise;
}

/** Placement test: 6 multiple-choice or gap-fill questions per level. */
export function buildPlacementTest(seed = Date.now(), lang: LearnLanguage = 'en'): PlacementQuestion[] {
  const rnd = seeded(seed);
  const out: PlacementQuestion[] = [];
  for (const lv of levelsFor(lang)) {
    if (!lv.units.length) continue;
    const pool = lv.units.flatMap((u) => u.exam.filter((e) => e.type === 'mc' || e.type === 'fill'));
    for (const e of shuffle(pool, rnd).slice(0, 6)) out.push({ level: lv.id, exercise: e });
  }
  return out;
}

/** Recommended level: the highest level where you got at least 4/6, with every level below also passed. */
export function placementResult(results: { level: LevelId; correct: boolean }[], lang: LearnLanguage = 'en'): LevelId {
  const LEVELS = levelsFor(lang).filter((l) => l.units.length);
  let recommended: LevelId = 'A1';
  for (const lv of LEVELS) {
    const rows = results.filter((r) => r.level === lv.id);
    if (!rows.length) break;
    const ok = rows.filter((r) => r.correct).length / rows.length;
    if (ok >= 4 / 6) {
      const idx = LEVELS.findIndex((l) => l.id === lv.id);
      recommended = (LEVELS[idx + 1]?.id ?? lv.id) as LevelId;
    } else {
      recommended = lv.id;
      break;
    }
  }
  return recommended;
}
