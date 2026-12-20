---
ticket: CGNZ97-T-0012
---
# TDD result

## Test cases
CGNZ97-C-0009 to C-0022 are covered by `ReviewEntriesApiTest`, `HolidayClientTest`, `EntryRequestTest` (JUnit), `ReviewEntriesPage.test.tsx` (Vitest) and `e2e/review-entries.spec.ts`. C-0023 to C-0038 already had tests from the previous sprint and passed at red.

## Red run
Platform run a601b4f3-7082-4db9-9b32-5f62f4ea9f57 (commit 920ec98): C-0009 to C-0022 failed on assertions; C-0023..C-0038 already passing.

## Green run
Platform run eda533f7-7667-4afc-aa10-6246f2e3b1bd (commit 444df7f) and a later run after the fixes below.

## Notes
Tests edited after red, only to fix test setup: `ReviewEntriesApiTest` (dropped an assertion that met another test's locked week; set `app.holidays.cache-ttl`), `ReviewEntriesPage.test.tsx` (curly apostrophe copy), `e2e/review-entries.spec.ts` (formatting).
