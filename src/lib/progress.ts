export interface ExerciseProgress {
  code: string;
  solved: boolean;
  attempts: number;
  updatedAt: string;
}

export type ProgressMap = Record<string, ExerciseProgress>;

export const PROGRESS_STORAGE_KEY = "js-practice-progress-v1";

/** Fired on window whenever progress changes in this tab. */
export const PROGRESS_CHANGED_EVENT = "js-practice-progress-changed";

function notifyProgressChanged(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PROGRESS_CHANGED_EVENT));
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitiseProgress(value: unknown): ProgressMap {
  if (!isRecord(value)) return {};
  const result: ProgressMap = {};
  for (const [slug, entry] of Object.entries(value)) {
    if (!isRecord(entry)) continue;
    result[slug] = {
      code: typeof entry.code === "string" ? entry.code : "",
      solved: entry.solved === true,
      attempts:
        typeof entry.attempts === "number" && Number.isFinite(entry.attempts)
          ? Math.max(0, Math.floor(entry.attempts))
          : 0,
      updatedAt:
        typeof entry.updatedAt === "string"
          ? entry.updatedAt
          : new Date(0).toISOString(),
    };
  }
  return result;
}

export function loadProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    return sanitiseProgress(JSON.parse(raw));
  } catch {
    return {};
  }
}

export function saveProgress(progress: ProgressMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    notifyProgressChanged();
  } catch {
    // Storage full or unavailable (private mode): practice still works,
    // progress simply will not persist.
  }
}

export function updateExerciseProgress(
  slug: string,
  patch: Partial<ExerciseProgress>,
): ProgressMap {
  const progress = loadProgress();
  const existing = progress[slug];
  progress[slug] = {
    code: patch.code ?? existing?.code ?? "",
    // Solved is sticky: once solved, later edits never un-solve it.
    solved: (existing?.solved ?? false) || (patch.solved ?? false),
    attempts: patch.attempts ?? existing?.attempts ?? 0,
    updatedAt: new Date().toISOString(),
  };
  saveProgress(progress);
  return progress;
}

export function clearProgress(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
    notifyProgressChanged();
  } catch {
    // Ignore unavailable storage.
  }
}

export function exportProgressJson(progress: ProgressMap): string {
  return JSON.stringify(
    {
      app: "javascript-practice-exercises",
      version: 1,
      exportedAt: new Date().toISOString(),
      progress,
    },
    null,
    2,
  );
}

export function parseImportedProgress(text: string): ProgressMap {
  const parsed: unknown = JSON.parse(text);
  if (isRecord(parsed) && "progress" in parsed) {
    return sanitiseProgress(parsed.progress);
  }
  // Also accept a bare progress map.
  return sanitiseProgress(parsed);
}

/** Download the current progress as a JSON file. */
export function downloadProgress(progress: ProgressMap): void {
  const blob = new Blob([exportProgressJson(progress)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "js-practice-progress.json";
  anchor.click();
  URL.revokeObjectURL(url);
}

/** Import progress from a JSON file. Returns the record count. */
export async function importProgressFile(file: File): Promise<number> {
  const imported = parseImportedProgress(await file.text());
  saveProgress(imported);
  return Object.keys(imported).length;
}
