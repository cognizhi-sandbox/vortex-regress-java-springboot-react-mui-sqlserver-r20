---
artifact: sprint-summary
spec: 1
status: complete
author_role: planning
sprint: CGNZ97-S-0001
capability brief: CGNZ97-I-0001
branch: vortex/sprint/cgnz97-s-0001-3aeacd19
upstream: [artifacts/CGNZ97-S-0001/SPRINT-PLAN.md, artifacts/CGNZ97-S-0001/qa-test-report.md]
---

# Sprint summary — CGNZ97-S-0001

## Tickets

| Key | Type | Title | Outcome |
| --- | --- | --- | --- |
| CGNZ97-T-0002 | FEATURE | Bootstrap, landing page and shared site shell | Done, merged (`CGNZ97-T-0002/summary.md`) |
| CGNZ97-T-0003 | Validation | Integration QA | Done, PASS (`qa-test-report.md`) |
| CGNZ97-T-0004 | QA fix | Mutation round: tests of site-shell | Done, tests only (`CGNZ97-T-0004/fix-note.md`) |
| CGNZ97-T-0005 | TASK | Sprint close bundle | This document |

## What shipped
Goal: "CGNZ97-I-0001: Bootstrap, landing page and shared site shell". Frontend only:
- Landing page at `/` replaces the sample page, with one link each to Record a time entry and Review entries.
- Shared shell: header, left navigation rail with Home first and the current page marked, footer; bottom navigation and account menu on narrow windows.
- Shared `PageHeader`, empty, error (with Retry) and loading frames used by both placeholder feature pages.
- `useMe` reads `/api/me` for the header user.

## Divergence from plan
Small deviations, none affecting scope: the landing page omits the mockup's header "Record a time entry" button (a locked test needs exactly one such link); the error button reads "Retry" as the test cases name it, not "Try again"; the Review entries page shows the error frame until the later capability adds `GET /api/time-entries`. Details in `CGNZ97-T-0002/summary.md`.

## Verification
PASS, no defects: all five delta-spec scenarios hold. See `qa-test-report.md` and `integration-defects-resolution.md`. A mutation round (CGNZ97-T-0004) raised site-shell tests from a score below 60% to 83.68%.

## Defects Raised
None.

## Retrospective
Went well: one FEATURE carried the whole change; design was measured against the mockups (`CGNZ97-T-0002/design-check.md`); QA found nothing.
Could improve: site-shell tests were shallow on first delivery (mutation score 55%) and needed a separate round; asserting what each state shows, not only that it renders, would have caught it earlier. `npm ci` reports audit findings that nobody has triaged.

## Compliance / Control Evidence

| Control | Evidence | Status |
| --- | --- | --- |
| Planned vs delivered | `SPRINT-PLAN.md`, ticket table above | Satisfied |
| Independent verification | `qa-test-report.md` (verify-full exit 0) | Satisfied |
| Open defects | None; `integration-defects-resolution.md` | Satisfied |
| Dependency audit | `npm ci` findings not triaged | Not evidenced |
