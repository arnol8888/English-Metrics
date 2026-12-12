import { AudioLines } from 'lucide-react';
import { usePronunciation } from '../lib/pronunciation';
import { useProgress } from '../store/progress';

const HELP_ES = 'Cómo suena, escrito para hispanohablantes. La vocal con acento es la que suena más fuerte. La z va con la lengua entre los dientes y la j es una h suave.';
const HELP_IPA = 'Alfabeto fonético internacional (inglés americano).';

/** The written pronunciation of an English word or sentence, in the style chosen in Settings. */
export default function Pron({ text, className = '' }: { text: string; className?: string }) {
  const style = useProgress((s) => s.settings.pronunciation ?? 'es');
  const p = usePronunciation(text, style === 'ipa' ? 'ipa' : 'es', style !== 'off');
  if (!p) return null;
  return (
    <span className={`pron pron-${style} ${className}`} title={style === 'ipa' ? HELP_IPA : HELP_ES}>
      <AudioLines size={12} aria-hidden />
      {style === 'ipa' ? `/${p}/` : p}
    </span>
  );
}
