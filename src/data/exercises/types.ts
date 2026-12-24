export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface ExerciseExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface ExerciseTest {
  /** Short human-readable description of what this test checks. */
  name: string;
  /**
   * A JavaScript expression evaluated with the exercise function in scope.
   * It may use await and may be an IIFE for multi-step scenarios, e.g.
   * "(() => { const c = createCounter(); return [c(), c()]; })()".
   * The evaluated result is deep-compared with `expected`.
   */
  code: string;
  /** A JavaScript expression for the expected result. */
  expected: string;
}

export interface Exercise {
  number: number;
  slug: string;
  /** The exact function (or class) name the learner must define. */
  functionName: string;
  difficulty: Difficulty;
  topics: string[];
  /** One or two sentences describing the task. */
  prompt: string;
  /** Precise input/output contract, including edge-case behaviour. */
  contract: string;
  examples: ExerciseExample[];
  starterCode: string;
  tests: ExerciseTest[];
  /** Progressive hints: first a nudge, last one close to the approach. */
  hints: string[];
  /** Reference solution code defining `functionName`. */
  solution: string;
  explanation: {
    keyIdea: string;
    commonPitfall: string;
  };
}
