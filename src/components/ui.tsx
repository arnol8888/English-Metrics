import { Check, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { speak } from '../lib/speech';
import { useProgress } from '../store/progress';

export function ProgressBar({ value, color, style }: { value: number; color?: string; style?: CSSProperties }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div className="bar" style={style}>
      <div style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export function Ring({ value, size = 64, stroke = 7, color = 'var(--accent)', label }: { value: number; size?: number; stroke?: number; color?: string; label?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const target = Math.max(0, Math.min(1, value));
  // Start empty and fill in, so rings animate when a page opens.
  const [v, setV] = useState(0);
  useEffect(() => {
    const t = requestAnimationFrame(() => setV(target));
    return () => cancelAnimationFrame(t);
  }, [target]);
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--track)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(.16,1,.3,1)' }}
        />
      </svg>
      <div className="ring-label" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontSize: size / 4.6 }}>
        {label ?? `${Math.round(v * 100)}%`}
      </div>
    </div>
  );
}

export function SpeakButton({ text, size = 16 }: { text: string; size?: number }) {
  const settings = useProgress((s) => s.settings);
  return (
    <button
      className="icon-btn"
      title="Escuchar pronunciación"
      onClick={(e) => {
        e.stopPropagation();
        speak(text, { voiceURI: settings.voiceURI, rate: settings.rate });
      }}
    >
      <Volume2 size={size} />
    </button>
  );
}

export function LevelChip({ id, color, size = 44 }: { id: string; color: string; size?: number }) {
  return (
    <span className="level-chip" style={{ background: color, minWidth: size, height: size, fontSize: size / 2.8 }}>
      {id}
    </span>
  );
}

export function pct(v: number) {
  return `${Math.round(v * 100)}%`;
}

/** Numbered steps of a topic: Lección → Vocabulario → Práctica → Examen. */
export function Stepper({
  steps,
  current,
  onSelect,
  size = 'md',
}: {
  steps: { id: string; label: string; done: boolean }[];
  current?: string;
  onSelect?: (id: string) => void;
  size?: 'sm' | 'md';
}) {
  return (
    <ol className={`stepper stepper-${size}`}>
      {steps.map((s, i) => {
        const cls = `step${s.done ? ' done' : ''}${s.id === current ? ' current' : ''}`;
        const inner = (
          <>
            <span className="step-dot">{s.done ? <Check size={size === 'sm' ? 12 : 15} strokeWidth={3} /> : i + 1}</span>
            <span className="step-label">{s.label}</span>
          </>
        );
        return (
          <li key={s.id} className={cls}>
            {onSelect ? (
              <button type="button" onClick={() => onSelect(s.id)} aria-current={s.id === current ? 'step' : undefined}>
                {inner}
              </button>
            ) : (
              <div>{inner}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/** A number that counts up from zero when it first appears, and rolls to each new value. */
export function CountUp({ value, ms = 900 }: { value: number; ms?: number }) {
  const [v, setV] = useState(0);
  const shown = useRef(0);
  useEffect(() => {
    const calm =
      document.documentElement.dataset.motion === 'soft' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const from = shown.current;
    if (calm || from === value) {
      shown.current = value;
      setV(value);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      shown.current = from + (value - from) * (1 - Math.pow(1 - k, 3));
      setV(shown.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, ms]);
  return <>{Math.round(v)}</>;
}
