import type { CSSProperties } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BluStage } from '../components/Slime';
import Flag from '../components/Flag';
import { LANGUAGES } from '../lib/languages';
import { sfx } from '../lib/sfx';
import { useProgress, type LearnLanguage } from '../store/progress';

/** The first screen: Blu asks which language you want to learn. Shown once; the choice is saved. */
export default function LanguagePicker() {
  const update = useProgress((s) => s.updateSettings);
  const pick = (id: LearnLanguage) => {
    sfx('whoosh');
    document.documentElement.classList.add('lang-leaving');
    setTimeout(() => {
      document.documentElement.classList.remove('lang-leaving');
      window.location.hash = '#/';
      update({ language: id });
    }, 380);
  };

  return (
    <div className="lang-pick">
      <BluStage mood="happy" size={170} className="lang-stage" tips={false} say="pickLanguage" sayDelay={700}>
        <div className="teacher-hello">¿Qué idioma quieres aprender?</div>
        Elige uno para empezar. Lo recordaré para la próxima vez.
      </BluStage>

      <div className="lang-options">
        {LANGUAGES.map((l, k) => (
          <button
            key={l.id}
            className={`lang-card card-hover${l.ready ? '' : ' soon'}`}
            style={{ '--k': k } as CSSProperties}
            onClick={() => pick(l.id)}
          >
            <span className="lang-flag">
              <Flag lang={l.id} size={84} />
            </span>
            <span className="lang-name">{l.name}</span>
            <span className="lang-native">{l.native}</span>
            <span className="lang-blurb">{l.blurb}</span>
            {l.ready ? (
              <span className="lang-go">
                Empezar <ArrowRight size={16} />
              </span>
            ) : (
              <span className="lang-soon">
                <Sparkles size={14} /> Muy pronto
              </span>
            )}
          </button>
        ))}
      </div>
      <p className="lang-foot">Puedes cambiar de idioma cuando quieras desde el menú de la izquierda o en Ajustes.</p>
    </div>
  );
}
