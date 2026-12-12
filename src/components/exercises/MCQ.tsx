import { useEffect, useMemo, useState } from 'react';
import type { MCExercise } from '../../content/types';
import { rich } from '../../lib/format';
import { hashString, seeded, shuffle } from '../../lib/random';
import type { ExerciseProps } from './types';

export default function MCQ({ ex, seed, locked, reveal, checkLabel, onSubmit }: ExerciseProps<MCExercise>) {
  const options = useMemo(() => shuffle(ex.options, seeded(seed ^ hashString(ex.q))), [ex, seed]);
  const [sel, setSel] = useState<number | null>(null);

  const submit = () => {
    if (sel === null || locked) return;
    onSubmit(options[sel] === ex.options[0] ? 1 : 0, options[sel]);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (locked) return;
      const n = Number(e.key);
      if (n >= 1 && n <= options.length) setSel(n - 1);
      if (e.key === 'Enter' && sel !== null) submit();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <>
      <div className="exercise-q">{rich(ex.q)}</div>
      <div className="options">
        {options.map((o, i) => {
          let cls = 'option';
          if (locked && reveal) {
            if (o === ex.options[0]) cls += ' correct';
            else if (i === sel) cls += ' wrong';
          } else if (i === sel) cls += ' selected';
          return (
            <button key={o} className={cls} disabled={locked} onClick={() => setSel(i)}>
              <span className="option-key">{i + 1}</span>
              {o}
            </button>
          );
        })}
      </div>
      {!locked && (
        <div className="exercise-actions">
          <button className="btn btn-primary" disabled={sel === null} onClick={submit}>
            {checkLabel}
          </button>
        </div>
      )}
    </>
  );
}
