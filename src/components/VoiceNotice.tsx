import { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { getSpeechLanguage, onNoEnglishVoice } from '../lib/speech';

/** Shown when a sentence has no English audio. It is never read with a Spanish voice. */
export function NoEnglishVoiceHelp() {
  return (
    <div className="tip voice-help" role="alert">
      <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
      <div>
        <strong>No hay audio en {getSpeechLanguage() === 'fr' ? 'francés' : 'inglés'} para esta frase.</strong> Para no enseñarte una
        pronunciación incorrecta, no se lee con una voz en español.
      </div>
    </div>
  );
}

/** Floating message that appears when the app tried to speak but found no English audio. */
export function NoEnglishVoiceToast() {
  const [open, setOpen] = useState(false);
  useEffect(() => onNoEnglishVoice(() => setOpen(true)), []);
  if (!open) return null;
  return (
    <div className="voice-toast fade-in">
      <NoEnglishVoiceHelp />
      <button className="icon-btn" title="Cerrar" onClick={() => setOpen(false)}>
        <X size={16} />
      </button>
    </div>
  );
}
