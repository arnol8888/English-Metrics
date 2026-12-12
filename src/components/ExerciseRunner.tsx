import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArrowRight, CheckCircle2, CircleAlert, RotateCcw, X, XCircle } from 'lucide-react';
import type { Exercise } from '../content/types';
import { correctAnswerText, filledSentence, type Credit } from '../lib/grading';
import { PASS_MARK } from '../lib/exams';
import { rich } from '../lib/format';
import MCQ from './exercises/MCQ';
import Fill from './exercises/Fill';
import Order from './exercises/Order';
import Match from './exercises/Match';
import Listen from './exercises/Listen';
import { ProgressBar } from './ui';
import { Slime, Teacher, moodFor, teacherLine, type SlimeMood } from './Slime';
import { useProgress } from '../store/progress';

export const KIND_LABEL: Record<Exercise['type'], string> = {
  mc: 'Elige la respuesta correcta',
  fill: 'Completa la frase',
  order: 'Ordena las palabras',
  match: 'Une las parejas',
  listen: 'Comprensión auditiva',
};

export interface RunResult {
  /** 0..1, half points included. */
  score: number;
  /** Points earned: a correct answer is 1, a small spelling slip is 0.5. */
  correct: number;
  total: number;
}

interface Answer {
  credit: Credit;
  given: string;
}

const points = (all: (Answer | undefined)[]) => all.reduce((sum, a) => sum + (a?.credit ?? 0), 0);

/** "8,5" style numbers for Spanish readers. */
const fmtPoints = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1).replace('.', ','));

interface Props {
  exercises: Exercise[];
  mode: 'practice' | 'exam';
  title?: string;
  onFinish: (r: RunResult) => void;
  /** Called after every answer (index, credit: 1, 0.5 or 0). */
  onAnswer?: (index: number, credit: Credit) => void;
  onExit?: () => void;
  /** Extra buttons on the result screen, or a function of the result. */
  resultActions?: ReactNode | ((r: RunResult) => ReactNode);
  passMark?: number;
}

function answerLine(ex: Exercise): string {
  if (ex.type === 'fill') return filledSentence(ex.q, ex.answers[0]);
  return correctAnswerText(ex);
}

