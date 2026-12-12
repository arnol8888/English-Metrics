import { useEffect, useRef, useState } from 'react';
import type { FillExercise } from '../../content/types';
import { gradeTyped } from '../../lib/grading';
import { isKnownWord } from '../../lib/wordlist';
import { rich } from '../../lib/format';
import type { ExerciseProps } from './types';

export default function Fill({ ex, locked, reveal, checkLabel, onSubmit }: ExerciseProps<FillExercise>) {
  const [val, setVal] = useState('');
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);

  const submit = () => {
    if (!val.trim() || locked) return;
    onSubmit(credit, val.trim());
  };
  const credit = gradeTyped(val, ex.answers, { mode: 'gap', isKnownWord });
  const cls = `text-input${locked && reveal ? (credit === 1 ? ' correct' : credit ? ' close' : ' wrong') : ''}`;
  const parts = ex.q.split('___');
  const width = Math.max(110, Math.min(380, Math.max(...ex.answers.map((a) => a.length)) * 14 + 40));

  const input = (
    <input
      ref={ref}
      className={cls}
      style={parts.length > 1 ? { width, display: 'inline-block', padding: '6px 12px', fontSize: 19, margin: '0 6px' } : undefined}
      value={val}
      disabled={locked}
      spellCheck={false}
      autoComplete="off"
      placeholder={parts.length > 1 ? '' : 'Escribe tu respuesta'}
      onChange={(e) => setVal(e.target.value)}
      onKeyDown={(e) => e.key === 'Enter' && submit()}
    />
  );

  return (
    <>
      {parts.length > 1 ? (
        <div className="exercise-q" style={{ lineHeight: 2.1 }}>
          {rich(parts[0])}
          {input}
          {rich(parts.slice(1).join('___'))}
        </div>
      ) : (
        <>
          <div className="exercise-q">{rich(ex.q)}</div>
          {input}
        </>
      )}
      {!locked && (
        <div className="exercise-actions">
          <button className="btn btn-ghost" onClick={() => onSubmit(0, '')} title="Deja la pregunta en blanco y pierdes el punto">
            Aún no lo sé
          </button>
          <button className="btn btn-primary" disabled={!val.trim()} onClick={submit}>
            {checkLabel}
          </button>
        </div>
      )}
    </>
  );
}
