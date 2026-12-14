import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Play, Sparkles, Square, Volume2 } from 'lucide-react';
import type { AlphabetLetter, SpellItem } from '../content/types';
import { isSpeaking, speak, stopSpeaking } from '../lib/speech';
import { useProgress } from '../store/progress';

const sleep = (ms: number) => new Promise((r) => window.setTimeout(r, ms));
const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** True once the element has scrolled into view. */
function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/** Speaks a text and waits until the recording or voice has finished (or a few seconds at most). */
async function speakThrough(text: string, opts: { voiceURI?: string; rate?: number }, alive: () => boolean) {
  const r = await speak(text, { ...opts, notify: false });
  if (r !== 'ok') {
    await sleep(900);
    return;
  }
  const start = Date.now();
  let heard = isSpeaking();
  while (alive() && Date.now() - start < 8000) {
    await sleep(70);
    if (isSpeaking()) heard = true;
    else if (heard || Date.now() - start > 1500) break;
  }
}

/** Marks the letter inside the example word: "Bus" → <mark>B</mark>us. */
function markLetter(word: string, letter: string): ReactNode {
  // Compare without accents, so the I of "Île" is found too.
  const base = (c: string) => c.normalize('NFD')[0].toLowerCase();
  const i = [...word].findIndex((c) => base(c) === letter.toLowerCase());
  if (i < 0) return word;
  return (
    <>
      {word.slice(0, i)}
      <mark>{word.slice(i, i + letter.length)}</mark>
      {word.slice(i + letter.length)}
    </>
  );
}

/**
 * The alphabet as a board of tiles. When it comes into view the tiles cascade in, a soft light
 * keeps running across them, and a tap turns a tile over to show a word while it is said aloud.
 * "Escuchar todas" walks through the letters one by one, lifting and turning each as it is spoken.
 */
export default function AlphabetBoard({ letters }: { letters: AlphabetLetter[] }) {
  const settings = useProgress((s) => s.settings);
  const ipa = settings.pronunciation === 'ipa';
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [filter, setFilter] = useState<'all' | 'tricky'>('all');
  const [flipped, setFlipped] = useState<Set<string>>(new Set());
  const [note, setNote] = useState<AlphabetLetter | null>(null);
  const [active, setActive] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const runId = useRef(0);
  const playingRef = useRef(false);

  const tricky = letters.filter((l) => l.tricky);
  const shown = filter === 'tricky' ? tricky : letters;
  const opts = { voiceURI: settings.voiceURI, rate: settings.rate };

  useEffect(
    () => () => {
      runId.current++;
      if (playingRef.current) stopSpeaking();
    },
    [],
  );

  const stop = () => {
    runId.current++;
    playingRef.current = false;
    setPlaying(false);
    setActive(-1);
    stopSpeaking();
  };

  const playAll = async () => {
    if (playingRef.current) return stop();
    const my = ++runId.current;
    const alive = () => runId.current === my;
    playingRef.current = true;
    setFlipped(new Set());
    setPlaying(true);
    for (let i = 0; i < shown.length && alive(); i++) {
      setActive(i);
      if (shown[i].tricky) setNote(shown[i]);
      await speakThrough(shown[i].say, opts, alive);
      if (alive()) await sleep(160);
    }
    if (alive()) {
      playingRef.current = false;
      setPlaying(false);
      setActive(-1);
    }
  };

  const tap = (l: AlphabetLetter) => {
    if (playingRef.current) stop();
    const turning = !flipped.has(l.letter);
    setFlipped((f) => {
      const n = new Set(f);
      if (n.has(l.letter)) n.delete(l.letter);
      else n.add(l.letter);
      return n;
    });
    if (turning) {
      speak(l.say, opts);
      if (l.tricky) setNote(l);
    }
  };

  const still = reducedMotion();
  const progress = playing && active >= 0 ? ((active + 1) / shown.length) * 100 : 0;

  return (
    <div ref={ref} className={`abc ${seen ? 'abc-on' : ''} ${playing ? 'abc-playing' : ''} ${still ? 'abc-still' : ''}`}>
      <div className="abc-head">
        <span className="abc-title">
          <Sparkles size={14} /> Abecedario · {letters.length} letras
        </span>
        <div className="abc-tabs" role="tablist">
          <button role="tab" aria-selected={filter === 'all'} className={filter === 'all' ? 'on' : ''} onClick={() => (stop(), setFilter('all'))}>
            Todas
          </button>
          <button role="tab" aria-selected={filter === 'tricky'} className={filter === 'tricky' ? 'on' : ''} onClick={() => (stop(), setFilter('tricky'))}>
            ¡Ojo! · {tricky.length}
          </button>
        </div>
        <button className={`btn btn-sm abc-play ${playing ? 'is-on' : ''}`} onClick={playAll}>
          {playing ? <Square size={14} /> : <Play size={14} />}
          {playing ? 'Detener' : 'Escuchar todas'}
        </button>
      </div>
      <div className="abc-progress" aria-hidden>
        <div style={{ width: `${progress}%` }} />
      </div>
      <div className="abc-grid" key={filter}>
        {shown.map((l, i) => {
          const isActive = i === active;
          const turned = isActive || flipped.has(l.letter);
          return (
            <button
              key={l.letter}
              className={`abc-tile ${turned ? 'turned' : ''} ${isActive ? 'active' : ''} ${playing && i < active ? 'played' : ''} ${l.tricky ? 'tricky' : ''}`}
              style={{ '--i': i } as CSSProperties}
              onClick={() => tap(l)}
              aria-label={`${l.letter}: ${l.name}. ${l.word}`}
            >
              <span className="abc-inner">
                <span className="abc-face abc-front">
                  <span className="abc-letter">
                    {l.letter}
                    <small>{l.letter.toLowerCase()}</small>
                  </span>
                  <span className="abc-name">{ipa ? `/${l.ipa}/` : l.name}</span>
                  {l.tricky && <span className="abc-ojo">¡ojo!</span>}
                </span>
                <span className="abc-face abc-back">
                  <span className="abc-word">{markLetter(l.word, l.letter)}</span>
                  <span className="abc-word-es">{l.wordEs}</span>
                  <Volume2 size={13} className="abc-sound" />
                </span>
              </span>
              {isActive && <span className="abc-ripple" aria-hidden />}
            </button>
          );
        })}
      </div>
      <div className="abc-foot">
        {note ? (
          <div className="abc-note" key={note.letter}>
            <span className="abc-note-letter">{note.letter}</span>
            <span>{note.tricky}</span>
          </div>
        ) : (
          <div className="abc-hint">Toca una letra para oírla y darle la vuelta.</div>
        )}
      </div>
    </div>
  );
}

