import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Sparkles } from 'lucide-react';
import { ROLES, type Formula } from '../content/formulaRoles';
import { SpeakButton } from './ui';

const STEP_MS = 650;
/** Extra steps at the end of a row, while the whole sentence stays underlined. */
const HOLD_STEPS = 3;

function badgeKind(label: string): string {
  const l = label.toLowerCase();
  if (l.startsWith('afirm')) return 'pos';
  if (l.startsWith('neg')) return 'neg';
  if (l.startsWith('interrog')) return 'ask';
  return 'other';
}

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Grammar formulas as colored blocks (sujeto + verbo + complemento…).
 * When they come into view, the rows slide in and the blocks pop up one by one.
 * Then a light runs through each row in turn, lighting every block and underlining it,
 * like reading the formula aloud.
 */
export default function Formulas({ items }: { items: Formula[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ row: 0, step: -1 });

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setSeen(true);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || reducedMotion()) return;
    // Give the entrance time to finish before the light starts running.
    let timer = 0;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        setPos((p) => {
          const n = items[p.row]?.parts.length ?? 0;
          if (p.step + 1 < n + HOLD_STEPS) return { row: p.row, step: p.step + 1 };
          return { row: (p.row + 1) % items.length, step: 0 };
        });
      }, STEP_MS);
    }, 900);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, [visible, items]);

  const still = reducedMotion();

  return (
    <div ref={ref} className={`formulas ${seen ? 'formulas-on' : ''} ${still ? 'formulas-still' : ''}`}>
      <div className="formulas-head">
        <Sparkles size={14} /> Fórmula
      </div>
      {items.map((f, r) => {
        const active = r === pos.row;
        return (
          <div
            key={r}
            className={`formula ${active && pos.step >= 0 ? 'formula-active' : ''}`}
            style={{ '--row': r } as CSSProperties}
          >
            <span className={`formula-badge fb-${badgeKind(f.label)}`}>{f.label}</span>
            <div className="formula-blocks">
              {f.parts.map((p, j) => {
                const lit = active && pos.step === j;
                const read = still || (active && pos.step > j);
                return (
                  <Fragment key={j}>
                    {j > 0 && (
                      <span className={`formula-plus ${active && pos.step >= j ? 'on' : ''}`} style={{ '--i': j } as CSSProperties}>
                        +
                      </span>
                    )}
                    <span
                      className={`fblock tone-${ROLES[p.role].tone} ${lit ? 'is-lit' : ''} ${read ? 'is-read' : ''}`}
                      style={{ '--i': j } as CSSProperties}
                    >
                      <span className="fblock-word">{p.text}</span>
                      {p.label && <span className="fblock-role">{p.label}</span>}
                    </span>
                  </Fragment>
                );
              })}
            </div>
            <span className="formula-say">
              <SpeakButton text={f.sentence} size={15} />
            </span>
          </div>
        );
      })}
    </div>
  );
}
