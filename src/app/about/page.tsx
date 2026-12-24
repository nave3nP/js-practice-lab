import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, ExternalIcon } from "@/components/icons";
import { authorName, authorUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & architecture",
  description:
    "How JS Practice Lab works: 100 original JavaScript exercises, a CodeMirror editor, tests running in a sandboxed Web Worker, and progress stored locally. Architecture, decisions and honest trade-offs.",
};

const stack = [
  ["Framework", "Next.js 16 (App Router), React 19, TypeScript"],
  ["Styling", "Tailwind CSS 4"],
  ["Editor", "CodeMirror 6, bundled from npm (works offline after install)"],
  ["Test runner", "Sandboxed Blob-URL Web Worker in the browser"],
  ["Content", "Typed exercise data in the repo, statically generated pages"],
  ["Progress", "Browser localStorage, with JSON export/import"],
  ["Backend", "None — no database, no auth, no env vars required"],
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-6 pb-16 sm:px-6">
      <p className="text-[11px] font-medium tracking-wider text-accent-soft uppercase">
        About
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
        Why I built JS Practice Lab
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-[#C9CCD1]">
        I wanted a focused way to practise core JavaScript — functions,
        arrays, objects, dates, closures, promises, prototypes and
        higher-order functions — with instant feedback. Existing exercise
        sites often lock most of their catalogue behind a paywall, so I built
        my own: <strong className="text-ink">100 original exercises</strong>{" "}
        (35 Beginner, 35 Intermediate, 30 Advanced), every one unlocked, with{" "}
        <strong className="text-ink">559 automated tests</strong>,
        progressive hints and an explained reference solution for each
        exercise. No account, no paywall, nothing to install.
      </p>
      <p className="mt-4 leading-relaxed text-[#C9CCD1]">
        It doubles as a portfolio piece: a small product with a real editor,
        a sandboxed code runner, a verified content pipeline and honest
        engineering trade-offs, built with the stack I use professionally.
      </p>

      <h2 className="mt-10 text-[17px] font-semibold tracking-tight text-ink">
        How it works
      </h2>
      <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-[#C9CCD1]">
        <li>
          Pick an exercise from the catalogue, or press Ctrl+K (Cmd+K on Mac)
          and jump straight to one. Search and filters (difficulty, topic,
          solved status) run entirely on the client.
        </li>
        <li>
          Write your function in the CodeMirror editor. Your code autosaves
          to this browser as you type.
        </li>
        <li>
          Press <strong className="text-ink">Run Tests</strong>. Your code
          executes in a sandboxed Web Worker — never on the page, never on a
          server — with console output captured, async support, per-test
          Expected vs Received, and a 4-second timeout that stops infinite
          loops.
        </li>
        <li>
          Pass every test and the exercise is marked solved. Your solved
          count, code and attempt history persist across visits, and you can
          export or import progress as JSON.
        </li>
      </ol>

      <h2 className="mt-10 text-[17px] font-semibold tracking-tight text-ink">
        Architecture
      </h2>
      <dl className="mt-4 overflow-hidden rounded-lg border border-hairline">
        {stack.map(([term, detail], index) => (
          <div
            key={term}
            className={`grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4 ${
              index % 2 === 0 ? "bg-surface" : "bg-surface"
            }`}
          >
            <dt className="font-medium text-ink">{term}</dt>
            <dd className="text-[#C9CCD1]">{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 leading-relaxed text-[#C9CCD1]">
        Exercise content lives in the repo as typed data. Each exercise
        carries its prompt, input/output contract, worked examples, starter
        code, tests, hints, reference solution and explanation. Every
        exercise page is statically generated, so the whole site deploys as
        static pages plus client JavaScript — fast, cheap to host, and with
        no server to secure or maintain.
      </p>

      <h2 className="mt-10 text-[17px] font-semibold tracking-tight text-ink">
        Decisions and honest trade-offs
      </h2>
      <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-[#C9CCD1]">
        <li>
          <strong className="text-ink">
            Tests and solutions are client-side, by design.
          </strong>{" "}
          Anyone who opens DevTools can inspect them. For an open learning
          project that is acceptable — the point is practice, not anti-cheat —
          and it is what makes instant, offline-capable test runs possible.
          Hiding tests would require executing untrusted code on a server in
          an isolated sandbox, which is a different league of cost and risk.
        </li>
        <li>
          <strong className="text-ink">
            Progress is per-browser.
          </strong>{" "}
          localStorage means no sign-up friction and nothing personal leaving
          your device, but progress does not sync between devices. Export and
          import JSON is the manual transfer path. A future optional backend
          (accounts plus a database) could sync progress while keeping guest
          practice login-free.
        </li>
        <li>
          <strong className="text-ink">
            No backend until it earns its place.
          </strong>{" "}
          Everything the product needs today runs in the browser, so adding a
          server would only add hosting cost, cold starts and attack surface.
          The architecture keeps that door open without paying for it now.
        </li>
        <li>
          <strong className="text-ink">
            Deterministic tests only.
          </strong>{" "}
          No network calls, no randomness, UTC dates — results never depend on
          your timezone or connection.
        </li>
      </ul>

      <h2 className="mt-10 text-[17px] font-semibold tracking-tight text-ink">
        Verification
      </h2>
      <p className="mt-4 leading-relaxed text-[#C9CCD1]">
        Content quality is checked mechanically, not by eyeballing. A{" "}
        <code className="rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[13px] text-accent-soft">
          npm run verify
        </code>{" "}
        script asserts there are exactly 100 exercises (35/35/30), that every
        reference solution passes all 559 tests, and that no starter code
        accidentally passes. Lint, typecheck and the production build run in
        CI on every push.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
        >
          Start practising <ArrowRightIcon />
        </Link>
        <a
          href={authorUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded border border-[#2A2C31] px-4 py-2 text-sm font-medium text-ink hover:border-[#3A3D44]"
        >
          More work by {authorName} <ExternalIcon />
        </a>
      </div>
    </div>
  );
}
