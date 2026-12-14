// Names of the built-in audio files. Every English sentence the app can read aloud is
// recorded at build time (scripts/generate_speech.py) into speech/<key>.ogg.

/** Text as it should be spoken: no markdown markers, single spaces. */
export function spokenText(text: string): string {
  return text
    .replace(/\*\*?/g, '')
    .replace(/_{3,}/g, '…')
    .replace(/\s*\([^)]*\)\s*/g, ' ') // notes in brackets, often in Spanish
    .replace(/([.?!…])\s+\/\s+/g, '$1 ')
    .replace(/\s+\/\s+/g, ', ') // "flat / apartment" → "flat, apartment"
    .replace(/^—\s*|\s—\s*/g, ' ')
    .replace(/\s+([.,?!…])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Stable 16-hex-digit file key for a sentence (two 32-bit hashes of its UTF-8 bytes). */
export function speechKey(text: string): string {
  const bytes = new TextEncoder().encode(spokenText(text));
  let fnv = 0x811c9dc5;
  let djb = 5381;
  for (const b of bytes) {
    fnv = Math.imul(fnv ^ b, 0x01000193) >>> 0;
    djb = (Math.imul(djb, 33) + b) >>> 0;
  }
  return fnv.toString(16).padStart(8, '0') + djb.toString(16).padStart(8, '0');
}

/** Sentences read aloud outside the course content. */
export const EXTRA_SPOKEN = ['Hello! Welcome to PolyMetrics. Let’s learn English together.'];

/** Languages that have built-in recordings. */
export type SpeechLang = 'en' | 'fr';

/** File name (without .ogg) of a sentence's recording. French files start with "fr-". */
export function audioKey(text: string, lang: SpeechLang = 'en'): string {
  return lang === 'fr' ? `fr-${speechKey(text)}` : speechKey(text);
}

/** Sentences read aloud outside the French course content. */
export const EXTRA_SPOKEN_FR = ['Bonjour ! Bienvenue sur PolyMetrics. Apprenons le français ensemble.'];
