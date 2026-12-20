---
artifact: sprint-summary
spec: 1
status: complete
author_role: planning
sprint: CGNZ97-S-0002
capability brief: CGNZ97-I-0002
branch: vortex/sprint/cgnz97-s-0002-19283a0a
upstream: [artifacts/CGNZ97-S-0002/SPRINT-PLAN.md, artifacts/CGNZ97-S-0002/qa-test-report.md]
---

# Sprint summary — CGNZ97-S-0002

Goal: CGNZ97-I-0002, Record a time entry. Verdict: QA PASS, no conditional approval.

## Tickets
| Key | Type | Title | Outcome |
| --- | --- | --- | --- |
| CGNZ97-T-0007 | FEATURE | Record a time entry | Done, merged. Summary: `CGNZ97-T-0007/summary.md` |
| CGNZ97-T-0008 | TASK | Integration QA report | Done. Report: `qa-test-report.md` |
| CGNZ97-T-0009 | TASK | QA scan round 1 fix | Done. `CGNZ97-T-0009/fix-note.md` |
| CGNZ97-T-0010 | TASK | Sprint close bundle | This document |

## What shipped
- Signed-in Reader or Admin can record a time entry (date, hours, note) from a form in the shared shell, with browser-side checks (hours above 0 up to 24, no future date).
- Server repeats the checks, refuses saves in a locked week, and always records the entry for the signed-in user.
- Note tidied by a database trigger; confirmation shows the stored note.
- Notification service called through an outbox with retries, off the request path; a failure never blocks the save.
- Operators get the health check, the `time_entries_saved` counter and one JSON log line per save.
- All 16 scenarios of the change are covered by passing tests (see `qa-test-report.md`).

## Divergence from plan
Four deviations are recorded in `CGNZ97-T-0007/summary.md`: `Idempotency-Key` is optional because locked acceptance specs post without it; the Notification WARN is logged on each failed try; `DatabaseObjectsTest` creates a `time_entries` table; and `/actuator/prometheus` stays protected. Otherwise none.

## Verification
`verify-full` exited 0 with 6 E2E tests passed. See `qa-test-report.md` and `integration-test-result.md`. Seven locked acceptance tests (C-0023, 24, 25, 31, 36, 37, 38) fail for reasons outside this change (Review entries endpoints answering 404, one faulty schema parser) and were disputed on CGNZ97-T-0008, not edited.

## Defects Raised
None found by QA (`integration-defects-resolution.md`). The secrets-scan finding was fixed in CGNZ97-T-0009. Any defect filed by an agent for an out-of-scope finding was not listed in the sprint's artifacts: Evidence Required.

## Retrospective
- Went well: one feature ticket covered backend and frontend; design decisions (outbox, idempotency, audit) were fixed up front in `design.md`; every scenario traces to a named test.
- Could improve: locked acceptance tests for this change depend on the later Review entries capability, including shared support code in `tests/acceptance/record-time-entry/support.ts`, so seven stay red until it ships. Case-to-capability deferral at planning would avoid the disputes. A fixed UUID in a test tripped the secrets scanner; generate such values at run time.

## Compliance / Control Evidence
| Control / policy | Evidence produced | Location | Status | Exception |
| --- | --- | --- | --- | --- |
| tests executed | verify-full, E2E, scenario verdicts | `artifacts/CGNZ97-S-0002/qa-test-report.md` | Satisfied | 7 disputed locked acceptance tests |
| integration verified | integration test result | `artifacts/CGNZ97-S-0002/integration-test-result.md` | Satisfied | — |
| secrets scan finding resolved | fix note | `artifacts/CGNZ97-S-0002/CGNZ97-T-0009/fix-note.md` | Satisfied | — |
| change reviewed before merge | self-review notes in ticket artifacts | `CGNZ97-T-0007/summary.md`, `CGNZ97-T-0009/fix-note.md` | Satisfied | No independent reviewer |
