// Subtitles the learner brings: read .srt / .vtt files, clean them into plain lines of dialogue,
// and find the words worth learning in an episode. Pure functions, no React, no network.
import { ALL_UNITS, LEVEL_IDS } from '../content';
import type { LevelId } from '../content/types';

export interface SubLine {
  /** Start time in milliseconds. */
  t: number;
  text: string;
}

// ---------------------------------------------------------------- parsing

const TIME = /(?:(\d{1,2}):)?(\d{1,2}):(\d{2})[,.](\d{1,3})/;

function toMs(stamp: string): number {
  const m = stamp.match(TIME);
  if (!m) return 0;
  const [, h, min, s, ms] = m;
  return ((Number(h ?? 0) * 60 + Number(min)) * 60 + Number(s)) * 1000 + Number(ms.padEnd(3, '0'));
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };

/** Turns one subtitle line into plain dialogue: no tags, sound notes, music signs or speaker labels. */
export function cleanText(raw: string): string {
  return raw
    .replace(/&(#\d+|[a-z]+);/gi, (m, e: string) => ENTITIES[e.toLowerCase()] ?? (e.startsWith('#') ? String.fromCharCode(Number(e.slice(1))) : m))
    .replace(/<[^>]*>/g, '') // <i>, <font …>, <c.yellow>, <00:01:02.000>
    .replace(/\{[^}]*\}/g, '') // {\an8}, {i}
    .replace(/\[[^\]]*\]/g, '') // [door slams]
    .replace(/\([^)]*\)/g, '') // (laughs)
    .replace(/[♪♫#][^♪♫#]*([♪♫#]|$)/g, '') // ♪ song lyrics ♪
    .replace(/^\s*[A-Z][A-Z0-9 .'-]{1,24}:\s*/, '') // JOHN: / MAN 2:
    .replace(/^\s*[-–—]+\s*/, '')
    .replace(/[“”]/g, '"')
    .replace(/[‘’`´]/g, "'")
    .replace(/…/g, '...')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Reads the text of a .srt or .vtt file. Lines spoken by two people in one cue become two lines. */
export function parseSubtitles(raw: string): SubLine[] {
  const text = raw.replace(/^﻿/, '').replace(/\r\n?/g, '\n');
  const out: SubLine[] = [];
  for (const block of text.split(/\n\s*\n/)) {
    const rows = block.split('\n').map((r) => r.trim()).filter(Boolean);
    const at = rows.findIndex((r) => r.includes('-->'));
    if (at < 0) continue; // WEBVTT header, NOTE, STYLE, REGION, stray numbers
    const t = toMs(rows[at].split('-->')[0]);
    const body = rows.slice(at + 1);
    if (!body.length) continue;
    // "- Where are you?\n- At home." is a short exchange between two people.
    const dialog = body.filter((r) => /^[-–—]/.test(r)).length >= 2;
    const parts = dialog ? body : [body.join(' ')];
    for (const p of parts) {
      const clean = cleanText(p);
      if (!/[a-z]/i.test(clean)) continue;
      const prev = out[out.length - 1];
      if (prev && prev.text === clean) continue; // repeated cue
      out.push({ t, text: clean });
    }
  }
  return out;
}

/** "Friends.S01E02.720p.srt" → "Friends S01E02". */
export function titleFromFile(name: string): string {
  const base = name.replace(/\.(srt|vtt|txt)$/i, '');
  const ep = base.match(/^(.*?)[ ._-]*(S\d{1,2}E\d{1,3})/i);
  let t = (ep ? `${ep[1]} ${ep[2].toUpperCase()}` : base)
    .replace(/[._-]+/g, ' ')
    .replace(/\b(\d{3,4}p|x26[45]|h26[45]|web(dl|rip)?|bluray|hdtv|en|eng|english)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  // "maple street S01E04" → "Maple Street S01E04"
  const plain = t.replace(/S\d+E\d+/, '');
  if (plain === plain.toLowerCase()) t = t.replace(/(^|\s)([a-z])/g, (_m, sp: string, c: string) => sp + c.toUpperCase());
  return t || 'Capítulo sin nombre';
}

export const formatTime = (ms: number) => {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
};

// ---------------------------------------------------------------- words

/** Little words every sentence has. They are never shown as vocabulary. */
const STOP = new Set(
  `a an the and or but if so as at by for from in into of off on onto out over to up with about above after again against all am any are aren
  be been being before below between both can cannot could couldn did didn do does doesn doing don down during each few further had hadn has hasn have haven having
  he her here hers herself him himself his how i im ive id ill is isn it its itself just let lets me more most mustn my myself no nor not now
  only other our ours ourselves own same shan she should shouldn some such than that thats the their theirs them themselves then there theres these they this those through
  too under until very was wasn we were weren what whats when where which while who whom why will won would wouldn you your yours yourself yourselves youre youve
  oh ah uh um umm hmm hey hi yeah yep nope okay ok yes gonna wanna gotta gimme lemme y'know ya mr mrs ms dr
  s t d ll m re ve also than too very really well like get got go going went gone come came know think say said tell told want see look one two make take give put
  thing things something anything nothing everything someone anyone everyone nobody guy guys way yeah right sure`
    .split(/\s+/)
    .filter(Boolean),
);

/** Common English words, to tell an English file from one in another language. */
const ENGLISH_MARKERS = new Set('the you is it and of that what this we to are have your was be with for my he she they just know do not can will there'.split(' '));

const IRREGULAR: Record<string, string> = {
  went: 'go', gone: 'go', got: 'get', gotten: 'get', said: 'say', made: 'make', knew: 'know', known: 'know', thought: 'think', took: 'take', taken: 'take',
  saw: 'see', seen: 'see', came: 'come', gave: 'give', given: 'give', told: 'tell', found: 'find', felt: 'feel', left: 'leave', brought: 'bring', bought: 'buy',
  kept: 'keep', began: 'begin', begun: 'begin', ran: 'run', wrote: 'write', written: 'write', spoke: 'speak', spoken: 'speak', ate: 'eat', eaten: 'eat',
  drank: 'drink', drunk: 'drink', slept: 'sleep', met: 'meet', paid: 'pay', sold: 'sell', sent: 'send', spent: 'spend', stood: 'stand', understood: 'understand',
  won: 'win', lost: 'lose', heard: 'hear', held: 'hold', fell: 'fall', fallen: 'fall', forgot: 'forget', forgotten: 'forget', chose: 'choose', chosen: 'choose',
  broke: 'break', broken: 'break', drove: 'drive', driven: 'drive', flew: 'fly', flown: 'fly', grew: 'grow', grown: 'grow', threw: 'throw', thrown: 'throw',
  wore: 'wear', worn: 'wear', taught: 'teach', caught: 'catch', fought: 'fight', built: 'build', meant: 'mean', became: 'become', sang: 'sing', swam: 'swim',
  stole: 'steal', stolen: 'steal', hid: 'hide', hidden: 'hide', woke: 'wake', woken: 'wake', rode: 'ride', ridden: 'ride', shook: 'shake', lay: 'lie', lied: 'lie',
  children: 'child', people: 'person', men: 'man', women: 'woman', teeth: 'tooth', feet: 'foot', mice: 'mouse', knives: 'knife', wives: 'wife', lives: 'life',
  better: 'good', best: 'good', worse: 'bad', worst: 'bad',
};

export interface DictEntry {
  /** The headword as the course writes it, e.g. "film / movie". */
  en: string;
  es: string;
  level: LevelId;
  unitId: string;
}

let dict: Map<string, DictEntry> | null = null;
let longest = 1;

/** Every course word and phrase, keyed by its lowercase form ("get up", "movie"). The lowest level wins. */
export function courseDictionary(): Map<string, DictEntry> {
  if (dict) return dict;
  dict = new Map();
  for (const u of ALL_UNITS) {
    for (const v of u.vocab ?? []) {
      if (!v.es.trim()) continue;
      for (const form of v.en.split('/')) {
        const f = form
          .replace(/\([^)]*\)/g, ' ')
          .replace(/…|\.\.\./g, ' ')
          .toLowerCase()
          .replace(/\s+/g, ' ')
          .trim();
        if (!f || !/^[a-z][a-z' -]*$/.test(f)) continue;
        const words = f.split(' ').length;
        if (words > 4) continue;
        longest = Math.max(longest, words);
        const prev = dict.get(f);
        if (!prev || LEVEL_IDS.indexOf(u.level) < LEVEL_IDS.indexOf(prev.level)) dict.set(f, { en: v.en, es: v.es, level: u.level, unitId: u.id });
      }
    }
  }
  return dict;
}

/** Possible dictionary forms of a word as it appears: "stopped" → stop, "cities" → city. */
export function baseForms(w: string): string[] {
  const out = [w];
  if (IRREGULAR[w]) out.push(IRREGULAR[w]);
  const add = (s: string) => s.length >= 2 && out.push(s);
  if (w.endsWith('ies')) add(w.slice(0, -3) + 'y');
  if (w.endsWith('ied')) add(w.slice(0, -3) + 'y');
  if (w.endsWith('es')) add(w.slice(0, -2));
  if (w.endsWith('s') && !w.endsWith('ss')) add(w.slice(0, -1));
  if (w.endsWith('ed')) {
    add(w.slice(0, -2));
    add(w.slice(0, -1));
    if (/(.)\1ed$/.test(w)) add(w.slice(0, -3));
  }
  if (w.endsWith('ing')) {
    add(w.slice(0, -3));
    add(w.slice(0, -3) + 'e');
    if (/(.)\1ing$/.test(w)) add(w.slice(0, -4));
  }
  return out;
}

interface Token {
  /** As written, e.g. "Running" */
  raw: string;
  /** Lowercase letters only, apostrophe tail removed: "john's" → "john" */
  low: string;
  /** First word of a sentence. */
  start: boolean;
}

export function tokenize(line: string): Token[] {
  const out: Token[] = [];
  let start = true;
  for (const piece of line.split(/\s+/)) {
    const raw = piece.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '').replace(/^'+|'+$/g, '');
    if (raw && /[A-Za-z]/.test(raw)) {
      let low = raw.toLowerCase();
      if (low === "can't") low = 'can';
      else if (low === "won't") low = 'will';
      else low = low.replace(/n't$/, '').replace(/'(s|re|ve|ll|d|m)$/, '');
      out.push({ raw, low: low.replace(/[^a-z-]/g, ''), start });
      start = false;
    }
    if (/[.!?]["')\]]*$/.test(piece)) start = true;
  }
  return out;
}

/** True when the file looks like English (and not, say, Spanish subtitles). */
export function looksEnglish(lines: SubLine[]): boolean {
  let total = 0;
  let hits = 0;
  for (const l of lines.slice(0, 400)) {
    for (const tk of tokenize(l.text)) {
      total++;
      if (ENGLISH_MARKERS.has(tk.low)) hits++;
    }
  }
  return total < 30 || hits / total >= 0.1;
}

export interface WordInfo {
  /** What the learner sees: the course headword, or the word as most often written. */
  word: string;
  /** Lowercase key, unique in an episode. */
  key: string;
  count: number;
  es?: string;
  level?: LevelId;
  unitId?: string;
  /** A real line of the episode where it appears. */
  example: string;
  /** The word exactly as it appears in `example`. */
  form: string;
}

/** Finds the words of an episode: course words and phrases with their level and meaning, and other frequent words. */
export function extractWords(lines: SubLine[]): WordInfo[] {
  const d = courseDictionary();
  const found = new Map<string, WordInfo>();
  const lowerSeen = new Set<string>();
  const capsMid = new Map<string, number>();
  for (const l of lines) for (const tk of tokenize(l.text)) {
    if (tk.raw[0] === tk.raw[0].toLowerCase()) lowerSeen.add(tk.low);
    else if (!tk.start) capsMid.set(tk.low, (capsMid.get(tk.low) ?? 0) + 1);
  }
  const bump = (key: string, init: () => WordInfo) => {
    const w = found.get(key);
    if (w) w.count++;
    else found.set(key, init());
  };

  for (const l of lines) {
    const tks = tokenize(l.text);
    for (let i = 0; i < tks.length; i++) {
      // Phrases first ("get up", "nice to meet you"), longest match wins.
      let used = 0;
      for (let n = Math.min(longest, tks.length - i); n >= 2 && !used; n--) {
        const words = tks.slice(i, i + n);
        const phrase = words.map((t) => t.low).join(' ');
        const rest = words.slice(1).map((t) => t.low).join(' ');
        const variants = baseForms(words[0].low).map((b, k) => (k ? `${b} ${rest}` : phrase));
        const hit = variants.map((v) => [v, d.get(v)] as const).find(([, e]) => e);
        if (hit) {
          const e = hit[1]!;
          const key = e.en.toLowerCase();
          bump(key, () => ({ word: e.en, key, count: 1, es: e.es, level: e.level, unitId: e.unitId, example: l.text, form: words.map((t) => t.raw).join(' ') }));
          used = n;
        }
      }
      if (used) {
        i += used - 1;
        continue;
      }
      const tk = tks[i];
      const w = tk.low;
      if (w.length < 3 || STOP.has(w) || /^-|-$/.test(w)) continue;
      const base = baseForms(w).find((b) => d.has(b) && !STOP.has(b));
      if (base) {
        const e = d.get(base)!;
        const key = e.en.toLowerCase();
        bump(key, () => ({ word: e.en, key, count: 1, es: e.es, level: e.level, unitId: e.unitId, example: l.text, form: tk.raw }));
        continue;
      }
      // Names: written with a capital inside a sentence and never in lowercase.
      if (!lowerSeen.has(w) && (capsMid.get(w) ?? 0) > 0) continue;
      if (!lowerSeen.has(w)) continue; // only ever at the start of a sentence: probably a name or an exclamation
      bump(w, () => ({ word: w, key: w, count: 1, example: l.text, form: tk.raw }));
    }
  }
  return [...found.values()];
}

export const levelIndex = (l: LevelId) => LEVEL_IDS.indexOf(l);

export interface WordGroups {
  /** Course words at the learner's level or the next one. */
  mine: WordInfo[];
  /** Course words above that. */
  harder: WordInfo[];
  /** Course words from earlier levels. */
  easier: WordInfo[];
  /** Words that are not in the course, said at least twice. */
  other: WordInfo[];
}

const byUse = (a: WordInfo, b: WordInfo) => b.count - a.count || a.word.localeCompare(b.word);

/** Sorts an episode's words around the learner's level. */
export function groupWords(words: WordInfo[], level: LevelId): WordGroups {
  const me = levelIndex(level);
  const g: WordGroups = { mine: [], harder: [], easier: [], other: [] };
  for (const w of words) {
    if (!w.level) {
      if (w.count >= 2) g.other.push(w);
      continue;
    }
    const lv = levelIndex(w.level);
    if (lv < me) g.easier.push(w);
    else if (lv <= me + 1) g.mine.push(w);
    else g.harder.push(w);
  }
  const byLevel = (a: WordInfo, b: WordInfo) => levelIndex(a.level!) - levelIndex(b.level!) || byUse(a, b);
  g.mine.sort(byLevel);
  g.harder.sort(byLevel);
  g.easier.sort(byUse);
  g.other.sort(byUse);
  return g;
}

/** Number of different words in an episode (letters only, any word). */
export function uniqueWordCount(lines: SubLine[]): number {
  const s = new Set<string>();
  for (const l of lines) for (const t of tokenize(l.text)) s.add(t.low);
  return s.size;
}
