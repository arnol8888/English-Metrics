import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Award } from 'lucide-react';
import { useCourse } from '../lib/course';
import type { LevelId } from '../content/types';
import ExerciseRunner from '../components/ExerciseRunner';
import { buildLevelExam, PASS_MARK } from '../lib/exams';
import { useProgress } from '../store/progress';
import { LevelChip, pct } from '../components/ui';

export default function LevelExamPage() {
  const { levelId = 'A1' } = useParams();
  const course = useCourse();
  const level = course.getLevel(levelId);
  const rec = useProgress((s) => (level ? s.levelExams[course.key(level.id)] : undefined));
  const record = useProgress((s) => s.recordLevelExam);
  const [attempt, setAttempt] = useState(0);
  const [started, setStarted] = useState(false);
  const exercises = useMemo(() => (level ? buildLevelExam(level.id as LevelId, Date.now() + attempt, course.lang) : []), [level, attempt, course.lang]);
  if (!level) return <div className="page">Nivel no encontrado.</div>;

  return (
    <div className="page fade-in">
      <Link to={`/level/${level.id}`} className="small muted">← {level.nameEs}</Link>
      {!started ? (
        <div className="card result-hero mt" style={{ maxWidth: 680, margin: '24px auto 0' }}>
          <LevelChip id={level.id} color={level.color} size={64} />
          <h1 style={{ marginTop: 14 }}>Examen final {level.id}</h1>
          <p className="muted" style={{ maxWidth: 500, margin: '0 auto 18px' }}>
            {exercises.length} preguntas de todos los temas del nivel {level.nameEs}. Aprueba con {Math.round(PASS_MARK * 100)}% para obtener tu certificado de nivel dentro de la app.
          </p>
          {rec && <p className="small muted">Intentos: {rec.attempts} · Mejor nota: {pct(rec.best)} {rec.passedAt ? '· ✅ aprobado' : ''}</p>}
          <button className="btn btn-primary btn-lg" disabled={!exercises.length} onClick={() => setStarted(true)}>
            <Award size={18} /> Comenzar
          </button>
        </div>
      ) : (
        <div className="mt">
          <ExerciseRunner
            key={attempt}
            exercises={exercises}
            mode="exam"
            title={`Examen final · ${level.nameEs}`}
            onFinish={(r) => record(course.key(level.id), r.score)}
            onExit={() => setStarted(false)}
            resultActions={
              <button className="btn btn-primary" onClick={() => { setAttempt((a) => a + 1); }}>
                Nuevo examen
              </button>
            }
          />
        </div>
      )}
    </div>
  );
}
