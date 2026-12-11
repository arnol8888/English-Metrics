// Text-to-speech using the voices installed in Windows (Microsoft David, Zira, Mark, ...).
let cachedVoices: SpeechSynthesisVoice[] = [];

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (!speechSupported()) return resolve([]);
    const pick = () => {
      cachedVoices = window.speechSynthesis.getVoices().filter((v) => /^en([-_]|$)/i.test(v.lang));
      return cachedVoices;
    };
    const now = pick();
    if (now.length) return resolve(now);
    const onChange = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', onChange);
      resolve(pick());
    };
    window.speechSynthesis.addEventListener('voiceschanged', onChange);
    setTimeout(() => resolve(pick()), 1500);
  });
}

export function speak(text: string, opts: { voiceURI?: string; rate?: number } = {}) {
  if (!speechSupported()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = opts.rate ?? 0.95;
  const voices = cachedVoices.length ? cachedVoices : synth.getVoices().filter((v) => /^en/i.test(v.lang));
  const voice =
    voices.find((v) => v.voiceURI === opts.voiceURI) ||
    voices.find((v) => /en-US/i.test(v.lang)) ||
    voices[0];
  if (voice) {
    u.voice = voice;
    u.lang = voice.lang;
  }
  synth.speak(u);
}

export function stopSpeaking() {
  if (speechSupported()) window.speechSynthesis.cancel();
}
