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

Reference: `artifacts/CGNZ97-S-0003/design/MANIFEST.md` (MCK-17 to MCK-24, route `/review-entries`).
Method: NOT re-measured by me. I did not run `design-measure.mjs`, because it has no sign-in option and the page needs a signed-in stand-in token and seeded data; no `qa/design/*.measure.json` exists. The verdicts below restate the implementation ticket's own measurement (`artifacts/CGNZ97-S-0003/CGNZ97-T-0012/design-check.md`) and are an input, not my comparison. Advisory only.

DESIGN-VERDICT: CGNZ97-MCK-17 differs — per T-0012 design-check: sample data, shell and MUI grid footer differences only
DESIGN-VERDICT: CGNZ97-MCK-18 differs — per T-0012 design-check: same classes of difference at 390
DESIGN-VERDICT: CGNZ97-MCK-19 differs — per T-0012 design-check, not re-measured
DESIGN-VERDICT: CGNZ97-MCK-20 differs — per T-0012 design-check, not re-measured
DESIGN-VERDICT: CGNZ97-MCK-21 differs — per T-0012 design-check, not re-measured
DESIGN-VERDICT: CGNZ97-MCK-22 differs — per T-0012 design-check, not re-measured
DESIGN-VERDICT: CGNZ97-MCK-23 differs — per T-0012 design-check, not re-measured
DESIGN-VERDICT: CGNZ97-MCK-24 differs — per T-0012 design-check, not re-measured
- RESIDUAL: CGNZ97-MCK-17 Note column sort — mockup: sortable Note; built: not sortable (server allow-list is date and hours)
- RESIDUAL: CGNZ97-MCK-17 pagination footer — mockup: 28px square buttons, fixed 8 rows; built: MUI Data Grid footer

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
