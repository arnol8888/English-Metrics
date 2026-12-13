import { describe, expect, it } from 'vitest';
import { ALL_UNITS } from '../content';
import { parseRich, richText } from './format';

describe('inline formatting', () => {
  it('reads bold, italic and code', () => {
    expect(parseRich('a **b** *c* `d`')).toEqual([
      'a ',
      { kind: 'strong', children: ['b'] },
      ' ',
      { kind: 'em', children: ['c'] },
      ' ',
      { kind: 'code', text: 'd' },
    ]);
  });

  it('reads a bold word inside an italic sentence', () => {
    expect(parseRich("*I didn't **go***.")).toEqual([
      { kind: 'em', children: ["I didn't ", { kind: 'strong', children: ['go'] }] },
      '.',
    ]);
    expect(parseRich('*She **is** a teacher.*')).toEqual([
      { kind: 'em', children: ['She ', { kind: 'strong', children: ['is'] }, ' a teacher.'] },
    ]);
  });

  it('reads italic inside bold, and bold italic', () => {
    expect(parseRich('**the *real* one**')).toEqual([
      { kind: 'strong', children: ['the ', { kind: 'em', children: ['real'] }, ' one'] },
    ]);
    expect(parseRich('***yes***')).toEqual([{ kind: 'strong', children: [{ kind: 'em', children: ['yes'] }] }]);
  });

  it('keeps a lone asterisk as text', () => {
    expect(parseRich('2 * 3')).toEqual(['2 * 3']);
    expect(parseRich('a *b')).toEqual(['a *b']);
  });

  it('leaves no stray asterisk in any lesson text', () => {
    const texts = ALL_UNITS.flatMap((u) =>
      u.lesson.flatMap((s) => [s.body, s.tip, ...(s.points ?? []), ...(s.table?.rows.flat() ?? [])]),
    ).filter((t): t is string => !!t);
    const bad = texts.filter((t) => richText(parseRich(t)).includes('*'));
    expect(bad).toEqual([]);
  });
});

describe('italic sentences that start with a bold word', () => {
  it('reads ***Do** you work?*', () => {
    expect(parseRich('***Do** you **have to** work?*')).toEqual([
      {
        kind: 'em',
        children: [{ kind: 'strong', children: ['Do'] }, ' you ', { kind: 'strong', children: ['have to'] }, ' work?'],
      },
    ]);
  });
});