export default function ExerciseRunner({ exercises, mode, title, onFinish, onAnswer, onExit, resultActions, passMark = PASS_MARK }: Props) {
  const [round, setRound] = useState(0);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);
  const seed = useMemo(() => Math.floor(Math.random() * 1e9) + round, [round]);

  const showTeacher = useProgress((st) => st.settings.showTeacher !== false);
  const ex = exercises[i];
  const isExam = mode === 'exam';
  const last = answers[i];

  const finish = (all: Answer[]) => {
    const correct = points(all);
    const r = { score: exercises.length ? correct / exercises.length : 0, correct, total: exercises.length };
    setDone(true);
    onFinish(r);
  };

  const next = (all = answers) => {
    if (i + 1 >= exercises.length) finish(all);
    else {
      setI(i + 1);
      setSubmitted(false);
    }
  };

  const onSubmit = (credit: Credit, given: string) => {
    const all = [...answers];
    all[i] = { credit, given };
    setAnswers(all);
    onAnswer?.(i, credit);
    if (isExam) next(all);
    else setSubmitted(true);
  };

  useEffect(() => {
    if (!submitted) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        next();
      }
    };
    // Delay so the Enter that submitted doesn't also skip the feedback.
    const t = setTimeout(() => window.addEventListener('keydown', onKey), 150);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  });

  const restart = () => {
    setRound((r) => r + 1);
    setI(0);
    setAnswers([]);
    setSubmitted(false);
    setDone(false);
  };

  if (!exercises.length) return <div className="empty">No hay ejercicios aquí todavía.</div>;

  if (done) {
    const correct = points(answers);
    const full = answers.filter((a) => a?.credit === 1).length;
    const half = answers.filter((a) => a?.credit === 0.5).length;
    const score = correct / exercises.length;
    const passed = score >= passMark;
    const wrong = exercises.map((e, k) => ({ e, a: answers[k] })).filter((x) => x.a?.credit !== 1);
    const good = isExam ? passed : score >= 0.8;
    const resultMood: SlimeMood = good ? 'happy' : score >= 0.5 ? 'close' : 'sad';
    const result: RunResult = { score, correct, total: exercises.length };
    return (
      <div className="exercise-shell fade-in">
        <div className="card result-hero pop">
          {showTeacher && <Slime mood={resultMood} size={120} />}
          <div className={`result-score ${passed ? 'grad-text' : ''}`} style={!passed ? { color: '#ff8fa4' } : undefined}>
            {Math.round(score * 100)}%
          </div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>
            {fmtPoints(correct)} de {exercises.length} puntos
          </div>
          <div className="small muted">
            {full} correctas{half > 0 && <span style={{ color: 'var(--warning)' }}> · {half} con medio punto por ortografía</span>}
          </div>
          <p className="muted" style={{ maxWidth: 460, margin: '10px auto 22px' }}>
            {isExam
              ? passed
                ? '¡Aprobado! Dominas este tema. Sigue con el siguiente.'
                : `Necesitas ${Math.round(passMark * 100)}% para aprobar. Repasa la lección y vuelve a intentarlo.`
              : score >= 0.8
                ? '¡Muy bien! Ya estás listo para el examen.'
                : 'Buen trabajo. Repite la práctica hasta sentirte seguro.'}
          </p>
          <div className="row" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn" onClick={restart}>
              <RotateCcw size={16} /> Repetir
            </button>
            {typeof resultActions === 'function' ? resultActions(result) : resultActions}
          </div>
        </div>

        {wrong.length > 0 && (
          <div className="mt">
            <h3>Revisa tus respuestas</h3>
            <div className="stack" style={{ gap: 8 }}>
              {wrong.map(({ e, a }, k) => (
                <div key={k} className={`review-item${a?.credit === 0.5 ? ' close' : ''}`}>
                  {a?.credit === 0.5 ? (
                    <CircleAlert size={18} color="#ffb84d" style={{ flexShrink: 0, marginTop: 3 }} />
                  ) : (
                    <XCircle size={18} color="#ff5c7a" style={{ flexShrink: 0, marginTop: 3 }} />
                  )}
                  <div>
                    <div className="small muted">{e.type === 'listen' ? 'Dictado' : e.type === 'order' ? 'Ordenar' : e.type === 'match' ? 'Parejas' : rich(e.q)}</div>
                    {a?.given &&
                      (a.credit === 0.5 ? (
                        <div style={{ color: '#ffd699' }}>Escribiste: {a.given} · medio punto</div>
                      ) : (
                        <div style={{ color: '#ff8fa4', textDecoration: 'line-through' }}>{a.given}</div>
                      ))}
                    <div style={{ color: 'var(--success)', fontWeight: 600 }}>{answerLine(e)}</div>
                    {'explain' in e && e.explain && <div className="small muted">{rich(e.explain)}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const props = {
    seed,
    locked: submitted,
    reveal: !isExam,
    checkLabel: isExam ? (i + 1 === exercises.length ? 'Terminar' : 'Siguiente') : 'Comprobar',
    onSubmit,
  };

  return (
    <div className="exercise-shell">
      <div className="exercise-top">
        {onExit && (
          <button className="icon-btn" onClick={onExit} title="Salir">
            <X size={18} />
          </button>
        )}
        <ProgressBar value={i / exercises.length} />
        <span className="muted small" style={{ minWidth: 54, textAlign: 'right' }}>
          {i + 1} / {exercises.length}
        </span>
      </div>
      {title && <div className="muted small" style={{ marginBottom: 8 }}>{title}</div>}
      <div className="exercise-card fade-in" key={`${round}-${i}`}>
        <div className="exercise-head">
          <div className="exercise-kind">{KIND_LABEL[ex.type]}</div>
          <Teacher mood={submitted && !isExam && last ? moodFor(last.credit) : 'think'} size={76} />
        </div>
        {ex.type === 'mc' && <MCQ ex={ex} {...props} />}
        {ex.type === 'fill' && <Fill ex={ex} {...props} />}
        {ex.type === 'order' && <Order ex={ex} {...props} />}
        {ex.type === 'match' && <Match ex={ex} {...props} />}
        {ex.type === 'listen' && <Listen ex={ex} {...props} />}

        {submitted && !isExam && last && (
          <div className={`feedback ${last.credit === 1 ? 'ok' : last.credit ? 'close' : 'bad'} pop`}>
            {last.credit === 1 ? <CheckCircle2 color="#3ddc97" /> : last.credit ? <CircleAlert color="#ffb84d" /> : <XCircle color="#ff5c7a" />}
            <div style={{ flex: 1 }}>
              <div className="feedback-title">
                {last.credit === 1 ? teacherLine(1, seed + i) : last.credit ? '¡Casi! Medio punto' : `No exactamente. ${teacherLine(0, seed + i)}`}
              </div>
              {last.credit === 0.5 && <div className="small">La respuesta es correcta, pero tiene un error de ortografía.</div>}
              {last.credit !== 1 && (
                <div>
                  Respuesta correcta: <strong>{answerLine(ex)}</strong>
                </div>
              )}
              {last.credit === 1 && ex.type === 'fill' && ex.answers.length > 1 && (
                <div className="small muted">También vale: {ex.answers.slice(1).join(' / ')}</div>
              )}
              {'explain' in ex && ex.explain && <div className="small" style={{ marginTop: 4, color: 'var(--text-2)' }}>{rich(ex.explain)}</div>}
            </div>
            <div className="feedback-next">
              <button className="btn btn-primary" onClick={() => next()}>
                Continuar <ArrowRight size={16} />
              </button>
              <span className="kbd-hint">o pulsa Enter</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
