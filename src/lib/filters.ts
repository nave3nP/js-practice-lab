import type { Difficulty } from "@/data/exercises";

export type DifficultyFilter = "All" | Difficulty;

/**
 * Fired on window when the sidebar (or the catalogue toolbar) changes the
 * difficulty filter, so both stay in sync without lifting catalogue state
 * into the app shell. Detail is the new DifficultyFilter.
 */
export const DIFFICULTY_FILTER_EVENT = "js-practice-difficulty-filter";

export function setDifficultyFilter(filter: DifficultyFilter): void {
  window.dispatchEvent(
    new CustomEvent<DifficultyFilter>(DIFFICULTY_FILTER_EVENT, {
      detail: filter,
    }),
  );
}
