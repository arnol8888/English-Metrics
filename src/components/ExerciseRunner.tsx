import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Trophy, X, XCircle } from 'lucide-react';
import type { Exercise } from '../content/types';
import { correctAnswerText, filledSentence } from '../lib/grading';
import { PASS_MARK } from '../lib/exams';
import { rich } from '../lib/format';
import MCQ from './exercises/MCQ';
import Fill from './exercises/Fill';
import Order from './exercises/Order';
import Match from './exercises/Match';
import Listen from './exercises/Listen';
import { ProgressBar } from './ui';

export const KIND_LABEL: Record<Exercise['type'], string> = {
  mc: 'Elige la respuesta correcta',
  fill: 'Completa la frase',
  order: 'Ordena las palabras',
  match: 'Une las parejas',
  listen: 'Comprensión auditiva',
};

export interface RunResult {
  score: number;
  correct: number;
  total: number;
}

interface Answer {
  correct: boolean;
  given: string;
}

interface Props {
  exercises: Exercise[];
  mode: 'practice' | 'exam';
  title?: string;
  onFinish: (r: RunResult) => void;
  /** Called after every answer (index, correct). */
  onAnswer?: (index: number, correct: boolean) => void;
  onExit?: () => void;
  /** Extra buttons on the result screen. */
  resultActions?: ReactNode;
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

  const ex = exercises[i];
  const isExam = mode === 'exam';
  const last = answers[i];

  const finish = (all: Answer[]) => {
    const correct = all.filter((a) => a.correct).length;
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

  const onSubmit = (correct: boolean, given: string) => {
    const all = [...answers];
    all[i] = { correct, given };
    setAnswers(all);
    onAnswer?.(i, correct);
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
    const correct = answers.filter((a) => a?.correct).length;
    const score = correct / exercises.length;
    const passed = score >= passMark;
    const wrong = exercises.map((e, k) => ({ e, a: answers[k] })).filter((x) => !x.a?.correct);
    return (
      <div className="exercise-shell fade-in">
        <div className="card result-hero pop">
          {isExam ? (
            passed ? <Trophy size={44} color="#ffb84d" /> : <RotateCcw size={40} color="#ff8fa4" />
          ) : (
            <CheckCircle2 size={44} color="#3ddc97" />
          )}
          <div className={`result-score ${passed ? 'grad-text' : ''}`} style={!passed ? { color: '#ff8fa4' } : undefined}>
            {Math.round(score * 100)}%
          </div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>
            {correct} de {exercises.length} correctas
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
            {resultActions}
          </div>
        </div>

        {wrong.length > 0 && (
          <div className="mt">
            <h3>Revisa tus errores</h3>
            <div className="stack" style={{ gap: 8 }}>
              {wrong.map(({ e, a }, k) => (
                <div key={k} className="review-item">
                  <XCircle size={18} color="#ff5c7a" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <div className="small muted">{e.type === 'listen' ? 'Dictado' : e.type === 'order' ? 'Ordenar' : e.type === 'match' ? 'Parejas' : rich(e.q)}</div>
                    {a?.given && <div style={{ color: '#ff8fa4', textDecoration: 'line-through' }}>{a.given}</div>}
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
        <div className="exercise-kind">{KIND_LABEL[ex.type]}</div>
        {ex.type === 'mc' && <MCQ ex={ex} {...props} />}
        {ex.type === 'fill' && <Fill ex={ex} {...props} />}
        {ex.type === 'order' && <Order ex={ex} {...props} />}
        {ex.type === 'match' && <Match ex={ex} {...props} />}
        {ex.type === 'listen' && <Listen ex={ex} {...props} />}

        {submitted && !isExam && last && (
          <div className={`feedback ${last.correct ? 'ok' : 'bad'} pop`}>
            {last.correct ? <CheckCircle2 color="#3ddc97" /> : <XCircle color="#ff5c7a" />}
            <div style={{ flex: 1 }}>
              <div className="feedback-title">{last.correct ? '¡Correcto!' : 'No exactamente'}</div>
              {!last.correct && (
                <div>
                  Respuesta correcta: <strong>{answerLine(ex)}</strong>
                </div>
              )}
              {last.correct && ex.type === 'fill' && ex.answers.length > 1 && (
                <div className="small muted">También vale: {ex.answers.slice(1).join(' / ')}</div>
              )}
              {'explain' in ex && ex.explain && <div className="small" style={{ marginTop: 4, color: 'var(--text-2)' }}>{rich(ex.explain)}</div>}
            </div>
            <button className="btn btn-primary" onClick={() => next()}>
              Continuar <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
