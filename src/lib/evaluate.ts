import type { ExerciseTest } from "@/data/exercises/types";

export interface TestResult {
  name: string;
  passed: boolean;
  expected: string;
  received: string;
  error?: string;
}

export interface EvaluationOutcome {
  results: TestResult[];
  logs: string[];
  fatalError?: string;
}

export function deepEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b) return false;
  if (a === null || b === null) return false;
  if (typeof a !== "object") return false;

  if (a instanceof Date || b instanceof Date) {
    return (
      a instanceof Date && b instanceof Date && a.getTime() === b.getTime()
    );
  }
  if (a instanceof RegExp || b instanceof RegExp) {
    return (
      a instanceof RegExp &&
      b instanceof RegExp &&
      a.source === b.source &&
      a.flags === b.flags
    );
  }
  if (a instanceof Map || b instanceof Map) {
    if (!(a instanceof Map) || !(b instanceof Map)) return false;
    if (a.size !== b.size) return false;
    const aEntries = [...a.entries()];
    const bEntries = [...b.entries()];
    return aEntries.every(
      ([key, value], index) =>
        deepEqual(key, bEntries[index][0]) &&
        deepEqual(value, bEntries[index][1]),
    );
  }
  if (a instanceof Set || b instanceof Set) {
    if (!(a instanceof Set) || !(b instanceof Set)) return false;
    if (a.size !== b.size) return false;
    const aValues = [...a.values()];
    const bValues = [...b.values()];
    return aValues.every((value, index) => deepEqual(value, bValues[index]));
  }
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) return false;
    if (a.length !== b.length) return false;
    // Compare own keys so sparse holes are distinguished from undefined.
    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);
    if (aKeys.length !== bKeys.length) return false;
    return aKeys.every(
      (key) =>
        Object.prototype.hasOwnProperty.call(b, key) &&
        deepEqual(
          (a as unknown as Record<string, unknown>)[key],
          (b as unknown as Record<string, unknown>)[key],
        ),
    );
  }

  const aRecord = a as Record<string, unknown>;
  const bRecord = b as Record<string, unknown>;
  const aKeys = Object.keys(aRecord);
  const bKeys = Object.keys(bRecord);
  if (aKeys.length !== bKeys.length) return false;
  return aKeys.every(
    (key) =>
      Object.prototype.hasOwnProperty.call(bRecord, key) &&
      deepEqual(aRecord[key], bRecord[key]),
  );
}

export function formatValue(value: unknown): string {
  if (value === undefined) return "undefined";
  if (typeof value === "number" && Number.isNaN(value)) return "NaN";
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "bigint") return `${value}n`;
  if (typeof value === "function") {
    return `[Function ${value.name || "anonymous"}]`;
  }
  if (value instanceof Date) return `Date(${value.toISOString()})`;
  if (value instanceof RegExp) return String(value);
  if (value instanceof Error) return `${value.name}: ${value.message}`;
  if (value instanceof Map) {
    return `Map(${JSON.stringify([...value.entries()], replacer)})`;
  }
  if (value instanceof Set) {
    return `Set(${JSON.stringify([...value.values()], replacer)})`;
  }
  try {
    const json = JSON.stringify(value, replacer);
    return json === undefined ? String(value) : json;
  } catch {
    return String(value);
  }
}

function replacer(_key: string, value: unknown): unknown {
  if (value === undefined) return "__undefined__";
  if (typeof value === "number" && Number.isNaN(value)) return "__NaN__";
  if (value === Infinity) return "__Infinity__";
  if (value === -Infinity) return "__-Infinity__";
  if (typeof value === "bigint") return `${value}n`;
  if (typeof value === "function") return `[Function ${value.name || "anonymous"}]`;
  return value;
}

function errorMessage(error: unknown): string {
  if (error instanceof Error) return `${error.name}: ${error.message}`;
  return formatValue(error);
}

/**
 * Evaluates learner code plus test expressions in the current realm.
 * Used by the verification script in Node. In the browser the same logic
 * runs inside a sandboxed Web Worker (see runner.ts) so infinite loops
 * can be terminated and learner code cannot touch the page.
 */
export async function evaluateCode(
  code: string,
  functionName: string,
  tests: ExerciseTest[],
): Promise<EvaluationOutcome> {
  const logs: string[] = [];
  const capture =
    (level: string) =>
    (...args: unknown[]) => {
      logs.push(
        `${level}: ${args
          .map((arg) => (typeof arg === "string" ? arg : formatValue(arg)))
          .join(" ")}`,
      );
    };
  const fakeConsole = {
    log: capture("log"),
    info: capture("info"),
    warn: capture("warn"),
    error: capture("error"),
    debug: capture("debug"),
  };

  let fn: unknown;
  try {
    const factory = new Function(
      "console",
      `${code}\n;return typeof ${functionName} !== "undefined" ? ${functionName} : undefined;`,
    ) as (console: unknown) => unknown;
    fn = factory(fakeConsole);
    if (typeof fn !== "function") {
      throw new Error(
        `Expected your code to define a function named ${functionName}.`,
      );
    }
  } catch (error) {
    return { results: [], logs, fatalError: errorMessage(error) };
  }

  const results: TestResult[] = [];
  for (const test of tests) {
    try {
      const runCode = new Function(
        functionName,
        "console",
        `return (async () => { return (${test.code}); })();`,
      ) as (fn: unknown, console: unknown) => Promise<unknown>;
      const received = await runCode(fn, fakeConsole);
      const runExpected = new Function(
        functionName,
        "console",
        `return (async () => { return (${test.expected}); })();`,
      ) as (fn: unknown, console: unknown) => Promise<unknown>;
      const expected = await runExpected(fn, fakeConsole);
      results.push({
        name: test.name,
        passed: deepEqual(received, expected),
        expected: formatValue(expected),
        received: formatValue(received),
      });
    } catch (error) {
      results.push({
        name: test.name,
        passed: false,
        expected: test.expected,
        received: "—",
        error: errorMessage(error),
      });
    }
  }

  return { results, logs };
}
