// The episodes the learner imported from their own subtitle files. Kept on this computer only.
import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import type { SubLine } from '../lib/subtitles';

export interface SavedWord {
  word: string;
  es: string;
  ex?: string;
}

export interface Episode {
  id: string;
  title: string;
  fileName: string;
  addedAt: string;
  lines: SubLine[];
  /** Opened the word list at least once. */
  vocabSeen?: boolean;
  practiceBest: number;
  quizBest: number;
  quizPassed?: boolean;
  /** Words sent to the review cards, by key. */
  saved: Record<string, SavedWord>;
}

/** Key of a saved word in the review cards (same box system as course words). */
export const subCardKey = (episodeId: string, wordKey: string) => `sub::${episodeId}::${wordKey}`;

let full = false;
const listeners = new Set<(full: boolean) => void>();
/** Lets the page say so when there is no room left to save another episode. */
export function onStorageFull(fn: (full: boolean) => void) {
  listeners.add(fn);
  return () => void listeners.delete(fn);
}

const safeStorage: StateStorage = {
  getItem: (k) => localStorage.getItem(k),
  setItem: (k, v) => {
    try {
      localStorage.setItem(k, v);
      if (full) listeners.forEach((f) => f((full = false)));
    } catch {
      full = true;
      listeners.forEach((f) => f(true));
    }
  },
  removeItem: (k) => localStorage.removeItem(k),
};

interface State {
  episodes: Episode[];
  add: (e: Omit<Episode, 'id' | 'addedAt' | 'practiceBest' | 'quizBest' | 'saved'>) => string;
  remove: (id: string) => void;
  rename: (id: string, title: string) => void;
  markVocabSeen: (id: string) => void;
  recordPractice: (id: string, score: number) => void;
  /** Returns true the first time the quiz is passed. */
  recordQuiz: (id: string, score: number, passed: boolean) => boolean;
  toggleSaved: (id: string, key: string, w: SavedWord) => void;
  saveMany: (id: string, words: (SavedWord & { key: string })[]) => void;
}

const patch = (list: Episode[], id: string, fn: (e: Episode) => Partial<Episode>) => list.map((e) => (e.id === id ? { ...e, ...fn(e) } : e));

export const useSubtitles = create<State>()(
  persist(
    (set, get) => ({
      episodes: [],
      add: (e) => {
        const id = `ep${Date.now().toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`;
        set((s) => ({ episodes: [{ ...e, id, addedAt: new Date().toISOString(), practiceBest: 0, quizBest: 0, saved: {} }, ...s.episodes] }));
        return id;
      },
      remove: (id) => set((s) => ({ episodes: s.episodes.filter((e) => e.id !== id) })),
      rename: (id, title) => set((s) => ({ episodes: patch(s.episodes, id, () => ({ title: title.trim() || 'Capítulo sin nombre' })) })),
      markVocabSeen: (id) => {
        if (get().episodes.find((e) => e.id === id)?.vocabSeen) return;
        set((s) => ({ episodes: patch(s.episodes, id, () => ({ vocabSeen: true })) }));
      },
      recordPractice: (id, score) => set((s) => ({ episodes: patch(s.episodes, id, (e) => ({ practiceBest: Math.max(e.practiceBest, score) })) })),
      recordQuiz: (id, score, passed) => {
        const first = passed && !get().episodes.find((e) => e.id === id)?.quizPassed;
        set((s) => ({ episodes: patch(s.episodes, id, (e) => ({ quizBest: Math.max(e.quizBest, score), quizPassed: e.quizPassed || passed })) }));
        return first;
      },
      toggleSaved: (id, key, w) =>
        set((s) => ({
          episodes: patch(s.episodes, id, (e) => {
            const saved = { ...e.saved };
            if (saved[key]) delete saved[key];
            else saved[key] = w;
            return { saved };
          }),
        })),
      saveMany: (id, words) =>
        set((s) => ({
          episodes: patch(s.episodes, id, (e) => {
            const saved = { ...e.saved };
            for (const { key, ...w } of words) saved[key] = w;
            return { saved };
          }),
        })),
    }),
    { name: 'english-metrics-subtitles', version: 1, storage: createJSONStorage(() => safeStorage) },
  ),
);

/** How far the learner got with an episode: words seen, practice, Blu's quiz. 0..1 */
export function episodeProgress(e: Episode): number {
  return ((e.vocabSeen ? 1 : 0) + Math.min(1, e.practiceBest / 0.8) + (e.quizPassed ? 1 : e.quizBest * 0.6)) / 3;
}
