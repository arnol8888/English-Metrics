import type { Unit } from '../../types';
import { alphabet } from './alphabet';
import { part1 } from './part1';
import { part2 } from './part2';
import { part3 } from './part3';

// The alphabet comes first: every later topic asks the learner to read, write and spell.
export const units: Unit[] = [alphabet, ...part1, ...part2, ...part3];
