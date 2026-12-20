---
artifact: qa-test-report
spec: 1
status: complete
author_role: validation
sprint: CGNZ97-S-0003
capability brief: CGNZ97-I-0003
branch: vortex/sprint/cgnz97-s-0003-606b9d42
upstream: [artifacts/CGNZ97-S-0003/SPRINT-PLAN.md]
downstream: [artifacts/CGNZ97-S-0003/sprint-summary.md]
---

# QA test report — CGNZ97-S-0003

## Executive Summary

**Verdict: PASS.** Every scenario of CGNZ97-I-0003 (Review entries) is covered by a test that ran green on the integrated sprint branch: `verify-full` exited 0, and the locked acceptance suites passed (api 22, browser 19). No defects found. Verified by running the suites in this container's throwaway-database build, not against a separate staging deployment.

SCENARIO-VERDICT: Everyone's entries control / Admin switches the table — pass (C-0009, e2e + acceptance browser)
SCENARIO-VERDICT: Locked week blocks changes / Reader adds to a locked week — pass (C-0010)
SCENARIO-VERDICT: Locked week blocks changes / Admin changes in a locked week — pass (C-0011)
SCENARIO-VERDICT: Reader cannot lock / Reader tries to lock — pass (C-0012, 403)
SCENARIO-VERDICT: Own entries table / Default order — pass (C-0013)
SCENARIO-VERDICT: Own entries table / User sorts — pass (C-0014)
SCENARIO-VERDICT: Daily totals chart / Chart shows totals — pass (C-0015, 3+4 gives 7 from the view)
SCENARIO-VERDICT: Reader refused everyone's entries / Control hidden — pass (C-0016)
SCENARIO-VERDICT: Reader refused everyone's entries / Server refuses — pass (C-0017, 403)
SCENARIO-VERDICT: Holiday markers / Holidays marked — pass (C-0018)
SCENARIO-VERDICT: User's country / Claim present — pass (C-0019, NZ)
SCENARIO-VERDICT: User's country / Claim missing — pass (C-0020, default)
SCENARIO-VERDICT: Holidays failure / Service down — pass (C-0021, 500 and timeout)
SCENARIO-VERDICT: Admin locks a week / Admin locks — pass (C-0022, Monday to Sunday refused)

## E2E Test Status

`npm run test:e2e`: 10 passed, 0 failed, 0 skipped. Acceptance browser project: 19 passed. Per-spec table in `artifacts/CGNZ97-S-0003/integration-test-result.md`.

## Unit Test Results

Command: `node .vortex/check-versions.mjs && (cd backend && ./mvnw -B -q test) && (cd frontend && npm run typecheck && npm run lint && npm test) && npm run format:check && npm test && npm run test:e2e` — exit 0.

```
frontend (Vitest):  Test Files  17 passed (17)   Tests  125 passed (125)
root (Vitest):      Test Files  3 passed (3)     Tests  14 passed (14)
```

Backend JUnit ran in quiet mode (`./mvnw -B -q test`) and exited 0; it prints no count, so none is quoted. `npm run test:acceptance`: `22 passed (44.0s)`.

## Code Review

No notable concerns observed. During the acceptance run the holiday and notification stand-ins were unreachable in some tests; the app logged `holiday_lookup_failed` and retried notifications as designed, without failing a request.

## Coverage Summary

No coverage tool was run (none declared; mutation testing is run by the platform). Proving tests (`test-perf`) were not run by me.

## Design fidelity

Reference: `artifacts/CGNZ97-S-0003/design/MANIFEST.md` (CGNZ97-MCK-17 to MCK-24, route `/review-entries`).
Method: ran the app (acceptance profile, stand-in sign-in, seeded entries) and measured each mockup with `design-measure.mjs` at the mockup's viewport; output in `artifacts/CGNZ97-S-0003/qa/design/`. Admin states were reached by switching on Everyone's entries (MCK-19/20) and clicking Lock a week (MCK-21/22); MCK-23/24 used a user with no entries and the Holidays stand-in answering 500. Not reached: the lock "result" banner after confirming. I fixed nothing; the differences are sample data, shell, and small control styling.

