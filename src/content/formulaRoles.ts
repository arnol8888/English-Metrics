/** The kinds of block a grammar formula is made of, with the label shown under each block. */
export const ROLES = {
  suj: { label: 'sujeto', tone: 'blue' },
  verbo: { label: 'verbo', tone: 'rose' },
  be: { label: 'to be', tone: 'rose' },
  ing: { label: 'verbo + -ing', tone: 'rose' },
  part: { label: 'participio', tone: 'teal' },
  inf: { label: 'infinitivo', tone: 'rose' },
  aux: { label: 'auxiliar', tone: 'violet' },
  modal: { label: 'modal', tone: 'violet' },
  neg: { label: 'negación', tone: 'purple' },
  comp: { label: 'complemento', tone: 'amber' },
  obj: { label: 'objeto', tone: 'orange' },
  wh: { label: 'palabra interrogativa', tone: 'cyan' },
  adj: { label: 'adjetivo', tone: 'lime' },
  adv: { label: 'adverbio', tone: 'green' },
  time: { label: 'tiempo', tone: 'green' },
  conj: { label: 'conector', tone: 'slate' },
  prep: { label: 'preposición', tone: 'slate' },
  rel: { label: 'relativo', tone: 'cyan' },
  extra: { label: '', tone: 'slate' },
} as const;

export type RoleKey = keyof typeof ROLES;

export interface FormulaPart {
  text: string;
  role: RoleKey;
  /** The label under the block; the role's own label unless the formula gives another. */
  label: string;
}

export interface Formula {
  /** Afirmativa, Negativa, Interrogativa… */
  label: string;
  parts: FormulaPart[];
  /** The sentence the blocks spell, for the speaker button. */
  sentence: string;
}

/**
 * Reads a formula row written as `Label: I [suj] | don't [neg] | play [verbo] | football. [comp]`.
 * A block's label can be changed with `[role:label]`, as in `have [aux:have / has]`.
 */
export function parseFormula(row: string): Formula {
  const colon = row.indexOf(': ');
  if (colon < 0) throw new Error(`Formula without a label: ${row}`);
  const label = row.slice(0, colon).trim();
  const parts = row
    .slice(colon + 2)
    .split(' | ')
    .map((p) => {
      const m = p.trim().match(/^(.+?)\s*\[([a-z]+)(?::([^\]]+))?\]$/);
      if (!m) throw new Error(`Bad formula block "${p}" in: ${row}`);
      const role = m[2] as RoleKey;
      if (!(role in ROLES)) throw new Error(`Unknown role "${m[2]}" in: ${row}`);
      return { text: m[1], role, label: m[3]?.trim() ?? ROLES[role].label };
    });
  return { label, parts, sentence: parts.map((p) => p.text).join(' ') };
}
