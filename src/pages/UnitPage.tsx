import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, Dumbbell, Layers } from 'lucide-react';
import { CATEGORY_LABEL, getUnit, levelOfUnit, nextUnit } from '../content';
import LessonView from '../components/LessonView';
import VocabList from '../components/VocabList';
import Flashcards from '../components/Flashcards';
import ExerciseRunner from '../components/ExerciseRunner';
import { cardKey, useProgress } from '../store/progress';
import { PASS_MARK } from '../lib/exams';
import { LevelChip, pct } from '../components/ui';

const TABS = [
  { id: 'lesson', label: 'Lección', icon: BookOpen },
  { id: 'vocab', label: 'Vocabulario', icon: Layers },
  { id: 'practice', label: 'Práctica', icon: Dumbbell },
  { id: 'exam', label: 'Examen', icon: ClipboardCheck },
] as const;

export default function UnitPage() {
  const { unitId = '', tab = 'lesson' } = useParams();
  const unit = getUnit(unitId);
  const navigate = useNavigate();
  const p = useProgress((s) => s.units[unitId]);
  const { markLesson, recordPractice, recordExam, setLastUnit } = useProgress.getState();

  useEffect(() => {
    if (unit) setLastUnit(unit.id);
  }, [unit, setLastUnit]);

  if (!unit) return <div className="page">Tema no encontrado.</div>;
  const level = levelOfUnit(unit);
  const next = nextUnit(unit.id);
  const go = (t: string) => navigate(`/unit/${unit.id}/${t}`, { replace: true });
  const tabs = TABS.filter((t) => t.id !== 'vocab' || unit.vocab?.length);

  return (
    <div className="page fade-in">
      <Link to={`/level/${level.id}`} className="small muted">← {level.id} · {level.nameEs}</Link>
      <div className="row mt" style={{ gap: 16, marginBottom: 18 }}>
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

      <div className="tabs">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`tab${tab === id ? ' active' : ''}`} onClick={() => go(id)}>
            <Icon size={16} /> {label}
            {id === 'lesson' && p?.lessonDone && <CheckCircle2 size={14} color="#3ddc97" />}
            {id === 'practice' && (p?.practiceBest ?? 0) > 0 && <span className="small muted">{pct(p!.practiceBest)}</span>}
            {id === 'exam' && p?.passedAt && <CheckCircle2 size={14} color="#3ddc97" />}
          </button>
        ))}
      </div>

      {tab === 'lesson' && (
        <>
          <LessonView unit={unit} />
          <div className="row mt" style={{ justifyContent: 'flex-end' }}>
            <button
              className="btn btn-primary btn-lg"
              onClick={() => {
                markLesson(unit.id);
                go(unit.vocab?.length ? 'vocab' : 'practice');
              }}
            >
              {unit.vocab?.length ? 'Ver vocabulario' : 'Ir a la práctica'} <ArrowRight size={18} />
            </button>
          </div>
        </>
      )}

      {tab === 'vocab' && unit.vocab && (
        <VocabTab unitId={unit.id} onNext={() => go('practice')} />
      )}

      {tab === 'practice' && (
        <ExerciseRunner
          key={`p-${unit.id}`}
          exercises={unit.practice}
          mode="practice"
          onFinish={(r) => recordPractice(unit.id, r.score, r.correct)}
          onExit={() => go('lesson')}
          resultActions={
            <button className="btn btn-primary" onClick={() => go('exam')}>
              Hacer el examen <ArrowRight size={16} />
            </button>
          }
        />
      )}

      {tab === 'exam' && (
        <ExamTab
          unitId={unit.id}
          onNextUnit={next ? () => navigate(`/unit/${next.id}`) : undefined}
          nextTitle={next?.titleEs}
          onFinish={(score) => recordExam(unit.id, score)}
        />
      )}
    </div>
  );
}

function VocabTab({ unitId, onNext }: { unitId: string; onNext: () => void }) {
  const unit = getUnit(unitId)!;
  const [mode, setMode] = useState<'list' | 'cards'>('list');
  return (
    <div className="stack">
      <div className="row-between">
        <div className="tabs" style={{ marginBottom: 0 }}>
          <button className={`tab${mode === 'list' ? ' active' : ''}`} onClick={() => setMode('list')}>Lista</button>
          <button className={`tab${mode === 'cards' ? ' active' : ''}`} onClick={() => setMode('cards')}>Tarjetas</button>
        </div>
        <button className="btn btn-primary" onClick={onNext}>
          Ir a la práctica <ArrowRight size={16} />
        </button>
      </div>
      {mode === 'list' ? (
        <VocabList items={unit.vocab!} />
      ) : (
        <Flashcards
          cards={unit.vocab!.map((v) => ({ key: cardKey(unit.id, v.en), en: v.en, es: v.es, ex: v.ex }))}
          onDone={onNext}
        />
      )}
    </div>
  );
}

function ExamTab({ unitId, onFinish, onNextUnit, nextTitle }: { unitId: string; onFinish: (s: number) => void; onNextUnit?: () => void; nextTitle?: string }) {
  const unit = getUnit(unitId)!;
  const p = useProgress((s) => s.units[unitId]);
  const [started, setStarted] = useState(false);
  if (!started) {
    return (
      <div className="card result-hero fade-in" style={{ maxWidth: 640, margin: '0 auto' }}>
        <ClipboardCheck size={44} color="#b9a8ff" />
        <h2 style={{ marginTop: 12 }}>Examen del tema</h2>
        <p className="muted" style={{ maxWidth: 460, margin: '0 auto 18px' }}>
          {unit.exam.length} preguntas. No verás las respuestas hasta el final. Necesitas {Math.round(PASS_MARK * 100)}% para aprobar.
        </p>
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
      exercises={unit.exam}
      mode="exam"
      title={`Examen · ${unit.titleEs}`}
      onFinish={(r) => onFinish(r.score)}
      onExit={() => setStarted(false)}
      resultActions={
        onNextUnit ? (
          <button className="btn btn-primary" onClick={onNextUnit}>
            Siguiente tema{nextTitle ? `: ${nextTitle}` : ''} <ArrowRight size={16} />
          </button>
        ) : undefined
      }
    />
  );
}
