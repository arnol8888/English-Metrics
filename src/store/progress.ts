import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LevelId } from '../content/types';
import { PASS_MARK } from '../lib/exams';

export interface UnitProgress {
  lessonDone: boolean;
  vocabDone?: boolean;
  practiceBest: number; // 0..1
  examBest: number; // 0..1
  examAttempts: number;
  passedAt?: string;
}

export interface ExamRecord {
  kind: 'unit' | 'level' | 'placement';
  ref: string; // unit id, level id or 'placement'
  score: number; // 0..1
  date: string;
}

export interface CardState {
  box: number; // Leitner box 0..5
  due: string; // YYYY-MM-DD
}

/** Languages the app can teach. */
export type LearnLanguage = 'en' | 'fr';

export interface Settings {
  /** The language being learned. Empty until the learner picks one on the first screen. */
  language?: LearnLanguage;
  voiceURI?: string;
  rate: number;
  showTranslations: boolean;
  dailyGoal: number; // XP per day
  name: string;
  /** Show Blu, the animated teacher. Missing means yes. */
  showTeacher?: boolean;
  /** Sound effects for answers. Missing means on. */
  sounds?: boolean;
  /** 0..1. Missing means 0.6. */
  soundVolume?: number;
  /** Blu says short English lines out loud. On unless turned off. */
  bluVoice?: boolean;
  /** Written pronunciation: 'es' respelled for Spanish speakers (default), 'ipa', or 'off'. */
  pronunciation?: 'es' | 'ipa' | 'off';
  /** Missing means dark. */
  theme?: 'dark' | 'light';
  /** 'soft' keeps the app calm: no tilt, ripples or scroll effects. */
  motion?: 'full' | 'soft';
}

interface State {
  units: Record<string, UnitProgress>;
  levelExams: Record<string, { best: number; attempts: number; passedAt?: string }>;
  history: ExamRecord[];
  xp: number;
  activity: Record<string, number>; // day -> xp
  streak: { count: number; lastDay?: string };
  cards: Record<string, CardState>; // key = unitId::word
  /** The last English topic opened. */
  lastUnit?: string;
  /** The last French topic opened. */
  lastUnitFr?: string;
  /** English placement test result. */
  placement?: { level: LevelId; date: string };
  /** French placement test result. */
  placementFr?: { level: LevelId; date: string };
  settings: Settings;

  addXp: (n: number) => void;
  markLesson: (unitId: string) => void;
  markVocab: (unitId: string) => void;
  recordPractice: (unitId: string, score: number, correct: number) => void;
  recordExam: (unitId: string, score: number) => void;
  /** `key` is the level id for English ("A1") and "fr-A1" for French (see levelKey). */
  recordLevelExam: (key: string, score: number) => void;
  recordPlacement: (level: LevelId, score: number, lang?: LearnLanguage) => void;
  reviewCard: (key: string, known: boolean) => void;
  setLastUnit: (id: string) => void;
  updateSettings: (s: Partial<Settings>) => void;
  importData: (data: unknown) => boolean;
  reset: () => void;
}

export const today = (d = new Date()) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const addDays = (day: string, n: number) => {
  const [y, m, d] = day.split('-').map(Number);
  return today(new Date(y, m - 1, d + n));
};

const BOX_DAYS = [0, 1, 2, 4, 8, 16];

const emptyUnit = (): UnitProgress => ({ lessonDone: false, practiceBest: 0, examBest: 0, examAttempts: 0 });

const initial = {
  units: {},
  levelExams: {},
  history: [],
  xp: 0,
  activity: {},
  streak: { count: 0 },
  cards: {},
  lastUnit: undefined,
  lastUnitFr: undefined,
  placement: undefined,
  placementFr: undefined,
  settings: { rate: 0.95, showTranslations: true, dailyGoal: 50, name: '' },
};

