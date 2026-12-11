import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, X } from 'lucide-react';
import { onNoEnglishVoice } from '../lib/speech';

/** Steps to add an English voice in Windows. Shown when the computer has none. */
export function NoEnglishVoiceHelp({ compact = false }: { compact?: boolean }) {
  return (
    <div className="tip voice-help" role="alert">
      <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
      <div>
        <strong>Tu Windows no tiene una voz en inglés instalada.</strong> Sin ella, el audio sonaría con acento español, así que no se
        reproduce.
        {!compact && (
          <ol style={{ margin: '8px 0 4px', paddingLeft: 20 }}>
            <li>Abre <b>Configuración de Windows › Hora e idioma › Voz</b>.</li>
            <li>En <b>Administrar voces</b>, pulsa <b>Agregar voces</b>.</li>
            <li>Elige <b>English (United States)</b> y pulsa <b>Agregar</b>.</li>
            <li>Cierra y vuelve a abrir English Metrics.</li>
          </ol>
        )}
        {compact && (
          <>
            {' '}
            <Link to="/settings">Ver cómo instalarla</Link>
          </>
        )}
      </div>
    </div>
  );
}

/** Floating message that appears when the app tried to speak but found no English voice. */
export function NoEnglishVoiceToast() {
  const [open, setOpen] = useState(false);
  useEffect(() => onNoEnglishVoice(() => setOpen(true)), []);
  if (!open) return null;
  return (
    <div className="voice-toast fade-in">
      <NoEnglishVoiceHelp compact />
      <button className="icon-btn" title="Cerrar" onClick={() => setOpen(false)}>
        <X size={16} />
      </button>
    </div>
  );
}
