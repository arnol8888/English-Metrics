import { Lightbulb, Target } from 'lucide-react';
import type { Unit } from '../content/types';
import { rich } from '../lib/format';
import { useProgress } from '../store/progress';
import { SpeakButton } from './ui';

export default function LessonView({ unit }: { unit: Unit }) {
  const showEs = useProgress((s) => s.settings.showTranslations);
  return (
    <div className="stack fade-in" style={{ gap: 16 }}>
      <div className="card row" style={{ background: 'var(--accent-soft)', borderColor: 'rgba(124,92,255,0.35)' }}>
        <Target size={20} color="#b9a8ff" />
        <div>
          <div className="small muted">Al terminar este tema podrás…</div>
          <div style={{ fontWeight: 600 }}>{unit.goal}</div>
        </div>
      </div>
      {unit.lesson.map((s, i) => (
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
            <div className="tip">
              <Lightbulb size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>{rich(s.tip)}</div>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
