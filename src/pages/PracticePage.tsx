import { useMemo, useState, type CSSProperties } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookA, PenLine, Play, RotateCcw, Shuffle } from 'lucide-react';
import { getUnit } from '../content';
import { useCourse } from '../lib/course';
import { lastUnitOf, placementOf } from '../store/progress';
import type { LevelId } from '../content/types';
import { useProgress } from '../store/progress';
import { buildPractice, grammarUnits, vocabPool, type PracticeMode } from '../lib/practice';
import ExerciseRunner from '../components/ExerciseRunner';
import { BluStage, TEACHER_NAME } from '../components/Slime';
import { sfx } from '../lib/sfx';

const LENGTHS = [10, 20, 30];

const MODE_INFO: Record<PracticeMode, { title: string; blurb: string; blu: string }> = {
  vocab: {
    title: 'Vocabulario',
    blurb: 'Significados, cómo se escribe cada palabra, audio y parejas.',
    blu: 'Vamos con palabras. Te pregunto qué significan, cómo se escriben y cómo suenan.',
  },
  grammar: {
    title: 'Gramática',
    blurb: 'Tiempos verbales, estructuras y reglas, con ejercicios de todos los temas.',
    blu: 'Vamos con gramática. Elige un nivel o un tema y te pongo ejercicios variados.',
  },
};

/** Free practice, guided by Blu: sit down and practise only vocabulary or only grammar. */
export default function PracticePage() {
  const { mode: modeParam } = useParams();
  const navigate = useNavigate();
  const s = useProgress();
  const mode: PracticeMode | undefined = modeParam === 'vocab' || modeParam === 'grammar' ? modeParam : undefined;

  const course = useCourse();
  const LEVELS = course.levels.filter((l) => l.units.length);
  const lastId = lastUnitOf(s, course.lang);
  const myLevel: LevelId | 'all' = placementOf(s, course.lang)?.level ?? (lastId ? getUnit(lastId)?.level : undefined) ?? 'all';
  const [level, setLevel] = useState<LevelId | 'all'>(myLevel);
  const [unitId, setUnitId] = useState('');
  const [count, setCount] = useState(10);
  const [seed, setSeed] = useState(0);

  const topics = useMemo(() => grammarUnits(level, course.lang), [level, course.lang]);
  const words = useMemo(() => vocabPool(level, course.lang).length, [level, course.lang]);
  const exercises = useMemo(
    () => (mode && seed ? buildPractice({ mode, level, unitId: mode === 'grammar' ? unitId || undefined : undefined, count, seed, lang: course.lang }) : []),
    [mode, level, unitId, count, seed, course.lang],
  );

  const start = () => {
    sfx('whoosh');
    setSeed(Date.now());
  };
  const levelName = level === 'all' ? 'Todos los niveles' : level;

  // Running a round
  if (mode && seed && exercises.length) {
    const topic = unitId ? getUnit(unitId)?.titleEs : undefined;
    return (
      <div className="page page-narrow">
        <ExerciseRunner
          key={seed}
          exercises={exercises}
          mode="practice"
          title={`Práctica libre · ${MODE_INFO[mode].title} · ${topic ?? levelName}`}
          onExit={() => setSeed(0)}
          onFinish={(r) => s.addXp(Math.round(r.correct * 2))}
          resultActions={
            <>
              <button className="btn btn-primary" onClick={start}>
                <Shuffle size={16} /> Otra ronda
              </button>
              <button className="btn" onClick={() => setSeed(0)}>
                Cambiar opciones
              </button>
            </>
          }
        />
      </div>
    );
  }

  // Choose a mode
  if (!mode) {
    return (
      <div className="page page-narrow practice-page">
        <BluStage mood="idle" size={150} className="practice-stage">
          <div className="teacher-hello">Práctica libre</div>
          ¿Qué quieres practicar hoy? Elige y yo te pongo los ejercicios.
        </BluStage>
        <div className="grid grid-2 stagger mode-grid">
          <button className="mode-card vocab" onClick={() => navigate('/practice/vocab')}>
            <span className="mode-icon">
              <BookA size={28} />
            </span>
            <span className="mode-title">Solo vocabulario</span>
            <span className="mode-blurb">{MODE_INFO.vocab.blurb}</span>
            <span className="mode-go">
              Elegir <ArrowRight size={16} />
            </span>
          </button>
          <button className="mode-card grammar" onClick={() => navigate('/practice/grammar')}>
            <span className="mode-icon">
              <PenLine size={28} />
            </span>
            <span className="mode-title">Solo gramática</span>
            <span className="mode-blurb">{MODE_INFO.grammar.blurb}</span>
            <span className="mode-go">
              Elegir <ArrowRight size={16} />
            </span>
          </button>
        </div>
      </div>
    );
  }

  // Set up a round
  return (
    <div className="page page-narrow practice-page">
      <button className="link-back" onClick={() => navigate('/practice')}>
        <ArrowLeft size={16} /> Práctica libre
      </button>
      <BluStage mood="happy" size={140} className="practice-stage">
        <div className="teacher-hello">{MODE_INFO[mode].title}</div>
        {MODE_INFO[mode].blu}
      </BluStage>

      <div className="card glass practice-setup rise">
        <div className="setup-row">
          <div className="setup-label">Nivel</div>
          <div className="chips">
            <button className={`chip${level === 'all' ? ' on' : ''}`} onClick={() => (setLevel('all'), setUnitId(''))}>
              Todos
            </button>
            {LEVELS.map((l) => (
              <button
                key={l.id}
                className={`chip${level === l.id ? ' on' : ''}`}
                style={{ '--chip': l.color } as CSSProperties}
                onClick={() => (setLevel(l.id), setUnitId(''))}
              >
                {l.id}
              </button>
            ))}
          </div>
        </div>

        {mode === 'grammar' && (
          <div className="setup-row">
            <div className="setup-label">Tema</div>
            <select className="select" value={unitId} onChange={(e) => setUnitId(e.target.value)} style={{ flex: 1, maxWidth: 460 }}>
              <option value="">Mezclar todos los temas ({topics.length})</option>
              {topics.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.level} · {u.titleEs}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="setup-row">
          <div className="setup-label">Ejercicios</div>
          <div className="chips">
            {LENGTHS.map((n) => (
              <button key={n} className={`chip${count === n ? ' on' : ''}`} onClick={() => setCount(n)}>
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="setup-foot">
          <span className="muted small">
            {mode === 'vocab' ? `${words} palabras disponibles en ${levelName}.` : `${topics.length} temas de gramática en ${levelName}.`}
          </span>
          <button className="btn btn-primary btn-lg" onClick={start} autoFocus>
            <Play size={18} /> Empezar con {TEACHER_NAME}
          </button>
        </div>
      </div>
      {seed > 0 && !exercises.length && (
        <div className="tip mt">
          <RotateCcw size={16} /> No hay suficientes ejercicios con esas opciones. Prueba con otro nivel.
        </div>
      )}
    </div>
  );
}
