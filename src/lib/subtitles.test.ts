import { describe, expect, it } from 'vitest';
import { blankOut, buildSubtitleRound, usableLines } from './subtitleExercises';
import { baseForms, cleanText, extractWords, groupWords, looksEnglish, parseSubtitles, titleFromFile } from './subtitles';

const SRT = `﻿1
00:00:01,000 --> 00:00:03,000
<i>MIA: Good morning!</i> {\\an8}

2
00:00:04,000 --> 00:00:06,000
[DOOR OPENS]

3
00:01:07,500 --> 00:01:09,000
- Where are my keys?
- In the kitchen.

4
00:01:10,000 --> 00:01:12,000
I&apos;m starving. Did you buy honey?

5
00:01:13,000 --> 00:01:15,000
I'm starving. Did you buy honey?

6
00:01:16,000 --> 00:01:18,000
♪ La la la ♪

7
00:01:19,000 --> 00:01:21,000
We ran out of honey yesterday, Sam.

8
00:01:22,000 --> 00:01:24,000
Sam always forgets the honey.
`;

const VTT = `WEBVTT

NOTE a comment

STYLE
::cue { color: lime }

00:05.000 --> 00:07.250 line:90%
<c.yellow>Hurry up,</c> we're late!

intro
00:00:08.000 --> 00:00:10.000
(laughs) I'm ready.
`;

describe('subtitle files', () => {
  it('reads .srt: removes tags, sounds, music and repeats, and splits two speakers', () => {
    const lines = parseSubtitles(SRT);
    expect(lines.map((l) => l.text)).toEqual([
      'Good morning!',
      'Where are my keys?',
      'In the kitchen.',
      "I'm starving. Did you buy honey?",
      'We ran out of honey yesterday, Sam.',
      'Sam always forgets the honey.',
    ]);
    expect(lines[1].t).toBe(67500);
  });

  it('reads .vtt with headers, notes, styles, settings and cue names', () => {
    const lines = parseSubtitles(VTT);
    expect(lines).toEqual([
      { t: 5000, text: "Hurry up, we're late!" },
      { t: 8000, text: "I'm ready." },
    ]);
  });

  it('cleans single lines', () => {
    expect(cleanText('JOHN: <b>Hi</b> &amp; bye')).toBe('Hi & bye');
    expect(cleanText('- [sighs] Fine…')).toBe('Fine...');
  });

  it('makes a title from the file name', () => {
    expect(titleFromFile('Maple.Street.S01E03.720p.WEB.srt')).toBe('Maple Street S01E03');
    expect(titleFromFile('my_show_episode_two.vtt')).toBe('My Show Episode Two');
    expect(titleFromFile('maple-street-s01e04.vtt')).toBe('Maple Street S01E04');
    expect(titleFromFile('The.Office.US.S02E01.WEB-DL.srt')).toBe('The Office US S02E01');
  });

  it('tells English files from others', () => {
    expect(looksEnglish(parseSubtitles(SRT))).toBe(true);
    const es = Array.from({ length: 40 }, (_, i) => `${i + 1}\n00:00:0${i % 9},000 --> 00:00:0${i % 9},500\nEscena ${i}: ¿Dónde están mis llaves? Están en la cocina, mamá.\n`).join('\n');
    expect(looksEnglish(parseSubtitles(es))).toBe(false);
  });
});

describe('episode words', () => {
  const lines = parseSubtitles(SRT);
  const words = extractWords(lines);
  const byKey = (k: string) => words.find((w) => w.key === k);

  it('finds course words through their forms and phrases', () => {
    expect(baseForms('forgets')).toContain('forget');
    expect(baseForms('stopped')).toContain('stop');
    expect(byKey('keys')?.es).toBeTruthy();
    expect(byKey('kitchen')?.level).toBe('A1');
    expect(byKey('run out of')).toBeTruthy(); // "ran out of"
    expect(byKey('good morning')).toBeTruthy();
  });

  it('leaves out little words and names, and counts repeats', () => {
    expect(byKey('the')).toBeUndefined();
    expect(byKey('sam')).toBeUndefined();
    expect(byKey('honey')?.count).toBe(3);
    expect(byKey('honey')?.es).toBeUndefined();
  });

  it('groups words around the learner level', () => {
    const g = groupWords(words, 'A2');
    expect(g.easier.some((w) => w.key === 'kitchen')).toBe(true);
    expect(g.mine.every((w) => w.level === 'A2' || w.level === 'B1')).toBe(true);
    expect(g.other.map((w) => w.key)).toContain('honey');
  });
});

describe('exercises from real lines', () => {
  const lines = parseSubtitles(SRT + '\n\n' + VTT.replace('WEBVTT', ''));
  const words = extractWords(lines).filter((w) => w.level);

  it('blanks a whole word only', () => {
    expect(blankOut('I need the keys now.', 'keys')).toBe('I need the ___ now.');
    expect(blankOut('Monkeys are here.', 'keys')).toBeNull();
  });

  it('keeps clean lines of a good length', () => {
    expect(usableLines(lines, 4, 8)).toContain('Where are my keys?');
    expect(usableLines(lines, 4, 8)).not.toContain('Good morning!');
  });

  it('builds rounds with only the episode lines and no repeats', () => {
    for (const exam of [false, true]) {
      const r = buildSubtitleRound({ lines, words, learner: 'A1', count: exam ? 8 : 10, seed: 3, exam });
      expect(r.length).toBeGreaterThan(3);
      const keys = r.map((e) => JSON.stringify(e));
      expect(new Set(keys).size).toBe(keys.length);
      for (const e of r) {
        if (e.type === 'order') expect(lines.map((l) => l.text)).toContain(e.sentence);
        if (e.type === 'fill') expect(e.q).toContain('___');
        if (e.type === 'mc') expect(new Set(e.options).size).toBe(4);
      }
      if (exam) expect(r.some((e) => e.type === 'match')).toBe(false);
    }
  });
});
