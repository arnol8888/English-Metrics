import type { Unit } from '../types';
import { insertAfter } from '../insert';
import { alphabet } from './alphabet';
import { part1 } from './part1';
import { part2 } from './part2';
import { part3 } from './part3';
import { part4 } from './part4';
import { part5 } from './part5';
import { part6 } from './part6';

// The alphabet comes first: every later topic asks the learner to read, write and spell.
export const units: Unit[] = [alphabet, ...insertAfter(insertAfter([...part1, ...part2, ...part3, ...part4], part5), part6)];
