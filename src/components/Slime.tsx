import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useSpeaking } from '../lib/speech';
import { useProgress } from '../store/progress';
import { eyeOffset, watchPointer } from '../lib/look';
import { sfx } from '../lib/sfx';
import { calm } from '../lib/motion';
import { Volume2 } from 'lucide-react';
import { bluLine, bluSay, bluSpeak, useBluTalking, type BluCue, type BluLine } from '../lib/bluVoice';

/**
 * Blu, the PolyMetrics teacher: an original round blue slime with big eyes,
 * rosy cheeks, round glasses and a graduation cap. Drawn in SVG and animated in CSS,
 * so it ships with the app and works offline.
 */
export const TEACHER_NAME = 'Blu';

export type SlimeMood = 'idle' | 'talk' | 'happy' | 'close' | 'sad' | 'think';

/** One-shot moves Blu makes in reply to something: an answer, a click, a result. */
export type SlimeReaction = 'jump' | 'shake' | 'wobble' | 'nod' | 'squish' | 'spin';

export interface Reaction {
  type: SlimeReaction;
  /** Change this number to play the same move again. */
  n: number;
}

interface SlimeProps {
  mood?: SlimeMood;
  size?: number;
  style?: CSSProperties;
  title?: string;
  /** Eyes follow the mouse pointer. */
  track?: boolean;
  reaction?: Reaction | null;
  /** Colour of the cap's tassel, e.g. the learner's level colour. */
  tassel?: string;
  /** Blu leans in and nods while the learner types or picks an answer. */
  listening?: boolean;
}

/** Small things Blu does by itself while waiting, so it always feels alive. */
const IDLE_ACTS = ['glance', 'hop', 'wiggle', 'stretch', 'blink2', 'peek', 'bounce', 'glance', 'look-up'] as const;
type IdleAct = (typeof IDLE_ACTS)[number];

function useIdleAct(active: boolean): IdleAct | null {
  const [act, setAct] = useState<IdleAct | null>(null);
  useEffect(() => {
    if (!active) {
      setAct(null);
      return;
    }
    let t = 0;
    let alive = true;
    const schedule = (wait: number) => {
      t = window.setTimeout(() => {
        if (!alive) return;
        if (calm() || document.hidden) return schedule(4000);
        setAct(IDLE_ACTS[Math.floor(Math.random() * IDLE_ACTS.length)]);
        t = window.setTimeout(() => {
          if (!alive) return;
          setAct(null);
          schedule(2600 + Math.random() * 4200);
        }, 1500);
      }, wait);
    };
    schedule(1200 + Math.random() * 2600);
    return () => {
      alive = false;
      window.clearTimeout(t);
    };
  }, [active]);
  return act;
}

