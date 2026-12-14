import type { Unit } from '../../types';
import { heure } from './heure';
import { part1 } from './part1';
import { part2 } from './part2';
import { part3 } from './part3';

const base: Unit[] = [...part1, ...part2, ...part3];
const at = base.findIndex((u) => u.id === 'fr-a1-nombres') + 1;

export const units: Unit[] = [...base.slice(0, at), heure, ...base.slice(at)];
