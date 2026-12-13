import { beforeAll, describe, expect, it } from 'vitest';
import { ALL_UNITS } from '../content';
import { loadPronunciations, phraseForms, pronounce } from './pronunciation';

beforeAll(async () => {
  await loadPronunciations();
});

describe('written pronunciation', () => {
  it('respells words the way a Spanish speaker reads them', () => {
    expect(pronounce("I'm fine")).toBe('aim fain');
    expect(pronounce('kitchen')).toBe('kíchen');
    expect(pronounce('water')).toBe('wóter');
    expect(pronounce('get up')).toBe('guet ap');
    expect(pronounce('the')).toBe('de');
    expect(pronounce('about')).toBe('abáut');
  });

  it('writes IPA with the stress mark before the stressed syllable', () => {
    expect(pronounce('kitchen', 'ipa')).toBe('ˈkɪtʃən');
    expect(pronounce('about', 'ipa')).toBe('əˈbaʊt');
    expect(pronounce('think', 'ipa')).toBe('θɪŋk');
  });

  it('handles headwords with options, notes and British spellings', () => {
    expect(phraseForms('(to) look after / take care of')).toEqual([
      ['look', 'after'],
      ['take', 'care', 'of'],
    ]);
    expect(pronounce('colour')).toBe(pronounce('color'));
    expect(pronounce('film / movie')).toContain(' / ');
  });

  it('marks unknown words and gives null when nothing is known', () => {
    expect(pronounce('hello zzqx')).toBe('jalóu ‹zzqx›');
    expect(pronounce('zzqx')).toBeNull();
  });

  it('knows every word of the course vocabulary', () => {
    const missing = ALL_UNITS.flatMap((u) => (u.vocab ?? []).map((v) => v.en)).filter((en) => {
      const p = pronounce(en);
      return !p || p.includes('‹');
    });
    expect(missing).toEqual([]);
  });
});

describe('dictionary file', () => {
  it('reads Windows line endings the same as Unix ones', async () => {
    const { parseDictionary } = await import('./pronunciation');
    expect(parseDictionary('fine\tXq4\r\nkitchen\tab\r\n')).toEqual(parseDictionary('fine\tXq4\nkitchen\tab\n'));
  });
});
