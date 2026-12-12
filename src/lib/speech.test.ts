import { describe, expect, it } from 'vitest';
import { isEnglishLang, pickVoice, type EnglishVoice } from './speech';

const v = (key: string, lang = 'en-US'): EnglishVoice => ({ key, name: key, lang, engine: key.startsWith('win:') ? 'windows' : 'browser' });

describe('speech voices', () => {
  it('only treats English locales as English', () => {
    expect(isEnglishLang('en-US')).toBe(true);
    expect(isEnglishLang('en_GB')).toBe(true);
    expect(isEnglishLang('en')).toBe(true);
    expect(isEnglishLang('es-MX')).toBe(false);
    expect(isEnglishLang('es-ES')).toBe(false);
    expect(isEnglishLang('eu-ES')).toBe(false);
    expect(isEnglishLang(undefined)).toBe(false);
  });

  it('uses the saved voice, else the first English voice, else none', () => {
    const voices = [v('win:david'), v('web:zira')];
    expect(pickVoice(voices, 'web:zira')?.key).toBe('web:zira');
    expect(pickVoice(voices, 'zira')?.key).toBe('web:zira'); // settings from older versions
    expect(pickVoice(voices, 'win:missing')?.key).toBe('win:david');
    expect(pickVoice(voices)?.key).toBe('win:david');
    expect(pickVoice([])).toBeUndefined();
  });
});
