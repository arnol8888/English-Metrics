import type { Exercise } from '../content/types';

/**
 * Hints Blu gives when a learner takes a while on an exercise.
 * Level 1 is a nudge, level 2 gives away a little more. Neither gives the whole answer.
 */
export const HINT_DELAYS = [20_000, 40_000];

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean);
const clean = (w: string) => w.replace(/[.,!?;:]+$/, '');
const n = (k: number, one: string, many: string) => `${k} ${k === 1 ? one : many}`;

function wordHint(answer: string, level: 1 | 2): string {
  const ws = words(answer);
  if (ws.length > 1) {
    return level === 1
      ? `Son ${n(ws.length, 'palabra', 'palabras')} y la primera empieza con «${ws[0][0]}».`
      : `Empieza así: «${ws[0]}${ws.length > 2 ? ` ${ws[1][0]}…` : ' …'}».`;
  }
  const w = clean(ws[0] ?? '');
  if (level === 1) return `Es una palabra de ${n(w.length, 'letra', 'letras')} que empieza con «${w[0]}».`;
  const show = Math.max(1, Math.floor(w.length / 2));
  return `Mira: «${w.slice(0, show)}${'_'.repeat(w.length - show)}».`;
}

export function hintFor(ex: Exercise, level: 1 | 2): string {
  switch (ex.type) {
    case 'fill':
      return wordHint(ex.answers[0], level);
    case 'listen': {
      const ws = words(ex.text);
      return level === 1
        ? `Son ${n(ws.length, 'palabra', 'palabras')}. Toca la tortuga para oírlo despacio.`
        : `Empieza así: «${ws.slice(0, Math.min(2, Math.max(1, ws.length - 1))).join(' ')} …».`;
    }
    case 'order': {
      const ws = words(ex.sentence);
      return level === 1 ? `La frase empieza con «${clean(ws[0])}».` : `Empieza así: «${ws.slice(0, Math.min(3, ws.length - 1)).join(' ')} …».`;
    }
    case 'mc': {
      const right = ex.options[0];
      if (level === 1) return 'Descarta primero las opciones que seguro no son. Lee la frase completa con cada una.';
      const sharesStart = ex.options.slice(1).some((o) => o[0]?.toLowerCase() === right[0]?.toLowerCase());
      return sharesStart ? `La respuesta tiene ${n(words(right).length, 'palabra', 'palabras')}.` : `La respuesta empieza con «${right[0]}».`;
    }
    case 'match': {
      const [l, r] = ex.pairs[0];
      return level === 1 ? 'Empieza por las parejas que tengas más claras y deja las difíciles al final.' : `Una ayuda: «${l}» va con «${r}».`;
    }
  }
}