export function Slime({ mood = 'idle', size = 96, style, title, track, reaction, tassel = '#ffc94d', listening }: SlimeProps) {
  const happy = mood === 'happy';
  const mouthOpen = mood === 'talk' || happy;
  const uid = useId().replace(/:/g, '');
  const ref = useRef<SVGSVGElement>(null);
  const act = useIdleAct((mood === 'idle' || mood === 'think') && !listening);

  useEffect(() => {
    if (!track) return;
    const el = ref.current;
    if (!el) return;
    return watchPointer((x, y) => {
      if (x < 0) return;
      const r = el.getBoundingClientRect();
      const o = eyeOffset(r.left + r.width / 2, r.top + r.height * 0.55, x, y);
      el.style.setProperty('--lx', `${o.x.toFixed(2)}px`);
      el.style.setProperty('--ly', `${o.y.toFixed(2)}px`);
    });
  }, [track]);

  const eyeY = mood === 'sad' ? 70 : 67;
  return (
    <svg
      ref={ref}
      className={`slime slime-${mood}${track ? ' slime-track' : ''}${listening ? ' slime-listening' : ''}${act ? ` act-${act}` : ''}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      style={style}
      role="img"
      aria-label={title ?? `${TEACHER_NAME}, tu maestro`}
    >
      <defs>
        <radialGradient id={`${uid}-body`} cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#9ae8ff" />
          <stop offset="50%" stopColor="#45a0ff" />
          <stop offset="100%" stopColor="#2a5be0" />
        </radialGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="85%" r="60%">
          <stop offset="0%" stopColor="#bff1ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#bff1ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-cap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2f7a" />
          <stop offset="100%" stopColor="#221b4f" />
        </linearGradient>
      </defs>

      <ellipse className="slime-shadow" cx="60" cy="106" rx="38" ry="5" fill="#000" opacity="0.28" />

      <g className={`slime-react${reaction ? ` r-${reaction.type}` : ''}`} key={reaction ? `${reaction.type}-${reaction.n}` : 'none'}>
        <g className="slime-act">
        <g className="slime-body">
          {/* Round mound with a soft, wavy base */}
          <path
            d="M14 90 C 12 60, 32 36, 60 36 C 88 36, 108 60, 106 90 C 106 99, 98 102, 90 99 C 83 104, 74 101, 67 103 C 60 105, 53 101, 46 103 C 38 104, 31 100, 26 101 C 18 102, 14 97, 14 90 Z"
            fill={`url(#${uid}-body)`}
            stroke="#1f4fc4"
            strokeWidth="2"
          />
          {/* Inner light near the base: makes it look like jelly */}
          <ellipse cx="60" cy="90" rx="34" ry="11" fill={`url(#${uid}-glow)`} />
          {/* Shine */}
          <ellipse className="slime-shine" cx="38" cy="54" rx="9" ry="5.5" fill="#fff" opacity="0.6" transform="rotate(-25 38 54)" />
          <circle cx="50" cy="47" r="2.4" fill="#fff" opacity="0.65" />

          {/* Cheeks */}
          <ellipse className="slime-cheek" cx="31" cy="80" rx="6" ry="3.6" fill="#ff7fb0" opacity={mood === 'sad' ? 0.25 : 0.5} />
          <ellipse className="slime-cheek" cx="89" cy="80" rx="6" ry="3.6" fill="#ff7fb0" opacity={mood === 'sad' ? 0.25 : 0.5} />

          {/* Eyes: the outer group follows the pointer, the inner one blinks */}
          <g className="slime-look">
            <g className="slime-glance">
            <g className="slime-eyes">
              {happy ? (
                <>
                  <path d="M38 70 Q45 60 52 70" fill="none" stroke="#14213f" strokeWidth="3.6" strokeLinecap="round" />
                  <path d="M68 70 Q75 60 82 70" fill="none" stroke="#14213f" strokeWidth="3.6" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <ellipse cx="45" cy={eyeY} rx="6.5" ry={mood === 'think' ? 6 : 8} fill="#14213f" />
                  <ellipse cx="75" cy={eyeY} rx="6.5" ry={mood === 'think' ? 6 : 8} fill="#14213f" />
                  <circle cx={mood === 'think' ? 48 : 47} cy={mood === 'sad' ? 67 : 63.5} r="2.4" fill="#fff" />
                  <circle cx={mood === 'think' ? 78 : 77} cy={mood === 'sad' ? 67 : 63.5} r="2.4" fill="#fff" />
                  <circle cx="43" cy={mood === 'sad' ? 73 : 70} r="1.1" fill="#fff" opacity="0.8" />
                  <circle cx="73" cy={mood === 'sad' ? 73 : 70} r="1.1" fill="#fff" opacity="0.8" />
                </>
              )}
            </g>
            </g>
          </g>

          {/* Round glasses (the teacher's) */}
          <g fill="none" stroke="#e9f2ff" strokeWidth="1.8" opacity="0.85">
            <circle cx="45" cy="67" r="11" />
            <circle cx="75" cy="67" r="11" />
            <path d="M56 66 Q60 63 64 66" />
          </g>
          <path d="M37 61 Q41 58 45 59" fill="none" stroke="#fff" strokeWidth="1.2" opacity="0.5" strokeLinecap="round" />

          {/* Mouth */}
          {mouthOpen ? (
            <g className="slime-mouth">
              <path d="M52 84 Q60 96 68 84 Z" fill="#14213f" />
              <ellipse cx="60" cy="90" rx="3.6" ry="2" fill="#ff7fa4" />
            </g>
          ) : mood === 'sad' ? (
            <path d="M54 89 Q60 84 66 89" fill="none" stroke="#14213f" strokeWidth="2.6" strokeLinecap="round" />
          ) : mood === 'think' ? (
            <ellipse cx="62" cy="87" rx="3" ry="2.4" fill="#14213f" />
          ) : mood === 'close' ? (
            <path d="M53 86 Q57 83 60 86 Q63 89 67 85" fill="none" stroke="#14213f" strokeWidth="2.6" strokeLinecap="round" />
          ) : (
            <path d="M53 84 Q60 91 67 84" fill="none" stroke="#14213f" strokeWidth="2.6" strokeLinecap="round" />
          )}

          {/* Sweat drop when an answer was wrong */}
          {mood === 'sad' && <path className="slime-drop" d="M96 52 Q100 60 96 63 Q92 60 96 52 Z" fill="#bfe9ff" />}

          {/* Graduation cap */}
          <g className="slime-cap" transform="rotate(-8 60 34)">
            <path d="M44 36 Q60 30 76 36 L74 44 Q60 39 46 44 Z" fill={`url(#${uid}-cap)`} />
            <path d="M30 31 L60 21 L90 31 L60 41 Z" fill="#3b3290" stroke="#5a4fd0" strokeWidth="1" />
            <circle cx="60" cy="31" r="2" fill={tassel} />
            <path className="slime-tassel" d="M60 31 Q76 33 84 36 L84 46" fill="none" stroke={tassel} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="84" cy="47.5" r="2.4" fill={tassel} />
          </g>
        </g>
        </g>
      </g>

      {/* Thought bubbles while Blu waits for your answer */}
      {mood === 'think' && (
        <g className="slime-thought" fill="#d4ecff">
          <circle cx="97" cy="33" r="2.4" />
          <circle cx="104" cy="24" r="3.3" />
          <circle cx="112" cy="13" r="4.4" />
        </g>
      )}

      {/* Sparkles when happy */}
      {happy && (
        <g className="slime-sparkles" fill="#ffd66b">
          <path d="M12 40 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" />
          <path d="M104 30 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 Z" />
          <path d="M108 66 l1.2 3 l3 1.2 l-3 1.2 l-1.2 3 l-1.2 -3 l-3 -1.2 l3 -1.2 Z" />
        </g>
      )}
    </svg>
  );
}

/** Blu with a speech bubble. Blu moves its mouth while English audio plays. */
export function Teacher({
  mood = 'idle',
  size = 84,
  children,
  compact,
  style,
  reaction,
}: {
  mood?: SlimeMood;
  size?: number;
  children?: ReactNode;
  compact?: boolean;
  style?: CSSProperties;
  reaction?: Reaction | null;
}) {
  const show = useProgress((s) => s.settings.showTeacher !== false);
  const audioOn = useSpeaking();
  const bluOn = useBluTalking();
  const speaking = audioOn || bluOn;
  const [poke, setPoke] = useState<Reaction | null>(null);
  if (!show) return children ? <div className={`teacher-bubble alone${compact ? ' compact' : ''}`} style={style}>{children}</div> : null;
  const shown: SlimeMood = speaking && (mood === 'idle' || mood === 'think') ? 'talk' : mood;
  return (
    <div className={`teacher${compact ? ' compact' : ''}`} style={style}>
      <button
        className="slime-btn"
        onClick={() => {
          sfx('boing');
          const n = (poke?.n ?? 0) + 1;
          setPoke({ type: 'squish', n });
          setTimeout(() => bluSay('poke', n), 220);
        }}
        title={`Hola, soy ${TEACHER_NAME}`}
        aria-label={`${TEACHER_NAME}, tu maestro`}
      >
        <Slime mood={shown} size={size} track reaction={poke ?? reaction} />
      </button>
      {children && <div className="teacher-bubble bubble-in">{children}</div>}
    </div>
  );
}

/** Short tips Blu gives when you click on it. Written for this app. */
export const BLU_TIPS = [
  'Repasa un poco cada día: 10 minutos diarios valen más que dos horas una vez por semana.',
  'Di las frases en voz alta. Tu boca también necesita practicar.',
  'Cuando aprendas una palabra nueva, inventa una frase tuya con ella.',
  'Equivocarte es parte de aprender. Cada error te enseña algo.',
  'Escucha la pronunciación y repítela justo después, como un eco.',
  'En inglés el verbo casi siempre va justo después del sujeto: "I play", "She works".',
  '¿Sabías que "actually" significa "en realidad" y no "actualmente"?',
  'Las preguntas en presente usan "do" o "does": "Do you like tea?"',
  'Agrupa el vocabulario por temas: comida, viajes, trabajo. Se recuerda mejor.',
  'Lee en inglés algo que te guste: canciones, noticias, recetas.',
  '"Since" va con un momento (since 2020) y "for" con un periodo (for two years).',
  'Pon tu teléfono en inglés unos días. Aprenderás palabras sin darte cuenta.',
];

/** Blu's tips in the French course. Written for this app. */
export const BLU_TIPS_FR = [
  'Repasa un poco cada día: 10 minutos diarios valen más que dos horas una vez por semana.',
  'Di las frases en voz alta. Tu boca también necesita practicar los sonidos nasales.',
  'Aprende cada sustantivo con su artículo: le livre, la table. Así recuerdas el género.',
  'Equivocarte es parte de aprender. Cada error te enseña algo.',
  'Muchas letras finales no suenan: Paris se dice "pari" y ils parlent, "il parl".',
  '"Bonjour" al entrar a cualquier tienda en Francia. ¡Es casi obligatorio!',
  'Si dudas entre tu y vous, usa vous. Siempre es educado.',
  'La u francesa (tu, rue) se dice con los labios de "u" mientras dices "i".',
  'Muchas palabras se parecen al español, pero ojo: "la mer" es "el mar" y "le lait" es "la leche".',
  'Escucha canciones en francés y busca la letra. Aprenderás el ritmo del idioma.',
  'Los franceses dicen "on" mucho más que "nous": on y va, on mange.',
  'Pon tu teléfono en francés unos días. Aprenderás palabras sin darte cuenta.',
];

/**
 * Blu on a stage: a soft glowing aura, floating lights and a lit floor.
 * Click Blu to make it bounce and hear a tip.
 */
export function BluStage({
  mood = 'idle',
  size = 200,
  reaction,
  tassel,
  children,
  tips = true,
  className = '',
  say,
  sayDelay = 450,
}: {
  mood?: SlimeMood;
  size?: number;
  reaction?: Reaction | null;
  tassel?: string;
  /** Speech bubble shown above Blu. */
  children?: ReactNode;
  /** Show a tip in the bubble when Blu is clicked. */
  tips?: boolean;
  className?: string;
  /** Something Blu says out loud in English when the stage appears. */
  say?: BluCue | BluLine;
  /** Milliseconds to wait before saying it, so it doesn't talk over a sound. */
  sayDelay?: number;
}) {
  const audioOn = useSpeaking();
  const bluOn = useBluTalking();
  const speaking = audioOn || bluOn;
  const [said, setSaid] = useState<BluLine | null>(() => (say ? (typeof say === 'string' ? bluLine(say) : say) : null));
  useEffect(() => {
    if (!said) return;
    const t = setTimeout(() => bluSpeak(said), sayDelay);
    return () => clearTimeout(t);
    // Say it once, when the stage appears
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [poke, setPoke] = useState<Reaction | null>(null);
  const [tip, setTip] = useState<number | null>(null);
  const tipList = useProgress((st) => st.settings.language) === 'fr' ? BLU_TIPS_FR : BLU_TIPS;
  const start = useMemo(() => Math.floor(Math.random() * tipList.length), [tipList]);
  const shown: SlimeMood = speaking && (mood === 'idle' || mood === 'think') ? 'talk' : tip !== null && mood === 'idle' ? 'talk' : mood;

  useEffect(() => {
    if (tip === null) return;
    const t = setTimeout(() => setTip(null), 7000);
    return () => clearTimeout(t);
  }, [tip]);

  const onPoke = () => {
    sfx('boing');
    const n = (poke?.n ?? 0) + 1;
    setPoke({ type: n % 3 === 0 ? 'spin' : 'squish', n });
    if (tips) setTip((t) => ((t ?? start) + 1) % tipList.length);
    const line = bluLine('poke', n);
    setSaid(line);
    setTimeout(() => bluSpeak(line), 220);
  };

  return (
    <div className={`blu-stage ${className}`} style={{ '--blu-size': `${size}px` } as CSSProperties}>
      {(children || tip !== null) && (
        <div className="stage-bubble bubble-in" key={tip ?? 'main'}>
          {said && <BluSaid line={said} />}
          {tip !== null ? (
            <>
              <div className="stage-tip-label">Consejo de {TEACHER_NAME}</div>
              {tipList[tip % tipList.length]}
            </>
          ) : (
            children
          )}
        </div>
      )}
      <div className="stage-body">
        <div className="stage-aura" aria-hidden />
        <div className="stage-ring" aria-hidden />
        <div className="stage-motes" aria-hidden>
          {Array.from({ length: 8 }, (_, k) => (
            <i key={k} style={{ '--k': k } as CSSProperties} />
          ))}
        </div>
        <button className="slime-btn stage-slime" onClick={onPoke} title={`Toca a ${TEACHER_NAME}`} aria-label={`Toca a ${TEACHER_NAME} para un consejo`}>
          <Slime mood={shown} size={size} track reaction={poke ?? reaction} tassel={tassel} />
        </button>
        <div className="stage-floor" aria-hidden />
      </div>
    </div>
  );
}

const PRAISE = ['¡Excelente!', '¡Muy bien!', '¡Perfecto!', '¡Así se hace!', '¡Genial!', '¡Brillante!', '¡Eso es!'];
const NEARLY = ['¡Casi! Solo revisa la ortografía.', '¡Muy cerca! Fíjate en cómo se escribe.'];
const CHEER = ['No pasa nada, así se aprende.', 'Sin problema, la próxima sale.', 'Fíjate en la respuesta y sigue.'];

/** A short line from Blu for an answer: 1 = right, 0.5 = spelling slip, 0 = wrong. */
export function teacherLine(credit: number, seed: number) {
  const list = credit === 1 ? PRAISE : credit > 0 ? NEARLY : CHEER;
  return list[Math.abs(seed) % list.length];
}

export const moodFor = (credit: number): SlimeMood => (credit === 1 ? 'happy' : credit > 0 ? 'close' : 'sad');

export const reactionFor = (credit: number): SlimeReaction => (credit === 1 ? 'jump' : credit > 0 ? 'wobble' : 'shake');

/** What Blu just said in English, with its Spanish meaning. Click to hear it again. */
export function BluSaid({ line }: { line: BluLine }) {
  const translate = useProgress((s) => s.settings.showTranslations !== false);
  return (
    <button className="blu-said" onClick={() => bluSpeak(line, true)} title="Escuchar otra vez">
      <Volume2 size={15} className="blu-said-icon" />
      <span className="blu-said-text">
        <span className="blu-said-en" lang="en">{line.en}</span>
        {translate && <span className="blu-said-es">{line.es}</span>}
      </span>
    </button>
  );
}
