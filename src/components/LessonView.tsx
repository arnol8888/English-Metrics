import type { Unit } from '../content/types';
import { rich } from '../lib/format';
import { useProgress } from '../store/progress';
import { SpeakButton } from './ui';
import Tip from './Tip';
import Formulas from './Formula';
import { formulasFor } from '../content/formulas';
import AlphabetBoard, { SpellDemo } from './AlphabetBoard';
import type { AlphabetLetter } from '../content/types';

export default function LessonView({ unit }: { unit: Unit }) {
  const showEs = useProgress((s) => s.settings.showTranslations);
  const letterNames = new Map<string, AlphabetLetter>();
  for (const s of unit.lesson) for (const l of s.alphabet ?? []) letterNames.set(l.letter, l);
  return (
    <div className="stack fade-in" style={{ gap: 16 }}>
      {unit.lesson.map((s, i) => {
        const formulas = formulasFor(unit.id, s.title);
        return (
        <section key={i} className="card lesson-section">
          <h3>{s.title}</h3>
          {s.body && <p>{rich(s.body)}</p>}
          {s.points && (
            <ul>
              {s.points.map((p, j) => (
                <li key={j}>{rich(p)}</li>
              ))}
            </ul>
          )}
          {s.alphabet && <AlphabetBoard letters={s.alphabet} />}
          {formulas.length > 0 && <Formulas items={formulas} />}
          {s.table && (
            <table className="table">
              <thead>
                <tr>
                  {s.table.head.map((h, j) => (
                    <th key={j}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.table.rows.map((r, j) => (
                  <tr key={j}>
                    {r.map((c, k) => (
                      <td key={k}>{rich(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {s.spell && <SpellDemo items={s.spell} names={letterNames} />}
          {s.examples && (
            <div className="examples">
              {s.examples.map((e, j) => (
                <div key={j} className="example">
                  <SpeakButton text={e.en} />
                  <div>
                    <div className="example-en">{e.en}</div>
                    {showEs && <div className="example-es">{e.es}</div>}
                  </div>
                </div>
              ))}
            </div>
          )}
          {s.tip && (
            <Tip>{rich(s.tip)}</Tip>
          )}
        </section>
        );
      })}
    </div>
  );
}