export const useProgress = create<State>()(
  persist(
    (set, get) => ({
      ...initial,

      addXp: (n) =>
        set((s) => {
          const d = today();
          let streak = s.streak;
          if (s.streak.lastDay !== d) {
            const continued = s.streak.lastDay === addDays(d, -1);
            streak = { count: continued ? s.streak.count + 1 : 1, lastDay: d };
          }
          return { xp: s.xp + n, activity: { ...s.activity, [d]: (s.activity[d] ?? 0) + n }, streak };
        }),

      markLesson: (unitId) => {
        const u = get().units[unitId] ?? emptyUnit();
        if (u.lessonDone) return;
        set((s) => ({ units: { ...s.units, [unitId]: { ...u, lessonDone: true } } }));
        get().addXp(10);
      },

      markVocab: (unitId) => {
        const u = get().units[unitId] ?? emptyUnit();
        if (u.vocabDone) return;
        set((s) => ({ units: { ...s.units, [unitId]: { ...u, vocabDone: true } } }));
      },

      recordPractice: (unitId, score, correct) => {
        const u = get().units[unitId] ?? emptyUnit();
        set((s) => ({
          units: { ...s.units, [unitId]: { ...u, practiceBest: Math.max(u.practiceBest, score) } },
        }));
        get().addXp(correct * 2);
      },

      recordExam: (unitId, score) => {
        const u = get().units[unitId] ?? emptyUnit();
        const passedNow = score >= PASS_MARK && !u.passedAt;
        set((s) => ({
          units: {
            ...s.units,
            [unitId]: {
              ...u,
              examBest: Math.max(u.examBest, score),
              examAttempts: u.examAttempts + 1,
              passedAt: u.passedAt ?? (score >= PASS_MARK ? new Date().toISOString() : undefined),
            },
          },
          history: [...s.history, { kind: 'unit' as const, ref: unitId, score, date: new Date().toISOString() }].slice(-300),
        }));
        get().addXp(passedNow ? 50 : 10);
      },

      recordLevelExam: (level, score) => {
        const cur = get().levelExams[level] ?? { best: 0, attempts: 0 };
        const passedNow = score >= PASS_MARK && !cur.passedAt;
        set((s) => ({
          levelExams: {
            ...s.levelExams,
            [level]: {
              best: Math.max(cur.best, score),
              attempts: cur.attempts + 1,
              passedAt: cur.passedAt ?? (score >= PASS_MARK ? new Date().toISOString() : undefined),
            },
          },
          history: [...s.history, { kind: 'level' as const, ref: level, score, date: new Date().toISOString() }].slice(-300),
        }));
        get().addXp(passedNow ? 200 : 20);
      },

      recordPlacement: (level, score, lang = 'en') =>
        set((s) => ({
          ...(lang === 'fr' ? { placementFr: { level, date: new Date().toISOString() } } : { placement: { level, date: new Date().toISOString() } }),
          history: [
            ...s.history,
            { kind: 'placement' as const, ref: lang === 'fr' ? `fr-${level}` : level, score, date: new Date().toISOString() },
          ].slice(-300),
        })),

      reviewCard: (key, known) => {
        const c = get().cards[key] ?? { box: 0, due: today() };
        const box = known ? Math.min(c.box + 1, BOX_DAYS.length - 1) : 0;
        set((s) => ({ cards: { ...s.cards, [key]: { box, due: addDays(today(), known ? BOX_DAYS[box] : 0) } } }));
        if (known) get().addXp(1);
      },

      setLastUnit: (id) => set(id.startsWith('fr-') ? { lastUnitFr: id } : { lastUnit: id }),

      updateSettings: (p) => set((s) => ({ settings: { ...s.settings, ...p } })),

      importData: (data) => {
        if (!data || typeof data !== 'object') return false;
        const d = data as Partial<State>;
        if (typeof d.units !== 'object' || typeof d.xp !== 'number') return false;
        set({
          units: d.units ?? {},
          levelExams: d.levelExams ?? {},
          history: Array.isArray(d.history) ? d.history : [],
          xp: d.xp ?? 0,
          activity: d.activity ?? {},
          streak: d.streak ?? { count: 0 },
          cards: d.cards ?? {},
          lastUnit: d.lastUnit,
          lastUnitFr: d.lastUnitFr,
          placement: d.placement,
          placementFr: d.placementFr,
          settings: { ...initial.settings, ...(d.settings ?? {}) },
        });
        return true;
      },

      reset: () => set({ ...initial, settings: get().settings }),
    }),
    { name: 'english-metrics-progress', version: 1 },
  ),
);

/** Days in a row with activity, counting today or yesterday as still alive. */
export function liveStreak(streak: { count: number; lastDay?: string }): number {
  if (!streak.lastDay) return 0;
  const d = today();
  return streak.lastDay === d || streak.lastDay === addDays(d, -1) ? streak.count : 0;
}

export function unitStatus(p?: UnitProgress): 'new' | 'started' | 'passed' {
  if (!p) return 'new';
  if (p.passedAt) return 'passed';
  if (p.lessonDone || p.practiceBest > 0 || p.examAttempts > 0) return 'started';
  return 'new';
}

export function cardKey(unitId: string, word: string) {
  return `${unitId}::${word}`;
}

export { addDays };

/** The last topic opened in a course. */
export const lastUnitOf = (s: Pick<State, 'lastUnit' | 'lastUnitFr'>, lang: LearnLanguage) => (lang === 'fr' ? s.lastUnitFr : s.lastUnit);

/** The placement test result of a course. */
export const placementOf = (s: Pick<State, 'placement' | 'placementFr'>, lang: LearnLanguage) => (lang === 'fr' ? s.placementFr : s.placement);
