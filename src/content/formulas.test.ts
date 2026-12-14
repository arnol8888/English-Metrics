import { describe, expect, it } from 'vitest';
import { getUnit } from './index';
import { FORMULAS, formulasFor } from './formulas';
import { parseFormula } from './formulaRoles';

describe('grammar formulas', () => {
  it('reads a row into colored blocks', () => {
    const f = parseFormula("Negativa: I [suj] | don't [neg] | play [verbo] | football. [comp]");
    expect(f.label).toBe('Negativa');
    expect(f.parts.map((p) => p.role)).toEqual(['suj', 'neg', 'verbo', 'comp']);
    expect(f.parts[0].label).toBe('sujeto');
    expect(f.sentence).toBe("I don't play football.");
    expect(parseFormula('A: have [aux:have / has] | x [suj]').parts[0].label).toBe('have / has');
  });

  it('rejects unknown roles', () => {
    expect(() => parseFormula('A: I [subject]')).toThrow();
  });

  for (const [id, groups] of Object.entries(FORMULAS)) {
    it(`${id}: every formula has a lesson section and parses`, () => {
      const unit = getUnit(id);
      expect(unit, id).toBeTruthy();
      for (const g of groups) {
        const section = unit!.lesson.find((s) => s.title.startsWith(g.section));
        expect(section, `${id} → ${g.section}`).toBeTruthy();
        for (const row of g.rows) {
          const f = parseFormula(row);
          expect(f.parts.length, row).toBeGreaterThan(0);
          expect(f.parts.every((p) => p.text.trim()), row).toBe(true);
        }
        expect(formulasFor(id, section!.title).length).toBeGreaterThanOrEqual(g.rows.length);
      }
    });
  }
});
