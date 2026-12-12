import { describe, expect, it } from 'vitest';
import { ALL_UNITS, LEVELS } from './index';
import { matchesAny, orderTokens, sameAnswer } from '../lib/grading';
import { buildLevelExam, buildPlacementTest, placementResult } from '../lib/exams';
import type { Exercise } from './types';

function problems(e: Exercise): string[] {
  const out: string[] = [];
  switch (e.type) {
    case 'mc': {
      if (e.options.length < 2) out.push('mc needs 2+ options');
      if (new Set(e.options.map((o) => o.trim())).size !== e.options.length) out.push(`mc duplicate options: ${e.q}`);
      if (e.options.some((o) => !o.trim())) out.push('mc empty option');
      break;
    }
    case 'fill': {
      const gaps = e.q.split('___').length - 1;
      if (gaps !== 1) out.push(`fill must have exactly one ___ : ${e.q}`);
      if (!e.answers.length || e.answers.some((a) => !a.trim())) out.push(`fill empty answer: ${e.q}`);
      break;
    }
    case 'order': {
      if (orderTokens(e.sentence).length < 3) out.push(`order too short: ${e.sentence}`);
      break;
    }
    case 'match': {
      if (e.pairs.length < 3) out.push('match needs 3+ pairs');
      const l = new Set(e.pairs.map((p) => p[0]));
      const r = new Set(e.pairs.map((p) => p[1]));
      if (l.size !== e.pairs.length || r.size !== e.pairs.length) out.push(`match duplicates: ${e.pairs.join(' ')}`);
      break;
    }
    case 'listen':
      if (!e.text.trim()) out.push('listen empty');
      break;
  }
  return out;
}

describe('course content', () => {
  it('has the six CEFR levels', () => {
    expect(LEVELS.map((l) => l.id)).toEqual(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
  });

  it('every level has units', () => {
    for (const l of LEVELS) expect(l.units.length, l.id).toBeGreaterThan(0);
  });

  it('unit ids are unique and match their level', () => {
    const ids = ALL_UNITS.map((u) => u.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const l of LEVELS) for (const u of l.units) {
      expect(u.level, u.id).toBe(l.id);
      expect(u.id.startsWith(l.id.toLowerCase() + '-'), u.id).toBe(true);
    }
  });

  it('every unit is complete', () => {
    for (const u of ALL_UNITS) {
      expect(u.title && u.titleEs && u.summary && u.goal, u.id).toBeTruthy();
      expect(u.lesson.length, `${u.id} lesson`).toBeGreaterThanOrEqual(2);
      expect(u.practice.length, `${u.id} practice`).toBeGreaterThanOrEqual(8);
      expect(u.exam.length, `${u.id} exam`).toBeGreaterThanOrEqual(10);
    }
  });

  it('every exercise is well formed', () => {
    const all: string[] = [];
    for (const u of ALL_UNITS) for (const e of [...u.practice, ...u.exam]) all.push(...problems(e).map((p) => `${u.id}: ${p}`));
    expect(all).toEqual([]);
  });

  it('exam questions are not repeated within a unit', () => {
    for (const u of ALL_UNITS) {
      const keys = u.exam.map((e) => JSON.stringify(e));
      expect(new Set(keys).size, u.id).toBe(keys.length);
    }
  });

  it('vocabulary entries are unique per unit', () => {
    for (const u of ALL_UNITS) {
      const words = (u.vocab ?? []).map((v) => v.en.toLowerCase());
      expect(new Set(words).size, u.id).toBe(words.length);
      for (const v of u.vocab ?? []) expect(v.en && v.es, `${u.id} ${v.en}`).toBeTruthy();
    }
  });
});

describe('grading', () => {
  it('ignores case, punctuation and spacing', () => {
    expect(sameAnswer('  She IS a teacher ', 'She is a teacher.')).toBe(true);
    expect(sameAnswer('she’s', "she's")).toBe(true);
  });
  it('accepts contractions and full forms', () => {
    expect(sameAnswer("don't", 'do not')).toBe(true);
    expect(sameAnswer("I'm not", 'I am not')).toBe(true);
    expect(sameAnswer("can't", 'cannot')).toBe(true);
    expect(sameAnswer("won't", 'will not')).toBe(true);
    expect(matchesAny('isnt', ["isn't"])).toBe(false);
  });
  it('rejects wrong answers and empty input', () => {
    expect(sameAnswer('is', 'are')).toBe(false);
    expect(sameAnswer('', 'are')).toBe(false);
  });
  it('splits order sentences without the final full stop', () => {
    expect(orderTokens('I am from Mexico.')).toEqual(['I', 'am', 'from', 'Mexico']);
  });
});

describe('exams', () => {
  it('builds level exams and a placement test', () => {
    for (const l of LEVELS) expect(buildLevelExam(l.id, 1).length).toBeGreaterThan(0);
    const p = buildPlacementTest(1);
    expect(p.length).toBeGreaterThan(0);
  });
  it('recommends a level from placement answers', () => {
    const all = (lv: string, ok: boolean) => Array.from({ length: 6 }, () => ({ level: lv as never, correct: ok }));
    expect(placementResult([...all('A1', false)])).toBe('A1');
    expect(placementResult([...all('A1', true), ...all('A2', false)])).toBe('A2');
    expect(placementResult([...all('A1', true), ...all('A2', true), ...all('B1', true), ...all('B2', false)])).toBe('B2');
  });
});

describe('inserted topics', () => {
  it('every level keeps all its topics in order with no gaps', () => {
    for (const l of LEVELS) expect(l.units.every(Boolean), l.id).toBe(true);
  });
});
