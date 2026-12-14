import { unitsFor } from '../content';
import type { LearnLanguage } from '../store/progress';
import type { Exercise, LevelId, Unit, VocabItem } from '../content/types';
import { seeded, shuffle } from './random';

/** Free practice: only vocabulary or only grammar, outside the topic path. */
export type PracticeMode = 'vocab' | 'grammar';

export interface PracticeOptions {
  mode: PracticeMode;
  /** 'all' or one level. */
  level: LevelId | 'all';
  /** Only this topic (unit id). Grammar mode only. */
  unitId?: string;
  count: number;
  seed?: number;
  /** The course. Missing means English. */
  lang?: LearnLanguage;
}

export interface VocabEntry extends VocabItem {
  unitId: string;
  level: LevelId;
}

const inLevel = (u: Unit, level: LevelId | 'all') => level === 'all' || u.level === level;

/** All the words that can be practised: ones with a clean single answer. */
export function vocabPool(level: LevelId | 'all', lang: LearnLanguage = 'en'): VocabEntry[] {
  const seen = new Set<string>();
  const out: VocabEntry[] = [];
  for (const u of unitsFor(lang)) {
    if (!inLevel(u, level)) continue;
    for (const v of u.vocab ?? []) {
      if (/[()…]|\.\.\./.test(v.en) || !v.es.trim()) continue;
      const k = v.en.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      out.push({ ...v, unitId: u.id, level: u.level });
    }
  }
  return out;
}

/** Grammar topics that have exercises, for the topic picker. */
export function grammarUnits(level: LevelId | 'all', lang: LearnLanguage = 'en'): Unit[] {
  return unitsFor(lang).filter((u) => u.category === 'grammar' && inLevel(u, level));
}

/** The English answers a word accepts: "film / movie" accepts both. */
export const englishForms = (en: string) =>
  en
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

/** French words are listed with their article ("le livre"); a learner who types just "livre" is right too. */
const FR_ARTICLE = /^(le|la|les|l'|un|une|des)\s*/i;
export function acceptedForms(en: string, lang: LearnLanguage = 'en'): string[] {
  const forms = englishForms(en);
  if (lang !== 'fr') return forms;
  const out = [...forms];
  for (const f of forms) {
    const bare = f.replace(FR_ARTICLE, '');
    if (bare && bare !== f && !out.includes(bare)) out.push(bare);
  }
  return out;
}

/** Up to `n` other values, all different from `right` and from each other. */
function distractors(pool: string[], right: string, n: number, rnd: () => number): string[] {
  const used = new Set([right.toLowerCase()]);
  const out: string[] = [];
  for (const v of shuffle(pool, rnd)) {
    const k = v.toLowerCase();
    if (used.has(k)) continue;
    used.add(k);
    out.push(v);
    if (out.length === n) break;
  }
  return out;
}

export function buildVocabPractice(opts: PracticeOptions): Exercise[] {
  const rnd = seeded(opts.seed ?? Date.now());
  const lang = opts.lang ?? 'en';
  const langName = lang === 'fr' ? 'francés' : 'inglés';
  const pool = vocabPool(opts.level, lang);
  if (pool.length < 4) return [];
  // Wrong options come from the same level, so they're about as hard as the right one.
  const sameLevel = (lv: LevelId) => pool.filter((p) => p.level === lv);
  const picked = shuffle(pool, rnd).slice(0, opts.count);
  const out: Exercise[] = [];
  picked.forEach((w, k) => {
    const peers = sameLevel(w.level).length >= 4 ? sameLevel(w.level) : pool;
    const slot = k % 10;
    if (slot === 9 && picked.length >= 4) {
      // One matching round every 10 words, with four fresh pairs.
      const pairs = new Map<string, string>();
      const usedEs = new Set<string>();
      for (const p of shuffle(peers, rnd)) {
        const en = englishForms(p.en)[0];
        if (pairs.has(en) || usedEs.has(p.es)) continue;
        pairs.set(en, p.es);
        usedEs.add(p.es);
        if (pairs.size === 4) break;
      }
      if (pairs.size >= 3) {
        out.push({ type: 'match', q: 'Une cada palabra con su significado.', pairs: [...pairs] });
        return;
      }
    }
    const forms = englishForms(w.en);
    if (slot === 2 || slot === 6) {
      out.push({ type: 'fill', q: `Escribe en ${langName}: **${w.es}** → ___`, answers: acceptedForms(w.en, lang), explain: w.ex ? `Ejemplo: *${w.ex}*` : undefined });
    } else if ((slot === 4 || slot === 8) && forms.length === 1) {
      out.push({ type: 'listen', text: w.en, explain: `**${w.en}** = ${w.es}` });
    } else if (slot === 3 || slot === 7) {
      const wrong = distractors(
        peers.map((p) => englishForms(p.en)[0]),
        forms[0],
        3,
        rnd,
      );
      out.push({ type: 'mc', q: `¿Cómo se dice **${w.es}** en ${langName}?`, options: [forms[0], ...wrong], explain: w.ex ? `Ejemplo: *${w.ex}*` : undefined });
    } else {
      const wrong = distractors(
        peers.map((p) => p.es),
        w.es,
        3,
        rnd,
      );
      out.push({ type: 'mc', q: `¿Qué significa **${w.en}**?`, options: [w.es, ...wrong], explain: w.ex ? `Ejemplo: *${w.ex}*` : undefined });
    }
  });
  return out;
}

export function buildGrammarPractice(opts: PracticeOptions): Exercise[] {
  const rnd = seeded(opts.seed ?? Date.now());
  const lang = opts.lang ?? 'en';
  const units = opts.unitId ? grammarUnits('all', lang).filter((u) => u.id === opts.unitId) : grammarUnits(opts.level, lang);
  const pool = units.flatMap((u) => [...u.practice, ...u.exam]);
  // Spread the questions over the topics instead of taking them all from one.
  return shuffle(pool, rnd).slice(0, opts.count);
}

export function buildPractice(opts: PracticeOptions): Exercise[] {
  return opts.mode === 'vocab' ? buildVocabPractice(opts) : buildGrammarPractice(opts);
}
