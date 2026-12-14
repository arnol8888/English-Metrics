import { useEffect, useRef, useState } from 'react';
import { Snail, Volume2 } from 'lucide-react';
import type { ListenExercise } from '../../content/types';
import { gradeTyped } from '../../lib/grading';
import { speak } from '../../lib/speech';
import { NoEnglishVoiceHelp } from '../VoiceNotice';
import { useProgress } from '../../store/progress';
import type { ExerciseProps } from './types';
import AccentBar from '../AccentBar';

export default function Listen({ ex, locked, reveal, checkLabel, onSubmit }: ExerciseProps<ListenExercise>) {
  const [val, setVal] = useState('');
  const settings = useProgress((s) => s.settings);
  const ref = useRef<HTMLInputElement>(null);
  const [noVoice, setNoVoice] = useState(false);
  const play = (slow = false) =>
    speak(ex.text, { voiceURI: settings.voiceURI, rate: slow ? 0.6 : settings.rate, notify: false }).then((r) => setNoVoice(r === 'no-voice'));

  useEffect(() => {
    const t = setTimeout(() => play(), 300);
    ref.current?.focus();
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ex]);

  const credit = gradeTyped(val, [ex.text], { mode: 'dictation' });
  const submit = () => {
    if (!val.trim() || locked) return;
    onSubmit(credit, val.trim());
  };

  return (
    <>
      <div className="exercise-q" style={{ textAlign: 'center' }}>Escucha y escribe lo que oyes</div>
      {noVoice && <NoEnglishVoiceHelp />}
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
        className={`text-input${locked && reveal ? (credit === 1 ? ' correct' : credit ? ' close' : ' wrong') : ''}`}
        placeholder="Escribe la frase…"
        value={val}
        disabled={locked}
        spellCheck={false}
        autoComplete="off"
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
      />
      <AccentBar input={ref} value={val} onChange={setVal} disabled={locked} />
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
