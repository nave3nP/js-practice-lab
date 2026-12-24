# JS Practice Lab

**100 original JavaScript exercises, all unlocked.** Practice core
JavaScript by writing real functions: run automated tests in your browser,
reveal hints when you are stuck, and study an explained solution when you
are done. No sign-up, no paywall, no backend.

> **Live demo:** _add the deployed URL here once it is live_
> (for example `https://js.naveenpramuditha.com`).

Built by [Naveen Pramuditha](https://naveenpramuditha.com).

![Exercise catalogue with progress, search and filters](docs/screenshots/catalogue-desktop.png)

![Exercise workspace with editor and a passing test run](docs/screenshots/exercise-desktop.png)

<p align="center">
  <img src="docs/screenshots/catalogue-mobile.png" alt="Catalogue on mobile" width="320" />
</p>

## Why I built it

I wanted a focused way to practise core JavaScript — functions, arrays,
objects, dates, closures, promises, prototypes and higher-order functions —
with instant feedback. Existing exercise sites often lock most of their
catalogue behind a paywall, so I built my own: 100 original exercises
(35 Beginner, 35 Intermediate, 30 Advanced), every one unlocked, with
**559 automated tests**, progressive hints and an explained reference
solution for each exercise.

It also serves as a portfolio piece: a small product with a real editor, a
sandboxed code runner, a verified content pipeline and honest engineering
trade-offs, built with the stack I use professionally.

## Features

- **100 exercises, all unlocked** — no account, no paywall, nothing to install
- **In-browser editor** — CodeMirror 6 with syntax highlighting, line
  numbers, Tab indent, a mobile symbol toolbar and Ctrl+Enter to run
- **Run Tests** — your code executes in a sandboxed Web Worker with console
  capture, async support, per-test pass/fail with Expected vs Received, and
  a 4-second timeout that stops infinite loops
- **Progressive hints** and a revealable solution with the key idea and a
  common pitfall for every exercise
- **Progress that persists** — code autosaves; solved state and attempt
  counts survive reloads, with JSON export/import and reset
- **Catalogue** — a dense exercise list grouped by difficulty, with
  Solved/Remaining counts, a progress bar in the sidebar, search, and
  difficulty / topic / status filters
- **Command palette** — press Ctrl+K (Cmd+K on Mac) anywhere to fuzzy-search
  exercises by number, name or topic and jump straight to one, with full
  keyboard navigation
- **Accessible and responsive** — semantic landmarks, skip link, visible
  focus states, keyboard-operable controls, mobile layout
- **SEO-ready** — per-exercise metadata, Open Graph/Twitter cards with a
  generated share image, sitemap, robots and a web app manifest

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Editor | CodeMirror 6, bundled from npm (offline after install) |
| Test runner | Sandboxed Blob-URL Web Worker in the browser |
| Content | Typed exercise data in the repo; statically generated pages |
| Progress | Browser `localStorage`, with JSON export/import |
| Backend | None — no database, no auth, no env vars required |

## Architecture and decisions

Exercise content lives in the repo as typed data under
`src/data/exercises/`, split into numbered ranges
(`exercises-001-025.ts` through `exercises-076-100.ts`) so no single file
becomes unwieldy. Each exercise carries its slug, difficulty, topics,
prompt, input/output contract, worked examples, starter code, tests,
hints, reference solution and explanation. Every exercise page is
statically generated, so the whole site deploys as static pages plus
client JavaScript — fast, cheap to host, and with no server to secure or
maintain. The `/about` page in the app explains this for visitors too.

Honest trade-offs, chosen deliberately:

- **Tests and solutions are client-side, by design.** Anyone who opens
  DevTools can inspect them. For an open learning project that is
  acceptable — the point is practice, not anti-cheat — and it is what makes
  instant, offline-capable test runs possible. Hiding tests would require
  executing untrusted code on a server in an isolated sandbox, which is a
  different league of cost and risk.
- **Progress is per-browser.** `localStorage` means no sign-up friction and
  nothing personal leaving the device, but progress does not sync between
  devices. Export/import JSON is the manual transfer path.
- **No backend until it earns its place.** Everything the product needs
  today runs in the browser, so a server would only add hosting cost, cold
  starts and attack surface. The roadmap below keeps that door open.

Tests are deterministic: no network calls (stub functions are passed in
instead), no randomness, and UTC ISO date strings so results never depend
on the local timezone.

## Verification

Content quality is checked mechanically, not by eyeballing:

```bash
npm run verify
```

This asserts there are exactly 100 exercises (35/35/30), that **every
reference solution passes all 559 tests**, and that **no starter code
accidentally passes**. It also checks unique numbers/slugs/names and that
each exercise has enough tests, hints and examples. Run it after editing
exercise content.

CI (`.github/workflows/ci.yml`) runs install, `verify`, lint, typecheck
and the production build on every push and pull request.

## Quick start

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

Production build:

```bash
npm run build
npm run start
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Production build (all pages static) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run verify` | Verify all exercise content (see above) |

## Configuration

The app runs with **zero environment variables**. One optional variable
exists:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, Open Graph, sitemap and robots. Set it in your deployment environment once the real domain is live (see `.env.example`). |

## Deployment

No external services are required.

**Vercel:**

1. Push this repo to GitHub.
2. In Vercel, import the repository and deploy with the default Next.js
   settings.
3. Optional custom subdomain: in the Vercel project, go to
   **Settings > Domains**, add e.g. `js.naveenpramuditha.com`, then create
   the DNS record Vercel shows you (usually a `CNAME` pointing at
   `cname.vercel-dns.com`) at your DNS provider.
4. Set `NEXT_PUBLIC_SITE_URL` to the final URL in
   **Settings > Environment Variables** and redeploy, so canonical and
   social-share URLs match the live domain.
5. Replace the live-demo placeholder at the top of this README.

**Any Node host:** `npm install`, `npm run build`, then `npm run start`
(set `PORT` if your host requires a specific port).

Because progress lives in each visitor's browser, deploying it publicly
gives every visitor their own independent progress.

## Adding an exercise

1. Add an entry to one of the exercise files in `src/data/exercises/`
   (or create a new exercise file and add it to `index.ts`). Follow the
   `Exercise` type in `types.ts`: unique `number`, kebab-case `slug`,
   `functionName`, difficulty, topics, prompt, contract, at least one
   example, starter code, at least four tests, hints, solution, explanation.
2. Tests are `{ name, code, expected }` where `code` and `expected` are
   JavaScript **expression** strings. `code` is evaluated with your function
   in scope; it may use `await` or an IIFE for multi-step checks, e.g.
   `(() => { const c = createCounter(); return [c(), c()]; })()`.
   The result is deep-compared with the evaluated `expected`.
3. Run `npm run verify` and fix anything it reports.

## Roadmap

- Optional light backend: guest practice stays login-free, with optional
  sign-in to sync progress and code across devices, plus submission
  history and stats.
- More exercise packs (for example TypeScript or React) if the format
  proves useful.

## Development note

This project was built with AI assistance. I defined the product
requirements and technical direction, then reviewed, tested and refined
the implementation. The exercise content and architecture decisions
documented here were checked with automated verification (559 tests),
linting, type checking and a production build.

## License

No license file is included yet — add one (for example MIT) before
publishing the repository if you want others to reuse the code and
exercise content.
