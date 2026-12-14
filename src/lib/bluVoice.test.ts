import { describe, expect, it } from 'vitest';
import { BLU_ALL, BLU_LINES, bluKey } from './bluLines';

describe("Blu's voice", () => {
  it('every moment has lines in English with a Spanish meaning', () => {
    for (const list of Object.values(BLU_LINES)) {
      expect(list.length).toBeGreaterThan(0);
      for (const l of list) {
        expect(l.en.trim()).not.toBe('');
        expect(l.es.trim()).not.toBe('');
        expect(l.en.split(/\s+/).length).toBeLessThanOrEqual(9);
      }
    }
  });

  it('each line has its own recording file, apart from the course voice', () => {
    const keys = BLU_ALL.map((l) => bluKey(l.en));
    expect(new Set(keys).size).toBe(keys.length);
    for (const k of keys) expect(k).toMatch(/^blu\d+-[0-9a-f]{16}$/);
  });
});

describe("Blu's French voice", () => {
  it('has a short French line for every moment', async () => {
    const { BLU_LINES_FR } = await import('./bluLines');
    for (const cue of Object.keys(BLU_LINES) as (keyof typeof BLU_LINES)[]) {
      const list = BLU_LINES_FR[cue];
      expect(list.length, cue).toBeGreaterThan(0);
      for (const l of list) {
        expect(l.lang).toBe('fr');
        expect(l.es.trim()).not.toBe('');
        expect(l.en.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length).toBeLessThanOrEqual(9);
      }
    }
  });
  it('French lines have their own files', async () => {
    const { BLU_ALL_FR, bluLineKey } = await import('./bluLines');
    const keys = BLU_ALL_FR.map(bluLineKey);
    expect(new Set(keys).size).toBe(keys.length);
    for (const k of keys) expect(k).toMatch(/^blu\d+-fr-[0-9a-f]{16}$/);
  });
});
