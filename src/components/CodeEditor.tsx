"use client";

import { useEffect, useRef } from "react";
import { basicSetup } from "codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import { indentWithTab } from "@codemirror/commands";
import { EditorView, keymap } from "@codemirror/view";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
}

const SYMBOLS = [
  "{",
  "}",
  "(",
  ")",
  "[",
  "]",
  ";",
  "=>",
  ".",
  ",",
  "=",
  "!",
  "&",
  "|",
  "?",
  ":",
  "'",
  '"',
  "`",
  "$",
];

export default function CodeEditor({
  value,
  onChange,
  ariaLabel,
}: CodeEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);
  const initialValueRef = useRef(value);

  useEffect(() => {
    if (!containerRef.current) return;
    const view = new EditorView({
      doc: initialValueRef.current,
      parent: containerRef.current,
      extensions: [
        basicSetup,
        javascript(),
        oneDark,
        keymap.of([indentWithTab]),
        EditorView.lineWrapping,
        EditorView.contentAttributes.of({ "aria-label": ariaLabel }),
        EditorView.theme({
          "&": { fontSize: "14px", minHeight: "320px" },
          "&.cm-editor": { backgroundColor: "#0D0E10", color: "#D6D8DC" },
          ".cm-gutters": {
            backgroundColor: "#0D0E10",
            color: "#4B4F57",
            borderRight: "1px solid #1C1D21",
          },
          ".cm-activeLine": { backgroundColor: "rgb(255 255 255 / 0.03)" },
          ".cm-activeLineGutter": {
            backgroundColor: "rgb(255 255 255 / 0.03)",
            color: "#8A8F98",
          },
          ".cm-selectionBackground, &.cm-focused .cm-selectionBackground": {
            backgroundColor: "rgb(94 106 210 / 0.35) !important",
          },
          ".cm-cursor": { borderLeftColor: "#9AA3E8" },
          ".cm-scroller": {
            fontFamily:
              "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
            lineHeight: "1.6",
          },
          "&.cm-focused": { outline: "none" },
        }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString());
          }
        }),
      ],
    });
    viewRef.current = view;
    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // Editor is created once; external value changes are synced below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync external changes (saved code loaded, reset to starter, etc.)
  // without disturbing normal typing, where value already equals the doc.
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== value) {
      const selection = Math.min(
        view.state.selection.main.head,
        value.length,
      );
      view.dispatch({
        changes: { from: 0, to: current.length, insert: value },
        selection: { anchor: selection },
      });
    }
  }, [value]);

  const insertSymbol = (symbol: string) => {
    const view = viewRef.current;
    if (!view) return;
    const { from, to } = view.state.selection.main;
    view.dispatch({
      changes: { from, to, insert: symbol },
      selection: { anchor: from + symbol.length },
    });
    view.focus();
  };

  return (
    <div className="overflow-hidden bg-[#0D0E10]">
      <div
        className="flex gap-1 overflow-x-auto border-b border-hairline bg-surface px-2 py-1.5 lg:hidden"
        aria-label="Insert symbol"
      >
        {SYMBOLS.map((symbol) => (
          <button
            key={symbol}
            type="button"
            onClick={() => insertSymbol(symbol)}
            className="min-w-9 shrink-0 rounded bg-raised px-2 py-1.5 font-mono text-sm text-[#D6D8DC] active:bg-hover"
          >
            {symbol}
          </button>
        ))}
      </div>
      <div ref={containerRef} />
    </div>
  );
}
