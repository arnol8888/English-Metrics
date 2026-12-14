// Text-to-speech that always speaks English with an English voice.
//
// First choice: the built-in voice. Every sentence in the course is recorded at build time
// with a natural English voice (Kokoro, see scripts/generate_speech.py) and shipped with the
// app as speech/<key>.ogg, so audio works offline on any Windows without installing anything.
//
// Optional, and as a fallback for any text that has no recording:
// - "windows": the voices installed in Windows (OneCore, the ones added in
//   Settings > Time & language > Speech), reached through the Electron main process.
// - "browser": Chromium's speechSynthesis, which on Windows only sees the older
//   SAPI voices (Microsoft David Desktop, Zira Desktop...).
//
// English text is never handed to a Spanish (or any non-English) voice. When no English
// voice exists, speak() returns 'no-voice' and the app shows how to install one.
//
// The French course works the same way with its own recordings (speech/fr-<key>.ogg, Kokoro's
// French voice) and, as a fallback, a French voice installed in Windows. setSpeechLanguage()
// says which course is open.
import { useEffect, useState } from 'react';
import { audioKey, spokenText, type SpeechLang } from './speechKey';

let speechLang: SpeechLang = 'en';
/** The course that is open decides the language of every sentence read aloud. */
export function setSpeechLanguage(lang: SpeechLang) {
  speechLang = lang;
}
export const getSpeechLanguage = () => speechLang;

/** Settings value for the built-in voice (also the default when nothing is saved). */
export const BUILTIN_VOICE = 'builtin';

export type VoiceEngine = 'windows' | 'browser';

export interface EnglishVoice {
  key: string; // 'win:<id>' or 'web:<voiceURI>'
  name: string;
  lang: string;
  engine: VoiceEngine;
}

export type SpeakResult = 'ok' | 'no-voice' | 'error';

interface TtsBridge {
  voices: () => Promise<{ id: string; name: string; lang: string }[]>;
  speak: (text: string, voiceId: string, rate: number) => Promise<Uint8Array>;
}

const bridge = (): TtsBridge | undefined =>
  typeof window !== 'undefined' ? (window as unknown as { englishMetrics?: { tts?: TtsBridge } }).englishMetrics?.tts : undefined;

export const isEnglishLang = (lang: string | undefined) => !!lang && /^en([-_]|$)/i.test(lang.trim());
export const isFrenchLang = (lang: string | undefined) => !!lang && /^fr([-_]|$)/i.test(lang.trim());
const isLang = (code: SpeechLang, lang: string | undefined) => (code === 'fr' ? isFrenchLang(lang) : isEnglishLang(lang));

const browserSpeech = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

export function speechSupported(): boolean {
  return browserSpeech() || !!bridge();
}

/** Wait for Chromium's voice list, which is empty until the 'voiceschanged' event. */
function browserVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (!browserSpeech()) return resolve([]);
    const synth = window.speechSynthesis;
    const now = synth.getVoices();
    if (now.length) return resolve(now);
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      synth.removeEventListener('voiceschanged', finish);
      resolve(synth.getVoices());
    };
    synth.addEventListener('voiceschanged', finish);
    setTimeout(finish, 2000);
  });
}

function rank(v: EnglishVoice): number {
  const us = /^(en[-_]us|fr[-_]fr)/i.test(v.lang) ? 0 : /^(en[-_]gb|fr[-_]ca)/i.test(v.lang) ? 1 : 2;
  return (v.engine === 'windows' ? 0 : 10) + us;
}

const voicesPromise: Partial<Record<SpeechLang, Promise<EnglishVoice[]>>> = {};
const webVoiceByKey = new Map<string, SpeechSynthesisVoice>();

