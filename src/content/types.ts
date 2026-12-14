// Content model for PolyMetrics.
// Every unit (topic) has a lesson, optional vocabulary, practice exercises and an exam.

export type LevelId = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type UnitCategory = 'grammar' | 'vocabulary' | 'skills';

export interface Example {
  en: string;
  es: string;
}

export interface LessonSection {
  title: string;
  /** Short paragraph. Supports **bold** and *italic*. */
  body?: string;
  /** Bullet points. Supports **bold** and *italic*. */
  points?: string[];
  examples?: Example[];
  table?: { head: string[]; rows: string[][] };
  /** Highlighted tip / common mistake box. */
  tip?: string;
  /** Letters shown as an animated board of tiles that turn over to show a word. */
  alphabet?: AlphabetLetter[];
  /** Words spelled out aloud, letter by letter, as an animated demo. */
  spell?: SpellItem[];
}

/** One letter of the alphabet, as the learner hears it. */
export interface AlphabetLetter {
  /** The capital letter, e.g. "B". */
  letter: string;
  /** Its name respelled for Spanish speakers, e.g. "bi". */
  name: string;
  /** Its name in IPA, without slashes. */
  ipa: string;
  /** A first word that starts with (or holds) the letter. */
  word: string;
  /** What the word means in Spanish. */
  wordEs: string;
  /** What the tile says aloud, e.g. "The letter B. Bus." */
  say: string;
  /** Why this letter catches Spanish speakers out, when it does. */
  tricky?: string;
}

/** A word spelled out aloud: "Kevin" → K, E, V, I, N. */
export interface SpellItem {
  word: string;
  /** Each letter as it is said; a doubled letter is one part, e.g. "double L". */
  parts: string[];
  /** What is said aloud for the whole demo, e.g. "Kevin. K, E, V, I, N." */
  say: string;
  /** Where the word comes from, in Spanish (a name, an email…). */
  es?: string;
}

export interface VocabItem {
  en: string;
  es: string;
  /** Example sentence in English. */
  ex?: string;
}

/** Multiple choice. options[0] is ALWAYS the correct answer; the app shuffles them. */
export interface MCExercise {
  type: 'mc';
  q: string;
  options: string[];
  explain?: string;
}

/** Type the missing word(s). Use ___ in q for the gap. Any of `answers` is accepted. */
export interface FillExercise {
  type: 'fill';
  q: string;
  answers: string[];
  explain?: string;
}

/** Put the words in order. `sentence` is the correct sentence; the app splits and shuffles it. */
export interface OrderExercise {
  type: 'order';
  sentence: string;
  /** Spanish meaning shown as a clue. */
  es?: string;
  /** Other accepted orders. */
  alt?: string[];
  explain?: string;
}

/** Match pairs (left → right). */
export interface MatchExercise {
  type: 'match';
  q?: string;
  pairs: [string, string][];
}

/** Listen (text-to-speech) and type what you hear. */
export interface ListenExercise {
  type: 'listen';
  text: string;
  explain?: string;
}

export type Exercise = MCExercise | FillExercise | OrderExercise | MatchExercise | ListenExercise;

export interface Unit {
  id: string;
  level: LevelId;
  title: string;
  titleEs: string;
  category: UnitCategory;
  summary: string;
  /** Can-do statement (CEFR style), in Spanish. */
  goal: string;
  lesson: LessonSection[];
  vocab?: VocabItem[];
  practice: Exercise[];
  exam: Exercise[];
  /** Extra words people may search for, in Spanish or English (e.g. "reloj"). */
  keywords?: string[];
}

export interface Level {
  id: LevelId;
  name: string;
  nameEs: string;
  description: string;
  canDo: string[];
  color: string;
  units: Unit[];
}
