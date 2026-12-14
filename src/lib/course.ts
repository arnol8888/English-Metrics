// The course being learned (English or French) and its content, for pages and components.
import { levelKey, levelsFor, unitsFor, getLevel } from '../content';
import type { Level, LevelId, Unit } from '../content/types';
import { lastUnitOf, placementOf, useProgress, type LearnLanguage } from '../store/progress';
import { languageInfo, type LanguageInfo } from './languages';

/** The language being learned. English until the learner picks one. */
export function useLang(): LearnLanguage {
  return useProgress((s) => s.settings.language ?? 'en');
}

export interface Course {
  lang: LearnLanguage;
  info: LanguageInfo;
  levels: Level[];
  units: Unit[];
  getLevel: (id: string) => Level | undefined;
  /** Where this course stores a level's final exam ("A1" or "fr-A1"). */
  key: (levelId: string) => string;
  /** "inglés" or "francés", for sentences like "Escribe en francés". */
  langName: string;
}

const cache = new Map<LearnLanguage, Course>();

export function courseFor(lang: LearnLanguage): Course {
  let c = cache.get(lang);
  if (!c) {
    const info = languageInfo(lang);
    c = {
      lang,
      info,
      levels: levelsFor(lang),
      units: unitsFor(lang),
      getLevel: (id) => getLevel(id, lang),
      key: (id) => levelKey(lang, id),
      langName: info.name.toLowerCase(),
    };
    cache.set(lang, c);
  }
  return c;
}

export function useCourse(): Course {
  return courseFor(useLang());
}

/** The placement result of the current course. */
export function usePlacement(): { level: LevelId; date: string } | undefined {
  const lang = useLang();
  return useProgress((s) => placementOf(s, lang));
}

/** The last topic opened in the current course. */
export function useLastUnitId(): string | undefined {
  const lang = useLang();
  return useProgress((s) => lastUnitOf(s, lang));
}
