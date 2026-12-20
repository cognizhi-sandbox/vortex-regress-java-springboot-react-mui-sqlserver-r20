---
artifact: sprint-summary
spec: 1
status: complete
author_role: planning
sprint: CGNZ97-S-0003
capability brief: CGNZ97-I-0003
branch: vortex/sprint/cgnz97-s-0003-606b9d42
upstream: [artifacts/CGNZ97-S-0003/SPRINT-PLAN.md, artifacts/CGNZ97-S-0003/qa-test-report.md]
---

# Sprint summary — CGNZ97-S-0003

Goal: CGNZ97-I-0003, Review entries. Verdict: QA PASS, no conditional approval.

## Tickets
| Key | Type | Title | Outcome |
| --- | --- | --- | --- |
| CGNZ97-T-0011 | TASK | Planning | Done. Plan, mockup export, spec discrepancies |
| CGNZ97-T-0012 | FEATURE | Review entries | Done, merged. Summary: `CGNZ97-T-0012/summary.md` |
| CGNZ97-T-0013 | TASK | Integration QA report | Done. Report: `qa-test-report.md` |
| CGNZ97-T-0014 | TASK | QA mutation round fix | Done. `CGNZ97-T-0014/fix-note.md` |
| CGNZ97-T-0016 | TASK | Sprint close bundle | This document |

## What shipped
- Review entries page, reached from the navigation and the landing page: own entries table (Date, Hours, Note), newest first, sortable, with server paging.
- Hours-per-day chart from the database view `v_daily_hours` (3 and 4 hours on one date show 7), with public-holiday markers for the user's country (claim `country`, default from configuration). If the Holidays service fails, the chart shows without markers.
- Admin: Everyone's entries switch with a user column, and Lock a week (Monday to Sunday) through the stored procedure `usp_lock_week`, with an audit row.
- Entries dated in a locked week are refused for everyone, Admins included, with a locked-week message. Readers get 403 on everyone's entries and on locking.
- Empty, loading and error frames, and a narrow-screen list, built to the approved mockups.

## Divergence from plan
Decisions D1, D2 and D5 and several accommodations for locked acceptance specs are recorded in `CGNZ97-T-0012/summary.md` (for example `daily-totals` answers the last 31 days when called without a range, and the acceptance profile sets the holiday cache TTL to 0). The Admin chart always shows the user's own totals. One extra ticket, CGNZ97-T-0014, was needed after the mutation score came in at 58% against a floor of 60%.

## Verification
PASS. `verify-full` exited 0; acceptance API 22 and browser 19 passed. See `qa-test-report.md` and `integration-defects-resolution.md` (no defects found). Locked C-0022 fails in the shared acceptance database because C-0010 locks the week it expects open; it was disputed, not edited, and its behaviour is proven by `ReviewEntriesApiTest`.

## Defects Raised
None. No defect appears in `integration-defects-resolution.md`; I did not query the ticket system for defects filed outside the sprint scope: Evidence Required.

## Retrospective
- Went well: the PLAN's copy-source decisions meant the feature merged in one pass; mockup-driven design checks (`CGNZ97-T-0012/design-check.md`, QA's measured comparison) caught empty-state differences early.
- Could improve: the frontend had no direct tests for six new files, so the mutation gate failed and cost a round; write them with the code. A fix push also carried Stryker's in-place instrumentation and broke CI lint once. The shared acceptance database makes locked specs order-dependent (C-0010 vs C-0022).

## Compliance / Control Evidence
| Control | Evidence | Location | Status | Exception |
| --- | --- | --- | --- | --- |
| Change verified before release | QA report, PASS | `artifacts/CGNZ97-S-0003/qa-test-report.md` | Satisfied | — |
| Defects dispositioned | none found | `artifacts/CGNZ97-S-0003/integration-defects-resolution.md` | Satisfied | — |
| Tests executed | TDD results | `artifacts/CGNZ97-S-0003/CGNZ97-T-0012/tdd-test-result.md` | Satisfied | C-0022 disputed |
