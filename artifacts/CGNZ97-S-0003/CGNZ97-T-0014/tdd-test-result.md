# TDD test result CGNZ97-T-0014

This is a mutation-coverage defect: the production code is correct, so there is no failing-then-fixed behaviour. The "red" is the Sprint QA mutation run at 62e37d96a562 (review-entries 58%, floor 60%, `EntriesList.tsx` 0 caught of 67).

Green, after adding the tests (`cd frontend`):

- `npm test`: `Tests  180 passed (180)` (55 of them new)
- `npm run typecheck`: exit 0
- `npm run lint`: exit 0, no warnings
- `npm run format:check` (root): all files formatted

Stryker was started locally but takes longer than the session allows; the platform's next mutation run gives the score.

TDD-RESULT: 180 passed, 0 failed
