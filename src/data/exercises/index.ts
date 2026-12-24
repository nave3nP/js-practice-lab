import { exercises001To025 } from "./exercises-001-025";
import { exercises026To050 } from "./exercises-026-050";
import { exercises051To075 } from "./exercises-051-075";
import { exercises076To100 } from "./exercises-076-100";
import type { Difficulty, Exercise } from "./types";

export type { Difficulty, Exercise, ExerciseExample, ExerciseTest } from "./types";

export const exercises: Exercise[] = [
  ...exercises001To025,
  ...exercises026To050,
  ...exercises051To075,
  ...exercises076To100,
].sort((a, b) => a.number - b.number);

export const difficulties: Difficulty[] = [
  "Beginner",
  "Intermediate",
  "Advanced",
];

export const allTopics: string[] = [
  ...new Set(exercises.flatMap((exercise) => exercise.topics)),
].sort((a, b) => a.localeCompare(b));

export function getExerciseBySlug(slug: string): Exercise | undefined {
  return exercises.find((exercise) => exercise.slug === slug);
}

export interface ExerciseSummary {
  number: number;
  slug: string;
  functionName: string;
  difficulty: Difficulty;
  topics: string[];
}

export function toSummary(exercise: Exercise): ExerciseSummary {
  return {
    number: exercise.number,
    slug: exercise.slug,
    functionName: exercise.functionName,
    difficulty: exercise.difficulty,
    topics: exercise.topics,
  };
}
