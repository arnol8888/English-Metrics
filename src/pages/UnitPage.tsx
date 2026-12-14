import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { CATEGORY_LABEL, getUnit, langOfUnit, levelOfUnit, nextUnit } from '../content';
import LessonView from '../components/LessonView';
import VocabList from '../components/VocabList';
import Flashcards from '../components/Flashcards';
import ExerciseRunner from '../components/ExerciseRunner';
import { cardKey, useProgress } from '../store/progress';
import { PASS_MARK } from '../lib/exams';
import { LevelChip, Stepper, pct } from '../components/ui';
import { Teacher } from '../components/Slime';
import { STEP_LABEL, unitSteps, type StepId } from '../lib/stats';
import { easyFirst } from '../lib/difficulty';

export default function UnitPage() {
  const { unitId = '', tab = 'lesson' } = useParams();
  const unit = getUnit(unitId);
  const navigate = useNavigate();
  const p = useProgress((s) => s.units[unitId]);
  const { markLesson, markVocab, recordPractice, recordExam, setLastUnit } = useProgress.getState();

  useEffect(() => {
    if (unit) setLastUnit(unit.id);
  }, [unit, setLastUnit]);

  if (!unit) return <div className="page">Tema no encontrado.</div>;
  const level = levelOfUnit(unit);
  const next = nextUnit(unit.id);
  const go = (t: string) => navigate(`/unit/${unit.id}/${t}`, { replace: true });
  const steps = unitSteps(unit, p);
  const current: StepId = steps.some((s) => s.id === tab) ? (tab as StepId) : 'lesson';

  return (
    <div className="page fade-in">
      <nav className="crumbs small">
        <Link to="/levels">Niveles</Link>
        <span>›</span>
        <Link to={`/level/${level.id}`}>{level.id} · {level.nameEs}</Link>
      </nav>
      <div className="row" style={{ gap: 16, margin: '14px 0 18px' }}>
        <LevelChip id={level.id} color={level.color} size={52} />
        <div style={{ flex: 1 }}>
          <div className="row" style={{ gap: 8, marginBottom: 2 }}>
            <span className="badge badge-accent">{CATEGORY_LABEL[unit.category]}</span>
            {p?.passedAt && <span className="badge badge-success"><CheckCircle2 size={12} /> Aprobado · {pct(p.examBest)}</span>}
          </div>
          <h1 style={{ margin: 0 }}>{unit.titleEs}</h1>
          <div className="muted">{unit.title}</div>
        </div>
      </div>

      <Stepper steps={steps} current={current} onSelect={go} />

      {current === 'lesson' && (
        <>
          <Teacher mood="idle" compact>
            En este tema vas a aprender a: <strong>{unit.goal}</strong>
            <div className="small muted" style={{ marginTop: 4 }}>Toca el altavoz junto a cada ejemplo para escucharlo en {langOfUnit(unit) === 'fr' ? 'francés' : 'inglés'}.</div>
          </Teacher>
          <LessonView unit={unit} />
          <NextStepBar
            label={unit.vocab?.length ? STEP_LABEL.vocab : STEP_LABEL.practice}
            onClick={() => {
              markLesson(unit.id);
              go(unit.vocab?.length ? 'vocab' : 'practice');
            }}
          />
        </>
      )}

      {current === 'vocab' && unit.vocab && (
        <VocabTab
          unitId={unit.id}
          onNext={() => {
            markVocab(unit.id);
            go('practice');
          }}
        />
      )}

      {current === 'practice' && (
        <ExerciseRunner
          key={`p-${unit.id}`}
          exercises={easyFirst(unit.practice)}
          mode="practice"
          onFinish={(r) => recordPractice(unit.id, r.score, r.correct)}
          onExit={() => go('lesson')}
          resultActions={
            <button className="btn btn-primary" onClick={() => go('exam')}>
              Siguiente: Examen <ArrowRight size={16} />
            </button>
          }
        />
      )}

      {current === 'exam' && (
        <ExamTab
          unitId={unit.id}
          onNextUnit={next ? () => navigate(`/unit/${next.id}`) : undefined}
          onReview={() => go('lesson')}
          nextTitle={next?.titleEs}
          onFinish={(score) => recordExam(unit.id, score)}
        />
      )}
    </div>
  );
}

