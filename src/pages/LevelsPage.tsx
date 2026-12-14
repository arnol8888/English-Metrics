import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ListTree } from 'lucide-react';
import { useCourse } from '../lib/course';
import { levelStats } from '../lib/stats';
import { useProgress } from '../store/progress';
import { LevelChip, ProgressBar } from '../components/ui';

export default function LevelsPage() {
  const units = useProgress((s) => s.units);
  const levelExams = useProgress((s) => s.levelExams);
  const navigate = useNavigate();
  const course = useCourse();
  return (
    <div className="page fade-in">
      <div className="row-between" style={{ alignItems: 'flex-start' }}>
        <div>
          <h1>Niveles y temas</h1>
          <p className="subtitle">Seis niveles según el Marco Común Europeo (MCER), del principiante absoluto a la maestría. Elige uno para ver sus temas.</p>
        </div>
        <Link to="/syllabus" className="btn btn-sm btn-ghost"><ListTree size={16} /> Ver temario completo</Link>
      </div>
      <div className="grid grid-2">
        {course.levels.map((l) => {
          const st = levelStats(l, units);
          const exam = levelExams[course.key(l.id)];
          const soon = !l.units.length;
          return (
            <div key={l.id} className={`card card-hover${soon ? ' level-soon' : ''}`} onClick={() => navigate(`/level/${l.id}`)} style={{ borderTop: `3px solid ${l.color}` }}>
              <div className="row" style={{ marginBottom: 12 }}>
                <LevelChip id={l.id} color={l.color} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 17 }}>{l.nameEs}</div>
                  <div className="small muted">{l.name} · {soon ? 'muy pronto' : `${l.units.length} temas`}</div>
                </div>
                {exam?.passedAt && <span className="badge badge-success"><CheckCircle2 size={13} /> Certificado</span>}
              </div>
              <p className="muted small" style={{ margin: '0 0 12px' }}>{l.description}</p>
              <ul className="small" style={{ margin: '0 0 14px', paddingLeft: 18, color: 'var(--text-2)' }}>
                {l.canDo.map((c) => <li key={c}>{c}</li>)}
              </ul>
              <div className="row-between small muted" style={{ marginBottom: 6 }}>
                <span>{st.passed} de {st.total} aprobados</span>
                <span>{Math.round(st.ratio * 100)}%</span>
              </div>
              <ProgressBar value={st.ratio} color={l.color} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
