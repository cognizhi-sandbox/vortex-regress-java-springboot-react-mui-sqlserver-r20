---
artifact: qa-test-report
spec: 1
status: complete
author_role: validation
sprint: CGNZ97-S-0001
capability brief: CGNZ97-I-0001
branch: vortex/sprint/cgnz97-s-0001-3aeacd19
upstream: [artifacts/CGNZ97-S-0001/SPRINT-PLAN.md]
downstream: [artifacts/CGNZ97-S-0001/sprint-summary.md]
---

# QA test report — CGNZ97-S-0001

## Executive Summary
**Verdict: PASS.** The full gate `verify-full` exited 0 on the integrated sprint branch. All five scenarios of the site-shell delta spec (landing page, global navigation, shared layout, empty frame, error frame with Retry) hold, backed by Playwright and Vitest tests that ran. No defects found.

SCENARIO-VERDICT: Landing page / A user opens the root route — pass
SCENARIO-VERDICT: Global navigation / Navigation is present on every page — pass
SCENARIO-VERDICT: Shared page layout / A page renders inside the shell — pass
SCENARIO-VERDICT: Shared state frames / A page has nothing to show — pass
SCENARIO-VERDICT: Shared state frames / A page fails to load — pass

## E2E Test Status
`npm run test:e2e`: 4 passed, 0 failed, 0 skipped. Detail in `integration-test-result.md`.

## Unit Test Results
Command: `verify-full` (versions, `./mvnw -B -q test`, frontend typecheck, lint, `npm test`, `format:check`, root `npm test`, e2e). Exit 0.
- Backend JUnit (surefire reports): 47 tests, 0 failures, 0 skipped.
- Frontend Vitest: `Test Files 8 passed (8)`, `Tests 52 passed (52)`.
- Root script tests: `Test Files 3 passed (3)`, `Tests 14 passed (14)`.

## Code Review
No notable concerns observed. Note: `npm ci` reports audit findings; not triaged here.

## Coverage Summary
No coverage tool was run. Mutation testing is run by the platform and was not run by me.

## Design fidelity
Reference: `artifacts/CGNZ97-S-0001/design/MANIFEST.md` (8 mockups). Method: `design-measure.mjs` against the dev app (sign-in off); loading, empty and error states forced by a Playwright route on `/api/time-entries`. Output in `artifacts/CGNZ97-S-0001/qa/design/`. I read the printed difference lists, not every image. Sign-in-dependent parts (name, role, Sign out, footer line, version) are sample data or the signed-out state.

DESIGN-VERDICT: CGNZ97-MCK-1 differs — 3.0% pixels; header "Record a time entry" button not built, sample user data
- RESIDUAL: CGNZ97-MCK-1 header action — mockup: "Record a time entry" button; built: none (locked acceptance test requires exactly one link per area on the landing page)
DESIGN-VERDICT: CGNZ97-MCK-2 differs — 15.6% pixels; mobile "Record a time entry" is a plain link, not a full-width filled button
- RESIDUAL: CGNZ97-MCK-2 "Record a time entry" — mockup: filled primary 358x44 button, radius 8; built: plain text link 136x19, and cards sit about 45-90px higher
DESIGN-VERDICT: CGNZ97-MCK-3 match — only sign-in/sample data differences
- RESIDUAL: none
DESIGN-VERDICT: CGNZ97-MCK-4 differs — heading column 358 vs 337 wide, loading row 49px lower
- RESIDUAL: CGNZ97-MCK-4 loading row — mockup: at y=395; built: at y=444
DESIGN-VERDICT: CGNZ97-MCK-5 match — only sign-in/sample data differences
- RESIDUAL: none
DESIGN-VERDICT: CGNZ97-MCK-6 differs — empty heading 9px lower, heading column 358 vs 337
- RESIDUAL: CGNZ97-MCK-6 "No time entries yet" — mockup: y=277; built: y=286
DESIGN-VERDICT: CGNZ97-MCK-7 differs — error button reads "Retry", mockup "Try again"; request reference line not built
- RESIDUAL: CGNZ97-MCK-7 error action — mockup: "Try again" and "Reference req_7f3a9c21e4b0 — quote it if you contact support."; built: "Retry", no reference line
DESIGN-VERDICT: CGNZ97-MCK-8 differs — same as MCK-7, heading 358 vs 337 wide
- RESIDUAL: CGNZ97-MCK-8 error action — mockup: "Try again" and reference line; built: "Retry", no reference line

Design differences are reported, not filed as defects, and do not change the verdict. The design-conformance proposal tool answered `disabled: true`.

## Issues Found
None. See `integration-defects-resolution.md` (COMPLETE). No DEFECT tickets filed.

## Recommendation
Proceed: fire `validation.all_acs_passed`.