function NextStepBar({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <div className="next-bar">
      <span className="muted small">¿Listo? Sigue con el siguiente paso.</span>
      <button className="btn btn-primary btn-lg" onClick={onClick}>
        Siguiente: {label} <ArrowRight size={18} />
      </button>
    </div>
  );
}

function VocabTab({ unitId, onNext }: { unitId: string; onNext: () => void }) {
  const unit = getUnit(unitId)!;
  const [mode, setMode] = useState<'list' | 'cards'>('list');
  return (
    <div className="stack">
      <Teacher mood="idle" compact>
        Estas son las {unit.vocab!.length} palabras del tema. Escúchalas con el altavoz y, si quieres, repásalas con las tarjetas.
      </Teacher>
      <div className="row-between">
        <div className="tabs" style={{ marginBottom: 0 }}>
          <button className={`tab${mode === 'list' ? ' active' : ''}`} onClick={() => setMode('list')}>Lista</button>
          <button className={`tab${mode === 'cards' ? ' active' : ''}`} onClick={() => setMode('cards')}>Tarjetas</button>
        </div>
      </div>
      {mode === 'list' ? (
        <VocabList items={unit.vocab!} />
      ) : (
        <Flashcards
          cards={unit.vocab!.map((v) => ({ key: cardKey(unit.id, v.en), en: v.en, es: v.es, ex: v.ex }))}
          onDone={onNext}
        />
      )}
      <NextStepBar label={STEP_LABEL.practice} onClick={onNext} />
    </div>
  );
}

function ExamTab({
  unitId,
  onFinish,
  onNextUnit,
  onReview,
  nextTitle,
}: {
  unitId: string;
  onFinish: (s: number) => void;
  onNextUnit?: () => void;
  onReview: () => void;
  nextTitle?: string;
}) {
  const unit = getUnit(unitId)!;
  const p = useProgress((s) => s.units[unitId]);
  const [started, setStarted] = useState(false);
  if (!started) {
    return (
      <div className="card result-hero fade-in" style={{ maxWidth: 640, margin: '0 auto' }}>
        <Teacher mood="idle" size={110} style={{ justifyContent: 'center' }}>
          ¡Tú puedes! Son {unit.exam.length} preguntas y verás las respuestas al final. Necesitas {Math.round(PASS_MARK * 100)}% para aprobar.
        </Teacher>
        <h2 style={{ marginTop: 16 }}>Examen del tema</h2>
        {p?.examAttempts ? (
          <p className="small muted">Intentos: {p.examAttempts} · Mejor nota: {pct(p.examBest)}</p>
        ) : null}
        <button className="btn btn-primary btn-lg" onClick={() => setStarted(true)}>
          Comenzar examen
        </button>
      </div>
    );
  }
  return (
    <ExerciseRunner
      key={`e-${unitId}`}
      exercises={easyFirst(unit.exam)}
      mode="exam"
      title={`Examen · ${unit.titleEs}`}
      onFinish={(r) => onFinish(r.score)}
      onExit={() => setStarted(false)}
      resultActions={(r) =>
        r.score >= PASS_MARK ? (
          onNextUnit ? (
            <button className="btn btn-primary" onClick={onNextUnit}>
              Siguiente tema{nextTitle ? `: ${nextTitle}` : ''} <ArrowRight size={16} />
            </button>
          ) : undefined
        ) : (
          <button className="btn btn-primary" onClick={onReview}>
            <BookOpen size={16} /> Repasar la lección
          </button>
        )
      }
    />
  );
}
