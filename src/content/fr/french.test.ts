import { describe, expect, it } from 'vitest';
import { FR_LEVELS, FR_UNITS, getUnit, langOfUnit, levelKey, unitsFor } from '../index';
import { buildLevelExam, buildPlacementTest, placementResult } from '../../lib/exams';
import { buildPractice, vocabPool } from '../../lib/practice';
import { frenchPronounce, ipaToSpanish } from '../../lib/frenchPron';
import { gradeTyped } from '../../lib/grading';
import { knownWordIn } from '../../lib/wordlist';
import { audioKey, speechKey } from '../../lib/speechKey';
import pron from './pron.json';
import type { Exercise } from '../types';

const realWords = (s: string) => s.trim().split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;

function problems(e: Exercise): string[] {
  switch (e.type) {
    case 'mc':
      return new Set(e.options.map((o) => o.trim())).size !== e.options.length || e.options.length < 2 ? [`mc options: ${e.q}`] : [];
    case 'fill':
      return e.q.split('___').length !== 2 || !e.answers.length || e.answers.some((a) => !a.trim()) ? [`fill: ${e.q}`] : [];
    case 'order':
      return realWords(e.sentence) < 3 ? [`order too short: ${e.sentence}`] : [];
    case 'match': {
      const l = new Set(e.pairs.map((p) => p[0]));
      const r = new Set(e.pairs.map((p) => p[1]));
      return e.pairs.length < 3 || l.size !== e.pairs.length || r.size !== e.pairs.length ? [`match: ${e.pairs.join(' ')}`] : [];
    }
    case 'listen':
      return e.text.trim() ? [] : ['listen empty'];
  }
}

describe('French course', () => {
  it('has the six levels, the first ones with topics', () => {
    expect(FR_LEVELS.map((l) => l.id)).toEqual(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
    expect(FR_LEVELS[0].units.length).toBeGreaterThan(0);
  });

  it('unit ids are unique, French and match their level', () => {
    const ids = FR_UNITS.map((u) => u.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const l of FR_LEVELS)
      for (const u of l.units) {
        expect(u.level, u.id).toBe(l.id);
        expect(u.id.startsWith(`fr-${l.id.toLowerCase()}-`), u.id).toBe(true);
        expect(langOfUnit(u)).toBe('fr');
        expect(getUnit(u.id)).toBe(u);
      }
    expect(unitsFor('en').some((u) => u.id.startsWith('fr-'))).toBe(false);
  });

  it('every unit is complete, like the English ones', () => {
    for (const u of FR_UNITS) {
      expect(u.title && u.titleEs && u.summary && u.goal, u.id).toBeTruthy();
      expect(u.lesson.length, `${u.id} lesson`).toBeGreaterThanOrEqual(2);
      expect(u.vocab?.length ?? 0, `${u.id} vocab`).toBeGreaterThanOrEqual(10);
      expect(u.practice.length, `${u.id} practice`).toBeGreaterThanOrEqual(8);
      expect(u.exam.length, `${u.id} exam`).toBeGreaterThanOrEqual(10);
      const kinds = new Set([...u.practice, ...u.exam].map((e) => e.type));
      expect(kinds.size, `${u.id} exercise kinds`).toBeGreaterThanOrEqual(4);
    }
  });

  it('every exercise is well formed and exams do not repeat', () => {
    const all: string[] = [];
    for (const u of FR_UNITS) {
      for (const e of [...u.practice, ...u.exam]) all.push(...problems(e).map((p) => `${u.id}: ${p}`));
      const keys = u.exam.map((e) => JSON.stringify(e));
      if (new Set(keys).size !== keys.length) all.push(`${u.id}: repeated exam question`);
      const words = (u.vocab ?? []).map((v) => v.en.toLowerCase());
      if (new Set(words).size !== words.length) all.push(`${u.id}: repeated vocabulary`);
    }
    expect(all).toEqual([]);
  });

  it('A1 and A2 dictations and word orders stay short', () => {
    const limit = { A1: 7, A2: 9 } as const;
    for (const u of FR_UNITS) {
      const max = limit[u.level as 'A1' | 'A2'];
      if (!max) continue;
      for (const e of [...u.practice, ...u.exam]) {
        if (e.type === 'listen') expect(realWords(e.text), `${u.id}: ${e.text}`).toBeLessThanOrEqual(max);
        if (e.type === 'order') expect(realWords(e.sentence), `${u.id}: ${e.sentence}`).toBeLessThanOrEqual(max);
      }
    }
  });

  it('every vocabulary entry has a written pronunciation', () => {
    const table = pron as Record<string, string>;
    const missing = FR_UNITS.flatMap((u) => (u.vocab ?? []).filter((v) => !table[v.en]).map((v) => `${u.id}: ${v.en}`));
    expect(missing).toEqual([]);
  });

  it('builds level exams, a placement test and free practice in French', () => {
    for (const l of FR_LEVELS.filter((x) => x.units.length)) expect(buildLevelExam(l.id, 1, 'fr').length).toBeGreaterThan(0);
    const p = buildPlacementTest(1, 'fr');
    expect(p.length).toBeGreaterThan(0);
    expect(placementResult(p.map((q) => ({ level: q.level, correct: false })), 'fr')).toBe('A1');
    expect(vocabPool('all', 'fr').length).toBeGreaterThan(20);
    const round = buildPractice({ mode: 'vocab', level: 'all', count: 10, seed: 3, lang: 'fr' });
    expect(round.length).toBe(10);
    expect(JSON.stringify(round)).not.toMatch(/inglés/);
  });

  it('keeps French level exams apart from English ones', () => {
    expect(levelKey('fr', 'A1')).toBe('fr-A1');
    expect(levelKey('en', 'A1')).toBe('A1');
  });
});

describe('French pronunciation and grading', () => {
  it('respells French for Spanish speakers', () => {
    expect(ipaToSpanish('bɔ̃ʒuʁ')).toBe('bõzhur');
    expect(ipaToSpanish('lez ɑ̃fɑ̃')).toBe('le zãfã');
    expect(ipaToSpanish('ʁy')).toBe('rü');
    expect(ipaToSpanish('mwa')).toBe('mua');
    expect(ipaToSpanish('fatiɡe')).toBe('fatigue');
    expect(frenchPronounce('bonjour', 'ipa', { bonjour: 'bɔ̃ʒuʁ' })).toBe('bɔ̃ʒuʁ');
  });

  it('a missing accent is half a point, a different word is wrong', () => {
    const isKnownWord = knownWordIn('fr');
    expect(gradeTyped('être', ['être'], { mode: 'gap', isKnownWord })).toBe(1);
    expect(gradeTyped('etre', ['être'], { mode: 'gap', isKnownWord })).toBe(0.5);
    expect(gradeTyped('sont', ['ont'], { mode: 'gap', isKnownWord })).toBe(0);
    expect(gradeTyped("Je m'appelle Lucas", ["Je m'appelle Lucas."], { mode: 'dictation' })).toBe(1);
  });

  it('French recordings have their own file names', () => {
    expect(audioKey('Bonjour', 'fr')).toBe(`fr-${speechKey('Bonjour')}`);
    expect(audioKey('Hello')).toBe(speechKey('Hello'));
  });
});
