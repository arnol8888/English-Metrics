import { describe, expect, it } from 'vitest';
import { editDistance, gradeTyped } from './grading';
import { isKnownWord } from './wordlist';

const dictation = (given: string, expected: string) => gradeTyped(given, [expected], { mode: 'dictation' });
const gap = (given: string, ...expected: string[]) => gradeTyped(given, expected, { mode: 'gap', isKnownWord });

describe('partial credit', () => {
  it('counts a swap of neighbouring letters as one change', () => {
    expect(editDistance('becuase', 'because')).toBe(1);
    expect(editDistance('meet', 'met')).toBe(1);
  });

  it('gives half a point for small slips in a dictation', () => {
    expect(dictation('nice to met uoy', 'Nice to meet you.')).toBe(0.5);
    expect(dictation('I am fien', "I'm fine.")).toBe(0.5);
    expect(dictation('Nice to meet you', 'Nice to meet you.')).toBe(1);
    expect(dictation("i'm FINE!!", "I'm fine.")).toBe(1);
  });

  it('keeps real mistakes wrong in a dictation', () => {
    expect(dictation('nice to meet', 'Nice to meet you.')).toBe(0); // word missing
    expect(dictation('nice to see you', 'Nice to meet you.')).toBe(0); // different word
    expect(dictation('nise tu met uoy', 'Nice to meet you.')).toBe(0); // most words wrong
    expect(dictation('my brother is a teecher in london', 'My brother is a teacher in London.')).toBe(0.5);
    expect(dictation('my brotter is a teecher in londun', 'My brother is a teacher in London.')).toBe(0); // three words off
  });

  it('gives half a point for a misspelled gap answer only', () => {
    expect(gap('becuase', 'because')).toBe(0.5);
    expect(gap('beautifull', 'beautiful')).toBe(0.5);
    expect(gap('because', 'because')).toBe(1);
  });

  it('keeps grammar mistakes in a gap wrong', () => {
    expect(gap('in', 'on')).toBe(0); // short words are grammar
    expect(gap('a', 'an')).toBe(0);
    expect(gap('who', 'whom')).toBe(0); // a different real word
    expect(gap('go', 'goes')).toBe(0);
    expect(gap('tell', 'told')).toBe(0);
    expect(gap('want', 'went')).toBe(0);
  });

  it('uses the best of several accepted answers', () => {
    expect(gap("won't", 'will not', "won't")).toBe(1);
    expect(gap('becuase', 'since', 'because')).toBe(0.5);
  });
});

describe('partial credit with contractions', () => {
  it('ignores capitals, punctuation and apostrophes in a dictation', () => {
    expect(gradeTyped('its quarter past two', ["It's quarter past two."], { mode: 'dictation' })).toBe(1);
    expect(gradeTyped('were very happy today', ["We're very happy today."], { mode: 'dictation' })).toBe(1);
    expect(gradeTyped('IM FINE THANKS', ["I'm fine, thanks!"], { mode: 'dictation' })).toBe(1);
    // A real misspelling is still half a point
    expect(gradeTyped('its quater past two', ["It's quarter past two."], { mode: 'dictation' })).toBe(0.5);
  });

  it('treats a missing apostrophe in a gap as a slip', () => {
    expect(gradeTyped('dont', ["don't"], { mode: 'gap' })).toBe(0.5);
    expect(gradeTyped("we're vrey happy today", ["We're very happy today."], { mode: 'dictation' })).toBe(0.5);
    expect(gradeTyped('we are very happy today', ["We're very happy today."], { mode: 'dictation' })).toBe(1);
  });
});
