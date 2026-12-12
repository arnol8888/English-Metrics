import { describe, expect, it } from 'vitest';
import { speechKey, spokenText } from './speechKey';

describe('built-in voice files', () => {
  it('gives each sentence a stable 16-character key', () => {
    expect(speechKey('Nice to meet you.')).toMatch(/^[0-9a-f]{16}$/);
    expect(speechKey('Nice to meet you.')).toBe(speechKey('Nice to meet you.'));
    expect(speechKey('Nice to meet you.')).not.toBe(speechKey('Nice to meet you!'));
  });

  it('reads markdown and notes the way a person would', () => {
    expect(spokenText('The problem **stems from** a lack of funding.')).toBe('The problem stems from a lack of funding.');
    expect(spokenText('flat / apartment')).toBe('flat, apartment');
    expect(spokenText("Yes, I would. / Yes, I'd love to.")).toBe("Yes, I would. Yes, I'd love to.");
    expect(spokenText("I don't think so. (más natural que I think not)")).toBe("I don't think so.");
  });
});
