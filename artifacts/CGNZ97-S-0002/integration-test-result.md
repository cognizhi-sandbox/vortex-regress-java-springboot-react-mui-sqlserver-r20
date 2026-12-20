---
artifact: integration-test-result
spec: 1
status: complete
author_role: validation
sprint: CGNZ97-S-0002
capability brief: CGNZ97-I-0002
branch: vortex/sprint/cgnz97-s-0002-19283a0a
downstream: [artifacts/CGNZ97-S-0002/qa-test-report.md]
---

# Integration test result — CGNZ97-S-0002

## Commands run
```
$ npm run test:e2e        # last step of verify-full; Playwright project chromium; the app is started by scripts/start.sh on :8180/:5180
```
Playwright summary: `6 passed (7.8s)`

## Results
| Spec | Result | Notes |
| --- | --- | --- |
| e2e/home.spec.ts (4 tests: C-0001, C-0004, C-0008, API read) | pass | |
| e2e/record-time-entry.spec.ts C-0033 form saves and shows confirmation | pass | |
| e2e/record-time-entry.spec.ts C-0034 Hours 25 shows an error, nothing sent | pass | |

No spec was skipped; every file ran its tests.

## Locked acceptance suite (informational, run separately)
`npm run test:acceptance` (api): `15 failed, 6 passed`. `npm run test:acceptance:e2e` (browser): `8 failed, 11 passed`.
- Browser failures are all in `review-entries/e2e/review-page.spec.ts` (the later Review entries capability, not built in this sprint).
- API failures in `record-time-entry/api/record-entry.spec.ts` (C-0023, 24, 25, 31, 36, 37, 38): C-0023/24/25/36/37/38 call `GET /api/entries` or `POST /api/weeks/{monday}/lock`, which answer 404 because Review entries is not built; C-0031 parses `schema.sql` and also reads trailing `alter table` lines as columns. Disputed as target `test` on CGNZ97-T-0008; the locked suite was not edited. The other 8 failures are `review-entries/api/*` (later capability).

E2E-RESULT: chromium 6 passed, 0 failed, 0 skipped
