import Flag from '../components/Flag';
import { LANGUAGES } from '../lib/languages';
import Pron from '../components/Pron';
import { useRef, useState } from 'react';
import { Download, Feather, Moon, Play, Sparkles, Sun, Trash2, Upload } from 'lucide-react';
import { sfx, type Sfx } from '../lib/sfx';
import { RefreshCw } from 'lucide-react';
import { BUILTIN_VOICE, speak, useEnglishVoices } from '../lib/speech';
import { EXTRA_SPOKEN } from '../lib/speechKey';
import { bluLine, bluSpeak } from '../lib/bluVoice';
import { useProgress } from '../store/progress';

export default function SettingsPage() {
  const settings = useProgress((s) => s.settings);
  const update = useProgress((s) => s.updateSettings);
  const fr = settings.language === 'fr';
  const reset = useProgress((s) => s.reset);
  const importData = useProgress((s) => s.importData);
  const { voices, loading, refresh } = useEnglishVoices();
  const [msg, setMsg] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const exportData = () => {
    const { units, levelExams, history, xp, activity, streak, cards, lastUnit, lastUnitFr, placement, placementFr, settings: st } = useProgress.getState();
    const blob = new Blob([JSON.stringify({ app: 'polymetrics', version: 1, units, levelExams, history, xp, activity, streak, cards, lastUnit, lastUnitFr, placement, placementFr, settings: st }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `polymetrics-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="page page-narrow fade-in">
      <h1>Ajustes</h1>
      <p className="subtitle">Personaliza la app a tu manera.</p>

      <div className="card stack mb" style={{ gap: 18 }}>
        <h2 style={{ margin: 0 }}>Perfil</h2>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 600 }}>Idioma que aprendes</div>
            <div className="small muted">Inglés o francés. También puedes cambiarlo desde el menú de la izquierda.</div>
          </div>
          <div className="segmented" role="radiogroup" aria-label="Idioma que aprendes">
            {LANGUAGES.map((l) => (
              <button
                key={l.id}
                role="radio"
                aria-checked={(settings.language ?? 'en') === l.id}
                className={(settings.language ?? 'en') === l.id ? 'on' : ''}
                onClick={() => update({ language: l.id })}
              >
                <Flag lang={l.id} size={20} /> {l.name}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <label>¿Cómo te llamas?</label>
          <input className="input" value={settings.name} placeholder="Tu nombre" onChange={(e) => update({ name: e.target.value })} />
        </div>
        <div className="field">
          <label>Meta diaria</label>
          <select className="select" value={settings.dailyGoal} onChange={(e) => update({ dailyGoal: Number(e.target.value) })}>
            <option value={20}>Relajada · 20 XP</option>
            <option value={50}>Normal · 50 XP</option>
            <option value={100}>Seria · 100 XP</option>
            <option value={200}>Intensa · 200 XP</option>
          </select>
        </div>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 600 }}>Mostrar traducciones</div>
            <div className="small muted">Ver la traducción al español debajo de los ejemplos.</div>
          </div>
          <button className={`switch${settings.showTranslations ? ' on' : ''}`} onClick={() => update({ showTranslations: !settings.showTranslations })} />
        </div>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 600 }}>Mostrar a Blu, tu maestro</div>
            <div className="small muted">El slime azul que te saluda, explica cada tema y reacciona a tus respuestas.</div>
          </div>
          <button
            className={`switch${settings.showTeacher !== false ? ' on' : ''}`}
            aria-label="Mostrar a Blu"
            onClick={() => update({ showTeacher: settings.showTeacher === false })}
          />
        </div>
      </div>

      <div className="card stack mb" style={{ gap: 18 }}>
        <h2 style={{ margin: 0 }}>Apariencia</h2>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 600 }}>Tema</div>
            <div className="small muted">Modo oscuro para la noche, modo claro para el día. También puedes cambiarlo desde el menú.</div>
          </div>
          <div className="segmented" role="radiogroup" aria-label="Tema">
            {(['dark', 'light'] as const).map((t) => (
              <button
                key={t}
                role="radio"
                aria-checked={(settings.theme ?? 'dark') === t}
                className={(settings.theme ?? 'dark') === t ? 'on' : ''}
                onClick={() => update({ theme: t })}
              >
                {t === 'dark' ? <Moon size={16} /> : <Sun size={16} />} {t === 'dark' ? 'Oscuro' : 'Claro'}
              </button>
            ))}
          </div>
        </div>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 600 }}>Animaciones</div>
            <div className="small muted">Completas: luces, relieve y transiciones. Suaves: solo lo esencial, para una app más tranquila.</div>
          </div>
          <div className="segmented" role="radiogroup" aria-label="Animaciones">
            {(['full', 'soft'] as const).map((m) => (
              <button
                key={m}
                role="radio"
                aria-checked={(settings.motion ?? 'full') === m}
                className={(settings.motion ?? 'full') === m ? 'on' : ''}
                onClick={() => update({ motion: m })}
              >
                {m === 'full' ? <Sparkles size={16} /> : <Feather size={16} />} {m === 'full' ? 'Completas' : 'Suaves'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card stack mb" style={{ gap: 18 }}>
        <h2 style={{ margin: 0 }}>Sonidos</h2>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 600 }}>Efectos de sonido</div>
            <div className="small muted">Un sonido al acertar, otro al fallar y otro para el medio punto. Funcionan sin internet.</div>
          </div>
          <button
            className={`switch${settings.sounds !== false ? ' on' : ''}`}
            aria-label="Efectos de sonido"
            onClick={() => update({ sounds: settings.sounds === false })}
          />
        </div>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 600 }}>Voz de Blu</div>
            <div className="small muted">Blu te habla en {fr ? 'francés' : 'inglés'}: te saluda, te felicita, te anima y te avisa cuando hay una pista.</div>
          </div>
          <div className="row" style={{ gap: 10 }}>
            <button className="btn btn-sm" onClick={() => bluSpeak(bluLine('hello'), true)}>
              <Play size={14} /> Escuchar
            </button>
            <button
              className={`switch${settings.bluVoice !== false ? ' on' : ''}`}
              aria-label="Voz de Blu"
              onClick={() => update({ bluVoice: settings.bluVoice === false })}
            />
          </div>
        </div>
        <div className="field">
          <label>Volumen: {Math.round((settings.soundVolume ?? 0.6) * 100)}%</label>
          <input
            type="range"
            className="range"
            min={0}
            max={1}
            step={0.05}
            value={settings.soundVolume ?? 0.6}
            disabled={settings.sounds === false}
            onChange={(e) => update({ soundVolume: Number(e.target.value) })}
            onPointerUp={() => sfx('correct')}
          />
        </div>
        <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
          {(
            [
              ['correct', 'Correcto'],
              ['half', 'Medio punto'],
              ['wrong', 'Error'],
              ['finish', 'Examen aprobado'],
            ] as [Sfx, string][]
          ).map(([k, label]) => (
            <button key={k} className="btn btn-sm" onClick={() => sfx(k, true)}>
              <Play size={14} /> {label}
            </button>
          ))}
        </div>
      </div>

      <div className="card stack mb" style={{ gap: 18 }}>
        <h2 style={{ margin: 0 }}>Voz y pronunciación</h2>
        <div className="field">
          <label>Voz en inglés</label>
          {fr && <div className="small muted">En el curso de francés se usa la voz francesa incluida en la app. Esta opción es para el inglés.</div>}
          <div className="row" style={{ gap: 8 }}>
            <select className="select" style={{ flex: 1 }} value={settings.voiceURI && settings.voiceURI !== BUILTIN_VOICE ? settings.voiceURI : ''} onChange={(e) => update({ voiceURI: e.target.value || undefined })}>
              <option value="">Voz natural de PolyMetrics (recomendada)</option>
              {voices.map((v) => (
                <option key={v.key} value={v.key}>Windows: {v.name} ({v.lang})</option>
              ))}
            </select>
            <button className="btn" title="Volver a buscar voces de Windows" onClick={() => refresh(true)} disabled={loading}>
              <RefreshCw size={16} /> Buscar
            </button>
          </div>
          <div className="small muted">La voz natural viene incluida en la app y funciona sin internet. Las voces de Windows son opcionales.</div>
        </div>
        <div className="field">
          <label>Velocidad: {settings.rate.toFixed(2)}×</label>
          <input type="range" min={0.5} max={1.4} step={0.05} value={settings.rate} onChange={(e) => update({ rate: Number(e.target.value) })} />
        </div>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 600 }}>Pronunciación escrita</div>
            <div className="small muted">
              Debajo de cada palabra ves cómo suena. Fácil: escrita para hispanohablantes, la vocal con acento es la más fuerte. IPA: el alfabeto fonético de los diccionarios.
            </div>
            <div className="pron-sample">
              {fr ? (
                <>
                  bonjour <Pron text="bonjour" /> · la rue <Pron text="la rue" />
                </>
              ) : (
                <>
                  I'm fine <Pron text="I'm fine" /> · kitchen <Pron text="kitchen" />
                </>
              )}
            </div>
          </div>
          <div className="segmented" role="radiogroup" aria-label="Pronunciación escrita">
            {(
              [
                ['es', 'Fácil'],
                ['ipa', 'IPA'],
                ['off', 'Ocultar'],
              ] as const
            ).map(([v, label]) => (
              <button
                key={v}
                role="radio"
                aria-checked={(settings.pronunciation ?? 'es') === v}
                className={(settings.pronunciation ?? 'es') === v ? 'on' : ''}
                onClick={() => update({ pronunciation: v })}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <button className="btn" onClick={() => speak(EXTRA_SPOKEN[0], { voiceURI: settings.voiceURI, rate: settings.rate })}>
            <Play size={16} /> Probar voz
          </button>
        </div>
      </div>

      <div className="card stack" style={{ gap: 14 }}>
        <h2 style={{ margin: 0 }}>Tus datos</h2>
        <p className="muted small" style={{ margin: 0 }}>Tu progreso se guarda solo en este equipo. Puedes exportarlo para pasarlo a otra computadora.</p>
        <div className="row" style={{ flexWrap: 'wrap' }}>
          <button className="btn" onClick={exportData}><Download size={16} /> Exportar progreso</button>
          <button className="btn" onClick={() => fileRef.current?.click()}><Upload size={16} /> Importar progreso</button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                const ok = importData(JSON.parse(await f.text()));
                setMsg(ok ? 'Progreso importado.' : 'Ese archivo no es un progreso válido.');
              } catch {
                setMsg('No se pudo leer el archivo.');
              }
              e.target.value = '';
            }}
          />
          <button
            className="btn btn-danger"
            onClick={() => {
              if (confirm('¿Seguro que quieres borrar todo tu progreso? No se puede deshacer.')) {
                reset();
                setMsg('Progreso borrado.');
              }
            }}
          >
            <Trash2 size={16} /> Borrar progreso
          </button>
        </div>
        {msg && <div className="small" style={{ color: 'var(--accent-2)' }}>{msg}</div>}
      </div>
    </div>
  );
}
