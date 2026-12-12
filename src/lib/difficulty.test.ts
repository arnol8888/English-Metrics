import { describe, expect, it } from 'vitest';
import { LEVELS } from '../content';
import type { Exercise } from '../content/types';
import { easyFirst } from './difficulty';

const words = (s: string) => s.trim().split(/\s+/).length;

describe('difficulty', () => {
  it('puts choosing first and dictation last, keeping the authored order within a kind', () => {
    const list: Exercise[] = [
      { type: 'listen', text: 'Hello.' },
      { type: 'fill', q: 'I ___ fine.', answers: ['am'] },
      { type: 'mc', q: 'A?', options: ['a', 'b'] },
      { type: 'mc', q: 'B?', options: ['a', 'b'] },
      { type: 'order', sentence: 'I am fine.' },
    ];
    const out = easyFirst(list);
    expect(out.map((e) => e.type)).toEqual(['mc', 'mc', 'order', 'fill', 'listen']);
    expect((out[0] as { q: string }).q).toBe('A?');
    expect(easyFirst(list)).toBe(out);
  });

  it('keeps beginner sentences short', () => {
    const limit = { A1: 7, A2: 9 } as const;
    for (const lv of LEVELS) {
      const max = limit[lv.id as keyof typeof limit];
      if (!max) continue;
      for (const u of lv.units)
        for (const e of [...u.practice, ...u.exam]) {
          if (e.type === 'listen') expect(words(e.text), `${u.id}: ${e.text}`).toBeLessThanOrEqual(max);
          if (e.type === 'order') expect(words(e.sentence), `${u.id}: ${e.sentence}`).toBeLessThanOrEqual(max);
        }
    }
  });
});
