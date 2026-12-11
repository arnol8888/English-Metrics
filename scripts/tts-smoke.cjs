// Checks on Windows that the WinRT speech engine lists English voices and returns WAV audio.
const { WinTts } = require('../electron/tts-win.cjs');

(async () => {
  if (process.platform !== 'win32') {
    console.log('Skipping: not Windows');
    return;
  }
  const tts = new WinTts();
  try {
    const voices = await tts.voices();
    console.log('Voices:', voices.map((v) => `${v.name} (${v.lang})`).join(', '));
    const english = voices.find((v) => /^en([-_]|$)/i.test(v.lang));
    if (!english) throw new Error('No English voice found');
    const wav = await tts.synthesize("I'm fine, thank you.", english.id, 1);
    const header = wav.subarray(0, 4).toString('ascii');
    console.log(`Synthesized ${wav.length} bytes with ${english.name}, header ${header}`);
    if (header !== 'RIFF' || wav.length < 2000) throw new Error('Audio is not a WAV file');
  } finally {
    tts.stop();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