Measured: MCK-17 7.9% pixels / 89 differences; MCK-18 11.9% / 70; MCK-19 8.4% / 88; MCK-20 20.4% / 77; MCK-21 83.9% / 102 (backdrop dims the page); MCK-22 69.3% / 84; MCK-23 7.8% / 36; MCK-24 19.0% / 24.

DESIGN-VERDICT: CGNZ97-MCK-17 differs — layout, copy and tokens match; sample data and minor control styling differ
- RESIDUAL: CGNZ97-MCK-17 user chip and chart range — mockup: "Sam Whitaker", 26 Oct – 20 Dec with a Labour Day marker; built: signed-in user id, 31-day range, seeded data
- RESIDUAL: CGNZ97-MCK-17 Note column — mockup: sortable; built: not sortable (server allow-list is date and hours)
- RESIDUAL: CGNZ97-MCK-17 grid footer — mockup: 28px square pager buttons; built: MUI Data Grid footer
DESIGN-VERDICT: CGNZ97-MCK-18 differs — same classes of difference at 390
- RESIDUAL: CGNZ97-MCK-18 sample data, shell chip, grid footer — as MCK-17
DESIGN-VERDICT: CGNZ97-MCK-19 differs — Everyone's entries table and lock control present; sample data and shell chip differ
- RESIDUAL: CGNZ97-MCK-19 user column — mockup: shortened ids and sample names; built: seeded user ids
DESIGN-VERDICT: CGNZ97-MCK-20 differs — as MCK-19 at 390
- RESIDUAL: CGNZ97-MCK-20 mobile list — row spacing differs (20.4% pixels); not itemised
DESIGN-VERDICT: CGNZ97-MCK-21 differs — dialog copy, week chips, warning and buttons match
- RESIDUAL: CGNZ97-MCK-21 date field — mockup: label above the field and a calendar icon; built: floating outlined label, no icon
- RESIDUAL: CGNZ97-MCK-21 dialog title spacing — mockup: title at y=252; built: y=243
DESIGN-VERDICT: CGNZ97-MCK-22 differs — as MCK-21 at 390
- RESIDUAL: CGNZ97-MCK-22 date field — as MCK-21
DESIGN-VERDICT: CGNZ97-MCK-23 differs — empty state and holidays-unavailable banner present; sample data differs
- RESIDUAL: CGNZ97-MCK-23 sample data and shell chip — as MCK-17
DESIGN-VERDICT: CGNZ97-MCK-24 differs — as MCK-23 at 390
- RESIDUAL: CGNZ97-MCK-24 sample data and shell chip — as MCK-17

Advisory only: no deviation withholds the verdict. The conformance proposal tool answered `disabled: true`.

## Issues Found

None. See `artifacts/CGNZ97-S-0003/integration-defects-resolution.md`.

## Recommendation

Proceed: fire `validation.all_acs_passed`. No defects and no future-sprint DEFECT tickets.

## Regression guards

These CGNZ97-T-0012 cases passed at `[tdd:red]`; this sprint's run shows each working.

| Case | Behaviour | Evidence this run |
| --- | --- | --- |
| CGNZ97-C-0023 | saved entry carries caller's own user id | acceptance api pass |
| CGNZ97-C-0024 | change to own entry in locked week refused | acceptance api pass |
| CGNZ97-C-0025 | Notification error does not fail the save | acceptance api pass |
| CGNZ97-C-0030 | note whitespace normalised | acceptance api pass |
| CGNZ97-C-0031 | stored entry holds only id, user, date, hours, note | acceptance api pass |
| CGNZ97-C-0036 | Hours 0 answers 400, nothing stored | acceptance api pass |
| CGNZ97-C-0037 | tomorrow's date answers 400, nothing stored | acceptance api pass |
| CGNZ97-C-0038 | save in locked week refused with message | acceptance api pass |
