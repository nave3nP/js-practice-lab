"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Exercise, ExerciseSummary } from "@/data/exercises";
import type { TestResult } from "@/lib/evaluate";
import {
  loadProgress,
  updateExerciseProgress,
} from "@/lib/progress";
import { runTestsInWorker } from "@/lib/runner";
import CodeEditor from "./CodeEditor";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CrossIcon,
} from "./icons";

interface ExerciseWorkspaceProps {
  exercise: Exercise;
  previous: ExerciseSummary | null;
  next: ExerciseSummary | null;
}

export default function ExerciseWorkspace({
  exercise,
  previous,
  next,
}: ExerciseWorkspaceProps) {
  const [code, setCode] = useState(exercise.starterCode);
  const [solved, setSolved] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [fatalError, setFatalError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  const [solutionShown, setSolutionShown] = useState(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const codeRef = useRef(code);
  useEffect(() => {
    codeRef.current = code;
  }, [code]);

  // Load saved code/progress for this exercise. This is a one-time sync
  // from localStorage (an external system) after hydration, so setting
  // state here is intentional.
  useEffect(() => {
    const entry = loadProgress()[exercise.slug];
    if (entry) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (entry.code) setCode(entry.code);
      setSolved(entry.solved);
      setAttempts(entry.attempts);
    }
  }, [exercise.slug]);

  // Flush any pending autosave on unmount.
  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
        updateExerciseProgress(exercise.slug, { code: codeRef.current });
      }
    };
  }, [exercise.slug]);

  const handleCodeChange = useCallback(
    (value: string) => {
      setCode(value);
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => {
        saveTimerRef.current = null;
        updateExerciseProgress(exercise.slug, { code: value });
      }, 400);
    },
    [exercise.slug],
  );

  const handleRunTests = useCallback(async () => {
    if (running) return;
    setRunning(true);
    setFatalError(null);
    try {
      const outcome = await runTestsInWorker(
        codeRef.current,
        exercise.functionName,
        exercise.tests,
      );
      setResults(outcome.results);
      setLogs(outcome.logs);
      setFatalError(outcome.fatalError ?? null);

      const allPassed =
        outcome.results.length === exercise.tests.length &&
        outcome.results.every((result) => result.passed);
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      if (allPassed) setSolved(true);
      updateExerciseProgress(exercise.slug, {
        code: codeRef.current,
        solved: allPassed,
        attempts: nextAttempts,
      });
    } finally {
      setRunning(false);
    }
  }, [running, attempts, exercise]);

  const handleResetCode = () => {
    if (
      window.confirm("Reset the editor to the starter code for this exercise?")
    ) {
      setCode(exercise.starterCode);
      setResults(null);
      setLogs([]);
      setFatalError(null);
      updateExerciseProgress(exercise.slug, {
        code: exercise.starterCode,
      });
    }
  };

  const passedCount = results?.filter((result) => result.passed).length ?? 0;
  const allPassed =
    results !== null &&
    results.length === exercise.tests.length &&
    passedCount === results.length;

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pt-5 pb-16 sm:px-6">
      <nav
        aria-label="Exercise navigation"
        className="flex items-center justify-between gap-3 text-[13px]"
      >
        <span className="flex min-w-0 items-center gap-1.5 text-muted">
          <Link href="/" className="shrink-0 hover:text-ink">
            Exercises
          </Link>
          <span aria-hidden="true" className="text-faint">/</span>
          <Link
            href={`/?difficulty=${exercise.difficulty}`}
            className="shrink-0 hover:text-ink"
          >
            {exercise.difficulty}
          </Link>
          <span aria-hidden="true" className="text-faint">/</span>
          <span className="truncate font-mono text-xs text-faint">
            JS-{String(exercise.number).padStart(3, "0")}
          </span>
        </span>
        <span className="flex min-w-0 items-center gap-2">
          {previous ? (
            <Link
              href={`/exercises/${previous.slug}`}
              className="inline-flex max-w-44 items-center gap-1.5 truncate rounded border border-hairline px-2.5 py-1 font-mono text-xs text-muted hover:border-[#3A3D44] hover:text-ink sm:max-w-none"
            >
              <ArrowLeftIcon className="h-3 w-3 shrink-0" />
              <span className="truncate">
                JS-{String(previous.number).padStart(3, "0")} {previous.functionName}
              </span>
            </Link>
          ) : null}
          {next ? (
            <Link
              href={`/exercises/${next.slug}`}
              className="inline-flex max-w-44 items-center gap-1.5 truncate rounded border border-hairline px-2.5 py-1 font-mono text-xs text-muted hover:border-[#3A3D44] hover:text-ink sm:max-w-none"
            >
              <span className="truncate">
                JS-{String(next.number).padStart(3, "0")} {next.functionName}
              </span>
              <ArrowRightIcon className="h-3 w-3 shrink-0" />
            </Link>
          ) : null}
        </span>
      </nav>

      <header className="mt-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h1 className="font-mono text-xl font-semibold tracking-tight break-all text-ink">
            {exercise.functionName}
          </h1>
          {solved ? (
            <span className="inline-flex items-center gap-1 text-[13px] font-medium text-success">
              <CheckIcon className="h-3.5 w-3.5" />
              Solved
            </span>
          ) : null}
          {attempts > 0 ? (
            <span className="text-[13px] text-faint">
              {attempts} test run{attempts === 1 ? "" : "s"}
            </span>
          ) : null}
          <span className="ml-auto hidden text-[13px] text-faint sm:block">
            {exercise.difficulty} · {exercise.topics.join(" · ")} ·{" "}
            {exercise.tests.length} tests
          </span>
        </div>
      </header>

      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <section
          aria-label="Exercise description"
          className="min-w-0 overflow-hidden rounded-lg border border-hairline bg-surface"
        >
          <h2 className="border-b border-hairline px-4 py-2 text-[11px] font-medium tracking-wider text-muted uppercase">
            Problem
          </h2>
          <div className="p-4">
            <p className="text-[15px] leading-relaxed text-[#D6D8DC]">
              {exercise.prompt}
            </p>
            <h3 className="mt-5 text-[11px] font-medium tracking-wider text-faint uppercase">
              Contract
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed whitespace-pre-line text-[#C9CCD1]">
              {exercise.contract}
            </p>

            <h3 className="mt-5 text-[11px] font-medium tracking-wider text-faint uppercase">
              Example{exercise.examples.length === 1 ? "" : "s"}
            </h3>
            <div className="mt-2 space-y-2">
              {exercise.examples.map((example, index) => (
                <div
                  key={index}
                  className="rounded border border-hairline bg-app p-3 font-mono text-[13px]"
                >
                  <p className="break-all text-[#C9CCD1]">
                    <span className="text-faint">Input: </span>
                    {example.input}
                  </p>
                  <p className="mt-1 break-all text-ink">
                    <span className="text-faint">Output: </span>
                    {example.output}
                  </p>
                  {example.explanation ? (
                    <p className="mt-2 font-sans text-[13px] text-muted">
                      {example.explanation}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>

            <h3 className="mt-6 text-[11px] font-medium tracking-wider text-faint uppercase">
              Hints
            </h3>
            {hintsShown === 0 ? (
              <p className="mt-1.5 text-sm text-muted">
                Reveal hints one at a time when you are stuck.
              </p>
            ) : (
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-[#C9CCD1]">
                {exercise.hints.slice(0, hintsShown).map((hint, index) => (
                  <li key={index} className="leading-relaxed">
                    {hint}
                  </li>
                ))}
              </ol>
            )}
            {hintsShown < exercise.hints.length ? (
              <button
                type="button"
                onClick={() => setHintsShown((count) => count + 1)}
                className="mt-3 rounded border border-[#2A2C31] px-3 py-1.5 text-[13px] text-[#D6D8DC] hover:border-accent/70 hover:text-accent-soft"
              >
                Show hint {hintsShown + 1} of {exercise.hints.length}
              </button>
            ) : null}

            <h3 className="mt-6 text-[11px] font-medium tracking-wider text-faint uppercase">
              Solution
            </h3>
            {solutionShown ? (
              <div className="mt-2 space-y-3">
                <pre className="overflow-x-auto rounded border border-hairline bg-app p-3.5 font-mono text-[13px] leading-relaxed text-ink">
                  {exercise.solution}
                </pre>
                <p className="text-sm leading-relaxed text-[#C9CCD1]">
                  <span className="font-semibold text-ink">
                    Key idea:{" "}
                  </span>
                  {exercise.explanation.keyIdea}
                </p>
                <p className="text-sm leading-relaxed text-[#C9CCD1]">
                  <span className="font-semibold text-ink">
                    Common pitfall:{" "}
                  </span>
                  {exercise.explanation.commonPitfall}
                </p>
                <button
                  type="button"
                  onClick={() => setSolutionShown(false)}
                  className="rounded border border-[#2A2C31] px-3 py-1.5 text-[13px] text-[#D6D8DC] hover:border-[#3A3D44]"
                >
                  Hide solution
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      "Reveal the reference solution? Try a hint first if you have not yet.",
                    )
                  ) {
                    setSolutionShown(true);
                  }
                }}
                className="mt-2 rounded border border-[#2A2C31] px-3 py-1.5 text-[13px] text-[#D6D8DC] hover:border-[#3A3D44]"
              >
                Reveal solution
              </button>
            )}
          </div>
        </section>

        <section
          aria-label="Code editor and tests"
          className="min-w-0 space-y-4"
          onKeyDown={(event) => {
            if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
              event.preventDefault();
              void handleRunTests();
            }
          }}
        >
          <div className="overflow-hidden rounded-lg border border-hairline bg-surface">
            <div className="flex items-center justify-between border-b border-hairline px-4 py-2">
              <h2 className="text-[11px] font-medium tracking-wider text-muted uppercase">
                Editor
              </h2>
              <span className="text-xs text-faint">
                Autosaves in this browser
              </span>
            </div>
            <CodeEditor
              value={code}
              onChange={handleCodeChange}
              ariaLabel={`Code editor for ${exercise.functionName}`}
            />
            <div className="flex flex-wrap items-center gap-2 border-t border-hairline px-3 py-2.5">
              <button
                type="button"
                onClick={() => void handleRunTests()}
                disabled={running}
                className="rounded bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-wait disabled:opacity-60"
              >
                {running ? "Running..." : "Run Tests"}
              </button>
              <button
                type="button"
                onClick={handleResetCode}
                className="rounded border border-[#2A2C31] px-3 py-2 text-[13px] text-[#D6D8DC] hover:border-[#3A3D44]"
              >
                Reset code
              </button>
              <span className="text-xs text-faint">
                Ctrl+Enter to run
              </span>
            </div>
          </div>

          <div aria-live="polite" className="space-y-4">
            {fatalError ? (
              <div className="overflow-hidden rounded-md border border-danger/40 bg-[#1A1114]">
                <h2 className="border-b border-danger/30 px-4 py-2 text-[11px] font-medium tracking-wider text-[#F08A8A] uppercase">
                  Test results
                </h2>
                <div className="p-4">
                  <p className="text-sm font-medium text-[#F5B5B5]">
                    Could not run your code
                  </p>
                  <p className="mt-1 font-mono text-[13px] break-all text-[#F5B5B5]/90">
                    {fatalError}
                  </p>
                </div>
              </div>
            ) : null}

            {results !== null && results.length > 0 ? (
              <div className="overflow-hidden rounded-lg border border-hairline bg-surface">
                <div className="flex items-center justify-between border-b border-hairline px-4 py-2">
                  <h2 className="text-[11px] font-medium tracking-wider text-muted uppercase">
                    Test results
                  </h2>
                  <span className="font-mono text-xs text-faint">
                    {passedCount}/{results.length} passed
                  </span>
                </div>
                <div className="p-4">
                  <p
                    className={`flex items-center gap-2 text-sm font-medium ${
                      allPassed ? "text-success" : "text-[#D6D8DC]"
                    }`}
                  >
                    {allPassed ? (
                      <CheckIcon className="h-4 w-4 shrink-0" />
                    ) : (
                      <CrossIcon className="h-4 w-4 shrink-0 text-danger" />
                    )}
                    {allPassed
                      ? `All ${results.length} tests passed`
                      : `${passedCount} of ${results.length} tests passed`}
                  </p>
                  {allPassed && next ? (
                    <Link
                      href={`/exercises/${next.slug}`}
                      className="mt-3 inline-flex items-center gap-1.5 rounded border border-accent/60 px-3 py-1.5 text-[13px] font-medium text-accent-soft hover:bg-accent/10"
                    >
                      Next: JS-{String(next.number).padStart(3, "0")} {next.functionName}
                      <ArrowRightIcon />
                    </Link>
                  ) : null}
                  <ul className="mt-3 divide-y divide-hairline rounded border border-hairline">
                    {results.map((result, index) => (
                      <li key={index} className="px-3 py-2.5">
                        <p className="flex items-start gap-2 text-sm">
                          {result.passed ? (
                            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                          ) : (
                            <CrossIcon className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
                          )}
                          <span className="text-[#D6D8DC]">{result.name}</span>
                          <span className="sr-only">
                            {result.passed ? "(passed)" : "(failed)"}
                          </span>
                        </p>
                        {!result.passed ? (
                          <div className="mt-2 ml-6 space-y-1 rounded bg-app p-2.5 font-mono text-xs break-all">
                            <p className="text-faint">
                              Expected:{" "}
                              <span className="text-success">
                                {result.expected}
                              </span>
                            </p>
                            <p className="text-faint">
                              Received:{" "}
                              <span className="text-[#F08A8A]">
                                {result.received}
                              </span>
                            </p>
                            {result.error ? (
                              <p className="text-[#F08A8A]">{result.error}</p>
                            ) : null}
                          </div>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}

            {logs.length > 0 ? (
              <div className="overflow-hidden rounded-lg border border-hairline bg-surface">
                <h2 className="border-b border-hairline px-4 py-2 text-[11px] font-medium tracking-wider text-muted uppercase">
                  Console
                </h2>
                <pre className="overflow-x-auto p-4 font-mono text-[13px] whitespace-pre-wrap text-[#D6D8DC]">
                  {logs.join("\n")}
                </pre>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  );
}
