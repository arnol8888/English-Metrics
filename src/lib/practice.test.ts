import { describe, expect, it } from 'vitest';
import { LEVEL_IDS } from '../content';
import type { Exercise } from '../content/types';
import { buildPractice, englishForms, grammarUnits, vocabPool } from './practice';

function checkExercise(e: Exercise) {
  if (e.type === 'mc') {
    expect(e.options.length).toBeGreaterThanOrEqual(2);
    expect(new Set(e.options.map((o) => o.toLowerCase())).size).toBe(e.options.length);
  }
  if (e.type === 'fill') {
    expect(e.q.split('___').length).toBe(2);
    expect(e.answers.length).toBeGreaterThan(0);
  }
  if (e.type === 'match') {
    expect(e.pairs.length).toBeGreaterThanOrEqual(3);
    expect(new Set(e.pairs.map((p) => p[0])).size).toBe(e.pairs.length);
    expect(new Set(e.pairs.map((p) => p[1])).size).toBe(e.pairs.length);
  }
  if (e.type === 'listen') expect(e.text).not.toMatch(/[/()…]/);
}

describe('free practice', () => {
  it('builds vocabulary rounds of the asked length for every level', () => {
    for (const level of [...LEVEL_IDS, 'all' as const]) {
      for (const count of [10, 20, 30]) {
        const ex = buildPractice({ mode: 'vocab', level, count, seed: 42 + count });
        expect(ex.length).toBe(count);
        ex.forEach(checkExercise);
        expect(new Set(ex.map((e) => e.type)).size).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it('only uses clean words, and the right answer is always first', () => {
    const pool = vocabPool('A1');
    expect(pool.length).toBeGreaterThan(50);
    const ex = buildPractice({ mode: 'vocab', level: 'A1', count: 30, seed: 7 });
    for (const e of ex) {
      if (e.type === 'mc' && e.q.startsWith('¿Qué significa')) {
        const en = e.q.match(/\*\*(.+)\*\*/)![1];
        expect(pool.find((w) => w.en === en)?.es).toBe(e.options[0]);
      }
    }
    expect(englishForms('film / movie')).toEqual(['film', 'movie']);
  });

  it('builds grammar rounds from grammar topics only', () => {
    for (const level of [...LEVEL_IDS, 'all' as const]) {
      const units = grammarUnits(level);
      expect(units.length).toBeGreaterThan(0);
      expect(units.every((u) => u.category === 'grammar')).toBe(true);
      const ex = buildPractice({ mode: 'grammar', level, count: 20, seed: 3 });
      expect(ex.length).toBe(20);
    }
    const one = grammarUnits('A1')[0];
    const pool = new Set([...one.practice, ...one.exam]);
    const ex = buildPractice({ mode: 'grammar', level: 'all', unitId: one.id, count: 10, seed: 9 });
    expect(ex.every((e) => pool.has(e))).toBe(true);
  });
});