async function collectVoices(code: SpeechLang): Promise<EnglishVoice[]> {
  const list: EnglishVoice[] = [];
  const b = bridge();
  if (b) {
    try {
      for (const v of await b.voices()) {
        if (isLang(code, v.lang)) list.push({ key: `win:${v.id}`, name: v.name, lang: v.lang, engine: 'windows' });
      }
    } catch {
      /* Windows speech engine unavailable: use the browser voices */
    }
  }
  for (const v of await browserVoices()) {
    if (!isLang(code, v.lang)) continue;
    const key = `web:${v.voiceURI}`;
    webVoiceByKey.set(key, v);
    list.push({ key, name: v.name, lang: v.lang, engine: 'browser' });
  }
  return list.sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

/** English voices only, best first. Cached; pass refresh=true after the user installs a voice. */
export function englishVoices(refresh = false): Promise<EnglishVoice[]> {
  return systemVoices('en', refresh);
}

/** Voices installed on the computer for one language, best first. */
export function systemVoices(code: SpeechLang, refresh = false): Promise<EnglishVoice[]> {
  if (!voicesPromise[code] || refresh) voicesPromise[code] = collectVoices(code);
  return voicesPromise[code]!;
}

/** Older settings stored a bare browser voiceURI; newer ones store the full key. */
function normalizeKey(saved?: string): string | undefined {
  if (!saved) return undefined;
  return saved.startsWith('win:') || saved.startsWith('web:') ? saved : `web:${saved}`;
}

export function pickVoice(voices: EnglishVoice[], saved?: string): EnglishVoice | undefined {
  const key = saved === BUILTIN_VOICE ? undefined : normalizeKey(saved);
  return (key && voices.find((v) => v.key === key)) || voices[0];
}

// --- no-voice notice -------------------------------------------------------
type Listener = () => void;
const noVoiceListeners = new Set<Listener>();
export function onNoEnglishVoice(fn: Listener) {
  noVoiceListeners.add(fn);
  return () => {
    noVoiceListeners.delete(fn);
  };
}

// --- playback ---------------------------------------------------------------
let currentAudio: HTMLAudioElement | null = null;
let token = 0;
const audioCache = new Map<string, string>(); // cache key -> blob URL
const CACHE_MAX = 80;

function remember(key: string, url: string) {
  audioCache.set(key, url);
  if (audioCache.size > CACHE_MAX) {
    const [oldest] = audioCache.keys();
    URL.revokeObjectURL(audioCache.get(oldest)!);
    audioCache.delete(oldest);
  }
}

// ---------- Is something being spoken right now? (the teacher moves its mouth) ----------
let speakingNow = false;
const speakingListeners = new Set<(on: boolean) => void>();
function setSpeaking(on: boolean) {
  if (on === speakingNow) return;
  speakingNow = on;
  speakingListeners.forEach((fn) => fn(on));
}
export function isSpeaking() {
  return speakingNow;
}
export function onSpeakingChange(fn: (on: boolean) => void) {
  speakingListeners.add(fn);
  return () => {
    speakingListeners.delete(fn);
  };
}
function track(audio: HTMLAudioElement) {
  audio.addEventListener('playing', () => currentAudio === audio && setSpeaking(true));
  const off = () => currentAudio === audio && setSpeaking(false);
  audio.addEventListener('ended', off);
  audio.addEventListener('pause', off);
  audio.addEventListener('error', off);
}

export function stopSpeaking() {
  token++;
  setSpeaking(false);
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if (browserSpeech()) window.speechSynthesis.cancel();
}

/** Plays the recording shipped with the app. Resolves false when there is none. */
async function playBuiltin(text: string, rate: number, my: number): Promise<boolean> {
  const audio = new Audio(`speech/${audioKey(text, speechLang)}.ogg`);
  audio.preservesPitch = true;
  audio.playbackRate = Math.min(1.5, Math.max(0.5, rate));
  if (my !== token) return true;
  currentAudio = audio;
  track(audio);
  try {
    await audio.play();
    return true;
  } catch {
    if (currentAudio === audio) currentAudio = null;
    return false;
  }
}

async function speakSystem(text: string, voice: EnglishVoice, voices: EnglishVoice[], rate: number, my: number): Promise<SpeakResult> {
  if (voice.engine === 'windows') {
    const b = bridge();
    if (!b) return 'error';
    try {
      const cacheKey = `${voice.key}|${rate.toFixed(2)}|${text}`;
      let url = audioCache.get(cacheKey);
      if (!url) {
        const bytes = await b.speak(text, voice.key.slice(4), rate);
        url = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: 'audio/wav' }));
        remember(cacheKey, url);
      }
      if (my !== token) return 'ok';
      const audio = new Audio(url);
      currentAudio = audio;
      track(audio);
      await audio.play();
      return 'ok';
    } catch {
      const web = voices.find((v) => v.engine === 'browser');
      if (!web || my !== token) return 'error';
      return speakBrowser(text, web, rate);
    }
  }
  return speakBrowser(text, voice, rate);
}

export async function speak(
  text: string,
  opts: { voiceURI?: string; rate?: number; notify?: boolean } = {},
): Promise<SpeakResult> {
  stopSpeaking();
  const my = token;
  const rate = opts.rate ?? 0.95;
  const lang = speechLang;
  // The voice picked in Ajustes is an English one, so French always starts with its built-in voice.
  const wantsSystem = lang === 'en' && !!opts.voiceURI && opts.voiceURI !== BUILTIN_VOICE;

  // 1. The built-in voice, unless the user picked a Windows voice in Settings
  if (!wantsSystem && (await playBuiltin(text, rate, my))) return 'ok';
  if (my !== token) return 'ok';

  // 2. A voice of the right language installed in Windows
  const spoken = spokenText(text);
  const voices = await systemVoices(lang);
  if (my !== token) return 'ok';
  const voice = lang === 'en' ? pickVoice(voices, opts.voiceURI) : voices[0];
  if (voice) {
    const r = await speakSystem(spoken, voice, voices, rate, my);
    if (r === 'ok' || !wantsSystem) return r;
  }

  // 3. The chosen Windows voice failed: use the built-in one
  if (wantsSystem && (await playBuiltin(text, rate, my))) return 'ok';
  if (opts.notify !== false) noVoiceListeners.forEach((fn) => fn());
  return 'no-voice';
}

function speakBrowser(text: string, voice: EnglishVoice, rate: number): SpeakResult {
  const v = webVoiceByKey.get(voice.key);
  if (!v || !browserSpeech()) return 'error';
  const u = new SpeechSynthesisUtterance(text);
  u.voice = v;
  u.lang = v.lang;
  u.rate = rate;
  u.onstart = () => setSpeaking(true);
  u.onend = u.onerror = () => setSpeaking(false);
  window.speechSynthesis.speak(u);
  return 'ok';
}

/** React hook: English voices, plus whether the list is still loading. */
/** React hook: true while an English recording or voice is playing. */
export function useSpeaking() {
  const [on, setOn] = useState(speakingNow);
  useEffect(() => onSpeakingChange(setOn), []);
  return on;
}

export function useEnglishVoices() {
  const [voices, setVoices] = useState<EnglishVoice[]>([]);
  const [loading, setLoading] = useState(true);
  const refresh = (force = false) => {
    setLoading(true);
    englishVoices(force).then((v) => {
      setVoices(v);
      setLoading(false);
    });
  };
  useEffect(() => refresh(), []);
  return { voices, loading, refresh };
}
