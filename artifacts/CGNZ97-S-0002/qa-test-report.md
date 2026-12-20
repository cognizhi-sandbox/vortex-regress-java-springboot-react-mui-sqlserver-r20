---
artifact: qa-test-report
spec: 1
status: complete
author_role: validation
sprint: CGNZ97-S-0002
capability brief: CGNZ97-I-0002
branch: vortex/sprint/cgnz97-s-0002-19283a0a
upstream: [artifacts/CGNZ97-S-0002/SPRINT-PLAN.md]
downstream: [artifacts/CGNZ97-S-0002/sprint-summary.md]
---

# QA test report — CGNZ97-S-0002

## Executive Summary
**Verdict: PASS.** CGNZ97-I-0002 (Record a time entry) holds on the integrated sprint branch. `verify-full` exited 0 (versions, backend JUnit, frontend types/lint/Vitest, format, root tests, Playwright E2E 6 passed, 0 skipped). All 16 scenarios of the change are covered by passing tests. No product defect was found. Seven locked acceptance API tests fail for reasons outside this change (later-capability endpoints, one faulty test parser) and were disputed, not edited.

## E2E Test Status
`npm run test:e2e`: `6 passed (7.8s)`, 0 failed, 0 skipped. Per-spec table, the locked acceptance runs and their failures are in `artifacts/CGNZ97-S-0002/integration-test-result.md`.

## Unit Test Results
Command: `verify-full` (see gate log), `EXIT:0`. `node .vortex/check-versions.mjs`: "61 components agree with stack.versions.yaml". Backend `./mvnw -B -q test`: passed (quiet mode prints no count; covers TimeEntryApiTest, TimeEntryServiceTest, NotificationClientTest, NotificationDispatcherTest, ReaderSignInTest, AdminSignInTest, BodySizeLimitFilterTest, DatabaseObjectsTest, SchemaTest). Frontend Vitest: `Test Files 18 passed (18)`, `Tests 123 passed (123)`. Root `npm test`: `Test Files 3 passed (3)`, `Tests 14 passed (14)`.

Scenario verdicts (backend scenarios by TimeEntryApiTest/TimeEntryServiceTest methods, UI scenarios by Vitest and `e2e/record-time-entry.spec.ts`):

SCENARIO-VERDICT: Own entries only / Entry recorded for self — pass (storesTheTokensSubject)
SCENARIO-VERDICT: Own entries only / Change in a locked week — pass (refusesAChangeInALockedWeek)
SCENARIO-VERDICT: Notification failure tolerated / Notification down — pass (toleratesNotificationFailure)
SCENARIO-VERDICT: Save response time / Normal save — pass (savesAreFast)
SCENARIO-VERDICT: Health endpoint / Health requested — pass (healthIsUp; acceptance C-0027 also passed)
SCENARIO-VERDICT: Saved entries counter / Counter increments — pass (countsSaves)
SCENARIO-VERDICT: Log line per save / One line per save — pass (oneLogLinePerSave)
SCENARIO-VERDICT: Note tidied by the database / Note with extra spaces — pass (triggerTidiesNote, DatabaseObjectsTest)
SCENARIO-VERDICT: Entry storage / Stored columns — pass (storedColumns; schema.sql table holds id, user_id, entry_date, hours, note)
SCENARIO-VERDICT: Notify on save / Notification sent — pass (notifiesOnce)
SCENARIO-VERDICT: Entry form / Form shown — pass (RecordTimeEntryPage.test.tsx; E2E C-0033)
SCENARIO-VERDICT: Browser-side checks / Invalid hours — pass (Vitest; E2E C-0034)
SCENARIO-VERDICT: Browser-side checks / Future date — pass (RecordTimeEntryPage.test.tsx)
SCENARIO-VERDICT: Server-side validation / Hours zero — pass (rejectsHoursZero)
SCENARIO-VERDICT: Server-side validation / Future date — pass (rejectsTomorrow)
SCENARIO-VERDICT: Locked week refused / Save in locked week — pass (refusesALockedWeek)

Locked acceptance suite (`npm run test:acceptance`: 15 failed, 6 passed; `:e2e`: 8 failed, 11 passed): the failures are `GET /api/entries`, `/api/entries/daily-totals`, `/api/weeks/{monday}/lock` answering 404 (Review entries, a later capability, 15 tests across both record-entry and review-entries specs), the review-page browser specs, and C-0031's schema parser. Because the locked API specs for six of this change's cases need those endpoints, the HTTP-level form of those scenarios was not exercised; the scenarios are verified by the in-process tests named above. Disputed on CGNZ97-T-0008.

