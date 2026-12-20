---
artifact: integration-test-result
spec: 1
status: complete
author_role: validation
sprint: CGNZ97-S-0001
capability brief: CGNZ97-I-0001
branch: vortex/sprint/cgnz97-s-0001-3aeacd19
---

# Integration test result — CGNZ97-S-0001

Command (last step of `verify-full`): `npm run test:e2e` (Playwright, whole app started by `scripts/start.sh` on :8180/:5180).

Summary line: `4 passed (6.8s)`

| Spec | Test | Result |
| --- | --- | --- |
| e2e/home.spec.ts | the API reads a user through the frontend's /api | passed |
| e2e/home.spec.ts | [CGNZ97-C-0001] the root URL shows the landing page linking to every primary area | passed |
| e2e/home.spec.ts | [CGNZ97-C-0004] page content renders inside the shared header, navigation and footer | passed |
| e2e/home.spec.ts | [CGNZ97-C-0008] a failed load shows the error frame in the shell, and Retry shows the data | passed |

No spec file ran zero tests; 0 skipped. Failures: none.

E2E-RESULT: chromium 4 passed, 0 failed, 0 skipped
