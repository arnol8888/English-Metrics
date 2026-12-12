import { useProgress } from '../store/progress';

/**
 * Sound effects for English Metrics, synthesised live with the Web Audio API.
 *
 * Nothing is downloaded or bundled: every sound is built here from oscillators,
 * so the sounds are our own, free to ship and work offline. To make them feel
 * polished, like a well made game, each one is played through a small studio
 * chain: stereo voices that are slightly detuned, soft FM bells, a generated
 * room reverb and a gentle compressor so nothing ever clips.
 */
export type Sfx = 'correct' | 'half' | 'wrong' | 'tap' | 'finish' | 'finishSoft' | 'boing' | 'streak' | 'flip' | 'whoosh';

let ctx: AudioContext | null = null;
let bus: { dry: GainNode; wet: GainNode; out: GainNode } | null = null;

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/** A soft hall made from decaying stereo noise (no sample files needed). */
function makeImpulse(ac: AudioContext, seconds = 1.6, decay = 3.2) {
  const len = Math.floor(ac.sampleRate * seconds);
  const buf = ac.createBuffer(2, len, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let seed = ch === 0 ? 1234567 : 7654321;
    for (let i = 0; i < len; i++) {
      seed = (seed * 16807) % 2147483647;
      const noise = (seed / 2147483647) * 2 - 1;
      data[i] = noise * Math.pow(1 - i / len, decay);
    }
  }
  return buf;
}

function getBus(ac: AudioContext) {
  if (bus) return bus;
  const comp = ac.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.knee.value = 12;
  comp.ratio.value = 4;
  comp.attack.value = 0.003;
  comp.release.value = 0.2;
  const out = ac.createGain();
  out.connect(comp);
  comp.connect(ac.destination);

  const dry = ac.createGain();
  dry.connect(out);

  const verb = ac.createConvolver();
  verb.buffer = makeImpulse(ac);
  const tone = ac.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 5200;
  const wet = ac.createGain();
  wet.connect(verb);
  verb.connect(tone);
  tone.connect(out);

  bus = { dry, wet, out };
  return bus;
}

interface Voice {
  freq: number;
  /** Seconds after the sound starts. */
  at: number;
  dur: number;
  type?: OscillatorType | 'bell';
  gain?: number;
  /** Frequency at the end of the note, for glides. */
  to?: number;
  /** Low-pass cutoff in Hz, to round off brighter waves. */
  cutoff?: number;
  /** -1 (left) to 1 (right). */
  pan?: number;
  /** How much goes to the reverb, 0..1. */
  space?: number;
  /** Attack in seconds. */
  attack?: number;
}

function voice(ac: AudioContext, b: NonNullable<typeof bus>, v: Voice, t0: number) {
  const start = t0 + v.at;
  const end = start + v.dur;
  const attack = v.attack ?? 0.006;
  const peak = v.gain ?? 0.25;

  const amp = ac.createGain();
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(peak, start + attack);
  amp.gain.exponentialRampToValueAtTime(0.0001, end);

  let head: AudioNode = amp;
  if (v.cutoff) {
    const f = ac.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(v.cutoff, start);
    f.Q.value = 0.7;
    amp.connect(f);
    head = f;
  }
  const panner = ac.createStereoPanner();
  panner.pan.value = v.pan ?? 0;
  head.connect(panner);
  panner.connect(b.dry);
  const send = ac.createGain();
  send.gain.value = v.space ?? 0.35;
  panner.connect(send);
  send.connect(b.wet);

  const oscs: OscillatorNode[] = [];
  if (v.type === 'bell') {
    // Two-operator FM bell: bright at the start, mellow as it rings out.
    const car = ac.createOscillator();
    const mod = ac.createOscillator();
    const modGain = ac.createGain();
    car.frequency.setValueAtTime(v.freq, start);
    mod.frequency.setValueAtTime(v.freq * 3.5, start);
    modGain.gain.setValueAtTime(v.freq * 2.2, start);
    modGain.gain.exponentialRampToValueAtTime(v.freq * 0.05, end);
    mod.connect(modGain);
    modGain.connect(car.frequency);
    car.connect(amp);
    oscs.push(car, mod);
    // A soft sine an octave up gives it sparkle.
    const air = ac.createOscillator();
    const airGain = ac.createGain();
    air.frequency.value = v.freq * 2;
    airGain.gain.value = 0.18;
    air.connect(airGain);
    airGain.connect(amp);
    oscs.push(air);
  } else {
    // Two slightly detuned voices make the tone wide and rich.
    for (const cents of [-6, 6]) {
      const o = ac.createOscillator();
      o.type = v.type ?? 'sine';
      o.detune.value = cents;
      o.frequency.setValueAtTime(v.freq, start);
      if (v.to) o.frequency.exponentialRampToValueAtTime(v.to, end);
      const g = ac.createGain();
      g.gain.value = 0.6;
      o.connect(g);
      g.connect(amp);
      oscs.push(o);
    }
  }
  for (const o of oscs) {
    o.start(start);
    o.stop(end + 0.05);
  }
}

