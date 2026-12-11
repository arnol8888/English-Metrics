export interface ExerciseProps<E> {
  ex: E;
  seed: number;
  /** After the answer is submitted: lock the inputs. */
  locked: boolean;
  /** Show right/wrong colours (practice mode). */
  reveal: boolean;
  checkLabel: string;
  onSubmit: (correct: boolean, given: string) => void;
}