const SPELL_LEAD_MS = 950;
/** Accent names said when spelling in French, and the mark each one adds. */
const ACCENTS: Record<string, string> = {
  aigu: '\u0301',
  grave: '\u0300',
  circonflexe: '\u0302',
  cédille: '\u0327',
  tréma: '\u0308',
};
const SPELL_STEP_MS = 640;

/**
 * Words spelled out aloud. Each letter drops in as a chip with its name underneath, and
 * "Deletrear" says the word and lights the letters one after another, in time with the voice.
 */
export function SpellDemo({ items, names }: { items: SpellItem[]; names: Map<string, AlphabetLetter> }) {
  const settings = useProgress((s) => s.settings);
  const ipa = settings.pronunciation === 'ipa';
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [run, setRun] = useState<{ row: number; step: number }>({ row: -1, step: -1 });
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const play = (row: number) => {
    clear();
    setRun({ row, step: -1 });
    speak(items[row].say, { voiceURI: settings.voiceURI, rate: settings.rate });
    const n = items[row].parts.length;
    for (let s = 0; s <= n; s++) {
      timers.current.push(
        window.setTimeout(() => setRun({ row, step: s < n ? s : -1 }), SPELL_LEAD_MS + s * SPELL_STEP_MS),
      );
    }
    timers.current.push(window.setTimeout(() => setRun({ row: -1, step: -1 }), SPELL_LEAD_MS + (n + 1) * SPELL_STEP_MS));
  };

  const nameOf = (letter: string) => {
    const l = names.get(letter.toUpperCase());
    return l ? (ipa ? `/${l.ipa}/` : l.name) : '';
  };
  /** How a spoken part is shown: "double L" → LL, "E accent aigu" → É, "K" → K. */
  const chip = (part: string): { show: string; label: string; double: boolean } => {
    const p = part.trim();
    const dbl = p.match(/^(double|deux)\s+([A-Za-z])$/i);
    if (dbl) return { show: dbl[2].repeat(2), label: `${dbl[1]} ${nameOf(dbl[2])}`, double: true };
    const acc = p.match(/^([A-Za-z])\s+(.+)$/);
    if (acc) {
      const mark = Object.entries(ACCENTS).find(([k]) => acc[2].toLowerCase().includes(k))?.[1] ?? '';
      return { show: (acc[1] + mark).normalize('NFC'), label: acc[2], double: true };
    }
    return { show: p, label: nameOf(p), double: false };
  };

  return (
    <div ref={ref} className={`spell ${seen ? 'spell-on' : ''}`}>
      {items.map((it, r) => {
        const live = run.row === r;
        return (
          <div key={r} className={`spell-row ${live ? 'live' : ''}`} style={{ '--row': r } as CSSProperties}>
            <button className="icon-btn spell-play" onClick={() => play(r)} title="Deletrear en voz alta">
              <Volume2 size={16} />
            </button>
            <div className="spell-word">
              <strong>{it.word}</strong>
              {it.es && <span>{it.es}</span>}
            </div>
            <div className="spell-chips">
              {it.parts.map((p, i) => {
                const c = chip(p);
                return (
                  <span
                    key={i}
                    className={`spell-chip ${live && run.step === i ? 'lit' : ''} ${live && run.step > i ? 'done' : ''} ${c.double ? 'double' : ''}`}
                    style={{ '--i': i } as CSSProperties}
                  >
                    <b>{c.show}</b>
                    <small>{c.label}</small>
                  </span>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