/** A short filtered noise swish, for page and card movement. */
function swish(ac: AudioContext, b: NonNullable<typeof bus>, t0: number, dur: number, gain: number, from: number, to: number) {
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource();
  src.buffer = buf;
  const bp = ac.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 1.4;
  bp.frequency.setValueAtTime(from, t0);
  bp.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + dur * 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(bp);
  bp.connect(g);
  g.connect(b.dry);
  const s = ac.createGain();
  s.gain.value = 0.3;
  g.connect(s);
  s.connect(b.wet);
  src.start(t0);
  src.stop(t0 + dur + 0.05);
}

// Note frequencies (Hz)
const N = {
  G3: 196, Ab3: 207.65, A3: 220, B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, Fs5: 739.99, G5: 783.99, A5: 880, B5: 987.77, C6: 1046.5, D6: 1174.66, E6: 1318.5, G6: 1567.98,
};

type Recipe = { voices: Voice[]; swish?: [at: number, dur: number, gain: number, from: number, to: number] };

const SOUNDS: Record<Sfx, Recipe> = {
  // Two crystal bells rising a fifth, with a shimmer on top: "ting-tiiing!"
  correct: {
    voices: [
      { type: 'bell', freq: N.E5, at: 0, dur: 0.55, gain: 0.22, pan: -0.25 },
      { type: 'bell', freq: N.B5, at: 0.085, dur: 0.9, gain: 0.24, pan: 0.25 },
      { freq: N.E6, at: 0.085, dur: 0.7, gain: 0.05, space: 0.7 },
      { freq: N.G6, at: 0.14, dur: 0.5, gain: 0.025, space: 0.8, pan: 0.4 },
    ],
  },
  // Warm, rounded "hm-hm" that lifts a little: almost there
  half: {
    voices: [
      { type: 'triangle', freq: N.D5, at: 0, dur: 0.24, gain: 0.2, cutoff: 2600, pan: -0.15 },
      { type: 'triangle', freq: N.E5, at: 0.12, dur: 0.5, gain: 0.2, cutoff: 2400, pan: 0.15, to: N.E5 * 0.985 },
      { type: 'sine', freq: N.B4, at: 0.12, dur: 0.5, gain: 0.08 },
    ],
  },
  // A soft, low "bwom", muted and kind, never a harsh buzzer
  wrong: {
    voices: [
      { type: 'sawtooth', freq: N.D4, at: 0, dur: 0.22, gain: 0.12, cutoff: 900, pan: -0.1 },
      { type: 'sawtooth', freq: N.A3, at: 0.13, dur: 0.48, gain: 0.13, cutoff: 650, pan: 0.1, to: N.Ab3 },
      { type: 'sine', freq: N.A3 / 2, at: 0.13, dur: 0.45, gain: 0.16, space: 0.15 },
    ],
  },
  // Neutral glassy tick, used in exams so the sound doesn't give the answer away
  tap: { voices: [{ type: 'bell', freq: N.A5, at: 0, dur: 0.16, gain: 0.1, space: 0.25 }] },
  // Little fanfare when you pass: bells climb a major chord and ring out
  finish: {
    voices: [
      { type: 'bell', freq: N.C5, at: 0, dur: 0.4, gain: 0.17, pan: -0.4 },
      { type: 'bell', freq: N.E5, at: 0.1, dur: 0.4, gain: 0.17, pan: -0.15 },
      { type: 'bell', freq: N.G5, at: 0.2, dur: 0.45, gain: 0.17, pan: 0.15 },
      { type: 'bell', freq: N.C6, at: 0.32, dur: 1.3, gain: 0.22, pan: 0.35 },
      { type: 'triangle', freq: N.C4, at: 0.32, dur: 1.1, gain: 0.1, cutoff: 1800, attack: 0.05 },
      { type: 'triangle', freq: N.G4, at: 0.32, dur: 1.1, gain: 0.08, cutoff: 1800, attack: 0.05 },
      { freq: N.E6, at: 0.4, dur: 1, gain: 0.03, space: 0.9 },
    ],
    swish: [0.26, 0.4, 0.04, 2500, 9000],
  },
  // Gentle, hopeful close when the result is lower
  finishSoft: {
    voices: [
      { type: 'bell', freq: N.A4, at: 0, dur: 0.5, gain: 0.15, pan: -0.2 },
      { type: 'bell', freq: N.C5, at: 0.16, dur: 0.5, gain: 0.15 },
      { type: 'bell', freq: N.E5, at: 0.32, dur: 1, gain: 0.17, pan: 0.2 },
      { type: 'triangle', freq: N.A3, at: 0.32, dur: 0.9, gain: 0.08, cutoff: 1400, attack: 0.05 },
    ],
  },
  // Blu being poked: a bouncy, jelly "boing"
  boing: {
    voices: [
      { type: 'sine', freq: 220, at: 0, dur: 0.32, gain: 0.26, to: 620, space: 0.2 },
      { type: 'triangle', freq: 440, at: 0.02, dur: 0.22, gain: 0.06, to: 1000, cutoff: 3000 },
    ],
  },
  // Answer streak: a quick sparkling run up
  streak: {
    voices: [
      { type: 'bell', freq: N.G5, at: 0, dur: 0.25, gain: 0.12, pan: -0.3 },
      { type: 'bell', freq: N.B5, at: 0.06, dur: 0.25, gain: 0.12 },
      { type: 'bell', freq: N.D6, at: 0.12, dur: 0.6, gain: 0.15, pan: 0.3 },
    ],
    swish: [0, 0.3, 0.03, 3000, 10000],
  },
  // Flashcard turning over
  flip: { voices: [], swish: [0, 0.16, 0.08, 900, 3800] },
  // Moving to a new screen or exercise
  whoosh: { voices: [], swish: [0, 0.22, 0.05, 600, 2400] },
};

/** Play a sound effect if sounds are on in Ajustes. */
export function sfx(name: Sfx, force = false) {
  try {
    const st = useProgress.getState().settings;
    if (!force && st.sounds === false) return;
    const ac = audio();
    if (!ac) return;
    const b = getBus(ac);
    b.out.gain.value = Math.max(0, Math.min(1, st.soundVolume ?? 0.6)) * 1.2;
    const t0 = ac.currentTime + 0.01;
    const r = SOUNDS[name];
    for (const v of r.voices) voice(ac, b, v, t0);
    if (r.swish) swish(ac, b, t0 + r.swish[0], r.swish[1], r.swish[2], r.swish[3], r.swish[4]);
  } catch {
    // Sound is a nice extra: never let it break a lesson.
  }
}

/** The sound for an answer: 1 = right, 0.5 = small spelling slip, 0 = wrong. */
export const answerSfx = (credit: number): Sfx => (credit === 1 ? 'correct' : credit > 0 ? 'half' : 'wrong');
