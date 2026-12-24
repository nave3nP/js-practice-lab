"use client";

import { useSyncExternalStore } from "react";
import {
  loadProgress,
  PROGRESS_CHANGED_EVENT,
  PROGRESS_STORAGE_KEY,
  type ProgressMap,
} from "./progress";

const EMPTY_PROGRESS: ProgressMap = {};

let cachedRaw: string | null = null;
let cachedProgress: ProgressMap = EMPTY_PROGRESS;

function getSnapshot(): ProgressMap {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
  } catch {
    raw = null;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedProgress = loadProgress();
  }
  return cachedProgress;
}

function getServerSnapshot(): ProgressMap {
  return EMPTY_PROGRESS;
}

function subscribe(onStoreChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === PROGRESS_STORAGE_KEY) onStoreChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(PROGRESS_CHANGED_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(PROGRESS_CHANGED_EVENT, onStoreChange);
  };
}

/**
 * Progress from localStorage as an external store: correct during SSR
 * (empty), hydrated from storage on the client, and kept in sync across
 * tabs via the storage event.
 */
export function useProgress(): ProgressMap {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
