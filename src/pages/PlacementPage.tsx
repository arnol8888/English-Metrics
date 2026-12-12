import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { getLevel } from '../content';
import ExerciseRunner from '../components/ExerciseRunner';
import { buildPlacementTest, placementResult } from '../lib/exams';
import { useProgress } from '../store/progress';
import { LevelChip } from '../components/ui';
import type { LevelId } from '../content/types';

export default function PlacementPage() {
  const [attempt, setAttempt] = useState(0);
  const [stage, setStage] = useState<'intro' | 'test' | 'done'>('intro');
  const [result, setResult] = useState<LevelId | null>(null);
  const questions = useMemo(() => buildPlacementTest(Date.now() + attempt), [attempt]);
  const record = useProgress((s) => s.recordPlacement);
  const placement = useProgress((s) => s.placement);
  const navigate = useNavigate();

  if (stage === 'intro') {
    return (
      <div className="page page-narrow fade-in">
        <div className="card result-hero">
          <Compass size={48} color="#3fb6ff" />
          <h1 style={{ marginTop: 12 }}>Test de nivel</h1>
          <p className="muted" style={{ maxWidth: 520, margin: '0 auto 18px' }}>
            {questions.length} preguntas que van de A1 a C2. Responde con calma y sin diccionario: si no sabes una, elige la que te parezca. Al final te recomendamos por dónde empezar.
          </p>
          {placement && <p className="small muted">Tu último resultado: {placement.level}</p>}
          <button className="btn btn-primary btn-lg" disabled={!questions.length} onClick={() => setStage('test')}>
            Empezar test
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'done' && result) {
    const lv = getLevel(result)!;
    return (
      <div className="page page-narrow fade-in">
        <div className="card result-hero pop">
          <div className="muted">Tu nivel recomendado</div>
          <div style={{ margin: '16px 0' }}><LevelChip id={lv.id} color={lv.color} size={90} /></div>
          <h1>{lv.nameEs}</h1>
          <p className="muted" style={{ maxWidth: 480, margin: '0 auto 20px' }}>{lv.description}</p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button className="btn" onClick={() => { setAttempt((a) => a + 1); setStage('intro'); }}>Repetir test</button>
            <button className="btn btn-primary" onClick={() => navigate(`/level/${lv.id}`)}>
              Empezar en {lv.id} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page fade-in">
      <PlacementRunner
        key={attempt}
        questions={questions}
        onDone={(lvl, score) => {
          record(lvl, score);
          setResult(lvl);
          setStage('done');
        }}
        onExit={() => setStage('intro')}
      />
    </div>
  );
}

/** Runs the placement questions in exam mode and works out the level from the answers. */
function PlacementRunner({ questions, onDone, onExit }: { questions: ReturnType<typeof buildPlacementTest>; onDone: (l: LevelId, score: number) => void; onExit: () => void }) {
  // ExerciseRunner reports only the total, so we track each answer by wrapping the exercises' grading.
  const answers = useMemo(() => new Map<number, boolean>(), []);
  const exercises = questions.map((q) => q.exercise);
  return (
    <ExerciseRunner
      exercises={exercises}
      mode="exam"
      title="Test de nivel"
      onExit={onExit}
      onAnswer={(idx, credit) => answers.set(idx, credit >= 0.5)}
      onFinish={(r) => {
        const results = questions.map((q, i) => ({ level: q.level, correct: answers.get(i) ?? false }));
        onDone(placementResult(results), r.score);
      }}
    />
  );
}
