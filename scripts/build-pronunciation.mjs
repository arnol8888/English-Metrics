// Builds src/data/pron.txt from the CMU Pronouncing Dictionary (as shipped in the npm package
// cmu-pronouncing-dictionary). Run once when the dictionary changes:
//   node scripts/build-pronunciation.mjs path/to/cmu-pronouncing-dictionary/index.js
// Each line is "word<TAB>codes": one character per sound, see PHONES in src/lib/pronunciation.ts.
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const PHONES = 'AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW B CH D DH F G HH JH K L M N NG P R S SH T TH V W Y Z ZH'.split(' ');
// Vowels take three codes (no stress, main stress, second stress); consonants one.
const VOWELS = 15;
const ALPHABET = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&()*+,-./:;<=>?@[]^_{|}~';
const code = (p) => {
  const m = p.match(/^([A-Z]+)([012])?$/);
  const i = PHONES.indexOf(m[1]);
  if (i < 0) throw new Error('unknown sound ' + p);
  return ALPHABET[i < VOWELS ? i * 3 + Number(m[2] ?? 0) : VOWELS * 3 + (i - VOWELS)];
};

const src = process.argv[2];
const { dictionary } = await import(pathToFileURL(src).href);
const out = [];
for (const [word, phones] of Object.entries(dictionary)) {
  if (!/^[a-z][a-z']*$/.test(word)) continue; // skip alternates "(2)", abbreviations and numbers
  out.push(`${word}\t${phones.split('#')[0].trim().split(' ').map(code).join('')}`);
}
out.sort();
writeFileSync(new URL('../src/data/pron.txt', import.meta.url), out.join('\n') + '\n');
console.log(out.length, 'words');
