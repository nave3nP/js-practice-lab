"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Difficulty, ExerciseSummary } from "@/data/exercises";
import {
  DIFFICULTY_FILTER_EVENT,
  setDifficultyFilter,
  type DifficultyFilter,
} from "@/lib/filters";
import {
  clearProgress,
  downloadProgress,
  importProgressFile,
} from "@/lib/progress";
import { useProgress } from "@/lib/useProgress";
import {
  CheckCircleIcon,
  ChevronRightIcon,
  CircleIcon,
  HalfCircleIcon,
  SearchIcon,
} from "./icons";

interface CatalogueProps {
  summaries: ExerciseSummary[];
  topics: string[];
  totalTests: number;
}

const DIFFICULTIES: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];
type StatusFilter = "All" | "Solved" | "Remaining";

export default function Catalogue({
  summaries,
  topics,
  totalTests,
}: CatalogueProps) {
  const progress = useProgress();
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("All");
  const [status, setStatus] = useState<StatusFilter>("All");
  const [topic, setTopic] = useState<string>("All");
  const [notice, setNotice] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initial difficulty from ?difficulty= (sidebar links from other pages),
  // then stay in sync with sidebar clicks via the shared event.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get(
      "difficulty",
    );
    if (
      param === "Beginner" ||
      param === "Intermediate" ||
      param === "Advanced"
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDifficulty(param);
      setDifficultyFilter(param);
    }
    const onFilter = (event: Event) => {
      setDifficulty(
        (event as CustomEvent<DifficultyFilter>).detail ?? "All",
      );
    };
    window.addEventListener(DIFFICULTY_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(DIFFICULTY_FILTER_EVENT, onFilter);
  }, []);

  const chooseDifficulty = (filter: DifficultyFilter) => {
    setDifficulty(filter);
    setDifficultyFilter(filter);
  };

  const solvedCount = useMemo(
    () =>
      summaries.filter((summary) => progress[summary.slug]?.solved).length,
    [summaries, progress],
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return summaries.filter((summary) => {
      if (difficulty !== "All" && summary.difficulty !== difficulty) {
        return false;
      }
      if (topic !== "All" && !summary.topics.includes(topic)) return false;
      const solved = progress[summary.slug]?.solved ?? false;
      if (status === "Solved" && !solved) return false;
      if (status === "Remaining" && solved) return false;
      if (query) {
        const haystack =
          `js-${String(summary.number).padStart(3, "0")} ${summary.number} ${summary.functionName} ${summary.topics.join(" ")}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [summaries, search, difficulty, status, topic, progress]);

  const handleExport = () => {
    downloadProgress(progress);
    setNotice("Progress exported as JSON.");
  };

  const handleImportFile = async (file: File) => {
    try {
      const count = await importProgressFile(file);
      setNotice(`Progress imported (${count} exercise records).`);
    } catch {
      setNotice("That file could not be imported. Expected progress JSON.");
    }
  };

  const handleReset = () => {
    if (
      window.confirm(
        "Reset all saved code and solved progress? This cannot be undone.",
      )
    ) {
      clearProgress();
      setNotice("Progress reset. Fresh start.");
    }
  };

  const selectClass =
    "h-8 rounded-md border border-hairline bg-surface px-2 text-[13px] text-[#C9CCD1] outline-none focus:border-accent";

  return (
    <div className="mx-auto w-full max-w-[1100px] px-4 pt-5 pb-16 sm:px-6">
      {/* Context bar */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h1 className="text-[15px] font-semibold tracking-tight text-ink">
          Exercises
        </h1>
        <span className="text-[13px] text-faint">
          {summaries.length} exercises · {totalTests} tests ·{" "}
          {solvedCount} solved
        </span>
        <span className="ml-auto hidden text-[13px] text-faint md:block">
          Press{" "}
          <kbd className="rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[11px] text-muted">
            Ctrl K
          </kbd>{" "}
          to jump to an exercise
        </span>
      </div>
      <p className="mt-1 text-[13px] text-muted">
        100 JavaScript exercises with automated tests, hints and explained
        solutions. No sign-up; progress is saved in this browser.
      </p>

      {/* Filter toolbar */}
      <section
        aria-label="Filters"
        className="mt-4 flex flex-wrap items-center gap-2"
      >
        <label className="relative min-w-48 flex-1 sm:max-w-xs">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-faint" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Filter by name or topic"
            aria-label="Search exercises"
            className="h-8 w-full rounded-md border border-hairline bg-surface pr-2.5 pl-8 text-[13px] text-ink outline-none placeholder:text-faint focus:border-accent"
          />
        </label>

        <div
          role="group"
          aria-label="Filter by solved status"
          className="flex rounded-md border border-hairline bg-surface p-0.5"
        >
          {(["All", "Solved", "Remaining"] as StatusFilter[]).map(
            (value) => (
              <button
                key={value}
                type="button"
                onClick={() => setStatus(value)}
                aria-pressed={status === value}
                className={`h-7 rounded px-2.5 text-[13px] transition-colors ${
                  status === value
                    ? "bg-hover font-medium text-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                {value}
              </button>
            ),
          )}
        </div>

        <select
          value={difficulty}
          onChange={(event) =>
            chooseDifficulty(event.target.value as DifficultyFilter)
          }
          aria-label="Filter by difficulty"
          className={selectClass}
        >
          <option value="All">All difficulties</option>
          {DIFFICULTIES.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>

        <select
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          aria-label="Filter by topic"
          className={selectClass}
        >
          <option value="All">All topics</option>
          {topics.map((topicName) => (
            <option key={topicName} value={topicName}>
              {topicName}
            </option>
          ))}
        </select>

        <span className="text-xs text-faint">
          Showing {filtered.length} of {summaries.length}
        </span>
      </section>

      {/* Progress actions live in the sidebar on desktop; keep them here
          for smaller screens. */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted lg:hidden">
        <button type="button" onClick={handleExport} className="hover:text-ink">
          Export progress
        </button>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="hover:text-ink"
        >
          Import progress
        </button>
        <button type="button" onClick={handleReset} className="hover:text-danger">
          Reset progress
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          aria-label="Import progress JSON file"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void handleImportFile(file);
            event.target.value = "";
          }}
        />
        {notice ? (
          <span role="status" className="text-accent-soft">
            {notice}
          </span>
        ) : null}
      </div>
      {notice ? (
        <p role="status" className="mt-3 hidden text-xs text-accent-soft lg:block">
          {notice}
        </p>
      ) : null}

      {filtered.length === 0 ? (
        <p className="mt-6 rounded-lg border border-hairline bg-surface px-4 py-12 text-center text-sm text-muted">
          No exercises match those filters.
        </p>
      ) : (
        DIFFICULTIES.map((level) => {
          const group = filtered.filter(
            (summary) => summary.difficulty === level,
          );
          if (group.length === 0) return null;
          const levelTotal = summaries.filter(
            (summary) => summary.difficulty === level,
          );
          const levelSolved = levelTotal.filter(
            (summary) => progress[summary.slug]?.solved,
          ).length;
          return (
            <section key={level} aria-label={`${level} exercises`}>
              <div className="mt-7 mb-2 flex items-baseline gap-2.5">
                <h2 className="text-[13px] font-medium text-ink">{level}</h2>
                <span className="font-mono text-[11px] text-faint">
                  {levelSolved}/{levelTotal.length} solved
                </span>
              </div>
              <ul className="divide-y divide-hairline overflow-hidden rounded-lg border border-hairline bg-surface">
                {group.map((summary) => {
                  const entry = progress[summary.slug];
                  const solved = entry?.solved ?? false;
                  const started = entry !== undefined && !solved;
                  return (
                    <li key={summary.slug}>
                      <Link
                        href={`/exercises/${summary.slug}`}
                        className="group grid h-10 grid-cols-[1.25rem_3.75rem_minmax(0,1fr)_1rem] items-center gap-2.5 px-3 transition-colors hover:bg-hover sm:grid-cols-[1.25rem_3.75rem_minmax(0,1fr)_auto_6.5rem_1rem] sm:px-3.5"
                        aria-label={`Exercise ${summary.number}, ${summary.functionName}, ${summary.difficulty}${solved ? ", solved" : started ? ", in progress" : ""}`}
                      >
                        {solved ? (
                          <CheckCircleIcon className="h-4 w-4 text-success" />
                        ) : started ? (
                          <HalfCircleIcon className="h-4 w-4 text-[#E3B341]" />
                        ) : (
                          <CircleIcon className="h-4 w-4 text-faint" />
                        )}
                        <span className="font-mono text-xs text-muted">
                          JS-{String(summary.number).padStart(3, "0")}
                        </span>
                        <span className="min-w-0 truncate font-mono text-[13px] text-[#E6E8EA]">
                          {summary.functionName}
                        </span>
                        <span className="hidden text-xs text-faint sm:block">
                          {summary.topics.join(" · ")}
                        </span>
                        <span className="hidden text-right text-xs text-muted sm:block">
                          {solved
                            ? "Solved"
                            : started
                              ? "In progress"
                              : summary.difficulty}
                        </span>
                        <ChevronRightIcon className="h-3.5 w-3.5 text-faint opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}
