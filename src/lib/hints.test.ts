import { describe, expect, it } from 'vitest';
import { ALL_UNITS } from '../content';
import { hintFor } from './hints';

describe('Blu hints', () => {
  it('give a nudge without the whole answer', () => {
    expect(hintFor({ type: 'fill', q: 'She ___ a doctor.', answers: ['is'] }, 1)).toBe('Es una palabra de 2 letras que empieza con «i».');
    expect(hintFor({ type: 'fill', q: 'I ___ tea.', answers: ['like'] }, 2)).toBe('Mira: «li__».');
    expect(hintFor({ type: 'order', sentence: 'I am from Mexico.' }, 1)).toBe('La frase empieza con «I».');
    expect(hintFor({ type: 'listen', text: 'Nice to meet you' }, 2)).toBe('Empieza así: «Nice to …».');
  });

  it('work for every exercise in the course', () => {
    for (const u of ALL_UNITS) {
      for (const e of [...u.practice, ...u.exam]) {
        for (const lv of [1, 2] as const) {
          const h = hintFor(e, lv);
          expect(h.length).toBeGreaterThan(5);
          if (e.type === 'fill' && e.answers[0].trim().split(/\s+/).length > 1) expect(h).not.toContain(e.answers[0]);
          if (e.type === 'listen' && e.text.split(' ').length > 2) expect(h).not.toContain(e.text);
        }
      }
    }
  });
});
