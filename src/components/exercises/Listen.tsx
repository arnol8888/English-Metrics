import { useEffect, useRef, useState } from 'react';
import { Snail, Volume2 } from 'lucide-react';
import type { ListenExercise } from '../../content/types';
import { matchesAny } from '../../lib/grading';
import { speak, speechSupported } from '../../lib/speech';
import { useProgress } from '../../store/progress';
import type { ExerciseProps } from './types';

export default function Listen({ ex, locked, reveal, checkLabel, onSubmit }: ExerciseProps<ListenExercise>) {
  const [val, setVal] = useState('');
  const settings = useProgress((s) => s.settings);
  const ref = useRef<HTMLInputElement>(null);
  const play = (slow = false) => speak(ex.text, { voiceURI: settings.voiceURI, rate: slow ? 0.6 : settings.rate });

  useEffect(() => {
    const t = setTimeout(() => play(), 300);
    ref.current?.focus();
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ex]);

  const correct = matchesAny(val, [ex.text]);
  const submit = () => {
    if (!val.trim() || locked) return;
    onSubmit(correct, val.trim());
  };

  return (
    <>
      <div className="exercise-q" style={{ textAlign: 'center' }}>Escucha y escribe lo que oyes</div>
      {!speechSupported() && <p className="muted">Tu sistema no tiene voces en inglés instaladas. Puedes añadirlas en Configuración de Windows › Hora e idioma › Voz.</p>}
      <div className="row" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <button className="listen-btn" onClick={() => play()} title="Escuchar">
          <Volume2 size={38} />
        </button>
        <button className="icon-btn" style={{ width: 46, height: 46 }} onClick={() => play(true)} title="Escuchar despacio">
          <Snail size={20} />
        </button>
      </div>
      <input
        ref={ref}
        className={`text-input${locked && reveal ? (correct ? ' correct' : ' wrong') : ''}`}
        placeholder="Escribe la frase…"
        value={val}
        disabled={locked}
        spellCheck={false}
        autoComplete="off"
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
      />
      {!locked && (
        <div className="exercise-actions">
          <button className="btn btn-primary" disabled={!val.trim()} onClick={submit}>
            {checkLabel}
          </button>
        </div>
      )}
    </>
  );
}
