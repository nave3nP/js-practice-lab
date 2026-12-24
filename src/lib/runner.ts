import type { ExerciseTest } from "@/data/exercises/types";
import type { TestResult } from "./evaluate";

export interface RunOutcome {
  results: TestResult[];
  logs: string[];
  timedOut: boolean;
  fatalError?: string;
}

export const TEST_TIMEOUT_MS = 4000;

// Plain-JS worker source (kept dependency-free so it can run from a Blob URL,
// offline, with no extra build configuration). It mirrors evaluate.ts:
// learner code runs here, never on the page, and the main thread terminates
// the worker if it exceeds the timeout (e.g. an infinite loop).
const WORKER_SOURCE = `
self.onunhandledrejection = function (event) { event.preventDefault(); };

function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b) return false;
  if (a === null || b === null) return false;
  if (typeof a !== "object") return false;
  if (a instanceof Date || b instanceof Date) {
    return a instanceof Date && b instanceof Date && a.getTime() === b.getTime();
  }
  if (a instanceof RegExp || b instanceof RegExp) {
    return a instanceof RegExp && b instanceof RegExp && a.source === b.source && a.flags === b.flags;
  }
  if (a instanceof Map || b instanceof Map) {
    if (!(a instanceof Map) || !(b instanceof Map)) return false;
    if (a.size !== b.size) return false;
    var aEntries = Array.from(a.entries());
    var bEntries = Array.from(b.entries());
    return aEntries.every(function (entry, i) {
      return deepEqual(entry[0], bEntries[i][0]) && deepEqual(entry[1], bEntries[i][1]);
    });
  }
  if (a instanceof Set || b instanceof Set) {
    if (!(a instanceof Set) || !(b instanceof Set)) return false;
    if (a.size !== b.size) return false;
    var aValues = Array.from(a.values());
    var bValues = Array.from(b.values());
    return aValues.every(function (value, i) { return deepEqual(value, bValues[i]); });
  }
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) return false;
    if (a.length !== b.length) return false;
    var aKeys = Object.keys(a);
    var bKeys = Object.keys(b);
    if (aKeys.length !== bKeys.length) return false;
    return aKeys.every(function (key) {
      return Object.prototype.hasOwnProperty.call(b, key) && deepEqual(a[key], b[key]);
    });
  }
  var aObjKeys = Object.keys(a);
  var bObjKeys = Object.keys(b);
  if (aObjKeys.length !== bObjKeys.length) return false;
  return aObjKeys.every(function (key) {
    return Object.prototype.hasOwnProperty.call(b, key) && deepEqual(a[key], b[key]);
  });
}

function replacer(key, value) {
  if (value === undefined) return "__undefined__";
  if (typeof value === "number" && Number.isNaN(value)) return "__NaN__";
  if (value === Infinity) return "__Infinity__";
  if (value === -Infinity) return "__-Infinity__";
  if (typeof value === "bigint") return String(value) + "n";
  if (typeof value === "function") return "[Function " + (value.name || "anonymous") + "]";
  return value;
}

function formatValue(value) {
  if (value === undefined) return "undefined";
  if (typeof value === "number" && Number.isNaN(value)) return "NaN";
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "bigint") return String(value) + "n";
  if (typeof value === "function") return "[Function " + (value.name || "anonymous") + "]";
  if (value instanceof Date) return "Date(" + value.toISOString() + ")";
  if (value instanceof RegExp) return String(value);
  if (value instanceof Error) return value.name + ": " + value.message;
  if (value instanceof Map) return "Map(" + JSON.stringify(Array.from(value.entries()), replacer) + ")";
  if (value instanceof Set) return "Set(" + JSON.stringify(Array.from(value.values()), replacer) + ")";
  try {
    var json = JSON.stringify(value, replacer);
    return json === undefined ? String(value) : json;
  } catch (e) {
    return String(value);
  }
}

function errorMessage(error) {
  if (error instanceof Error) return error.name + ": " + error.message;
  return formatValue(error);
}

self.onmessage = async function (event) {
  var data = event.data;
  var code = data.code;
  var functionName = data.functionName;
  var tests = data.tests;
  var logs = [];
  function capture(level) {
    return function () {
      var args = Array.prototype.slice.call(arguments);
      logs.push(level + ": " + args.map(function (arg) { return typeof arg === "string" ? arg : formatValue(arg); }).join(" "));
    };
  }
  var fakeConsole = {
    log: capture("log"),
    info: capture("info"),
    warn: capture("warn"),
    error: capture("error"),
    debug: capture("debug")
  };

  var fn;
  try {
    var factory = new Function(
      "console",
      code + "\\n;return typeof " + functionName + " !== \\"undefined\\" ? " + functionName + " : undefined;"
    );
    fn = factory(fakeConsole);
    if (typeof fn !== "function") {
      throw new Error("Expected your code to define a function named " + functionName + ".");
    }
  } catch (error) {
    self.postMessage({ results: [], logs: logs, fatalError: errorMessage(error) });
    return;
  }

  var results = [];
  for (var i = 0; i < tests.length; i++) {
    var test = tests[i];
    try {
      var runCode = new Function(
        functionName,
        "console",
        "return (async () => { return (" + test.code + "); })();"
      );
      var received = await runCode(fn, fakeConsole);
      var runExpected = new Function(
        functionName,
        "console",
        "return (async () => { return (" + test.expected + "); })();"
      );
      var expected = await runExpected(fn, fakeConsole);
      results.push({
        name: test.name,
        passed: deepEqual(received, expected),
        expected: formatValue(expected),
        received: formatValue(received)
      });
    } catch (error) {
      results.push({
        name: test.name,
        passed: false,
        expected: test.expected,
        received: "—",
        error: errorMessage(error)
      });
    }
  }

  self.postMessage({ results: results, logs: logs });
};
`;

export function runTestsInWorker(
  code: string,
  functionName: string,
  tests: ExerciseTest[],
): Promise<RunOutcome> {
  return new Promise((resolve) => {
    let worker: Worker;
    let url: string;
    try {
      url = URL.createObjectURL(
        new Blob([WORKER_SOURCE], { type: "text/javascript" }),
      );
      worker = new Worker(url);
    } catch {
      resolve({
        results: [],
        logs: [],
        timedOut: false,
        fatalError:
          "Your browser could not start the test runner (Web Worker unavailable).",
      });
      return;
    }

    const finish = (outcome: RunOutcome) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(outcome);
    };

    const timer = setTimeout(() => {
      finish({
        results: [],
        logs: [],
        timedOut: true,
        fatalError: `Tests timed out after ${TEST_TIMEOUT_MS / 1000} seconds. Check for an infinite loop or a promise that never resolves.`,
      });
    }, TEST_TIMEOUT_MS);

    worker.onmessage = (
      event: MessageEvent<{
        results: TestResult[];
        logs: string[];
        fatalError?: string;
      }>,
    ) => {
      finish({
        results: event.data.results,
        logs: event.data.logs,
        timedOut: false,
        fatalError: event.data.fatalError,
      });
    };

    worker.onerror = (event) => {
      finish({
        results: [],
        logs: [],
        timedOut: false,
        fatalError: event.message || "The test runner crashed.",
      });
    };

    worker.postMessage({ code, functionName, tests });
  });
}
