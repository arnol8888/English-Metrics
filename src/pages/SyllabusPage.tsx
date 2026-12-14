import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { CATEGORY_LABEL } from '../content';
import { useCourse } from '../lib/course';
import { useProgress } from '../store/progress';
import { LevelChip } from '../components/ui';

export default function SyllabusPage() {
  const units = useProgress((s) => s.units);
  const course = useCourse();
  const LEVELS = course.levels;
  const total = LEVELS.reduce((n, l) => n + l.units.length, 0);
  return (
    <div className="page fade-in">
      <h1>Temario completo</h1>
      <p className="subtitle">{total} temas organizados como en los libros de texto de {course.langName}, nivel por nivel.</p>
      <div className="stack" style={{ gap: 20 }}>
        {LEVELS.map((l) => (
          <div key={l.id} className="card">
            <div className="row" style={{ marginBottom: 12 }}>
              <LevelChip id={l.id} color={l.color} size={40} />
              <h2 style={{ margin: 0 }}>{l.nameEs} <span className="muted" style={{ fontWeight: 400 }}>· {l.name}</span></h2>
            </div>
            {!l.units.length && <div className="small muted">Sus temas llegan muy pronto.</div>}
            <div className="grid grid-2" style={{ gap: 6 }}>
              {l.units.map((u, i) => (
                <Link key={u.id} to={`/unit/${u.id}`} className="row" style={{ gap: 10, padding: '6px 8px', borderRadius: 8 }}>
                  <span className="muted small" style={{ width: 22 }}>{i + 1}.</span>
                  <span style={{ flex: 1 }}>{u.titleEs}</span>
                  <span className="small muted">{CATEGORY_LABEL[u.category]}</span>
                  {units[u.id]?.passedAt && <CheckCircle2 size={15} color="#3ddc97" />}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
