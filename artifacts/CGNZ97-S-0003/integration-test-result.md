---
artifact: integration-test-result
spec: 1
status: complete
author_role: validation
sprint: CGNZ97-S-0003
capability brief: CGNZ97-I-0003
branch: vortex/sprint/cgnz97-s-0003-606b9d42
downstream: [artifacts/CGNZ97-S-0003/qa-test-report.md]
---

# Integration test result — CGNZ97-S-0003

## Commands run

`npm run test:e2e` (inside `verify-full`; Playwright project `chromium`, app started by `scripts/start.sh` on :8180/:5180). Summary line, verbatim:

```
10 passed (12.0s)
```

Also run: `npm run test:acceptance` (project `api`): `22 passed (44.0s)`; `npm run test:acceptance:e2e` (project `browser`): `19 passed (44.3s)`.

## Results

| Spec | Result | Notes |
| --- | --- | --- |
| e2e/home.spec.ts (4 tests) | pass | C-0001, C-0004, C-0008, API read |
| e2e/record-time-entry.spec.ts (2) | pass | C-0033, C-0034 |
| e2e/review-entries.spec.ts (4) | pass | C-0009, C-0013/14, C-0015/18, C-0016 |
| tests/acceptance/review-entries/e2e/review-page.spec.ts (8) | pass | C-0009, 13, 14, 15, 16, 18, 21 (500 and timeout) |
| tests/acceptance/record-time-entry/e2e/entry-form.spec.ts (3) | pass | C-0033, 34, 35 |
| tests/acceptance/site-shell/e2e/site-shell.spec.ts (8) | pass | C-0001 to C-0008 |
| tests/acceptance/*/api (22 tests) | pass | C-0010 to C-0038 server-side cases |

No test failed and none was skipped.

E2E-RESULT: chromium 10 passed, 0 failed, 0 skipped
