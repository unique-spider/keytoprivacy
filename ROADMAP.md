# Roadmap

Tracks approved phases for the autonomous build loop. Each phase is scoped to
be completable, validated, and committed on its own. See `BUILD_STATE.json`
for machine-readable status.

No phase here was handed to the agent verbatim — the user asked to run in
autonomous mode without dictating the list, so these were drafted from real,
observable gaps in the current build (missing translations, missing test
coverage, etc.), not invented feature ideas. New phases get appended as
they're identified; nothing here is a promise of future scope beyond what's
listed.

## Phase 1 — Complete Tamil guide translations

3 of 6 guides ship English-only and silently fall back for Tamil readers
(`isFallback` badge on `/ta/guides/[slug]`):
- `signal-for-sensitive-chats-whatsapp-reality`
- `app-permissions-audit-android`
- `gmail-to-proton-aliases`

Content-only phase: add `src/content/guides/ta/*.mdx` for the three slugs,
matching the existing translation convention (technical/brand terms kept in
English, prose translated, `<IndiaNote>` structure preserved).

## Phase 2 — Bootstrap test coverage

No test runner exists in the project yet (`package.json` has no test
script). The mission's completion criteria require tests to pass, so this
phase adds the minimum necessary infrastructure — Vitest, chosen for low
config overhead with Next.js/TypeScript/ESM and no dependency on a browser
runtime for the logic being tested — plus first-pass unit tests for the
pieces with real, testable logic and no prior coverage:
- Quiz scoring (`src/data/quiz-questions.ts` scoring math)
- Guide loader fallback behavior (`src/lib/guides.ts` — `getGuide`
  EN-fallback path)
- Local storage helpers (`src/lib/storage.ts` — the IndexedDB read/write
  wrapper), using `fake-indexeddb` so tests don't need a browser.

## Phase 3 — Accessibility audit pass

Sweep for keyboard-navigation, focus-visibility, and semantic-HTML gaps
across the built pages (rule 11). Fix what's found; no fixed scope until the
audit runs, so this phase's diff size depends on what turns up.

## Phase 4 — Cross-link Escape Levels, Guides, and Tools

Right now the three content systems (Escape Levels, Guides, Tools) don't
reference each other. Add contextual links — e.g. an Escape Level checklist
task that names a guide should link to it; a guide's "what this does and
doesn't do" section that references a tool category should link to
`/tools?category=...`. Bilingual by construction since it only links
existing bilingual content by slug/id, no new copy needed beyond link text.

---

Status legend used in `BUILD_STATE.json`: `pending`, `in_progress`,
`complete`, `failed`.
