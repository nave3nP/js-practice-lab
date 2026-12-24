"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ExerciseSummary } from "@/data/exercises";
import type { ProgressMap } from "@/lib/progress";
import {
  CheckCircleIcon,
  CircleIcon,
  HalfCircleIcon,
  InfoIcon,
  ListIcon,
  SearchIcon,
} from "./icons";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  summaries: ExerciseSummary[];
  progress: ProgressMap;
  onExport: () => void;
}

type PaletteItem =
  | { kind: "exercise"; summary: ExerciseSummary; score: number }
  | { kind: "action"; id: string; label: string; hint: string; score: number };

/** Subsequence fuzzy match; lower score is better, -1 means no match. */
function fuzzyScore(query: string, target: string): number {
  if (!query) return 0;
  const substringAt = target.indexOf(query);
  if (substringAt >= 0) return substringAt;
  let score = 100;
  let at = 0;
  for (const char of query) {
    const found = target.indexOf(char, at);
    if (found < 0) return -1;
    score += found - at;
    at = found + 1;
  }
  return score;
}

function exerciseScore(query: string, summary: ExerciseSummary): number {
  if (!query) return summary.number;
  const candidates = [
    summary.functionName.toLowerCase(),
    `js-${String(summary.number).padStart(3, "0")}`,
    String(summary.number),
    summary.difficulty.toLowerCase(),
    ...summary.topics.map((topic) => topic.toLowerCase()),
  ];
  let best = -1;
  for (const candidate of candidates) {
    const score = fuzzyScore(query, candidate);
    if (score >= 0 && (best < 0 || score < best)) best = score;
  }
  return best;
}

export default function CommandPalette({
  open,
  onClose,
  summaries,
  progress,
  onExport,
}: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const previouslyFocusedRef = useRef<Element | null>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const normalized = query.trim().toLowerCase();
    const exercises = summaries
      .map((summary) => ({
        kind: "exercise" as const,
        summary,
        score: exerciseScore(normalized, summary),
      }))
      .filter((item) => item.score >= 0)
      .sort((a, b) => a.score - b.score || a.summary.number - b.summary.number)
      .slice(0, 40);

    const actions: PaletteItem[] = [
      {
        kind: "action" as const,
        id: "catalogue",
        label: "Go to exercises",
        hint: "Catalogue",
        score: fuzzyScore(normalized, "go to exercises catalogue"),
      },
      {
        kind: "action" as const,
        id: "about",
        label: "Go to About & architecture",
        hint: "Page",
        score: fuzzyScore(normalized, "go to about architecture"),
      },
      {
        kind: "action" as const,
        id: "export",
        label: "Export progress",
        hint: "JSON download",
        score: fuzzyScore(normalized, "export progress json download"),
      },
    ].filter((item) => item.score >= 0);

    // With no query, lead with exercises; actions sit at the end.
    return normalized
      ? [...exercises, ...actions].sort((a, b) => a.score - b.score)
      : [...exercises.slice(0, 8), ...actions];
  }, [query, summaries]);

  // Reset and focus each time the palette opens; restore focus on close.
  useEffect(() => {
    if (!open) return;
    previouslyFocusedRef.current = document.activeElement;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuery("");
    setActiveIndex(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = "";
      if (previouslyFocusedRef.current instanceof HTMLElement) {
        previouslyFocusedRef.current.focus();
      }
    };
  }, [open]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-palette-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  if (!open) return null;

  const activate = (item: PaletteItem) => {
    onClose();
    if (item.kind === "exercise") {
      router.push(`/exercises/${item.summary.slug}`);
    } else if (item.id === "about") {
      router.push("/about");
    } else if (item.id === "catalogue") {
      router.push("/");
    } else if (item.id === "export") {
      onExport();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, items.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = items[activeIndex];
      if (item) activate(item);
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "Tab") {
      // Keep focus in the palette input.
      event.preventDefault();
      inputRef.current?.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 px-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search exercises and actions"
        className="mx-auto mt-[10vh] w-full max-w-xl overflow-hidden rounded-xl border border-hairline bg-raised shadow-2xl shadow-black/60"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-2.5 border-b border-hairline px-4">
          <SearchIcon className="h-4 w-4 shrink-0 text-muted" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search exercises, topics, actions..."
            aria-label="Search exercises and actions"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-palette-list"
            aria-activedescendant={
              items[activeIndex]
                ? `command-palette-item-${activeIndex}`
                : undefined
            }
            className="h-12 min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-faint"
          />
          <kbd className="shrink-0 rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[11px] text-muted">
            Esc
          </kbd>
        </div>

        {items.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-muted">
            No results for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <ul
            ref={listRef}
            id="command-palette-list"
            role="listbox"
            aria-label="Results"
            className="max-h-[52vh] overflow-y-auto p-1.5"
          >
            {items.map((item, index) => {
              const active = index === activeIndex;
              const rowClass = `flex h-10 cursor-pointer items-center gap-2.5 rounded-md px-2.5 text-sm ${
                active ? "bg-hover text-ink" : "text-[#C9CCD1]"
              }`;
              if (item.kind === "action") {
                return (
                  <li
                    key={item.id}
                    id={`command-palette-item-${index}`}
                    data-palette-index={index}
                    role="option"
                    aria-selected={active}
                    className={rowClass}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => activate(item)}
                  >
                    {item.id === "about" ? (
                      <InfoIcon className="h-4 w-4 shrink-0 text-muted" />
                    ) : (
                      <ListIcon className="h-4 w-4 shrink-0 text-muted" />
                    )}
                    <span className="min-w-0 flex-1 truncate">
                      {item.label}
                    </span>
                    <span className="shrink-0 text-xs text-faint">
                      {item.hint}
                    </span>
                  </li>
                );
              }
              const { summary } = item;
              const entry = progress[summary.slug];
              const solved = entry?.solved ?? false;
              const started = entry !== undefined && !solved;
              return (
                <li
                  key={summary.slug}
                  id={`command-palette-item-${index}`}
                  data-palette-index={index}
                  role="option"
                  aria-selected={active}
                  className={rowClass}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => activate(item)}
                >
                  {solved ? (
                    <CheckCircleIcon className="h-4 w-4 shrink-0 text-success" />
                  ) : started ? (
                    <HalfCircleIcon className="h-4 w-4 shrink-0 text-[#E3B341]" />
                  ) : (
                    <CircleIcon className="h-4 w-4 shrink-0 text-faint" />
                  )}
                  <span className="w-14 shrink-0 font-mono text-xs text-muted">
                    JS-{String(summary.number).padStart(3, "0")}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-mono text-[13px]">
                    {summary.functionName}
                  </span>
                  <span className="hidden shrink-0 text-xs text-faint sm:block">
                    {summary.topics.join(" · ")}
                  </span>
                  <span className="w-24 shrink-0 text-right text-xs text-muted">
                    {summary.difficulty}
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        <div className="flex items-center gap-4 border-t border-hairline px-4 py-2 text-[11px] text-faint">
          <span>
            <kbd className="font-mono">Up</kbd> /{" "}
            <kbd className="font-mono">Down</kbd> to navigate
          </span>
          <span>
            <kbd className="font-mono">Enter</kbd> to open
          </span>
          <span>
            <kbd className="font-mono">Esc</kbd> to close
          </span>
        </div>
      </div>
    </div>
  );
}
