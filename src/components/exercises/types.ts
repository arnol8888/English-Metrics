import type { Credit } from '../../lib/grading';

export interface ExerciseProps<E> {
  ex: E;
  seed: number;
  /** After the answer is submitted: lock the inputs. */
  locked: boolean;
  /** Show right/wrong colours (practice mode). */
  reveal: boolean;
  checkLabel: string;
  /** credit: 1 correct, 0.5 small spelling slip, 0 wrong. */
  onSubmit: (credit: Credit, given: string) => void;
}
