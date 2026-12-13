import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Tip from './Tip';
import { ArrowRight, CheckCircle2, CircleAlert, Flame, Lightbulb, RotateCcw, X, XCircle } from 'lucide-react';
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
import { BluSaid, BluStage, Slime, TEACHER_NAME, moodFor, reactionFor, teacherLine, type Reaction, type SlimeMood } from './Slime';
import Burst from './Burst';
import { useProgress } from '../store/progress';
import { answerSfx, sfx } from '../lib/sfx';
import { HINT_DELAYS, hintFor } from '../lib/hints';
import { bluLine, bluSpeak, useBluTalking, type BluCue, type BluLine } from '../lib/bluVoice';

/** What Blu says before each kind of exercise. */
const COACH_LINE: Record<Exercise['type'], string> = {
  mc: 'Lee con calma y elige la mejor opción.',
  fill: 'Escribe la palabra que falta. Fíjate en el tiempo verbal.',
  order: 'Toca las palabras en el orden correcto para formar la frase.',
  match: 'Une cada palabra con su pareja.',
  listen: 'Escucha con atención y escribe lo que oyes. Puedes repetir el audio.',
};

/** Counts a number up from 0 for the result screen. */
function useCountUp(target: number, ms = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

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
  const [react, setReact] = useState<Reaction | null>(null);
  const [streak, setStreak] = useState(0);
  const [hint, setHint] = useState<0 | 1 | 2>(0);
  // What Blu said out loud for this question, shown at the top of the bubble
  const [said, setSaid] = useState<BluLine | null>(null);
  const bluTalking = useBluTalking();
  // Blu leans in and nods while the learner types or picks an answer
  const [typing, setTyping] = useState(false);
  const typingTimer = useRef(0);
  const heard = () => {
    if (submitted) return;
    // This runs in the capture phase, before the field's own onChange. Updating state right here
    // re-renders the field with its old value and the first letter typed was lost, so wait a tick.
    window.setTimeout(() => setTyping(true), 0);
    window.clearTimeout(typingTimer.current);
    typingTimer.current = window.setTimeout(() => setTyping(false), 900);
  };
  useEffect(() => () => window.clearTimeout(typingTimer.current), []);

  const showTeacher = useProgress((st) => st.settings.showTeacher !== false);
  const ex = exercises[i];
  const isExam = mode === 'exam';
  const last = answers[i];

  const say = (cue: BluCue, delay = 0) => {
    if (!showTeacher) return;
    const line = bluLine(cue);
    setSaid(line);
    setTimeout(() => bluSpeak(line), delay);
  };

  const finish = (all: Answer[]) => {
    const correct = points(all);
    const r = { score: exercises.length ? correct / exercises.length : 0, correct, total: exercises.length };
    const good = isExam ? r.score >= passMark : r.score >= 0.8;
    setTimeout(() => sfx(good ? 'finish' : 'finishSoft'), 120);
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
    const n = (react?.n ?? 0) + 1;
    if (isExam) {
      sfx('tap');
      setReact({ type: 'nod', n });
    } else {
      const st = credit === 1 ? streak + 1 : 0;
      setStreak(st);
      setReact({ type: given ? reactionFor(credit) : 'nod', n });
      sfx(given ? answerSfx(credit) : 'tap');
      const streakNow = st >= 3 && st % 3 === 0;
      if (streakNow) setTimeout(() => sfx('streak'), 380);
      say(!given ? 'skip' : streakNow ? 'streak' : credit === 1 ? 'correct' : credit > 0 ? 'close' : 'wrong', streakNow ? 900 : 420);
    }
    if (isExam) next(all);
    else setSubmitted(true);
  };

  // Blu offers a hint when a practice question takes a while. Never in exams.
  useEffect(() => {
    setHint(0);
    setSaid(null);
    if (isExam || done) return;
    const timers = HINT_DELAYS.map((ms, k) =>
      setTimeout(() => {
        setHint((h) => (h > k ? h : ((k + 1) as 1 | 2)));
        sfx('tap');
        if (k === 0) say('hint', 250);
      }, ms),
    );
    return () => timers.forEach(clearTimeout);
  }, [i, round, isExam, done]);

  const askHint = () => {
    if (isExam || submitted) return;
    sfx('tap');
    if (hint === 0) say('hint', 250);
    setHint((h) => (h < 2 ? ((h + 1) as 1 | 2) : h));
    setReact({ type: 'nod', n: (react?.n ?? 0) + 1 });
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
    setStreak(0);
    setReact(null);
  };

  if (!exercises.length) return <div className="empty">No hay ejercicios aquí todavía.</div>;

  if (done) {
    return (
      <ResultScreen
        exercises={exercises}
        answers={answers}
        isExam={isExam}
        passMark={passMark}
        showTeacher={showTeacher}
        onRestart={restart}
        resultActions={resultActions}
      />
    );
  }

  const props = {
    seed,
    locked: submitted,
    reveal: !isExam,
    checkLabel: isExam ? (i + 1 === exercises.length ? 'Terminar' : 'Siguiente') : 'Comprobar',
    onSubmit,
  };

  const feedbackOn = submitted && !isExam && !!last;
  const skipped = feedbackOn && !last.given;
  const coachMood: SlimeMood = skipped ? 'idle' : feedbackOn ? moodFor(last.credit) : 'think';
  const coachText: ReactNode = isExam ? (
    <>
      <strong>Modo examen.</strong> Responde con calma: verás tus resultados al final.
    </>
  ) : skipped ? (
    <>
      <strong>No pasa nada.</strong> Mira la respuesta: la próxima vez la sabrás.
    </>
  ) : feedbackOn ? (
    last.credit === 1 && streak >= 3 ? (
      <span className="coach-streak">
        <Flame size={17} /> ¡{streak} seguidas! {teacherLine(1, seed + i)}
      </span>
    ) : (
      <strong>{last.credit === 1 ? teacherLine(1, seed + i) : last.credit ? '¡Casi! Medio punto.' : teacherLine(0, seed + i)}</strong>
    )
  ) : hint > 0 ? (
    <>
      <span className="coach-hint-label">
        <Lightbulb size={14} /> Pista {hint === 2 ? '2' : ''}
      </span>
      {hintFor(ex, hint as 1 | 2)}
    </>
  ) : (
    COACH_LINE[ex.type]
  );
  const canHint = !isExam && !submitted && hint < 2;

  return (
    <div className="exercise-shell">
      <div className="exercise-top">
        {onExit && (
          <button className="icon-btn" onClick={onExit} title="Salir">
            <X size={18} />
          </button>
        )}
        <ProgressBar value={(i + (submitted ? 1 : 0)) / exercises.length} />
        <span className="muted small" style={{ minWidth: 54, textAlign: 'right' }}>
          {i + 1} / {exercises.length}
        </span>
      </div>
      {title && <div className="muted small" style={{ marginBottom: 8 }}>{title}</div>}
      <div className={`coach-layout${showTeacher ? '' : ' solo'}`}>
        {showTeacher && (
          <aside className="coach-blu">
            <div
              className={`coach-bubble ${feedbackOn ? (last.credit === 1 ? 'ok' : last.credit ? 'close' : 'bad') : hint ? 'hint' : ''}`}
              key={`${round}-${i}-${feedbackOn}-${hint}`}
            >
              <div className="coach-name">{TEACHER_NAME}</div>
              {said && !isExam && (feedbackOn || hint > 0) && <BluSaid line={said} />}
              {coachText}
            </div>
            <div className="coach-stage">
              <div className={`coach-aura ${feedbackOn ? (last.credit === 1 ? 'ok' : last.credit ? 'close' : 'bad') : ''}`} aria-hidden />
              <button className="slime-btn" onClick={canHint ? askHint : () => sfx('boing')} title={canHint ? 'Pídele una pista a Blu' : TEACHER_NAME}>
                <Slime mood={bluTalking && coachMood === 'think' ? 'talk' : coachMood} size={150} track reaction={react} listening={typing && !submitted && !bluTalking} />
              </button>
              {feedbackOn && last.credit === 1 && <Burst fire={react?.n ?? 1} count={18} spread={0.55} />}
            </div>
            {canHint && (
              <button className="hint-btn" onClick={askHint}>
                <Lightbulb size={15} /> {hint ? 'Otra pista' : 'Pedir una pista'}
              </button>
            )}
          </aside>
        )}
        <div
          className={`exercise-card ex-enter${submitted ? '' : ' awaiting'}${typing && !submitted ? ' heard' : ''}`}
          key={`${round}-${i}`}
          onInputCapture={heard}
          onPointerDownCapture={heard}
        >
          <div className="exercise-head">
            <div className="exercise-kind">
              {KIND_LABEL[ex.type]}
              {!submitted && (
                <span className="await-dots" title="Esperando tu respuesta" aria-hidden>
                  <i />
                  <i />
                  <i />
                </span>
              )}
            </div>
            {!showTeacher && canHint && (
              <button className="hint-btn" onClick={askHint}>
                <Lightbulb size={15} /> Pista
              </button>
            )}
          </div>
          {!showTeacher && hint > 0 && !submitted && (
            <Tip style={{ marginTop: 0, marginBottom: 12 }}>{hintFor(ex, hint as 1 | 2)}</Tip>
          )}
          {ex.type === 'mc' && <MCQ ex={ex} {...props} />}
          {ex.type === 'fill' && <Fill ex={ex} {...props} />}
          {ex.type === 'order' && <Order ex={ex} {...props} />}
          {ex.type === 'match' && <Match ex={ex} {...props} />}
          {ex.type === 'listen' && <Listen ex={ex} {...props} />}

          {feedbackOn && (
            <div className={`feedback ${last.credit === 1 ? 'ok' : last.credit ? 'close' : 'bad'} feedback-in`}>
              {last.credit === 1 ? <CheckCircle2 color="var(--success)" /> : last.credit ? <CircleAlert color="var(--warning)" /> : <XCircle color="var(--danger)" />}
              <div style={{ flex: 1 }}>
                <div className="feedback-title">
                  {last.credit === 1 ? '¡Correcto!' : last.credit ? 'Medio punto' : skipped ? 'La dejaste en blanco' : 'No exactamente'}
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
    </div>
  );
}

function ResultScreen({
  exercises,
  answers,
  isExam,
  passMark,
  showTeacher,
  onRestart,
  resultActions,
}: {
  exercises: Exercise[];
  answers: Answer[];
  isExam: boolean;
  passMark: number;
  showTeacher: boolean;
  onRestart: () => void;
  resultActions?: ReactNode | ((r: RunResult) => ReactNode);
}) {
  const correct = points(answers);
  const full = answers.filter((a) => a?.credit === 1).length;
  const half = answers.filter((a) => a?.credit === 0.5).length;
  const score = correct / exercises.length;
  const passed = score >= passMark;
  const wrong = exercises.map((e, k) => ({ e, a: answers[k] })).filter((x) => x.a?.credit !== 1);
  const good = isExam ? passed : score >= 0.8;
  const resultMood: SlimeMood = good ? 'happy' : score >= 0.5 ? 'close' : 'sad';
  const result: RunResult = { score, correct, total: exercises.length };
  const shown = useCountUp(Math.round(score * 100));
  const [said] = useState(() => bluLine(isExam ? (passed ? 'passed' : 'failed') : score >= 0.8 ? 'great' : score >= 0.5 ? 'good' : 'retry'));
  const message = isExam
    ? passed
      ? '¡Aprobado! Dominas este tema. Sigue con el siguiente.'
      : `Necesitas ${Math.round(passMark * 100)}% para aprobar. Repasa la lección y vuelve a intentarlo. ¡Tú puedes!`
    : score >= 0.8
      ? '¡Muy bien! Lo estás dominando.'
      : score >= 0.5
        ? 'Buen trabajo. Repite la práctica hasta sentirte seguro.'
        : 'No pasa nada, así se aprende. Mira las respuestas de abajo y prueba otra vez.';

  return (
    <div className="exercise-shell fade-in">
      <div className={`card result-hero result-in${good ? ' good' : ''}`}>
        {good && <Burst fire={1} count={44} />}
        {showTeacher ? (
          <BluStage mood={resultMood} size={150} reaction={{ type: good ? 'jump' : 'nod', n: 1 }} tips={false} say={said} sayDelay={1300}>
            {message}
          </BluStage>
        ) : (
          <p className="muted" style={{ maxWidth: 460, margin: '10px auto 12px' }}>{message}</p>
        )}
        <div className={`result-score ${passed ? 'grad-text' : ''}`} style={!passed ? { color: 'var(--danger-text)' } : undefined}>
          {Math.round(shown)}%
        </div>
        <div style={{ fontSize: 18, fontWeight: 600 }}>
          {fmtPoints(correct)} de {exercises.length} puntos
        </div>
        <div className="small muted" style={{ marginBottom: 22 }}>
          {full} correctas{half > 0 && <span style={{ color: 'var(--warning)' }}> · {half} con medio punto por ortografía</span>}
        </div>
        <div className="row" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn" onClick={onRestart}>
            <RotateCcw size={16} /> Repetir
          </button>
          {typeof resultActions === 'function' ? resultActions(result) : resultActions}
        </div>
      </div>

      {wrong.length > 0 && (
        <div className="mt">
          <h3>Revisa tus respuestas</h3>
          <div className="stack stagger" style={{ gap: 8 }}>
            {wrong.map(({ e, a }, k) => (
              <div key={k} className={`review-item${a?.credit === 0.5 ? ' close' : ''}`}>
                {a?.credit === 0.5 ? (
                  <CircleAlert size={18} color="var(--warning)" style={{ flexShrink: 0, marginTop: 3 }} />
                ) : (
                  <XCircle size={18} color="var(--danger)" style={{ flexShrink: 0, marginTop: 3 }} />
                )}
                <div>
                  <div className="small muted">{e.type === 'listen' ? 'Dictado' : e.type === 'order' ? 'Ordenar' : e.type === 'match' ? 'Parejas' : rich(e.q)}</div>
                  {a && !a.given && <div className="muted">En blanco: aún no lo sabías</div>}
                  {a?.given &&
                    (a.credit === 0.5 ? (
                      <div style={{ color: 'var(--warning-text)' }}>Escribiste: {a.given} · medio punto</div>
                    ) : (
                      <div style={{ color: 'var(--danger-text)', textDecoration: 'line-through' }}>{a.given}</div>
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
