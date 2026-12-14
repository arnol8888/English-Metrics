import type { RefObject } from 'react';
import { useLang } from '../lib/course';

const LETTERS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ï', 'ô', 'œ', 'ë', 'É'];

/**
 * Buttons for the French letters a Spanish keyboard doesn't have. A click puts the letter where
 * the cursor is, without taking the focus away from the box. Shown only in the French course.
 */
export default function AccentBar({ input, value, onChange, disabled }: { input: RefObject<HTMLInputElement | null>; value: string; onChange: (v: string) => void; disabled?: boolean }) {
  const lang = useLang();
  if (lang !== 'fr' || disabled) return null;
  const put = (ch: string) => {
    const el = input.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    onChange(value.slice(0, start) + ch + value.slice(end));
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(start + ch.length, start + ch.length);
    });
  };
  return (
    <div className="accent-bar" role="group" aria-label="Letras francesas">
      {LETTERS.map((ch, i) => (
        <button
          key={ch}
          type="button"
          className="accent-key"
          style={{ animationDelay: `${i * 25}ms` }}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => put(ch)}
          title={`Escribir ${ch}`}
        >
          {ch}
        </button>
      ))}
    </div>
  );
}
