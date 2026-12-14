// Plays Blu's voice. The lines themselves are in bluLines.ts.
import { useEffect, useState } from 'react';
import { useProgress } from '../store/progress';
import { getSpeechLanguage, isSpeaking } from './speech';
import { BLU_LINES, BLU_LINES_FR, bluLineKey, type BluCue, type BluLine } from './bluLines';

export { BLU_ALL, BLU_ALL_FR, BLU_LINES, BLU_LINES_FR, bluKey, bluKeyFr, bluLineKey, type BluCue, type BluLine } from './bluLines';

/** Picks a line for a moment, in the language of the open course. The same seed gives the same line. */
export function bluLine(cue: BluCue, seed = Math.floor(Math.random() * 1e6)): BluLine {
  const list = (getSpeechLanguage() === 'fr' ? BLU_LINES_FR : BLU_LINES)[cue];
  return list[Math.abs(Math.floor(seed)) % list.length];
}

let current: HTMLAudioElement | null = null;
let talking = false;
const listeners = new Set<(on: boolean) => void>();
const setTalking = (on: boolean) => {
  if (talking === on) return;
  talking = on;
  listeners.forEach((fn) => fn(on));
};

/** True when Blu's voice is on in Ajustes. */
export const bluVoiceOn = () => useProgress.getState().settings.bluVoice !== false;

/** Blu says a line out loud. Never talks over the audio of a lesson or a dictation. */
export function bluSpeak(line: BluLine, force = false): void {
  if ((!force && !bluVoiceOn()) || typeof Audio === 'undefined') return;
  if (isSpeaking()) return;
  if (current) {
    current.pause();
    current = null;
  }
  const audio = new Audio(`speech/${bluLineKey(line)}.ogg`);
  const vol = useProgress.getState().settings.soundVolume ?? 0.6;
  audio.volume = Math.max(0.15, Math.min(1, 0.35 + vol * 0.75));
  current = audio;
  const off = () => {
    if (current === audio) {
      current = null;
      setTalking(false);
    }
  };
  audio.addEventListener('playing', () => current === audio && setTalking(true));
  audio.addEventListener('ended', off);
  audio.addEventListener('pause', off);
  audio.addEventListener('error', off);
  audio.play().catch(off);
}

/** Picks a line, says it and returns it so it can be shown in Blu's bubble. */
export function bluSay(cue: BluCue, seed?: number): BluLine {
  const line = bluLine(cue, seed);
  bluSpeak(line);
  return line;
}

/** React hook: true while Blu is talking, so Blu can move its mouth. */
export function useBluTalking(): boolean {
  const [on, setOn] = useState(talking);
  useEffect(() => {
    listeners.add(setOn);
    return () => {
      listeners.delete(setOn);
    };
  }, []);
  return on;
}
