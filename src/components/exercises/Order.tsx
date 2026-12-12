import { useEffect, useMemo, useState } from 'react';
import type { OrderExercise } from '../../content/types';
import { matchesAny, orderTokens } from '../../lib/grading';
import { hashString, seeded, shuffleDifferent } from '../../lib/random';
import type { ExerciseProps } from './types';

export default function Order({ ex, seed, locked, reveal, checkLabel, onSubmit }: ExerciseProps<OrderExercise>) {
  const tokens = useMemo(() => orderTokens(ex.sentence), [ex]);
  const shuffled = useMemo(
    () => shuffleDifferent(tokens.map((t, i) => ({ t, i })), seeded(seed ^ hashString(ex.sentence))),
    [tokens, seed, ex],
  );
  const [picked, setPicked] = useState<number[]>([]); // indexes into shuffled

  const given = picked.map((p) => shuffled[p].t).join(' ');
  const correct = matchesAny(given, [ex.sentence, ...(ex.alt ?? [])]);
  const complete = picked.length === tokens.length;

  const submit = () => {
    if (!complete || locked) return;
    onSubmit(correct ? 1 : 0, given);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') submit();
      if (e.key === 'Backspace' && !locked) setPicked((p) => p.slice(0, -1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <>
      <div className="exercise-q">
        Ordena las palabras para formar la frase
        {ex.es && <div className="muted" style={{ fontSize: 15, fontWeight: 400, marginTop: 6 }}>“{ex.es}”</div>}
      </div>
      <div
        className="tokens answer"
        style={locked && reveal ? { borderColor: correct ? 'var(--success)' : 'var(--danger)', borderStyle: 'solid' } : undefined}
      >
        {picked.map((p, k) => (
          <button key={k} className="token" disabled={locked} onClick={() => setPicked((arr) => arr.filter((_, j) => j !== k))}>
            {shuffled[p].t}
          </button>
        ))}
      </div>
      <div className="tokens">
        {shuffled.map((s, k) => (
          <button
            key={k}
            className={`token${picked.includes(k) ? ' used' : ''}`}
            disabled={locked}
            onClick={() => setPicked((arr) => [...arr, k])}
          >
            {s.t}
          </button>
        ))}
      </div>
      {!locked && (
        <div className="exercise-actions">
          <button className="btn btn-ghost" disabled={!picked.length} onClick={() => setPicked([])}>
            Borrar
          </button>
          <button className="btn btn-primary" disabled={!complete} onClick={submit}>
            {checkLabel}
          </button>
        </div>
      )}
    </>
  );
}
