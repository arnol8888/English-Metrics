import type { Unit } from '../../types';
import { alphabet } from './alphabet';
import { heure } from './heure';
import { part1 } from './part1';
import { part2 } from './part2';
import { part3 } from './part3';

// The alphabet comes first: every later topic asks the learner to read, write and spell.
const base: Unit[] = [alphabet, ...part1, ...part2, ...part3];
const at = base.findIndex((u) => u.id === 'fr-a1-nombres') + 1;
export const units: Unit[] = [...base.slice(0, at), heure, ...base.slice(at)];
