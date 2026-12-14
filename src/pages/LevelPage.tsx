import { Link, useNavigate, useParams } from 'react-router-dom';
import { Award, BookMarked, CheckCircle2, ChevronRight, MessageSquare, Puzzle } from 'lucide-react';
import { CATEGORY_LABEL } from '../content';
import { useCourse } from '../lib/course';
import { BluStage } from '../components/Slime';
import type { UnitCategory } from '../content/types';
import { levelStats, unitSteps } from '../lib/stats';
import { unitStatus, useProgress } from '../store/progress';
import { LevelChip, ProgressBar, pct } from '../components/ui';

const CAT_ICON: Record<UnitCategory, typeof Puzzle> = { grammar: Puzzle, vocabulary: BookMarked, skills: MessageSquare };

export default function LevelPage() {
  const { levelId = 'A1' } = useParams();
  const course = useCourse();
  const level = course.getLevel(levelId);
  const units = useProgress((s) => s.units);
  const levelExam = useProgress((s) => (level ? s.levelExams[course.key(level.id)] : undefined));
  const navigate = useNavigate();
  if (!level) return <div className="page">Nivel no encontrado.</div>;
  const st = levelStats(level, units);
  const nextId = level.units.find((u) => !units[u.id]?.passedAt)?.id;

  return (
    <div className="page fade-in">
      <nav className="crumbs small">
        <Link to="/levels">Niveles</Link>
        <span>›</span>
        <span>{level.id} · {level.nameEs}</span>
      </nav>
      <div className="row mt mb" style={{ gap: 18 }}>
        <LevelChip id={level.id} color={level.color} size={64} />
        <div style={{ flex: 1 }}>
          <h1>{level.nameEs} <span className="muted" style={{ fontWeight: 400, fontSize: 20 }}>· {level.name}</span></h1>
          <div className="muted">{level.description}</div>
        </div>
      </div>

      <div className="card row mb" style={{ gap: 24 }}>
        <div style={{ flex: 1 }}>
          <div className="row-between small" style={{ marginBottom: 8 }}>
            <span>Progreso del nivel</span>
            <span className="muted">{st.passed} de {st.total} temas aprobados</span>
          </div>
          <ProgressBar value={st.ratio} color={level.color} />
        </div>
        <button className={`btn${st.total && st.passed === st.total ? ' btn-primary' : ''}`} disabled={!st.total} onClick={() => navigate(`/level/${level.id}/exam`)} title="Evalúa todo el nivel">
          <Award size={18} /> Examen final {level.id}
        </button>
      </div>
      {levelExam && (
        <div className="small muted" style={{ marginTop: -14, marginBottom: 20 }}>
          Examen final: mejor nota {pct(levelExam.best)} {levelExam.passedAt ? '· ✅ aprobado' : ''}
        </div>
      )}

      {!level.units.length && (
        <BluStage mood="happy" size={150} className="level-soon-stage">
          Los temas de {level.id} en {course.langName} están en camino. Mientras tanto, sigue con los niveles anteriores.
        </BluStage>
      )}

      <div className="stack" style={{ gap: 10 }}>
        {level.units.map((u, i) => {
          const p = units[u.id];
          const status = unitStatus(p);
          const Icon = CAT_ICON[u.category];
          const isNext = u.id === nextId;
          return (
            <Link key={u.id} to={`/unit/${u.id}`} className={`unit-row${isNext ? ' next' : ''}`}>
              <div className={`unit-num ${status}`}>{status === 'passed' ? <CheckCircle2 size={18} /> : i + 1}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="unit-title">{u.titleEs}</div>
                <div className="unit-meta">{u.title} · {u.summary}</div>
              </div>
              {isNext && <span className="badge badge-accent">Siguiente</span>}
              <span className="step-dots" title="Lección · Vocabulario · Práctica · Examen">
                {unitSteps(u, p).map((s) => <i key={s.id} className={s.done ? 'on' : ''} />)}
              </span>
              <span className="badge"><Icon size={12} /> {CATEGORY_LABEL[u.category]}</span>
              {p?.examAttempts ? (
                <span className={`badge ${p.passedAt ? 'badge-success' : 'badge-warning'}`}>Examen {pct(p.examBest)}</span>
              ) : null}
              <ChevronRight size={18} className="muted" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