## Regression guards
- CGNZ97-T-0007 / CGNZ97-C-0027 (health endpoint answers 200 UP): working. Acceptance API test C-0027 passed in this run, and the JUnit test `[CGNZ97-C-0027]` passed in the backend suite.

## Code Review
No notable concerns observed incidentally. Note: the locked test support in `tests/acceptance/record-time-entry/support.ts` imports from `review-entries/support.ts`, coupling this change's tests to the later capability.

## Coverage Summary
No coverage tool was run (mutation testing is run by the platform). Coverage is stated as scenario-to-test mapping above only.

## Design fidelity
Reference: `artifacts/CGNZ97-S-0002/design/MANIFEST.md` (CGNZ97-MCK-9 to MCK-16). Method: `design-measure.mjs` against the Vite dev server at `/record-time-entry` (sign-in and `/api/me` stubbed, 201/409 stubbed to reach saved/locked states), output in `artifacts/CGNZ97-S-0002/qa/design/`. The design-conformance decision is off for this project. The locked-week text shown is the stub's, not the server's. Hover states were not reached.

DESIGN-VERDICT: CGNZ97-MCK-9 match — 3.2% pixels differ; all page copy and controls present
- RESIDUAL: CGNZ97-MCK-9 header (sign out, avatar) — mockup: Sign out 108x36 at x1308; built: 66x37 at x1358 (shared shell)
- RESIDUAL: CGNZ97-MCK-9 "Saving usually takes under a second." — mockup: 196px wide beside the button; built: 624px wide block
DESIGN-VERDICT: CGNZ97-MCK-10 match — 8.8% pixels differ; content present
- RESIDUAL: CGNZ97-MCK-10 avatar "PR" — mockup: 14px system-ui in a 64x44 pill, radius 22; built: 24px Arial in a 40x40 circle (shared shell)
DESIGN-VERDICT: CGNZ97-MCK-11 match — field errors and summary present; differences are sample data and widths
- RESIDUAL: CGNZ97-MCK-11 "Fix 2 fields before saving" and sibling lines — mockup: 165x20; built: 652x21 (block width)
DESIGN-VERDICT: CGNZ97-MCK-12 match — content present
- RESIDUAL: CGNZ97-MCK-12 avatar "PR" and Date label — mockup: Date at y245, avatar 64x44; built: Date at y255, avatar 40x40
DESIGN-VERDICT: CGNZ97-MCK-13 match — locked-week message and kept values shown
- RESIDUAL: CGNZ97-MCK-13 message text — mockup: names the week "7 Dec to 13 Dec 2026"; built: generic stub text (server message not measured)
DESIGN-VERDICT: CGNZ97-MCK-14 match — as MCK-13 at 390
- RESIDUAL: CGNZ97-MCK-14 avatar "PR" — mockup: 64x44 pill; built: 40x40 circle (shared shell)
DESIGN-VERDICT: CGNZ97-MCK-15 differs — confirmation present; button colour and summary layout differ
- RESIDUAL: CGNZ97-MCK-15 "Record another entry" — mockup: background rgb(30, 90, 168); built: rgb(22, 63, 120) (possibly pointer hover after Save)
- RESIDUAL: CGNZ97-MCK-15 "ui-monospace" — mockup: loads a monospace stack; built: falls back
- RESIDUAL: CGNZ97-MCK-15 "You can change the hours and note..." — mockup: 358x35 (wraps); built: 390x18
DESIGN-VERDICT: CGNZ97-MCK-16 differs — as MCK-15 at 390
- RESIDUAL: CGNZ97-MCK-16 "Saved entry" values — mockup: values at x145; built: at x129, 5px lower

## Issues Found
None in product code (see `integration-defects-resolution.md`, no DEFECT entries, no future-sprint tickets). Test-side findings, disputed and not edited: C-0023, C-0024, C-0025, C-0036, C-0037, C-0038 (need Review entries endpoints, 404) and C-0031 (schema.sql parser counts `alter table` lines as columns). SPEC-GAP: none.

## Recommendation
Proceed: fire `validation.all_acs_passed`. Every scenario of CGNZ97-I-0002 passes by executed tests and no defect remains.
