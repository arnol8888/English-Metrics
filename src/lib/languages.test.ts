import { describe, expect, it } from 'vitest';
import { LANGUAGES, languageInfo } from './languages';

describe('languages', () => {
  it('offers English and French, both with lessons', () => {
    expect(LANGUAGES.map((l) => [l.id, l.ready])).toEqual([
      ['en', true],
      ['fr', true],
    ]);
  });

  it('falls back to English before a language is picked', () => {
    expect(languageInfo(undefined).id).toBe('en');
    expect(languageInfo('fr').name).toBe('Francés');
  });
});
