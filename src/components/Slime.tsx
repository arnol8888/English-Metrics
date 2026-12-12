import type { CSSProperties, ReactNode } from 'react';
import { useSpeaking } from '../lib/speech';
import { useProgress } from '../store/progress';

/**
 * Blu, the English Metrics teacher: an original round blue slime with big eyes,
 * rosy cheeks, round glasses and a graduation cap. Drawn in SVG and animated in CSS,
 * so it ships with the app and works offline.
 */
export const TEACHER_NAME = 'Blu';

export type SlimeMood = 'idle' | 'talk' | 'happy' | 'close' | 'sad' | 'think';

export function Slime({ mood = 'idle', size = 96, style, title }: { mood?: SlimeMood; size?: number; style?: CSSProperties; title?: string }) {
  const happy = mood === 'happy';
  const mouthOpen = mood === 'talk' || happy;
  return (
    <svg
      className={`slime slime-${mood}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      style={style}
      role="img"
      aria-label={title ?? `${TEACHER_NAME}, tu maestro`}
    >
      <defs>
        <radialGradient id="slime-body" cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#8fe3ff" />
          <stop offset="55%" stopColor="#3f9bff" />
          <stop offset="100%" stopColor="#2a5fe0" />
        </radialGradient>
        <linearGradient id="slime-cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2f7a" />
          <stop offset="100%" stopColor="#221b4f" />
        </linearGradient>
      </defs>

      <ellipse className="slime-shadow" cx="60" cy="106" rx="38" ry="5" fill="#000" opacity="0.28" />

      <g className="slime-body">
        {/* Round mound with a soft, wavy base */}
        <path
          d="M14 90 C 12 60, 32 36, 60 36 C 88 36, 108 60, 106 90 C 106 99, 98 102, 90 99 C 83 104, 74 101, 67 103 C 60 105, 53 101, 46 103 C 38 104, 31 100, 26 101 C 18 102, 14 97, 14 90 Z"
          fill="url(#slime-body)"
          stroke="#1f4fc4"
          strokeWidth="2"
        />
        {/* Shine */}
        <ellipse cx="38" cy="54" rx="9" ry="5.5" fill="#fff" opacity="0.55" transform="rotate(-25 38 54)" />
        <circle cx="50" cy="47" r="2.4" fill="#fff" opacity="0.6" />

        {/* Cheeks */}
        <ellipse cx="31" cy="80" rx="6" ry="3.6" fill="#ff7fb0" opacity={mood === 'sad' ? 0.25 : 0.5} />
        <ellipse cx="89" cy="80" rx="6" ry="3.6" fill="#ff7fb0" opacity={mood === 'sad' ? 0.25 : 0.5} />

        {/* Eyes */}
        <g className="slime-eyes">
          {happy ? (
            <>
              <path d="M38 70 Q45 60 52 70" fill="none" stroke="#14213f" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M68 70 Q75 60 82 70" fill="none" stroke="#14213f" strokeWidth="3.6" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="45" cy={mood === 'sad' ? 70 : 67} rx="6.5" ry={mood === 'think' ? 6 : 8} fill="#14213f" />
              <ellipse cx="75" cy={mood === 'sad' ? 70 : 67} rx="6.5" ry={mood === 'think' ? 6 : 8} fill="#14213f" />
              <circle cx={mood === 'think' ? 48 : 47} cy={mood === 'sad' ? 67 : 63.5} r="2.4" fill="#fff" />
              <circle cx={mood === 'think' ? 78 : 77} cy={mood === 'sad' ? 67 : 63.5} r="2.4" fill="#fff" />
              <circle cx="43" cy={mood === 'sad' ? 73 : 70} r="1.1" fill="#fff" opacity="0.8" />
              <circle cx="73" cy={mood === 'sad' ? 73 : 70} r="1.1" fill="#fff" opacity="0.8" />
            </>
          )}
        </g>

        {/* Round glasses (the teacher's) */}
        <g fill="none" stroke="#e9f2ff" strokeWidth="1.8" opacity="0.85">
          <circle cx="45" cy="67" r="11" />
          <circle cx="75" cy="67" r="11" />
          <path d="M56 66 Q60 63 64 66" />
        </g>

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
        ) : (
          <path d="M53 84 Q60 91 67 84" fill="none" stroke="#14213f" strokeWidth="2.6" strokeLinecap="round" />
        )}

        {/* Sweat drop when an answer was wrong */}
        {mood === 'sad' && <path className="slime-drop" d="M96 52 Q100 60 96 63 Q92 60 96 52 Z" fill="#bfe9ff" />}

        {/* Graduation cap */}
        <g className="slime-cap" transform="rotate(-8 60 34)">
          <path d="M44 36 Q60 30 76 36 L74 44 Q60 39 46 44 Z" fill="url(#slime-cap)" />
          <path d="M30 31 L60 21 L90 31 L60 41 Z" fill="#3b3290" stroke="#5a4fd0" strokeWidth="1" />
          <circle cx="60" cy="31" r="2" fill="#ffc94d" />
          <path className="slime-tassel" d="M60 31 Q76 33 84 36 L84 46" fill="none" stroke="#ffc94d" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="84" cy="47.5" r="2.4" fill="#ffc94d" />
        </g>
      </g>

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
}: {
  mood?: SlimeMood;
  size?: number;
  children?: ReactNode;
  compact?: boolean;
  style?: CSSProperties;
}) {
  const show = useProgress((s) => s.settings.showTeacher !== false);
  const speaking = useSpeaking();
  if (!show) return children ? <div className={`teacher-bubble alone${compact ? ' compact' : ''}`} style={style}>{children}</div> : null;
  const shown: SlimeMood = speaking && (mood === 'idle' || mood === 'think') ? 'talk' : mood;
  return (
    <div className={`teacher${compact ? ' compact' : ''}`} style={style}>
      <Slime mood={shown} size={size} />
      {children && <div className="teacher-bubble">{children}</div>}
    </div>
  );
}

const PRAISE = ['¡Excelente!', '¡Muy bien!', '¡Perfecto!', '¡Así se hace!', '¡Genial!'];
const NEARLY = ['¡Casi! Solo revisa la ortografía.', '¡Muy cerca! Fíjate en cómo se escribe.'];
const CHEER = ['No pasa nada, así se aprende.', 'Sin problema, la próxima sale.', 'Fíjate en la respuesta y sigue.'];

/** A short line from Blu for an answer: 1 = right, 0.5 = spelling slip, 0 = wrong. */
export function teacherLine(credit: number, seed: number) {
  const list = credit === 1 ? PRAISE : credit > 0 ? NEARLY : CHEER;
  return list[Math.abs(seed) % list.length];
}

export const moodFor = (credit: number): SlimeMood => (credit === 1 ? 'happy' : credit > 0 ? 'close' : 'sad');
