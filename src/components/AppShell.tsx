"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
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
import { authorName, authorUrl, siteName } from "@/lib/site";
import { useProgress } from "@/lib/useProgress";
import CommandPalette from "./CommandPalette";
import { ExternalIcon, InfoIcon, ListIcon, SearchIcon } from "./icons";

interface AppShellProps {
  summaries: ExerciseSummary[];
  totalTests: number;
  children: ReactNode;
}

const DIFFICULTIES: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];
const DIFFICULTY_DOTS: Record<Difficulty, string> = {
  Beginner: "bg-success",
  Intermediate: "bg-[#E3B341]",
  Advanced: "bg-[#E5534B]",
};

function LogoMark() {
  return (
    <span
      aria-hidden="true"
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent"
    >
      <svg
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="#fff"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m5.5 4-3 4 3 4M10.5 4l3 4-3 4" />
      </svg>
    </span>
  );
}

export default function AppShell({
  summaries,
  totalTests,
  children,
}: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const progress = useProgress();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("All");
  const [notice, setNotice] = useState("");
  const [isMac, setIsMac] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);

  // Cmd+K / Ctrl+K toggles the command palette from anywhere.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Stay in sync when the catalogue toolbar changes the filter.
  useEffect(() => {
    const onFilter = (event: Event) => {
      setDifficulty(
        (event as CustomEvent<DifficultyFilter>).detail ?? "All",
      );
    };
    window.addEventListener(DIFFICULTY_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(DIFFICULTY_FILTER_EVENT, onFilter);
  }, []);

  const solvedCount = useMemo(
    () => summaries.filter((summary) => progress[summary.slug]?.solved).length,
    [summaries, progress],
  );
  const percent =
    summaries.length === 0
      ? 0
      : Math.round((solvedCount / summaries.length) * 100);

  const difficultyCounts = useMemo(() => {
    const counts = new Map<Difficulty, { solved: number; total: number }>();
    for (const level of DIFFICULTIES) {
      const group = summaries.filter(
        (summary) => summary.difficulty === level,
      );
      counts.set(level, {
        solved: group.filter((summary) => progress[summary.slug]?.solved)
          .length,
        total: group.length,
      });
    }
    return counts;
  }, [summaries, progress]);

  const chooseDifficulty = useCallback(
    (filter: DifficultyFilter) => {
      setDifficulty(filter);
      if (pathname === "/") {
        setDifficultyFilter(filter);
      } else {
        router.push(
          filter === "All" ? "/" : `/?difficulty=${filter}`,
        );
      }
    },
    [pathname, router],
  );

  const handleExport = useCallback(() => {
    downloadProgress(progress);
    setNotice("Progress exported as JSON.");
  }, [progress]);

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

  const shortcutLabel = isMac ? "Cmd K" : "Ctrl K";
  const exercisesActive =
    pathname === "/" || pathname.startsWith("/exercises");
  const aboutActive = pathname === "/about";

  const navItemClass = (active: boolean) =>
    `flex h-8 items-center gap-2 rounded-md px-2 text-[13px] transition-colors ${
      active
        ? "bg-hover font-medium text-ink"
        : "text-muted hover:bg-hover hover:text-ink"
    }`;

  const difficultyRow = (filter: DifficultyFilter, label: string) => {
    const active = pathname === "/" && difficulty === filter;
    const counts =
      filter === "All"
        ? { solved: solvedCount, total: summaries.length }
        : difficultyCounts.get(filter);
    return (
      <button
        key={filter}
        type="button"
        onClick={() => chooseDifficulty(filter)}
        aria-pressed={active}
        className={`flex h-8 w-full items-center gap-2 rounded-md px-2 text-[13px] transition-colors ${
          active
            ? "bg-hover font-medium text-ink"
            : "text-muted hover:bg-hover hover:text-ink"
        }`}
      >
        {filter === "All" ? (
          <span className="h-2 w-2 shrink-0 rounded-full border border-faint" />
        ) : (
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${DIFFICULTY_DOTS[filter]}`}
          />
        )}
        <span className="min-w-0 flex-1 truncate text-left">{label}</span>
        <span className="font-mono text-[11px] text-faint">
          {counts ? `${counts.solved}/${counts.total}` : ""}
        </span>
      </button>
    );
  };

  return (
    <div className="flex min-h-screen bg-app text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {/* Sidebar (desktop) */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-hairline bg-sidebar px-3 py-3 lg:flex">
        <Link
          href="/"
          className="flex h-8 items-center gap-2 rounded-md px-2 text-sm font-semibold tracking-tight text-ink"
          aria-label={`${siteName} home`}
        >
          <LogoMark />
          {siteName}
        </Link>

        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          className="mt-3 flex h-8 w-full items-center gap-2 rounded-md border border-hairline bg-surface px-2.5 text-[13px] text-faint transition-colors hover:border-[#2A2C31] hover:text-muted"
          aria-label="Search exercises (command palette)"
        >
          <SearchIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="flex-1 text-left">Search</span>
          <kbd className="rounded border border-hairline bg-raised px-1.5 py-0.5 font-mono text-[10px] text-muted">
            {shortcutLabel}
          </kbd>
        </button>

        <nav aria-label="Primary" className="mt-4 space-y-0.5">
          <Link href="/" className={navItemClass(exercisesActive)}>
            <ListIcon className="h-4 w-4 shrink-0" />
            Exercises
          </Link>
          <Link href="/about" className={navItemClass(aboutActive)}>
            <InfoIcon className="h-4 w-4 shrink-0" />
            About &amp; architecture
          </Link>
          <a
            href={authorUrl}
            target="_blank"
            rel="noreferrer"
            className={navItemClass(false)}
          >
            <ExternalIcon className="h-4 w-4 shrink-0" />
            Portfolio
          </a>
        </nav>

        <p className="mt-6 px-2 text-[11px] font-medium tracking-wider text-faint uppercase">
          Difficulty
        </p>
        <div className="mt-1.5 space-y-0.5">
          {difficultyRow("All", "All exercises")}
          {DIFFICULTIES.map((level) => difficultyRow(level, level))}
        </div>

        <div className="mt-auto border-t border-hairline px-2 pt-3">
          <p className="flex items-baseline justify-between text-[13px]">
            <span className="font-medium text-ink">Progress</span>
            <span className="font-mono text-xs text-muted">
              {solvedCount}/{summaries.length} solved
            </span>
          </p>
          <div
            className="mt-2 h-1 overflow-hidden rounded-full bg-raised"
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Exercises solved"
          >
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-faint">
            {summaries.length - solvedCount} remaining · {totalTests} tests
          </p>
          <div className="mt-2.5 flex items-center gap-3 text-xs text-muted">
            <button
              type="button"
              onClick={handleExport}
              className="hover:text-ink"
            >
              Export
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="hover:text-ink"
            >
              Import
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="hover:text-danger"
            >
              Reset
            </button>
          </div>
          {notice ? (
            <p role="status" className="mt-2 text-[11px] text-accent-soft">
              {notice}
            </p>
          ) : null}
        </div>
      </aside>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar (mobile / tablet) */}
        <header className="sticky top-0 z-40 border-b border-hairline bg-sidebar lg:hidden">
          <div className="flex h-12 items-center gap-2 px-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-semibold tracking-tight text-ink"
              aria-label={`${siteName} home`}
            >
              <LogoMark />
              {siteName}
            </Link>
            <nav
              aria-label="Primary"
              className="ml-auto flex items-center gap-1 text-[13px]"
            >
              <Link
                href="/"
                className={`rounded-md px-2.5 py-1.5 ${
                  exercisesActive ? "bg-hover text-ink" : "text-muted"
                }`}
              >
                Exercises
              </Link>
              <Link
                href="/about"
                className={`rounded-md px-2.5 py-1.5 ${
                  aboutActive ? "bg-hover text-ink" : "text-muted"
                }`}
              >
                About
              </Link>
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Search exercises (command palette)"
                className="rounded-md p-2 text-muted hover:bg-hover hover:text-ink"
              >
                <SearchIcon className="h-4 w-4" />
              </button>
            </nav>
          </div>
          <div
            className="flex gap-1.5 overflow-x-auto px-4 pb-2.5"
            aria-label="Filter by difficulty"
          >
            {(["All", ...DIFFICULTIES] as DifficultyFilter[]).map(
              (filter) => {
                const active = pathname === "/" && difficulty === filter;
                const counts =
                  filter === "All"
                    ? { solved: solvedCount, total: summaries.length }
                    : difficultyCounts.get(filter);
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => chooseDifficulty(filter)}
                    aria-pressed={active}
                    className={`flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs whitespace-nowrap ${
                      active
                        ? "border-accent/60 bg-accent/10 font-medium text-ink"
                        : "border-hairline text-muted"
                    }`}
                  >
                    {filter === "All" ? "All" : filter}
                    <span className="font-mono text-[10px] text-faint">
                      {counts ? `${counts.solved}/${counts.total}` : ""}
                    </span>
                  </button>
                );
              },
            )}
          </div>
        </header>

        <main id="main-content" className="min-w-0 flex-1">
          {children}
        </main>

        <footer className="border-t border-hairline">
          <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-x-5 gap-y-1 px-4 py-4 text-xs text-faint sm:px-6">
            <p>
              Built by{" "}
              <a
                href={authorUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-muted underline-offset-2 hover:text-ink hover:underline"
              >
                {authorName}
              </a>{" "}
              · 100 original exercises, every one unlocked, no sign-up.
            </p>
            <p className="sm:ml-auto">
              Code and progress stay in this browser (localStorage).
            </p>
          </div>
        </footer>
      </div>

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

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        summaries={summaries}
        progress={progress}
        onExport={handleExport}
      />
    </div>
  );
}
