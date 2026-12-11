import { useEffect, useRef, useState } from 'react';
import { Download, Play, Trash2, Upload } from 'lucide-react';
import { loadVoices, speak } from '../lib/speech';
import { useProgress } from '../store/progress';

export default function SettingsPage() {
  const settings = useProgress((s) => s.settings);
  const update = useProgress((s) => s.updateSettings);
  const reset = useProgress((s) => s.reset);
  const importData = useProgress((s) => s.importData);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [msg, setMsg] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadVoices().then(setVoices);
  }, []);

  const exportData = () => {
    const { units, levelExams, history, xp, activity, streak, cards, lastUnit, placement, settings: st } = useProgress.getState();
    const blob = new Blob([JSON.stringify({ app: 'english-metrics', version: 1, units, levelExams, history, xp, activity, streak, cards, lastUnit, placement, settings: st }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `english-metrics-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="page page-narrow fade-in">
      <h1>Ajustes</h1>
      <p className="subtitle">Personaliza la app a tu manera.</p>

      <div className="card stack mb" style={{ gap: 18 }}>
        <h2 style={{ margin: 0 }}>Perfil</h2>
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
      </div>

      <div className="card stack mb" style={{ gap: 18 }}>
        <h2 style={{ margin: 0 }}>Voz y pronunciación</h2>
        <div className="field">
          <label>Voz en inglés</label>
          <select className="select" value={settings.voiceURI ?? ''} onChange={(e) => update({ voiceURI: e.target.value || undefined })}>
            <option value="">Automática</option>
            {voices.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>
            ))}
          </select>
          {!voices.length && <div className="small muted">No se encontraron voces en inglés. En Windows puedes añadirlas en Configuración › Hora e idioma › Voz.</div>}
        </div>
        <div className="field">
          <label>Velocidad: {settings.rate.toFixed(2)}×</label>
          <input type="range" min={0.5} max={1.4} step={0.05} value={settings.rate} onChange={(e) => update({ rate: Number(e.target.value) })} />
        </div>
        <div>
          <button className="btn" onClick={() => speak('Hello! Welcome to English Metrics. Let’s learn English together.', { voiceURI: settings.voiceURI, rate: settings.rate })}>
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
