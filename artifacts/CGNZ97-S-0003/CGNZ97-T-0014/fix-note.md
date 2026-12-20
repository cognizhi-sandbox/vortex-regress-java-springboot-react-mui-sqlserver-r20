# CGNZ97-T-0014 fix note

**Root cause:** the review-entries code had no direct tests for `lib/reviewEntries.ts`, `EntriesList`, `EntriesTable`, `LockWeekDialog`, `DailyTotalsChart` and `SoftAlert` (some were reached only through page tests, `EntriesList` by none), so Stryker mutants in them survived (score 58%, floor 60%).

**Fix:** tests only, no production change, no change to the Stryker config or the locked acceptance suite. Each file asserts the values, states and branches the code produces: request URLs/methods/errors, date helpers and their boundaries, paging ranges, sort options, disabled states, empty/with-data/error states, holiday filtering.

**Files added (frontend/src):** `lib/reviewEntries.test.ts`, `components/EntriesList.test.tsx`, `components/EntriesTable.test.tsx`, `components/LockWeekDialog.test.tsx`, `components/DailyTotalsChart.test.tsx`, `components/SoftAlert.test.tsx`.

Not covered this round: `RecordTimeEntryPage.tsx`, `ReviewEntriesPage.tsx`, backend classes in the list.

CODE-REVIEW: self-review — sub-agent not run for a tests-only diff; read all six test files: no production code touched, no skipped or conditional tests, fake timers restored in afterEach, globals unstubbed; no findings to fix.
