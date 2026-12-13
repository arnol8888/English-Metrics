import { sfx } from '../lib/sfx';
import { useEffect, useMemo, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { speak } from '../lib/speech';
import { shuffle } from '../lib/random';
import { useProgress } from '../store/progress';
import Pron from './Pron';
import { SpeakButton } from './ui';

export interface Card {
  key: string;
  en: string;
  es: string;
  ex?: string;
  tag?: string;
}

/** Flip cards: see the English word, guess the meaning, then mark it. Uses a Leitner box per word. */
export default function Flashcards({ cards, onDone }: { cards: Card[]; onDone?: () => void }) {
  const deck = useMemo(() => shuffle(cards), [cards]);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const review = useProgress((s) => s.reviewCard);
  const settings = useProgress((s) => s.settings);
  const card = deck[i];

  useEffect(() => {
    if (card && !flipped) speak(card.en, { voiceURI: settings.voiceURI, rate: settings.rate });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  const answer = (ok: boolean) => {
    review(card.key, ok);
    if (ok) setKnown((k) => k + 1);
    setFlipped(false);
    setI((n) => n + 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!card) return;
      if (e.key === ' ') {
        e.preventDefault();
        sfx('flip');
        setFlipped((f) => !f);
      } else if (flipped && (e.key === 'ArrowRight' || e.key === '2')) answer(true);
      else if (flipped && (e.key === 'ArrowLeft' || e.key === '1')) answer(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!deck.length) return <div className="empty">No hay tarjetas para repasar ahora mismo.</div>;

  if (!card) {
    return (
      <div className="card result-hero pop">
        <div className="result-score grad-text">
          {known}/{deck.length}
        </div>
        <p className="muted">palabras que ya conocías</p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <button className="btn" onClick={() => { setI(0); setKnown(0); }}>
            <RotateCcw size={16} /> Repasar otra vez
          </button>
          {onDone && (
            <button className="btn btn-primary" onClick={onDone}>
              Terminar
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="stack" style={{ alignItems: 'center' }}>
      <div className="muted small">
        Tarjeta {i + 1} de {deck.length} · <span className="kbd">Espacio</span> para voltear
      </div>
      <div className={`flashcard${flipped ? ' flipped' : ''}`} onClick={() => (sfx('flip'), setFlipped((f) => !f))}>
        <div className="flashcard-inner">
          <div className="flashcard-face">
            {card.tag && <span className="badge">{card.tag}</span>}
            <div className="flashcard-word">{card.en}</div>
            <Pron text={card.en} className="pron-lg" />
            <SpeakButton text={card.en} />
            <div className="muted small">¿Qué significa? Haz clic para ver la respuesta</div>
          </div>
          <div className="flashcard-face flashcard-back">
            <div className="flashcard-word">{card.es}</div>
            <div className="muted">{card.en}</div>
            {card.ex && <div style={{ fontStyle: 'italic', color: 'var(--text-2)' }}>“{card.ex}”</div>}
          </div>
        </div>
      </div>
      <div className="row" style={{ visibility: flipped ? 'visible' : 'hidden' }}>
        <button className="btn btn-danger" onClick={() => answer(false)}>
          <X size={16} /> No la sabía
        </button>
        <button className="btn btn-success" onClick={() => answer(true)}>
          <Check size={16} /> La sabía
        </button>
      </div>
    </div>
  );
}
