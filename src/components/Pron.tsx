import { AudioLines } from 'lucide-react';
import { usePronunciation } from '../lib/pronunciation';
import { useFrenchPronunciation } from '../lib/frenchPron';
import { useLang } from '../lib/course';
import { useProgress } from '../store/progress';

const HELP_ES = 'Cómo suena, escrito para hispanohablantes. La vocal con acento es la que suena más fuerte. La z va con la lengua entre los dientes y la j es una h suave.';
const HELP_IPA = 'Alfabeto fonético internacional (inglés americano).';
export const HELP_FR =
  'Cómo suena, escrito para hispanohablantes. ã, õ, ẽ: vocal por la nariz, sin decir la n. ü: di "i" con los labios de "u". ö: di "e" con los labios redondos. r: en la garganta. sh como en "show"; zh es una sh con voz. z zumba como una abeja.';
const HELP_IPA_FR = 'Alfabeto fonético internacional (francés de Francia).';

/** The written pronunciation of a word or sentence of the course, in the style chosen in Settings. */
export default function Pron({ text, className = '' }: { text: string; className?: string }) {
  const lang = useLang();
  return lang === 'fr' ? <FrenchPron text={text} className={className} /> : <EnglishPron text={text} className={className} />;
}

function EnglishPron({ text, className }: { text: string; className: string }) {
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

function FrenchPron({ text, className }: { text: string; className: string }) {
  const style = useProgress((s) => s.settings.pronunciation ?? 'es');
  const p = useFrenchPronunciation(text, style === 'ipa' ? 'ipa' : 'es', style !== 'off');
  if (!p) return null;
  return (
    <span className={`pron pron-${style} ${className}`} title={style === 'ipa' ? HELP_IPA_FR : HELP_FR}>
      <AudioLines size={12} aria-hidden />
      {style === 'ipa' ? `/${p}/` : p}
    </span>
  );
}
